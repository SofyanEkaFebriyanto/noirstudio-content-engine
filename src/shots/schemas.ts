/**
 * Shot schemas — pure Zod, no React. Imported by both the renderer and the
 * Node pipeline scripts, so `npm run check` can validate an episode without
 * bundling Remotion.
 */
import { z } from 'zod';
import { MASCOT_POSES } from '../mascot/poses';

export const titleCardSchema = z.object({
  eyebrow: z.string().default(''),
  title: z.string().min(1),
  subtitle: z.string().default(''),
  footnote: z.string().default(''),
  align: z.enum(['left', 'center']).default('left'),
  ghost: z.string().default(''),
});

export const listStackSchema = z.object({
  header: z.string().default(''),
  items: z
    .array(
      z.object({
        index: z.string().default(''),
        text: z.string(),
        note: z.string().default(''),
      }),
    )
    .min(1),
  stagger: z.number().int().min(1).default(10),
  highlight: z.number().int().min(-1).default(-1),
});

export const statSlamSchema = z.object({
  value: z.string().min(1),
  unit: z.string().default(''),
  label: z.string().default(''),
  caption: z.string().default(''),
  align: z.enum(['left', 'center']).default('left'),
  /** Evidence footnote, rendered as "Sumber: …" at the foot of the scene. */
  source: z.string().default(''),
});

export const quoteSchema = z.object({
  quote: z.string().min(1),
  attribution: z.string().default(''),
  role: z.string().default(''),
  /** Evidence footnote, rendered as "Sumber: …" at the foot of the scene. */
  source: z.string().default(''),
});

export const wordCycleSchema = z.object({
  words: z.array(z.string()).min(2),
  framesPerWord: z.number().int().min(4).default(16),
  heading: z.string().default(''),
  accentIndex: z.number().int().default(-1),
});

export const endCardSchema = z.object({
  line: z.string().default('Follow for more.'),
  cta: z.string().default(''),
  handle: z.string().default(''),
  /**
   * `closing` is the "tutup cerita" card: the line is a synthesis or moral
   * and no CTA button is shown — both reference videos end this way, keeping
   * the ask in the description instead of the narration.
   */
  variant: z.enum(['cta', 'closing']).default('cta'),
});

export const footageFillSchema = z.object({
  src: z.string().default(''),
  trimStart: z.number().min(0).default(0),
  kenBurns: z.number().min(-0.2).max(0.3).default(0.05),
  focus: z.tuple([z.number(), z.number()]).default([0.5, 0.5]),
  headline: z.string().default(''),
  kicker: z.string().default(''),
  caption: z.string().default(''),
  scrim: z.number().min(0).max(0.9).default(0.34),
  fit: z.enum(['cover', 'contain']).default('cover'),
});

export const footageFrameSchema = z.object({
  src: z.string().default(''),
  trimStart: z.number().min(0).default(0),
  heading: z.string().default(''),
  body: z.string().default(''),
  side: z.enum(['left', 'right']).default('right'),
  width: z.number().min(0.3).max(0.8).default(0.54),
  aspect: z.number().min(0.5).max(2.2).default(0.8),
  label: z.string().default(''),
  offsetY: z.number().min(-0.3).max(0.3).default(0),
});

export const footageStripSchema = z.object({
  clips: z
    .array(
      z.object({
        src: z.string(),
        label: z.string().default(''),
      }),
    )
    .min(2)
    .max(5),
  heading: z.string().default(''),
  framesPerClip: z.number().int().min(6).default(24),
  filmstrip: z.boolean().default(true),
});

export const compareSchema = z.object({
  heading: z.string().default(''),
  left: z.object({
    label: z.string().default('Before'),
    title: z.string(),
    points: z.array(z.string()).default([]),
  }),
  right: z.object({
    label: z.string().default('After'),
    title: z.string(),
    points: z.array(z.string()).default([]),
  }),
  winner: z.enum(['left', 'right', 'none']).default('right'),
  /**
   * `myth-fact` presets the MitosGenZ pattern: the left panel is the myth
   * (dimmed, fixed label "MITOS") and the right panel is the fact (accent,
   * fixed label "FAKTA", always the winner). Labels in props are ignored.
   */
  preset: z.enum(['default', 'myth-fact']).default('default'),
  /** Evidence footnote, rendered as "Sumber: …" at the foot of the scene. */
  source: z.string().default(''),
});

export const processSchema = z.object({
  heading: z.string().default(''),
  steps: z
    .array(
      z.object({
        title: z.string(),
        note: z.string().default(''),
      }),
    )
    .min(2)
    .max(5),
  orientation: z.enum(['horizontal', 'vertical']).default('vertical'),
});

export const gridMapSchema = z.object({
  heading: z.string().default(''),
  items: z.array(z.string()).min(4).max(24),
  columns: z.number().int().min(2).max(6).default(3),
  arrival: z.enum(['wave', 'scatter']).default('wave'),
  accentEvery: z.number().int().min(0).default(4),
});

export const timelineSchema = z.object({
  heading: z.string().default(''),
  events: z
    .array(
      z.object({
        when: z.string(),
        title: z.string(),
        note: z.string().default(''),
      }),
    )
    .min(2)
    .max(5),
  active: z.number().int().default(-1),
});

export const statementSchema = z.object({
  lines: z.array(z.string()).min(1).max(4),
  kicker: z.string().default(''),
  align: z.enum(['left', 'center']).default('center'),
  size: z.enum(['title', 'heading']).default('title'),
});

export const barSchema = z.object({
  heading: z.string().default(''),
  unit: z.string().default(''),
  bars: z
    .array(
      z.object({
        label: z.string(),
        value: z.number(),
        display: z.string().default(''),
      }),
    )
    .min(2)
    .max(8),
  highlight: z.number().int().default(-1),
  grow: z.enum(['stagger', 'together']).default('stagger'),
});

export const counterSchema = z.object({
  from: z.number().default(0),
  to: z.number().min(0),
  prefix: z.string().default(''),
  suffix: z.string().default(''),
  label: z.string().default(''),
  decimals: z.number().int().min(0).max(3).default(0),
  countFrames: z.number().int().min(6).default(36),
});

export const vsSchema = z.object({
  leftLabel: z.string(),
  rightLabel: z.string(),
  leftShare: z.number().min(0).max(1).default(0.62),
  heading: z.string().default(''),
  winnerNote: z.string().default(''),
});

export const brandOpenSchema = z.object({
  line: z.string().default(''),
  particles: z.number().int().min(0).max(60).default(26),
});

export const stingSchema = z.object({
  text: z.string().default('NOIR STUDIO'),
  sub: z.string().default(''),
});

export const mascotSchema = z.object({
  /** One of the 20 Noir poses; see brand/BRAND.md → Mascot. */
  pose: z.enum(MASCOT_POSES).default('idle'),
  /** One optional caption line under the mascot. Plain text; no accent word. */
  caption: z.string().default(''),
  /** Mirror the mascot so it faces the other way. Question marks and other glyphs are never mirrored. */
  flip: z.boolean().default(false),
  /** Show the pose's effect marks (question marks, sparkles, motion lines). */
  effects: z.boolean().default(true),
  /**
   * Rendering variant. `pixel` is the studio character. `silhouette` is the
   * same pose as a solid black figure with amber eyes (Lampor scenes);
   * `ink` is a black-ink sketch on paper (whiteboard scenes). Same pose,
   * same geometry — only the palette changes, so Noir can sit inside a
   * reference style instead of looking pasted on top of it.
   */
  variant: z.enum(['pixel', 'silhouette', 'ink']).default('pixel'),
});

/**
 * A still illustrated scene in the Lampor language: flat-vector night,
 * fog, one amber light, and a faceless silhouette. The picture does not
 * move (Ken Burns 0, hard cut) — the narration and the SFX do.
 */
export const silhouetteSceneSchema = z.object({
  /** Which silhouette stands in the scene. */
  figure: z.enum(['profile', 'standing', 'walking', 'group', 'object', 'village']).default('profile'),
  /** Light source: amber lamp glow, cold moon, or none. */
  glow: z.enum(['amber', 'moon', 'none']).default('amber'),
  /** Fog density 0–1; fog drifts slowly even in the still preset. */
  fog: z.number().min(0).max(1).default(0.5),
  /**
   * No caption/label fields: the scene draws no text. Subtitles come from
   * the film-level caption layer — `captions.extra` before VO exists, VO
   * alignments after `npm run vo` — so a line is never printed twice and
   * never collides with the figure.
   */
  /** Evidence footnote, rendered as "Sumber: …" at the foot of the scene. */
  source: z.string().default(''),
});

/**
 * A whiteboard diagram in the MitosGenZ language: one big hand-lettered
 * title, one full-frame illustration, dashed-arrow callouts pointing at
 * its parts, and an optional mini inset. The illustration itself is a
 * media still (hand-drawn SVG or generated image saved to footage/source);
 * this shot is the frame that presents it.
 */
export const diagramSchema = z.object({
  /** Big hand-lettered chapter title, e.g. "PONDOK TULANG". */
  title: z.string().min(1),
  subtitle: z.string().default(''),
  /** Media id of the illustration still (footage/source/<id>). */
  src: z.string().default(''),
  /**
   * Built-in hand-drawn sketch, used when `src` is empty. This is the
   * illustration seed: diagrams the engine can draw itself, in code.
   */
  sketch: z.enum(['none', 'cross-section', 'bone-hut', 'layers', 'fire']).default('none'),
  /** Dashed-arrow callouts: label + position in the illustration (0–1). */
  callouts: z
    .array(
      z.object({
        label: z.string(),
        x: z.number().min(0).max(1),
        y: z.number().min(0).max(1),
        note: z.string().default(''),
      }),
    )
    .max(6)
    .default([]),
  /** Optional mini inset diagram (media id + label), bottom-right. */
  inset: z
    .object({
      src: z.string(),
      label: z.string().default(''),
    })
    .optional(),
  /** Evidence footnote, rendered as "Sumber: …" at the foot of the scene. */
  source: z.string().default(''),
});

export const subscribeSchema = z.object({
  headline: z.string().default('Follow the build.'),
  sub: z.string().default(''),
  cta: z.string().default('Follow'),
});

export const spotlightCardSchema = z.object({
  eyebrow: z.string().default('EPISODE 01'),
  title: z.string().default('One File. Every Frame.'),
  subtitle: z.string().default('Noir Studio Content Engine'),
  badge: z.string().default('READY'),
  mascotPose: z.enum(MASCOT_POSES).optional(),
});

export const interactiveSpecSchema = z.object({
  filename: z.string().default('episodes/launch/episode.ts'),
  codeLines: z
    .array(z.string())
    .default([
      "id: 'engine-intro',",
      "format: 'reel',",
      'fps: 30,',
      "theme: 'noir',",
      "voice: { provider: 'aistudio' },",
      'scenes: [open, spec, compare, merge, ship],',
    ]),
  editLineIndex: z.number().int().min(0).default(3),
  editBefore: z.string().default("theme: 'noir'"),
  editAfter: z.string().default("theme: 'paper'"),
  previewTitle: z.string().default('It already *works*.'),
  previewSubtitle: z.string().default('Live preview · 1080×1920 @ 30fps'),
  actionLabel: z.string().default('Render'),
  mascotPose: z.enum(MASCOT_POSES).optional(),
});

export const scrubCompareSchema = z.object({
  heading: z.string().default('One change. Two worlds.'),
  beforeLabel: z.string().default('MANUAL EDIT'),
  beforeTitle: z.string().default('Re-cut every platform'),
  beforeStats: z
    .array(z.string())
    .default(['4 separate timelines', '14 audio & sub tracks', 'Re-export × 4']),
  afterLabel: z.string().default('ONE SPEC'),
  afterTitle: z.string().default('Edit once. Sync all.'),
  afterStats: z
    .array(z.string())
    .default(['1 TypeScript file', 'Auto captions + VO', '4 formats in 1 command']),
  formats: z.array(z.string()).default(['9:16', '16:9', '1:1', '4:5']),
});

export const pipelineConvergeSchema = z.object({
  heading: z.string().default('The film is data.'),
  hubLabel: z.string().default('NOIR ENGINE'),
  sources: z
    .array(
      z.object({
        label: z.string(),
        tag: z.string(),
        waveform: z.boolean().default(false),
      }),
    )
    .min(2)
    .max(4)
    .default([
      { label: 'SPEC .ts', tag: 'TYPED SCENES', waveform: false },
      { label: 'VOICE AI', tag: 'GEMINI TTS', waveform: true },
      { label: '29 SHOTS', tag: 'MOTION CODE', waveform: false },
      { label: 'SFX + MIX', tag: 'CUES + BED', waveform: false },
    ]),
  outputs: z.array(z.string()).default(['CAPTIONS', 'LOUDNESS -14', 'MP4 READY']),
});

export const themeSweepSchema = z.object({
  repoLabel: z.string().default('main · episodes/launch/episode.ts'),
  headline: z.string().default('Everything lives in the repo.'),
  subline: z.string().default('Fix the spec, re-render, and ship.'),
  checks: z.array(z.string()).default(['Schema valid', 'VO aligned', 'Loudness mastered']),
  fromTheme: z.enum(['paper', 'noir']).default('paper'),
  toTheme: z.enum(['paper', 'noir']).default('noir'),
  command: z.string().default('npm run render -- engine-intro'),
  mascotPose: z.enum(MASCOT_POSES).optional(),
});

export const launchFinaleSchema = z.object({
  line: z.string().default('Start with one episode.'),
  cta: z.string().default('Follow the build'),
  handle: z.string().default('@noirstudio'),
  cards: z
    .array(z.object({ tag: z.string(), title: z.string() }))
    .default([
      { tag: 'SPEC', title: 'episode.ts' },
      { tag: 'VOICE', title: 'AI Studio TTS' },
      { tag: 'CAPTIONS', title: 'Auto-synced' },
      { tag: 'COMPARE', title: '5:1 scrub' },
      { tag: 'PIPELINE', title: 'Bezier merge' },
      { tag: 'THEMES', title: 'Paper ↔ Noir' },
    ]),
  mascotPose: z.enum(MASCOT_POSES).optional(),
});
