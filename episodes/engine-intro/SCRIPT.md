# engine-intro — AI Studio VO Script

## Option 1: Direct API (`npm run vo`)

1. Put your key in `.env`:
   ```bash
   GEMINI_API_KEY=...
   ```
2. Synthesize narration via Google AI Studio (Gemini TTS), sync, check, and render:
   ```bash
   npm run vo -- engine-intro
   npm run sync
   npm run check -- engine-intro
   npm run still -- engine-intro --still 3,12,24
   npm run render -- engine-intro --version v1
   ```

## Option 2: Manual AI Studio Web (`npm run vo:import`)

Generate each line below in Google AI Studio (Text-to-Speech / Audio) and save the files into a folder (e.g. `~/Downloads/vo-engine-intro/`) using the exact filenames:

| File | Scene | Text |
|---|---|---|
| `vo-promise.wav` (or `.mp3`) | `promise` | `This entire video was built from a single TypeScript file. No timeline scrubbing.` |
| `vo-problem.wav` (or `.mp3`) | `problem` | `Hand editing does not scale. Change one sentence, and you have to re-cut every platform.` |
| `vo-show.wav` (or `.mp3`) | `show` | `Here, the film is data. Write the spec, drop in your voiceover, and the engine handles captions, timing, and mastering.` |
| `vo-different.wav` (or `.mp3`) | `different` | `Instead of another dashboard, everything lives in the repo. Fix the spec, re-render, and ship.` |
| `vo-close.wav` (or `.mp3`) | `close` | `Start with one episode. Follow Noir Studio for the build.` |

Then import and render:

```bash
npm run vo:import -- engine-intro ~/Downloads/vo-engine-intro
npm run sync
npm run check -- engine-intro
npm run still -- engine-intro --still 3,12,24
npm run render -- engine-intro --version v1
```
