/**
 * One File, Every Frame — episode spec.
 *
 * Scaffolded from the "launch-30s" preset: Cold open on the finished result, one problem line, the thing doing its job, one differentiator, CTA. The default product launch shape.
 * Rewrite the copy and timings; the structure is a starting point, not a rule.
 *
 * Reference: .claude/skills/noir-script/SKILL.md
 */
import { defineEpisode } from '../../src/engine/spec';

export default defineEpisode({
  id: 'engine-intro',
  title: "One File, Every Frame",
  logline: 'One sentence describing what the viewer gets.',
  status: 'draft',
  format: 'reel',
  fps: 30,
  theme: "noir",

  scenes: [
    {
      id: 'open',
      shot: 'brand-open',
      durationInFrames: 66,
      props: {
        line: 'EPISODE 01',
        particles: 30
      }
    },
    {
      id: 'promise',
      shot: 'big-statement',
      durationInFrames: 185,
      props: {
        kicker: 'The result first',
        lines: ['It already *works*.', 'Here is how.']
      },
      transition: {
        type: 'fade',
        durationInFrames: 12
      }
    },
    {
      id: 'problem',
      shot: 'title-card',
      durationInFrames: 210,
      props: {
        eyebrow: 'The problem',
        title: 'Hand editing does not *scale*.',
        subtitle: 'Every platform needs the same change, separately.'
      },
      transition: {
        type: 'slide',
        durationInFrames: 12,
        direction: 'from-right'
      }
    },
    {
      id: 'show',
      shot: 'process-flow',
      durationInFrames: 265,
      props: {
        heading: 'How it *works*',
        steps: [
          { title: 'Write one spec', detail: 'Scenes, copy, voice, and cues in TypeScript.' },
          { title: 'Generate VO', detail: 'Import audio from AI Studio into the episode.' },
          { title: 'Render & master', detail: 'Captions, loudness, and crops derive automatically.' }
        ]
      },
      transition: {
        type: 'wipe',
        durationInFrames: 14,
        direction: 'from-left'
      }
    },
    {
      id: 'different',
      shot: 'compare-split',
      durationInFrames: 210,
      props: {
        heading: 'What is different',
        left: {
          label: 'Others',
          title: 'More to manage',
          points: ['New tool to learn', 'Another dashboard', 'Another bill']
        },
        right: {
          label: 'Ours',
          title: 'One file',
          points: ['Everything in the spec', 'Re-render, not re-edit', 'Ship from the repo']
        },
        winner: 'right'
      },
      transition: {
        type: 'fade',
        durationInFrames: 12
      }
    },
    {
      id: 'close',
      shot: 'end-card',
      durationInFrames: 150,
      props: {
        line: 'Start with one episode.',
        cta: 'Follow the build',
        handle: '@noirstudio'
      },
      transition: {
        type: 'fade',
        durationInFrames: 14
      }
    }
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
    windowWords: 5
  },

  audio: {
    music: [
      {
        src: 'bed-tension',
        volume: 0.26,
        loop: true,
        fadeInFrames: 30,
        fadeOutFrames: 50
      }
    ],
    cues: [
      {
        at: 0.2,
        cue: 'whoosh-soft',
        volume: 0.6
      },
      {
        at: 1.2,
        cue: 'sparkle',
        volume: 0.45
      },
      {
        at: 2.3,
        cue: 'whoosh-soft',
        volume: 0.5
      },
      {
        at: 5.3,
        cue: 'swoosh-quick',
        volume: 0.42
      },
      {
        at: 6.9,
        cue: 'whoosh-soft',
        volume: 0.5
      },
      {
        at: 9.4,
        cue: 'swoosh-quick',
        volume: 0.42
      },
      {
        at: 10.7,
        cue: 'whoosh-soft',
        volume: 0.5
      },
      {
        at: 17,
        cue: 'swoosh-quick',
        volume: 0.42
      },
      {
        at: 20.6,
        cue: 'whoosh-soft',
        volume: 0.5
      },
      {
        at: 23.8,
        cue: 'swoosh-quick',
        volume: 0.42
      },
      {
        at: 25.6,
        cue: 'riser',
        volume: 0.32
      },
      {
        at: 26.4,
        cue: 'impact',
        volume: 0.5
      },
      {
        at: 25.6,
        cue: 'sparkle',
        volume: 0.45
      }
    ]
  },

  publish: {
    title: 'Product launch',
    caption: 'One claim. One line of context. One ask.',
    hashtags: ['noirstudio']
  },

  notes: '',
});
