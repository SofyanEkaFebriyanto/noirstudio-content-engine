# Meet Noir

Episode `mascot-intro`.

## Files
- `episode.ts` — the film spec (scenes, VO, cues, publish metadata)
- `media.json` — optional: map a media id to a file outside `footage/source/`
- `preset.json` — the preset this was scaffolded from, if any

## Workflow
```bash
npm run check -- mascot-intro             # validate the spec
npm run still -- mascot-intro --still 1,4 # fast visual check
npm run render -- mascot-intro --version v1
```
