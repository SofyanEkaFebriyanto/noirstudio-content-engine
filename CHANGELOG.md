# Changelog

All notable changes to **Noir Studio Content Engine** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.2.0] - 2026-12-04

### Added
- **6 interactive keynote shots** in `src/shots/interactive-shots.tsx` adapted from `library/shotcraft/` motion recipes:
  - `spotlight-card` — volumetric tungsten spotlight, 2.5D card perspective, perimeter scan stroke, and mascot pose.
  - `interactive-spec` — live TypeScript spec editor with animated pointer typing, `Render` click feedback, and live theme preview wipe.
  - `scrub-compare` — 5:1 whip-and-sweep Before (manual multi-track NLE) vs After (one spec) split comparison.
  - `pipeline-converge` — four cubic-Bezier input streams (including a live deterministic `VOICE AI` waveform) merging into the central `NOIR ENGINE` hub.
  - `theme-sweep` — interactive toggle click driving a 15-degree diagonal Paper-to-Noir theme transformation across the full viewport.
  - `launch-finale` — crane-camera outro with perimeter feature cards flying in from four directions, stage spotlight, deterministic gold dust motes, mascot `victory` pose, and CTA lockup.
- **Native Google AI Studio (Gemini TTS) API support**:
  - Added `script/lib/aistudio.ts` calling `gemini-2.5-flash-preview-tts` (`generateContent` with `responseModalities: ["AUDIO"]`), supporting all 30 official Gemini voices and `stylePrompt` overrides.
  - Added `pcmToMp3()` and `bufferToMp3()` in `script/lib/audio-tools.ts`, `hasAiStudio()` in `script/lib/env.ts`, and `Google AI Studio` diagnostics in `script/doctor.ts`.
  - Extended `script/vo.ts` with `--provider aistudio|elevenlabs` and `--list`.
- **Flagship demo episode**: `episodes/engine-intro/` voiced with Gemini TTS (`Charon`) and rendered showcase artifacts in `docs/assets/`.
- **Open-source community files**: `LICENSE` (MIT), `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `CHANGELOG.md`, and `.github/` issue & PR templates.

### Changed
- **Kinetic captions (`src/components/Captions.tsx`)**: active spoken word now highlights in the theme's accent color (`theme.colors.accent`) on a higher-contrast elevated pill.
- **Episode schema (`src/engine/spec.ts`)**: `voice.provider` now accepts `'elevenlabs' | 'aistudio'` with optional `stylePrompt`.

### Fixed
- Fixed `npm run still -- <episode> --still <times>` argument collision caused by a duplicate `--still` flag in `package.json`, and added positional timestamp support in `script/render.ts`.
- Fixed `parseRichText()` in `src/engine/captions.ts` so trailing punctuation outside `*word*.` keeps accent styling.

## [0.1.0] - 2026-11-29

### Added
- Core Remotion composition engine (`Film.tsx`, `resolveTimeline`, `Theme`, `Captions`, `AudioLayer`, `VoiceLayer`).
- 23 initial shots across type, data, layout, footage, narrative, and brand categories.
- Pixel-art **Noir** mascot system (`src/mascot/`, `src/components/Mascot.tsx`) with 20 poses and `pixel` / `silhouette` / `ink` variants.
- Long-form chaptered templates (`horror-lampor` and `explainer-purba`) plus `npm run vo:import` for manually recorded / AI Studio web audio.
- Vendored `video-shotcraft` motion recipe library (`library/shotcraft/`), episode presets (`launch-30s`, `build-log-45s`, `explainer-90s`), loudness mastering (`npm run master`), and Zernio publishing (`npm run publish`).
