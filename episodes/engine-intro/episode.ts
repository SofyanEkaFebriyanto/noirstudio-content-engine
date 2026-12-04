/**
 * One File, Every Frame — episode spec.
 *
 * Rebuilt from scratch using 6 interactive/keynote shots adapted from
 * library/shotcraft/:
 *   1. spotlight-card    — theatrical cold open with mascot Noir
 *   2. interactive-spec  — live code edit + Render click + Paper live preview
 *   3. scrub-compare     — 5:1 whip-and-sweep Before (NLE) vs After (One Spec)
 *   4. pipeline-converge — 4 Bezier sources + live VOICE AI waveform merge
 *   5. theme-sweep       — 15-deg diagonal Paper Light -> Noir Dark repo flip
 *   6. launch-finale     — crane camera + 4-way group photo + mascot victory
 */
import { defineEpisode } from '../../src/engine/spec';

export default defineEpisode({
  id: 'engine-intro',
  title: 'One File, Every Frame',
  logline: 'How one TypeScript spec compiles into a voiced, captioned, mastered social film.',
  status: 'draft',
  format: 'reel',
  fps: 30,
  theme: 'noir',

  scenes: [
    {
      id: 'open',
      shot: 'spotlight-card',
      durationInFrames: 66,
      props: {
        eyebrow: 'EPISODE 01',
        title: 'One File. Every Frame.',
        subtitle: 'Noir Studio Content Engine',
        badge: 'LIVE',
        mascotPose: 'wave',
      },
      label: 'theatrical spotlight cold open',
    },
    {
      id: 'promise',
      shot: 'interactive-spec',
      durationInFrames: 185,
      props: {
        filename: 'episodes/engine-intro/episode.ts',
        codeLines: [
          "id: 'engine-intro',",
          "format: 'reel',",
          'fps: 30,',
          "theme: 'noir',",
          "voice: { provider: 'aistudio' },",
          'scenes: [open, promise, problem, show, close],',
        ],
        editLineIndex: 3,
        editBefore: "theme: 'noir'",
        editAfter: "theme: 'paper'",
        previewTitle: 'It already *works*.',
        previewSubtitle: 'Live preview · 1080×1920 @ 30fps',
        actionLabel: 'Render',
        mascotPose: 'point',
      },
      transition: {
        type: 'fade',
        durationInFrames: 10,
      },
      label: 'interactive live spec edit',
    },
    {
      id: 'problem',
      shot: 'scrub-compare',
      durationInFrames: 210,
      props: {
        heading: 'One change. Two worlds.',
        beforeLabel: 'MANUAL EDIT',
        beforeTitle: 'Re-cut every platform',
        beforeStats: ['4 separate timelines', '14 audio & sub tracks', 'Re-export × 4'],
        afterLabel: 'ONE SPEC',
        afterTitle: 'Edit once. Sync all.',
        afterStats: ['1 TypeScript file', 'Auto captions + VO', '4 formats in 1 command'],
        formats: ['9:16', '16:9', '1:1', '4:5'],
      },
      transition: {
        type: 'slide',
        durationInFrames: 10,
        direction: 'from-right',
      },
      label: '5:1 whip-scrub comparison',
    },
    {
      id: 'show',
      shot: 'pipeline-converge',
      durationInFrames: 265,
      props: {
        heading: 'The film is data.',
        hubLabel: 'NOIR ENGINE',
        sources: [
          { label: 'SPEC .ts', tag: 'TYPED SCENES', waveform: false },
          { label: 'VOICE AI', tag: 'GEMINI TTS', waveform: true },
          { label: '29 SHOTS', tag: 'MOTION CODE', waveform: false },
          { label: 'SFX + MIX', tag: 'CUES + BED', waveform: false },
        ],
        outputs: ['CAPTIONS', 'LOUDNESS -14', 'MP4 READY'],
      },
      transition: {
        type: 'wipe',
        durationInFrames: 12,
        direction: 'from-left',
      },
      label: 'bezier pipeline merge + live waveform',
    },
    {
      id: 'different',
      shot: 'theme-sweep',
      durationInFrames: 210,
      props: {
        repoLabel: 'main · episodes/engine-intro/episode.ts',
        headline: 'Everything lives in the repo.',
        subline: 'Fix the spec, re-render, and ship.',
        checks: ['Schema valid', 'VO aligned', 'Loudness mastered'],
        fromTheme: 'paper',
        toTheme: 'noir',
        command: 'npm run render -- engine-intro',
        mascotPose: 'thumbs-up',
      },
      transition: {
        type: 'fade',
        durationInFrames: 10,
      },
      label: '15-deg diagonal paper-to-noir sweep',
    },
    {
      id: 'close',
      shot: 'launch-finale',
      durationInFrames: 150,
      props: {
        line: 'Start with one episode.',
        cta: 'Follow the build',
        handle: '@noirstudio',
        cards: [
          { tag: 'SPEC', title: 'episode.ts' },
          { tag: 'VOICE', title: 'AI Studio TTS' },
          { tag: 'CAPTIONS', title: 'Auto-synced' },
          { tag: 'COMPARE', title: '5:1 scrub' },
          { tag: 'PIPELINE', title: 'Bezier merge' },
          { tag: 'THEMES', title: 'Paper ↔ Noir' },
        ],
        mascotPose: 'victory',
      },
      transition: {
        type: 'fade',
        durationInFrames: 12,
      },
      label: 'crane group-photo keynote finale',
    },
  ],

  voice: {
    provider: 'aistudio',
    voiceId: 'Charon',
    segments: [
      {
        id: 'vo-promise',
        scene: 'promise',
        text: 'This entire video was built from a single TypeScript file. No timeline scrubbing.',
        leadInFrames: 10,
      },
      {
        id: 'vo-problem',
        scene: 'problem',
        text: 'Hand editing does not scale. Change one sentence, and you have to re-cut every platform.',
        leadInFrames: 10,
      },
      {
        id: 'vo-show',
        scene: 'show',
        text: 'Here, the film is data. Write the spec, drop in your voiceover, and the engine handles captions, timing, and mastering.',
        leadInFrames: 12,
      },
      {
        id: 'vo-different',
        scene: 'different',
        text: 'Instead of another dashboard, everything lives in the repo. Fix the spec, re-render, and ship.',
        leadInFrames: 10,
      },
      {
        id: 'vo-close',
        scene: 'close',
        text: 'Start with one episode. Follow Noir Studio for the build.',
        leadInFrames: 10,
      },
    ],
  },

  captions: {
    mode: 'words',
    style: 'kinetic',
    windowWords: 5,
  },

  audio: {
    music: [
      {
        src: 'bed-tension',
        volume: 0.24,
        loop: true,
        fadeInFrames: 30,
        fadeOutFrames: 50,
      },
    ],
    cues: [
      { at: 0.15, cue: 'whoosh-soft', volume: 0.55 },
      { at: 0.7, cue: 'sparkle', volume: 0.42 },
      { at: 4.8, cue: 'click', volume: 0.45 },
      { at: 5.1, cue: 'whoosh-soft', volume: 0.48 },
      { at: 8.6, cue: 'swoosh-quick', volume: 0.45 },
      { at: 9.2, cue: 'whoosh-soft', volume: 0.52 },
      { at: 14.5, cue: 'transition-soft', volume: 0.42 },
      { at: 20.6, cue: 'sparkle', volume: 0.46 },
      { at: 23.0, cue: 'click', volume: 0.45 },
      { at: 23.3, cue: 'whoosh-soft', volume: 0.55 },
      { at: 29.4, cue: 'riser', volume: 0.36 },
      { at: 30.6, cue: 'impact', volume: 0.52 },
      { at: 31.4, cue: 'sparkle', volume: 0.46 },
    ],
  },

  publish: {
    title: 'One File, Every Frame',
    caption: 'How Noir Studio turns one TypeScript file into a voiced, captioned, mastered film.',
    hashtags: ['noirstudio', 'motiondesign', 'remotion', 'buildinpublic'],
  },
});
