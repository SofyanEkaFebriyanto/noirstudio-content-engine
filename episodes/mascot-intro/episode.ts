/**
 * mascot-intro — Meet Noir.
 *
 * A 20-second character introduction. Music-only: Noir does not speak, and the
 * film has to run without an ElevenLabs key. The poses carry the character;
 * the type carries the facts.
 *
 * Reference: .claude/skills/noir-script/SKILL.md
 */
import { defineEpisode } from '../../src/engine/spec';

export default defineEpisode({
  id: 'mascot-intro',
  title: 'Meet Noir',
  logline:
    "A twenty-second introduction to Noir — the pixel-art character who carries the studio's films.",
  status: 'draft',
  format: 'reel',
  fps: 30,
  theme: 'noir',

  scenes: [
    {
      id: 'hello',
      shot: 'mascot',
      durationInFrames: 60,
      props: { pose: 'wave', caption: 'Say hello to Noir.' },
      label: 'cold open on the character',
    },
    {
      id: 'name',
      shot: 'big-statement',
      durationInFrames: 120,
      props: {
        // The kicker is the frame's one accent; the lines stay in bone.
        kicker: 'Studio mascot',
        lines: ['Pixel art.', 'Headphones on.', 'Two glowing eyes.'],
      },
      transition: { type: 'fade', durationInFrames: 10 },
      label: 'what Noir is',
    },
    {
      id: 'skeptical',
      shot: 'mascot',
      durationInFrames: 48,
      props: { pose: 'cross-arms', caption: 'Skeptical.' },
      transition: { type: 'fade', durationInFrames: 8 },
      label: 'range: one',
    },
    {
      id: 'thinking',
      shot: 'mascot',
      durationInFrames: 48,
      props: { pose: 'thinking', caption: 'Thinking.' },
      transition: { type: 'fade', durationInFrames: 6 },
      label: 'range: two',
    },
    {
      id: 'sold',
      shot: 'mascot',
      durationInFrames: 48,
      props: { pose: 'thumbs-up', caption: 'Sold.' },
      transition: { type: 'fade', durationInFrames: 6 },
      label: 'range: three',
    },
    {
      id: 'range',
      shot: 'stat-slam',
      durationInFrames: 90,
      props: {
        value: '20',
        unit: 'poses',
        label: 'one character, one reference sheet',
      },
      transition: { type: 'wipe', durationInFrames: 8, direction: 'from-bottom' },
      label: 'the proof',
    },
    {
      id: 'difference',
      shot: 'big-statement',
      durationInFrames: 120,
      props: {
        lines: ['A character,', 'not a *logo*.'],
      },
      transition: { type: 'fade', durationInFrames: 10 },
      label: 'the turn',
    },
    {
      id: 'close',
      shot: 'end-card',
      durationInFrames: 120,
      props: {
        line: 'The studio, in one character.',
        cta: 'Follow the build',
        handle: '@noirstudio',
      },
      transition: { type: 'fade', durationInFrames: 14 },
      label: 'one ask',
    },
  ],

  // No voice: Noir does not speak, and VO needs an ElevenLabs key.
  captions: { mode: 'off', style: 'none', windowWords: 5 },

  audio: {
    music: [{ src: 'bed-tension', volume: 0.24, loop: true, fadeInFrames: 30, fadeOutFrames: 60 }],
    cues: [
      { at: 0.1, cue: 'whoosh-soft', volume: 0.5 },
      { at: 1.7, cue: 'sparkle', volume: 0.45 },
      { at: 5.5, cue: 'pop', volume: 0.35 },
      { at: 6.9, cue: 'pop', volume: 0.35 },
      { at: 8.3, cue: 'pop', volume: 0.35 },
      { at: 9.6, cue: 'transition-soft', volume: 0.4 },
      { at: 10.1, cue: 'click', volume: 0.3 },
      { at: 12.3, cue: 'whoosh-soft', volume: 0.45 },
      { at: 15.8, cue: 'whoosh-soft', volume: 0.45 },
      { at: 16.3, cue: 'sparkle', volume: 0.4 },
      { at: 17.0, cue: 'impact', volume: 0.35 },
    ],
  },

  publish: {
    title: 'Meet Noir',
    caption:
      'Noir is the studio mascot: twenty poses, two glowing eyes, one reference sheet. No voice. The poses do the talking.',
    hashtags: ['noirstudio', 'motiondesign', 'mascot', 'pixelart'],
  },

  notes:
    'Music-only by design: no ElevenLabs key is required, and Noir does not speak. Three poses prove range; the full catalogue lives in the mascot-poses reference film.',
});
