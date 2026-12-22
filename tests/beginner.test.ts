import { it, expect } from 'vitest';
import { Cube } from '../src/lib/cube/model';
import { scramble } from '../src/lib/cube/solve';
import { beginnerSolve } from '../src/lib/cube/beginner';

it('beginner method solves random cubes, any way they are held', async () => {
  for (let i = 0; i < 25; i++) {
    const s = (await scramble(3)) + (i % 3 === 0 ? " x y'" : i % 3 === 1 ? ' M E' : '');
    const c = new Cube(3).apply(s);
    const t0 = performance.now();
    const stages = beginnerSolve(c);
    const ms = performance.now() - t0;
    for (const st of stages) c.apply(st.moves);
    expect(c.isSolved(), s).toBe(true);
    expect(ms).toBeLessThan(4000); // generous so a busy CI machine does not fail it
    if (i === 0) console.log(stages.map((x) => `${x.key}: ${x.chunks.join(' | ')}`).join('\n'), ms.toFixed(0) + 'ms');
  }
}, 120000);
