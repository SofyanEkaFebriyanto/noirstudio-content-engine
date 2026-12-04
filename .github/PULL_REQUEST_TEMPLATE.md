## Summary

<!-- What does this PR add or fix? -->

## Type of Change

- [ ] New shot (`schemas.ts`, `catalog.ts`, `*-shots.tsx`, `defs.ts`, `Gallery.tsx`)
- [ ] Engine / CLI pipeline
- [ ] Episode / Preset / Theme
- [ ] Documentation

## Verification

- [ ] `npm run typecheck` passes
- [ ] `npm run sync && npm run check` passes
- [ ] Preview stills inspected (`npm run still -- <episode> --still ...`)
- [ ] Deterministic (no `Math.random()`, `Date.now()`, or `new Date()` inside shots)
