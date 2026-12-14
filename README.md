<div align="center">
  <img src="brand/logo/noir-studio.png" alt="Noir Studio" width="88" />
  <h1>Noir Studio Content Engine</h1>
  <p>
    <strong>An episode is a typed TypeScript file.</strong><br />
    The engine compiles it into a voiced, captioned, loudness-mastered film — and schedules the post.
  </p>
  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-f2a41f.svg?style=flat-square" alt="License: MIT" /></a>
    <img src="https://img.shields.io/badge/TypeScript-5.9-3178c6.svg?style=flat-square" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Remotion-4.0-141414.svg?style=flat-square" alt="Remotion 4" />
    <img src="https://img.shields.io/badge/Voice-Gemini%20TTS%20%2B%20ElevenLabs-f2a41f.svg?style=flat-square" alt="Gemini TTS + ElevenLabs" />
    <a href="https://github.com/SofyanEkaFebriyanto/noirstudio-content-engine/discussions"><img src="https://img.shields.io/github/discussions/SofyanEkaFebriyanto/noirstudio-content-engine?style=flat-square&color=f2a41f" alt="GitHub Discussions" /></a>
    <a href="https://github.com/SofyanEkaFebriyanto/noirstudio-content-engine/stargazers"><img src="https://img.shields.io/github/stars/SofyanEkaFebriyanto/noirstudio-content-engine?style=flat-square&color=141414" alt="GitHub Stars" /></a>
  </p>
</div>

---

## See What It Produces

Rendered directly from [`episodes/engine-intro/episode.ts`](episodes/engine-intro/episode.ts) — **1080×1920 @ 30fps (34.5s)**, voiced with Google AI Studio (`gemini-2.5-flash-preview-tts` / `Charon`), kinetic word captions, SFX cues, and `-14 LUFS` loudness mastering:

<div align="center">
  <a href="docs/assets/engine-intro-v1.mp4">
    <img src="docs/assets/engine-intro-preview.gif" alt="engine-intro animated preview" width="300" />
  </a>
  <br />
  <p>
    <a href="docs/assets/engine-intro-v1.mp4"><strong>Watch / Download Full Mastered Video (1080×1920 MP4 with Audio, 4.2 MB)</strong></a>
    &nbsp;·&nbsp;
    <a href="episodes/engine-intro/episode.ts"><strong>Read the Episode Spec</strong></a>
  </p>
</div>

### Keyframes from `engine-intro`

| Spotlight Open | Interactive Spec Edit | Bezier Merge + Waveform | 15° Theme Sweep | Launch Finale |
| :---: | :---: | :---: | :---: | :---: |
| <img src="docs/assets/still-spotlight.png" width="160" alt="Spotlight Card" /> | <img src="docs/assets/still-interactive-spec.png" width="160" alt="Interactive Spec" /> | <img src="docs/assets/still-pipeline.png" width="160" alt="Pipeline Converge" /> | <img src="docs/assets/still-theme-sweep.png" width="160" alt="Theme Sweep" /> | <img src="docs/assets/still-finale.png" width="160" alt="Launch Finale" /> |

---

## Why This Exists

Editing by hand does not scale. A change to one sentence means re-cutting on every platform.

Here, **the film is data**: fix the spec, re-render, publish. The timeline, voiceover placement, kinetic captions, SFX cue sheet, loudness master, and social publish payload all derive from a single typed spec, so they cannot drift apart.

```
episodes/<id>/episode.ts
        │
        ├─ Remotion + 29 studio shots  →  every frame, deterministic from code
        ├─ video-shotcraft library     →  126 motion recipes to adapt
        ├─ Gemini TTS / ElevenLabs     →  narration, alignment, cues, music
        └─ Zernio                      →  one request, every platform
```

---

## Quick Start

```bash
npm install
cp .env.example .env           # optional: GEMINI_API_KEY, ELEVENLABS_API_KEY, ZERNIO_API_KEY
npm run doctor                 # verify Node, ffmpeg/ffprobe, fonts, audio pack, keys
npm run audio -- --tone-pack   # offline placeholder cue pack (ffmpeg)
npm run check                  # validate all episodes without rendering
npm run studio                 # open interactive Remotion Studio
```

Render and master the flagship episode:

```bash
npm run still -- engine-intro --still 1.4,5.4,17.5,25.3,32.5   # fast frame QA
npm run render -- engine-intro --version v1                     # full film + -14 LUFS
npm run master -- engine-intro --version v1                     # crops + poster + delivery.json
npm run publish -- engine-intro --version v1 --dry-run          # preview social payload
```

Output lands in `out/<episode>/`.

---

## Make an Episode

```bash
npm run new -- my-episode --title "My Episode" --format reel
$EDITOR episodes/my-episode/episode.ts
npm run check -- my-episode
```

Or start from a complete, ready-to-render preset:

```bash
npm run new -- my-launch --preset launch-30s        # 30s vertical
npm run new -- my-log --preset build-log-45s        # 45s vertical
npm run new -- my-explainer --preset explainer-90s  # 90s wide
```

---

## Voiceover Providers

The engine supports three ways to attach narration to `voice.segments[]`:

1. **Google AI Studio API (Gemini TTS)** — set `GEMINI_API_KEY` in `.env` and `provider: 'aistudio'` (or `--provider aistudio`):
   ```bash
   npm run vo -- --provider aistudio --list   # list all 30 built-in Gemini voices
   npm run vo -- engine-intro                 # synthesize + convert PCM -> MP3 + align
   ```
2. **Google AI Studio Web / Custom Audio** — drop `<segmentId>.wav` or `.mp3` files in a folder and import:
   ```bash
   npm run vo:import -- <episode> <directory>
   ```
3. **ElevenLabs** — set `ELEVENLABS_API_KEY` + `ELEVENLABS_VOICE_ID` in `.env` for character-level word timestamps, SFX packs, and music beds (`npm run vo -- <episode>`).

---

## The 29-Shot Vocabulary

`npm run shots` lists every shot; `npm run shots -- <id>` prints its props and a scene skeleton.

| Category | Shots |
|---|---|
| **Interactive / Keynote** | `spotlight-card`, `interactive-spec`, `scrub-compare`, `pipeline-converge`, `theme-sweep`, `launch-finale` |
| **Type** | `title-card`, `list-stack`, `quote-beat`, `word-cycle`, `big-statement` |
| **Data** | `stat-slam`, `bar-chart`, `counter`, `vs-meter` |
| **Layout** | `compare-split`, `process-flow`, `grid-map`, `timeline-bar`, `diagram` |
| **Footage** | `footage-fill`, `footage-frame`, `footage-strip`, `silhouette-scene` |
| **Brand** | `brand-open`, `brand-sting`, `mascot`, `subscribe-cta`, `end-card` |

Every shot adapts automatically across formats and themes. Run `npm run gallery` to render all of them in sequence.

**126 motion recipe cards** (`library/shotcraft/`, Apache-2.0) serve as reference patterns to adapt into `src/shots/`.

---

## Formats, Themes & Mascot

| Format | Size | Best For |
|---|---|---|
| `reel` | 1080×1920 | TikTok, Reels, YouTube Shorts |
| `wide` | 1920×1080 | YouTube, web hero, presentations |
| `square` | 1080×1080 | Feed posts, carousels |
| `portrait` | 1080×1350 | Instagram feed |

| Theme | Look |
|---|---|
| `noir` | Charcoal `#141414` ground, bone type, gold `#f2a41f` accent |
| `paper` | Warm editorial light `#f2eee6`, ink type, bronze accent |
| `signal` | Terminal dark, muted lime accent, scanlines |
| `lampor` | Deep night silhouette palette with amber glow |
| `whiteboard` | Hand-lettered paper canvas with ink sketch & marker accents |

**Noir Mascot** (`src/components/Mascot.tsx`) ships with **20 pixel-art poses** (`wave`, `point`, `thinking`, `thumbs-up`, `victory`, etc.) in `pixel`, `silhouette`, and `ink` variants. Preview all 20 with `npm run mascot:sheet`.

---

## CLI Commands

| Command | Does |
|---|---|
| `npm run doctor` | Check Node, ffmpeg/ffprobe, fonts, audio pack, and API credentials |
| `npm run new -- <id> [--preset <id>]` | Scaffold a new episode |
| `npm run sync` | Link footage, load VO alignments, regenerate `src/generated/episodes.ts` |
| `npm run check -- <id>` | Validate schema, timing, transition overlaps, VO fit, and media |
| `npm run typecheck` | TypeScript check (`tsc --noEmit`) |
| `npm run shots` | List shot catalog or inspect one shot's Zod schema |
| `npm run vo -- <id> [--provider ...]` | Synthesize narration via Gemini TTS or ElevenLabs |
| `npm run vo:import -- <id> <dir>` | Import external `.wav`/`.mp3` narration segments |
| `npm run still -- <id> --still 1.4,5.4` | Render still PNG frames at target timestamps |
| `npm run render -- <id> --version v1` | Render full video + `-14 LUFS` loudness normalization |
| `npm run master -- <id> --version v1` | Export delivery master, crops, poster JPG, and `delivery.json` |
| `npm run publish -- <id> --dry-run` | Preview Zernio multi-platform post payload |
| `npm run studio` | Open Remotion Studio |

---

## Community, Roadmap & Contributions

If you're building automated video pipelines, Remotion motion systems, or AI-voiced explainers:

- **Star the repo** if you want to follow upcoming shots, presets, and templates.
- **Join [GitHub Discussions](https://github.com/SofyanEkaFebriyanto/noirstudio-content-engine/discussions)** to share episodes you built, request new motion shots, or discuss Gemini TTS / Remotion workflows.
- **Contribute**: Read [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`CHANGELOG.md`](CHANGELOG.md), or open a [Bug Report](.github/ISSUE_TEMPLATE/bug_report.yml) / [Feature Request](.github/ISSUE_TEMPLATE/feature_request.yml).

---

## License & Credits

Released under the [MIT License](LICENSE).

- [Remotion](https://remotion.dev) — programmatic React video rendering (review Remotion's commercial license terms for teams).
- [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) — vendored motion recipe library under Apache-2.0 (`library/shotcraft/LICENSE`).
- [Google AI Studio (Gemini TTS)](https://aistudio.google.com) & [ElevenLabs](https://elevenlabs.io) — speech synthesis, SFX, and music.
- [Zernio](https://zernio.com) — single-request multi-platform social publishing.
- Fonts: Instrument Serif, Space Grotesk, JetBrains Mono, Caveat (SIL OFL, vendored in `public/fonts/`).
## Security

Please report vulnerabilities privately — see [SECURITY.md](SECURITY.md).
