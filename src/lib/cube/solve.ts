// Bridges the sticker model to cubing.js for scrambles and solving.
import type { Cube } from './model';
import { ROTATIONS, homeRotation, stickerIndex, EDGES, CORNERS, FC } from './orient';
export { ROTATIONS, homeRotation };

function cornerData(c: Cube) {
  const pieces: number[] = [], orientation: number[] = [];
  for (const s of CORNERS) {
    const cols = [0, 1, 2].map((i) => FC[c.colors[stickerIndex(c.n, s, i)]]);
    let found = -1, o = 0;
    CORNERS.forEach((e, k) => {
      for (let r = 0; r < 3; r++)
        if (cols[r] === e[0] && cols[(r + 1) % 3] === e[1] && cols[(r + 2) % 3] === e[2]) { found = k; o = r; }
    });
    if (found < 0) throw new Error('impossible corner');
    pieces.push(found); orientation.push(o);
  }
  return { pieces, orientation };
}

/** Pattern data for a 3x3 that is already held with its centres home. */
export function toPatternData(c: Cube) {
  const pieces: number[] = [], orientation: number[] = [];
  for (const s of EDGES) {
    const cols = [0, 1].map((i) => FC[c.colors[stickerIndex(3, s, i)]]);
    let found = -1, o = 0;
    EDGES.forEach((e, k) => {
      if (cols[0] === e[0] && cols[1] === e[1]) { found = k; o = 0; }
      if (cols[1] === e[0] && cols[0] === e[1]) { found = k; o = 1; }
    });
    if (found < 0) throw new Error('impossible edge');
    pieces.push(found); orientation.push(o);
  }
  return {
    EDGES: { pieces, orientation },
    CORNERS: cornerData(c),
    CENTERS: { pieces: [0, 1, 2, 3, 4, 5], orientation: [0, 0, 0, 0, 0, 0], orientationMod: [1, 1, 1, 1, 1, 1] },
  };
}

export interface SolveResult {
  /** Whole-cube turn to make first, so the answer lines up with how the cube is held. */
  rotation: string;
  /** The answer, in normal move letters. */
  moves: string;
}

/** Shortest-found answer for a 2x2 or 3x3. */
export async function solve(c: Cube): Promise<SolveResult> {
  if (c.isSolved()) return { rotation: '', moves: '' };
  const rotation = homeRotation(c);
  const held = c.clone().apply(rotation);
  if (c.n === 3) {
    const [{ cube3x3x3 }, { experimentalSolve3x3x3IgnoringCenters }, { KPattern }] = await Promise.all([
      import('cubing/puzzles'), import('cubing/search'), import('cubing/kpuzzle'),
    ]);
    const kp = await cube3x3x3.kpuzzle();
    const pattern = new KPattern(kp, toPatternData(held) as never);
    const alg = await experimentalSolve3x3x3IgnoringCenters(pattern);
    return { rotation, moves: alg.toString() };
  }
  if (c.n === 2) {
    const [{ cube2x2x2 }, { experimentalSolve2x2x2 }, { KPattern }] = await Promise.all([
      import('cubing/puzzles'), import('cubing/search'), import('cubing/kpuzzle'),
    ]);
    const kp = await cube2x2x2.kpuzzle();
    const pattern = new KPattern(kp, { CORNERS: cornerData(held) } as never);
    const alg = await experimentalSolve2x2x2(pattern);
    return { rotation, moves: alg.toString() };
  }
  throw new Error('solver works on 2x2 and 3x3');
}

const EVENTS: Record<number, string> = { 2: '222', 3: '333', 4: '444', 5: '555', 6: '666', 7: '777' };

/** Official random-state scramble (random-move for 6x6 and 7x7, as in competitions). */
export async function scramble(n: number): Promise<string> {
  const { randomScrambleForEvent } = await import('cubing/scramble');
  const alg = await randomScrambleForEvent(EVENTS[n] ?? '333');
  return alg.toString();
}
