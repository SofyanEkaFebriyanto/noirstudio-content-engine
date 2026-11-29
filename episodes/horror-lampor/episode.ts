/**
 * horror-lampor — long-form chaptered horror, in the Story Rawi "Lampor" shape.
 *
 * The template: a hook that states the one village rule, then chapters, one
 * claim per chapter, each chapter a still silhouette scene under narration.
 * Faceless characters get speaker labels above the burned-in subtitle, so
 * the listener always knows who is talking. Motion is `still`: the frame
 * never moves, the fog and the narration do. The end card is a closing
 * card — a moral, no subscribe push.
 *
 * Multi-voice: every voice segment carries a `speaker` label, and the
 * episode default voice is the narrator (Brian). Character lines are
 * written for other voices — set their `voiceId` per segment once the
 * character voices are picked (`npm run vo -- --list` shows the account's
 * voices). No voice id is invented here; only the narrator id below is
 * real, pinned from demo-engine.
 */
import { defineEpisode } from '../../src/engine/spec';
import { chapteredFilm } from '../../src/engine/chapters';

const { scenes, voice } = chapteredFilm({
  hook: [
    {
      id: 'hook',
      shot: 'silhouette-scene',
      durationInFrames: 300,
      props: {
        figure: 'village',
        glow: 'amber',
        fog: 0.7,
      },
      label: 'Hook: the one rule',
    },
  ],
  hookVoice: [
    {
      id: 'hook-1',
      scene: 'hook',
      text: 'Magrib turun. Kentongan dipukul tiga kali. Semua pintu di desa ini harus tertutup.',
    },
  ],
  chapters: [
    {
      id: 'ch1',
      title: 'Pulangnya Dimas',
      subtitle: 'Sepuluh tahun pergi, satu malam kembali.',
      // One line per cut: two segments in one scene would start at the same
      // frame and talk over each other. Lampor cuts every few seconds too.
      scenes: [
        {
          id: 'ch1-scene-a',
          shot: 'silhouette-scene',
          durationInFrames: 240,
          props: {
            figure: 'standing',
            glow: 'amber',
            fog: 0.55,
          },
          transition: { type: 'fade', durationInFrames: 12 },
          label: 'Dimas returns',
        },
        {
          id: 'ch1-scene-b',
          shot: 'silhouette-scene',
          durationInFrames: 240,
          props: {
            figure: 'profile',
            glow: 'amber',
            fog: 0.55,
          },
          transition: { type: 'fade', durationInFrames: 12 },
          label: 'Mbah Sastro warns',
        },
      ],
      voice: [
        {
          id: 'ch1-1',
          scene: 'ch1-scene-a',
          speaker: 'DIMAS',
          text: 'Bu, aku pulang. Kenapa desa ini gelap sekali?',
        },
        {
          id: 'ch1-2',
          scene: 'ch1-scene-b',
          speaker: 'MBAH SASTRO',
          text: 'Nduk, jangan keluar setelah magrib. Kentongan itu bukan mainan.',
        },
      ],
    },
    {
      id: 'ch2',
      title: 'Tanda di Pintu',
      subtitle: 'Sesuatu sudah sampai lebih dulu.',
      scenes: [
        {
          id: 'ch2-scene',
          shot: 'silhouette-scene',
          durationInFrames: 300,
          props: {
            figure: 'object',
            glow: 'moon',
            fog: 0.6,
          },
          transition: { type: 'fade', durationInFrames: 12 },
          label: 'The handprint',
        },
      ],
      voice: [
        {
          id: 'ch2-1',
          scene: 'ch2-scene',
          text: 'Di pintu rumahnya, ada bekas telapak tangan. Tangan itu bukan tangan manusia.',
        },
      ],
    },
    {
      id: 'ch3',
      title: 'Perjanjian Empat Puluh Tahun',
      subtitle: 'Desa ini pernah berjanji.',
      scenes: [
        {
          id: 'ch3-scene',
          shot: 'silhouette-scene',
          durationInFrames: 360,
          props: {
            figure: 'group',
            glow: 'amber',
            fog: 0.75,
          },
          transition: { type: 'fade', durationInFrames: 12 },
          label: 'The pact',
        },
      ],
      voice: [
        {
          id: 'ch3-1',
          scene: 'ch3-scene',
          text: 'Empat puluh tahun lalu, desa ini membuat perjanjian dengan sesuatu yang tinggal di hutan.',
        },
      ],
    },
  ],
  tail: [
    {
      id: 'signoff',
      shot: 'mascot',
      durationInFrames: 90,
      props: { pose: 'wave', variant: 'silhouette', size: 320 },
      transition: { type: 'fade', durationInFrames: 12 },
      label: 'Noir signs off as a silhouette',
    },
    {
      id: 'close',
      shot: 'end-card',
      durationInFrames: 150,
      props: {
        line: 'Pintu yang tertutup bukan takut — itu hormat pada yang tidak terlihat.',
        variant: 'closing',
      },
      transition: { type: 'fade', durationInFrames: 12 },
      label: 'Closing moral, no CTA',
    },
  ],
});

export default defineEpisode({
  id: 'horror-lampor',
  title: 'Lampor — Satu Malam di Desa',
  logline: 'A chaptered horror short in the Lampor shape: one village rule, three chapters, still silhouette scenes, dialogue with speaker labels, and a closing moral instead of a subscribe push.',
  status: 'draft',
  format: 'wide',
  fps: 30,
  theme: 'lampor',
  motion: 'still',

  scenes,

  voice: {
    // Narrator voice (Brian), pinned from demo-engine. Character lines
    // inherit it until their own voiceId is set per segment.
    voiceId: 'nPczCjzI2devNBz1zQrb',
    segments: voice,
  },

  captions: {
    mode: 'cinematic',
    style: 'burned',
    // VO is now imported from Google AI Studio web (model aistudio-web) —
    // the timed captions from alignment.json replace the old pre-VO
    // captions.extra burn-in (deleted so lines do not print twice).
  },

  notes:
    'Demo of the long-form horror template. VO imported from Google AI Studio web (Charon narrator, Puck as DIMAS, Orus as MBAH SASTRO) via npm run vo:import.',
});
