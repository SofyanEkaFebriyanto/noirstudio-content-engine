/**
 * Long-form chaptered films — the structure both reference videos share.
 *
 * A film is: a hook (one or two scenes that promise the one big question),
 * then chapters. Each chapter is one claim: a title card that names it,
 * then the scenes that prove it. One claim per chapter, one chapter per
 * title card. The narrator holds the question from the hook to the synthesis
 * at the end; nothing resolves early.
 *
 * This helper only assembles scenes and voice segments in film order. It
 * does not invent copy or timing: every scene and every line is authored
 * in the episode file, with its own `scene` pointer on each voice segment.
 */
import type { SceneSpec, VoiceSegment } from './spec';

export type ChapterDef = {
  /** Scene id prefix for the chapter card, e.g. `ch1`. */
  id: string;
  /** Title on the chapter card. Keep it short — it is a claim, not a sentence. */
  title: string;
  /** Small caps kicker above the card title. Defaults to `Bab ${index + 1}`. */
  kicker?: string;
  /** One line under the card title, optional. */
  subtitle?: string;
  /** The chapter's content scenes, in order. */
  scenes: SceneSpec[];
  /** The chapter's narration, in order. Each segment points at its scene. */
  voice?: VoiceSegment[];
};

/**
 * Assemble a hook → chapters → tail film.
 *
 * `cardFrames` is the chapter-card duration (default 90f = 3s at 30fps).
 * Cards fade in; content scenes keep whatever transition the author set.
 */
export function chapteredFilm(opts: {
  hook: SceneSpec[];
  hookVoice?: VoiceSegment[];
  chapters: ChapterDef[];
  tail?: SceneSpec[];
  cardFrames?: number;
}): { scenes: SceneSpec[]; voice: VoiceSegment[] } {
  const cardFrames = opts.cardFrames ?? 90;
  const scenes: SceneSpec[] = [...opts.hook];
  const voice: VoiceSegment[] = [...(opts.hookVoice ?? [])];

  opts.chapters.forEach((chapter, index) => {
    scenes.push({
      id: `${chapter.id}-card`,
      shot: 'title-card',
      durationInFrames: cardFrames,
      props: {
        eyebrow: chapter.kicker ?? `Bab ${index + 1}`,
        title: chapter.title,
        subtitle: chapter.subtitle ?? '',
        align: 'center',
      },
      transition: { type: 'fade', durationInFrames: 12 },
      label: `Chapter ${index + 1}: ${chapter.title}`,
    });
    scenes.push(...chapter.scenes);
    voice.push(...(chapter.voice ?? []));
  });

  if (opts.tail) scenes.push(...opts.tail);
  return { scenes, voice };
}
