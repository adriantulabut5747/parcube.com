import { describe, it, expect } from 'vitest';
import { Cube } from '../src/lib/cube/model';
import { caseState, LOWER, TOP, FR_PAIR } from '../src/lib/cube/llcase';
import { PLL, OLL, F2L, TWO_LOOK } from '../src/lib/algs';

const AUF = ['', 'U', 'U2', "U'"];
const Y = ['', 'y', 'y2', "y'"];
const YI = ['', "y'", 'y2', 'y'];

function lowerSolved(c: Cube, except: number[] = []) {
  const skip = new Set(except);
  return LOWER.every((i) => skip.has(i) || c.ids[i] === i);
}

/** Smallest key over pre/post top turns and whole-cube y conjugation. */
function canon(alg: string, keyOf: (c: Cube) => string) {
  const s = caseState(alg);
  let best = '';
  for (let k = 0; k < 4; k++) for (const a of AUF) for (const b of AUF) {
    const pre = new Cube(3); if (`${Y[k]} ${a}`.trim()) pre.apply(`${Y[k]} ${a}`);
    const post = new Cube(3); if (`${b} ${YI[k]}`.trim()) post.apply(`${b} ${YI[k]}`);
    const key = keyOf(compose(compose(pre, s), post));
    if (!best || key < best) best = key;
  }
  return best;
}

/** State reached by doing a's moves and then b's moves. */
function compose(a: Cube, b: Cube): Cube {
  const out = new Cube(3);
  // b.ids[slot] = home sticker that b moves into slot; a's sticker at that home slot follows it
  for (let i = 0; i < b.ids.length; i++) { out.ids[i] = a.ids[b.ids[i]]; out.colors[i] = a.colors[b.ids[i]]; }
  return out;
}

const orientKey = (c: Cube) => TOP.map((i) => (c.colors[i] === 0 ? '1' : '0')).join('');
const permKey = (c: Cube) => Array.from(c.ids).join(',');

describe('PLL', () => {
  it('has 21 cases that keep F2L and the top colour', () => {
    expect(PLL.length).toBe(21);
    for (const p of PLL) {
      const s = caseState(p.alg);
      expect(lowerSolved(s), p.name).toBe(true);
      for (let i = 0; i < 9; i++) expect(s.colors[i], p.name).toBe(0);
      expect(s.isSolved(), p.name).toBe(false);
    }
  });
  it('are 21 different cases', () => {
    expect(new Set(PLL.map((p) => canon(p.alg, permKey))).size).toBe(21);
  });
});

describe('OLL', () => {
  it('has 57 cases that keep F2L', () => {
    expect(OLL.length).toBe(57);
    for (const o of OLL) expect(lowerSolved(caseState(o.alg)), o.name).toBe(true);
  });
  it('are 57 different patterns, none already oriented', () => {
    const keys = OLL.map((o) => canon(o.alg, orientKey));
    for (const k of keys) expect(k).not.toBe('1'.repeat(9) + '0'.repeat(12));
    expect(new Set(keys).size).toBe(57);
  });
});

describe('F2L', () => {
  it('has 41 cases that only touch the front-right pair and the top', () => {
    expect(F2L.length).toBe(41);
    for (const f of F2L) {
      const s = caseState(f.alg);
      expect(lowerSolved(s, FR_PAIR), f.name).toBe(true);
      expect(FR_PAIR.every((i) => s.ids[i] === i), f.name).toBe(false);
    }
  });
  it('are 41 different cases', () => {
    // where the pair's two pieces sit, ignoring the rest of the top layer
    const pairKey = (c: Cube) => FR_PAIR.map((h) => c.ids.indexOf(h)).join(',');
    const keys = F2L.map((f) => {
      let best = '';
      for (const a of AUF) {
        const t = compose(caseState(f.alg), a ? new Cube(3).apply(a) : new Cube(3));
        const k = pairKey(t);
        if (!best || k < best) best = k;
      }
      return best;
    });
    expect(new Set(keys).size).toBe(41);
  });
});

describe('two-look last layer', () => {
  it('keeps F2L', () => {
    for (const t of TWO_LOOK) expect(lowerSolved(caseState(t.alg)), t.name).toBe(true);
  });
});
