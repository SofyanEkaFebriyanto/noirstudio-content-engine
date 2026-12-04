# Contributing to Noir Studio Content Engine

Thanks for helping build Noir Studio Content Engine. Every contribution — new shots, motion recipes, themes, TTS/publishing adapters, presets, or sample episodes — is welcome.

## Local Setup

```bash
git clone https://github.com/SofyanEkaFebriyanto/noirstudio-content-engine.git
cd noirstudio-content-engine
npm install
cp .env.example .env
npm run doctor
npm run audio -- --tone-pack   # offline SFX & bed placeholders
npm run check
```

Optional API keys in `.env`:
- `GEMINI_API_KEY` — Google AI Studio (Gemini TTS) narration
- `ELEVENLABS_API_KEY` + `ELEVENLABS_VOICE_ID` — ElevenLabs narration & SFX pack
- `ZERNIO_API_KEY` — multi-platform social publishing

## Core Rules

1. **Determinism first.** Never use `Math.random()`, `Date.now()`, or `new Date()` inside a shot or component. Use `hash01`, `seededRandom`, or `noise1D` from `src/engine/math.ts`.
2. **An episode is data.** Put copy, timing, and cues in `episodes/<id>/episode.ts` — never hardcode content inside `src/`.
3. **Theme tokens only.** Read colors, typography, and spacing from `ctx.theme` (`typeScaleFor`, `safeArea`, `captionBand`) so every shot works in `reel`, `wide`, `square`, and `portrait`, across all themes.
4. **Never edit generated or vendored directories.** Do not edit `src/generated/` (run `npm run sync`) or `library/shotcraft/` (reference recipes only; adapt into `src/shots/`).

## Adding a New Shot

Shots follow a strict 4-file split so Node validation (`npm run check`) never has to bundle React/Remotion:

1. **`src/shots/schemas.ts`** — Pure Zod schema (no React/Remotion imports). Provide `.default()` on optional fields.
2. **`src/shots/catalog.ts`** — Metadata (`id`, `label`, `category`, `defaultDurationInFrames`, `schema`, `hints`).
3. **`src/shots/<category>-shots.tsx`** — Deterministic React component wrapped in `<Frame ctx={ctx}>` and `<SceneBody ctx={ctx}>`.
4. **`src/shots/defs.ts`** — Register the component against its catalog ID, plus add sample props to `SAMPLE_PROPS` in `src/Gallery.tsx`.

## Pull Request Checklist

Before opening a PR:

- [ ] `npm run typecheck` passes with 0 errors
- [ ] `npm run sync && npm run check` passes with 0 errors
- [ ] Rendered and visually inspected preview stills (`npm run still -- <episode> --still ...`) in both `reel` and `wide` if you modified a shot
- [ ] No secrets (`.env`, `publish.config.json`) included in the diff
