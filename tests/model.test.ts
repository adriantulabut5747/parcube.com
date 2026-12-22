import { describe, it, expect } from 'vitest';
import { Cube, invertAlg, parseAlg, moveToString } from '../src/lib/cube/model';
import { cube3x3x3 } from 'cubing/puzzles';
import { experimentalSolve3x3x3IgnoringCenters } from 'cubing/search';
import { randomScrambleForEvent } from 'cubing/scramble';

describe('cube model', () => {
  it('sexy move has order 6', () => {
    const c = new Cube(3);
    for (let i = 0; i < 6; i++) c.apply("R U R' U'");
    expect(c.isSolved()).toBe(true);
    const d = new Cube(3).apply("R U R' U'");
    expect(d.isSolved()).toBe(false);
  });
  it('R U has order 105', () => {
    const c = new Cube(3);
    let k = 0;
    do { c.apply('R U'); k++; } while (!c.isSolved() && k < 200);
    expect(k).toBe(105);
  });
  it('alg then its inverse is solved, any size', () => {
    for (const n of [2, 3, 4, 5, 6, 7]) {
      const alg = "R U2 Fw' 3Rw D' x M2 B y' 2L' S E'";
      const c = new Cube(n).apply(alg).apply(invertAlg(alg));
      expect(c.isSolved()).toBe(true);
    }
  });
  it('round-trips notation', () => {
    const s = "R U' F2 Rw 3Uw' 2R 2-3L M' x2 y'";
    expect(parseAlg(s).map(moveToString).join(' ')).toBe(s);
  });
  it('agrees with the cubing.js solver on random cubes and on slices and rotations', async () => {
    const kp = await cube3x3x3.kpuzzle();
    const algs: string[] = ["M U x"];
    for (let i = 0; i < 4; i++) algs.push((await randomScrambleForEvent('333')).toString());
    for (const s of algs) {
      const sol = (await experimentalSolve3x3x3IgnoringCenters(kp.defaultPattern().applyAlg(s))).toString();
      const c = new Cube(3).apply(s).apply(sol);
      expect(c.isSolved(), `${s} / ${sol}`).toBe(true);
    }
  }, 60000);
  it('big cube scrambles from cubing.js parse', async () => {
    for (const ev of ['444', '555', '666', '777']) {
      const s = (await randomScrambleForEvent(ev)).toString();
      const c = new Cube(Number(ev[0])).apply(s);
      expect(c.isSolved()).toBe(false);
      c.apply(invertAlg(s));
      expect(c.isSolved()).toBe(true);
    }
  }, 60000);
});
