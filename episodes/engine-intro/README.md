# One File, Every Frame

Episode `engine-intro`.

## Files
- `episode.ts` — the film spec (scenes, VO, cues, publish metadata)
- `media.json` — optional: map a media id to a file outside `footage/source/`
- `preset.json` — the preset this was scaffolded from, if any

## Workflow
```bash
npm run check -- engine-intro             # validate the spec
npm run still -- engine-intro --still 1,4 # fast visual check
npm run render -- engine-intro --version v1
```
