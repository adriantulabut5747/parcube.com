// Helpers that look at a 3x3 held white down, yellow up (standard home colours, U on top).
import { Cube, layout, invertAlg } from './model';
import { homeRotation } from './orient';

/** Apply an alg and turn the cube back so its centres sit home. */
export function applyHome(c: Cube, alg: string): Cube {
  c.apply(alg);
  const r = homeRotation(c);
  if (r) c.apply(r);
  return c;
}

/** The state a case alg solves: its inverse applied to a solved cube. */
export function caseState(alg: string): Cube {
  return applyHome(new Cube(3), invertAlg(alg));
}

/** Sticker slots that are not in the top layer. */
export const LOWER = layout(3).stickers.filter((s) => s.cubie[1] < 2).map((s) => s.index);
/** Sticker slots in the top layer. */
export const TOP = layout(3).stickers.filter((s) => s.cubie[1] === 2).map((s) => s.index);
/** Slots of the front-right pair: the DFR corner and the FR edge. */
export const FR_PAIR = layout(3).stickers
  .filter((s) => s.cubie[0] === 2 && s.cubie[2] === 2 && s.cubie[1] <= 0)
  .map((s) => s.index);
