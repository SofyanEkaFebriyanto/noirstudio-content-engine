/**
 * Motion presets. The reference videos are (near-)still: a held illustration
 * with the narration doing the moving. The `still` episode preset expresses
 * that; `default` keeps the studio's usual entrances.
 *
 * Shots ask for entrance progress through `enter()` instead of calling the
 * easings directly, so one flag quiets the whole film.
 */
import type { ShotContext } from './theme';
import { EASE, type EaseName } from './ease';
import { progress } from './math';

/** True when the episode runs the still preset. */
export const isStill = (ctx: ShotContext): boolean => ctx.motion === 'still';

/**
 * Entrance progress for a shot element. In the still preset the element is
 * simply there from frame 0 — no fade, no slide, no scale.
 */
export function enter(
  ctx: ShotContext,
  frame: number,
  start: number,
  len: number,
  ease: EaseName = 'out',
): number {
  if (ctx.motion === 'still') return 1;
  return EASE[ease](progress(frame, start, len));
}
