/**
 * npm run vo:import -- <episode> <directory>
 *
 * Imports narration audio recorded outside the engine — e.g. voice files
 * generated in Google AI Studio (web) — into the same layout `npm run vo`
 * produces, so the rest of the pipeline (sync, captions, render) works
 * unchanged.
 *
 * Input:  a directory of `<segmentId>.wav` / `<segmentId>.mp3` files, one per
 *         voice segment in the episode spec. Missing files and extra audio
 *         files both fail loudly — a half-imported episode is worse than
 *         no import.
 * Output: public/episodes/<id>/vo/<segmentId>.mp3 (44.1 kHz, 128 kbps — the
 *         same format `vo.ts` writes) + alignment.json in exactly the shape
 *         `vo.ts` writes, so `sync` picks it up with no code changes.
 *
 * Word timings: no whisper tooling exists in this VM (checked:
 * openai-whisper, faster-whisper, whisper.cpp — none installed), so words
 * are distributed evenly across each segment's measured duration. The file
 * records `wordTimings: 'estimated'` so nothing downstream mistakes them
 * for measured alignments. The two demo episodes tolerate this: horror
 * burns frame-timed `captions.extra` and the explainer runs captions off.
 *
 * Duration validation mirrors `vo.ts`: a segment fails when its audio is
 * longer than its scene window (scene duration minus lead-in). Overflows
 * are caught here, at import, not at render.
 *
 * Cache keys: the hash is `hashSegment` from vo.ts, with modelId
 * `aistudio-web` — so a later ElevenLabs run sees a different hash and
 * re-synthesizes instead of trusting an imported file, and re-importing
 * the same lines is a no-op in effect.
 */
import { existsSync, readdirSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs, log, fail } from './lib/cli';
import { abs, ensureDir, writeJson } from './lib/fsx';
import { hasFfmpeg, hasFfprobe, probeDuration, toMp3 } from './lib/audio-tools';
import { parseEpisode, type EpisodeParsed } from '../src/engine/spec';
import { hashSegment, type AlignmentFile } from './vo';

const MODEL_ID = 'aistudio-web';
const ACCEPTED_EXTENSIONS = ['.wav', '.mp3'];
const AUDIO_EXTENSIONS = ['.wav', '.mp3', '.m4a', '.ogg', '.flac', '.aac', '.wma'];

const args = parseArgs(process.argv.slice(2));
const episodeId = args.positional[0];
const sourceDirArg = args.positional[1];

type ImportedAlignmentFile = AlignmentFile & {
  /** 'estimated' until a real aligner (whisper) produces measured timings. */
  wordTimings: 'estimated' | 'measured';
};

function round3(value: number): number {
  return Math.round(value * 1000) / 1000;
}

/** Even word distribution across the measured duration (no whisper here). */
function estimateWords(text: string, durationSeconds: number): AlignmentFile['alignments'][number]['words'] {
  const words = text.split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const per = durationSeconds / words.length;
  return words.map((word, index) => ({
    word,
    start: round3(index * per),
    end: round3((index + 1) * per),
  }));
}

async function loadEpisode(dir: string): Promise<EpisodeParsed> {
  const mod = await import(pathToFileURL(join(dir, 'episode.ts')).href + `?t=${Date.now()}`);
  const raw = mod.default ?? mod.episode;
  return parseEpisode(raw);
}

async function main() {
  if (!episodeId || !sourceDirArg) {
    fail(
      'Usage: npm run vo:import -- <episode-id> <directory>\n' +
        '  <directory> holds <segmentId>.wav / <segmentId>.mp3, one per voice segment.',
    );
  }

  if (!hasFfprobe() || !hasFfmpeg()) {
    fail('ffmpeg + ffprobe are required (durations are probed, audio is converted to mp3).');
  }

  const episodeDir = abs('episodes', episodeId);
  if (!existsSync(join(episodeDir, 'episode.ts'))) {
    fail(`No episode named "${episodeId}" (expected episodes/${episodeId}/episode.ts).`);
  }
  const spec = await loadEpisode(episodeDir);

  if (!spec.voice || spec.voice.segments.length === 0) {
    fail(`${spec.id}: no voice segments — nothing to import.`);
  }

  const sourceDir = sourceDirArg.startsWith('/') ? sourceDirArg : abs(sourceDirArg);
  if (!existsSync(sourceDir)) {
    fail(`Source directory not found: ${sourceDir}`);
  }

  const segmentIds = spec.voice.segments.map((segment) => segment.id);
  const segmentSet = new Set(segmentIds);

  // Map every audio file in the directory by its stem.
  const files = readdirSync(sourceDir, { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name);
  const byStem = new Map<string, string[]>();
  for (const file of files) {
    const ext = extname(file).toLowerCase();
    if (!AUDIO_EXTENSIONS.includes(ext)) continue;
    const stem = basename(file, ext);
    const list = byStem.get(stem) ?? [];
    list.push(file);
    byStem.set(stem, list);
  }

  // Fail clearly on missing or extra files, before converting anything.
  const missing = segmentIds.filter((id) => !byStem.has(id));
  const extra = [...byStem.keys()].filter((stem) => !segmentSet.has(stem));
  const problems: string[] = [];
  if (missing.length > 0) {
    problems.push(
      `Missing ${missing.length} file(s) for ${spec.id}: ${missing.map((id) => `${id}.wav|.mp3`).join(', ')}`,
    );
  }
  if (extra.length > 0) {
    problems.push(
      `Extra audio file(s) with no matching segment in ${spec.id}: ${extra.join(', ')} — remove them or add the segments to the episode.`,
    );
  }
  if (problems.length > 0) fail(problems.join('\n'));

  // Resolve one source file per segment (.wav preferred when both exist).
  const sources = new Map<string, string>();
  for (const id of segmentIds) {
    const candidates = (byStem.get(id) ?? []).filter((file) =>
      ACCEPTED_EXTENSIONS.includes(extname(file).toLowerCase()),
    );
    if (candidates.length === 0) {
      fail(`${id}: no .wav or .mp3 found (only ${byStem.get(id)?.join(', ')}) — unsupported format.`);
    }
    const picked =
      candidates.find((file) => extname(file).toLowerCase() === '.wav') ?? candidates[0]!;
    sources.set(id, join(sourceDir, picked));
  }

  // Probe durations from the SOURCES first and validate windows before
  // converting anything — a failed import leaves no orphan mp3s behind.
  const durations = new Map<string, number>();
  const overflows: string[] = [];
  for (const segment of spec.voice.segments) {
    const src = sources.get(segment.id)!;
    const durationSeconds = probeDuration(src);
    if (durationSeconds === null) {
      fail(`${segment.id}: ffprobe could not read a duration from ${src} — is the file valid audio?`);
    }
    durations.set(segment.id, durationSeconds);

    const scene = spec.scenes.find((item) => item.id === segment.scene);
    if (scene) {
      const duration = (scene.durationInFrames ?? 0) / spec.fps;
      const windowSeconds = duration - segment.leadInFrames / 30;
      if (durationSeconds > windowSeconds) {
        overflows.push(
          `${segment.id}: ${durationSeconds.toFixed(2)}s of speech into a ${windowSeconds.toFixed(2)}s window (scene "${segment.scene}", ${duration.toFixed(2)}s minus ${segment.leadInFrames}f lead-in). Shorten the line or add frames to the scene.`,
        );
      }
    }
  }

  if (overflows.length > 0) {
    fail(
      `${overflows.length} segment(s) overflow their scene window:\n${overflows.join('\n')}\n` +
        'Nothing was written — fix the audio or the scene windows and re-import.',
    );
  }

  const voDir = abs('public', 'episodes', spec.id, 'vo');
  ensureDir(voDir);

  const alignments: AlignmentFile['alignments'] = [];
  const available: string[] = [];

  for (const segment of spec.voice.segments) {
    const src = sources.get(segment.id)!;
    const dest = join(voDir, `${segment.id}.mp3`);
    const durationSeconds = durations.get(segment.id)!;

    if (!toMp3(src, dest, '128k')) {
      fail(`${segment.id}: ffmpeg failed to convert ${src}.`);
    }

    const segVoiceId = segment.voiceId ?? spec.voice.voiceId ?? '';
    const hash = hashSegment(segment, segVoiceId, MODEL_ID);
    alignments.push({
      segmentId: segment.id,
      text: segment.text,
      hash,
      durationSeconds: round3(durationSeconds),
      words: estimateWords(segment.text, durationSeconds),
    });
    available.push(segment.id);

    log.info(
      `  ${segment.id} · ${basename(src)} → ${durationSeconds.toFixed(2)}s` +
        (segVoiceId && segVoiceId !== spec.voice.voiceId ? ` [${segment.speaker || segVoiceId}]` : ''),
    );
  }

  const out: ImportedAlignmentFile = {
    generatedAt: new Date().toISOString(),
    voiceId: spec.voice.voiceId ?? '',
    modelId: MODEL_ID,
    wordTimings: 'estimated',
    alignments,
    available,
  };
  writeJson(join(voDir, 'alignment.json'), out);

  const total = alignments.reduce((sum, item) => sum + item.durationSeconds, 0);
  log.ok(
    `${spec.id}: ${alignments.length} segment(s) imported · ${total.toFixed(1)}s of narration · model ${MODEL_ID} · word timings estimated (no whisper in this VM)`,
  );
  log.dim(`  ${voDir}`);
  log.dim('\nNext: npm run sync  (rebuilds timeline placement + caption timings)');
}

main().catch((error) => {
  log.error(error instanceof Error ? error.stack ?? error.message : String(error));
  process.exit(1);
});
