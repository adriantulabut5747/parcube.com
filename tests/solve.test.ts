import { describe, it, expect } from 'vitest';
import { Cube } from '../src/lib/cube/model';
import { solve, scramble } from '../src/lib/cube/solve';

describe('solver bridge', () => {
  it('solves 3x3 after slices and rotations', async () => {
    const algs = ["M U x", "E' S2 R z' U", "y R U R' U' M2 E S'"];
    for (let i = 0; i < 6; i++) algs.push(await scramble(3) + " M' x");
    for (const a of algs) {
      const c = new Cube(3).apply(a);
      const r = await solve(c);
      c.apply(r.rotation).apply(r.moves);
      expect(c.isSolved(), a).toBe(true);
      expect(r.moves.split(' ').length).toBeLessThanOrEqual(22);
    }
  }, 120000);
  it('solves 2x2', async () => {
    for (let i = 0; i < 5; i++) {
      const c = new Cube(2).apply((await scramble(2)) + ' x y2');
      const r = await solve(c);
      c.apply(r.rotation).apply(r.moves);
      expect(c.isSolved()).toBe(true);
    }
  }, 60000);
});
