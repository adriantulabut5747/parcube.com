import { it, expect } from 'vitest';
import { Cube, fromRaw, toRaw, moveToString, parseAlg, mergeMoves } from '../src/lib/cube/model';

it('fromRaw is the inverse of toRaw for single layers', () => {
  for (const n of [2, 3, 4, 5, 7]) {
    for (let axis = 0; axis < 3; axis++) for (let c = -(n - 1); c <= n - 1; c += 2) for (const q of [1, 2, 3]) {
      const m = fromRaw(n, axis, c, q);
      const b = new Cube(n).apply(m);
      const x = new Cube(n); x.applyRaw({ axis, layers: [c], quarters: q });
      expect(b.equals(x), `${n} ${axis} ${c} ${q} ${moveToString(m)}`).toBe(true);
      const r = toRaw(n, m);
      expect(r.axis).toBe(axis);
    }
  }
});

it('merges moves', () => {
  expect(mergeMoves(parseAlg("R R U U' F2 F2 L")).map(moveToString).join(' ')).toBe('R2 L');
});
