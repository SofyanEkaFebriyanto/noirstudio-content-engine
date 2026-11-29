/**
 * explainer-purba — long-form explainer, in the MitosGenZ shape.
 *
 * The template: hook (myth stated, then reversed) → thesis → mechanism
 * chapters, one diagram per chapter → a myth-vs-fact split → synthesis.
 * Captions are OFF: the diagrams carry the information and the narration
 * carries the argument, like the reference video, which relies on YouTube
 * auto-captions. Motion is `still`: each diagram is a slide the narration
 * talks over. Every claim that needs one carries a source note.
 *
 * The diagrams here use the built-in hand-drawn sketches, so the episode
 * renders with no media at all. Swap any `sketch` for a `src` media still
 * when the real illustration exists.
 */
import { defineEpisode } from '../../src/engine/spec';
import { chapteredFilm } from '../../src/engine/chapters';

const { scenes, voice } = chapteredFilm({
  hook: [
    {
      id: 'hook',
      shot: 'title-card',
      durationInFrames: 300,
      props: {
        eyebrow: 'MITOS VS FAKTA',
        title: 'Manusia purba tidak mati kedinginan.',
        subtitle: 'Suhu minus empat puluh. Tanpa pemanas. Tanpa jaket. Bagaimana mereka bertahan?',
        align: 'center',
      },
      label: 'Hook: myth stated',
    },
  ],
  hookVoice: [
    {
      id: 'hook-1',
      scene: 'hook',
      text: 'Suhu minus empat puluh derajat. Tanpa pemanas, tanpa jaket. Bagaimana manusia purba tidak mati kedinginan?',
    },
  ],
  chapters: [
    {
      id: 'ch1',
      title: 'Dunia Beku',
      subtitle: 'Zaman es bukan satu musim dingin.',
      scenes: [
        {
          id: 'ch1-scene',
          shot: 'diagram',
          durationInFrames: 360,
          props: {
            title: 'DUNIA BEKU',
            subtitle: 'Satu dunia yang membeku selama ribuan tahun',
            sketch: 'cross-section',
            callouts: [
              { label: 'ES', x: 0.25, y: 0.3, note: 'Lapisan es setebal rumah' },
              { label: 'MAKANAN', x: 0.75, y: 0.7, note: 'Disimpan di lubang beku' },
            ],
            source: 'Fakta arkeologis: hunian zaman es, Eropa Timur',
          },
          transition: { type: 'fade', durationInFrames: 12 },
          label: 'Chapter 1 diagram',
        },
      ],
      voice: [
        {
          id: 'ch1-1',
          scene: 'ch1-scene',
          text: 'Zaman es bukan satu musim dingin. Itu dunia yang membeku selama ribuan tahun.',
        },
      ],
    },
    {
      id: 'ch2',
      title: 'Pondok Tulang',
      subtitle: 'Rumah dari hewan yang mereka buru.',
      scenes: [
        {
          id: 'ch2-scene',
          shot: 'diagram',
          durationInFrames: 360,
          props: {
            title: 'PONDOK TULANG',
            subtitle: 'Dinding dari rahang, atap dari gading',
            sketch: 'bone-hut',
            callouts: [
              { label: 'gading', x: 0.66, y: 0.28, note: 'Tiang dari gading mamut' },
              { label: 'rahang', x: 0.28, y: 0.68, note: 'Dinding dari rahang' },
            ],
            source: 'Pondok tulang mamut — Mezhirich, Ukraina',
          },
          transition: { type: 'fade', durationInFrames: 12 },
          label: 'Chapter 2 diagram',
        },
      ],
      voice: [
        {
          id: 'ch2-1',
          scene: 'ch2-scene',
          text: 'Mereka membangun pondok dari tulang mamut. Dinding dari rahang, atap dari gading.',
        },
      ],
    },
    {
      id: 'ch3',
      title: 'Sistem Berlapis',
      subtitle: 'Bukan satu jaket — empat lapisan.',
      scenes: [
        {
          id: 'ch3-scene',
          shot: 'diagram',
          durationInFrames: 360,
          props: {
            title: 'SISTEM BERLAPIS',
            subtitle: 'Kulit menahan angin, bulu menahan panas',
            sketch: 'layers',
            callouts: [
              { label: 'Kulit', x: 0.3, y: 0.3, note: 'Lapisan luar menahan angin' },
              { label: 'Bulu', x: 0.7, y: 0.72, note: 'Lapisan dalam menahan panas' },
            ],
            source: 'Pakaian berlapis — jarum tulang tertua, ~40.000 tahun',
          },
          transition: { type: 'fade', durationInFrames: 12 },
          label: 'Chapter 3 diagram',
        },
      ],
      voice: [
        {
          id: 'ch3-1',
          scene: 'ch3-scene',
          text: 'Pakaian mereka berlapis. Kulit di luar menahan angin, bulu di dalam menahan panas.',
        },
      ],
    },
  ],
  tail: [
    {
      id: 'myth-fact',
      shot: 'compare-split',
      durationInFrames: 300,
      props: {
        heading: 'Jadi, mereka berhibernasi?',
        left: {
          label: 'MITOS',
          title: 'Mereka tidur sepanjang musim dingin',
          points: ['Tubuh melambat seperti beruang', 'Bangun saat salju mencair'],
        },
        right: {
          label: 'FAKTA',
          title: 'Mereka tetap terjaga dan berburu',
          points: ['Api menyala sepanjang malam', 'Makanan disimpan, bukan ditimbun tubuh'],
        },
        preset: 'myth-fact',
        source: 'Debat hibernasi — bukti arkeologis vs mitos populer',
      },
      transition: { type: 'fade', durationInFrames: 12 },
      label: 'Myth vs fact',
    },
    {
      id: 'think',
      shot: 'mascot',
      durationInFrames: 90,
      props: { pose: 'thinking', variant: 'ink', size: 320 },
      transition: { type: 'fade', durationInFrames: 12 },
      label: 'Noir as an ink sketch',
    },
    {
      id: 'close',
      shot: 'end-card',
      durationInFrames: 150,
      props: {
        line: 'Bukan tubuh yang paling kuat yang bertahan — tapi yang paling pandai bekerja sama.',
        variant: 'closing',
      },
      transition: { type: 'fade', durationInFrames: 12 },
      label: 'Synthesis, no CTA',
    },
  ],
});

export default defineEpisode({
  id: 'explainer-purba',
  title: 'Manusia Purba Tidak Mati Kedinginan',
  logline: 'A chaptered explainer in the MitosGenZ shape: myth reversed, one hand-drawn diagram per mechanism chapter, a myth-vs-fact split, captions off, and a synthesis close.',
  status: 'draft',
  format: 'wide',
  fps: 30,
  theme: 'whiteboard',
  motion: 'still',

  scenes,

  voice: {
    voiceId: 'nPczCjzI2devNBz1zQrb',
    segments: voice,
  },

  captions: { mode: 'off', style: 'none' },

  notes:
    'Demo of the long-form explainer template. Diagrams are built-in sketches — no media needed. VO is not synthesized yet; run npm run vo -- explainer-purba.',
});
