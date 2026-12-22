// Holding a cube: the 24 rotations and the one that brings it home. No cubing.js here, so it stays light.
import { Cube, layout, NORMALS, type FaceName } from './model';

export const EDGES = ['UF', 'UR', 'UB', 'UL', 'DF', 'DR', 'DB', 'DL', 'FR', 'FL', 'BR', 'BL'];
export const CORNERS = ['URF', 'UBR', 'ULB', 'UFL', 'DFR', 'DLF', 'DBL', 'DRB'];
export const FC = 'URFDLB';

/** The 24 ways to hold a cube, as rotation algs. */
export const ROTATIONS: string[] = (() => {
  const tops = ['', 'x', 'x2', "x'", 'z', "z'"];
  const out: string[] = [];
  for (const t of tops) for (const y of ['', 'y', 'y2', "y'"]) out.push(`${t} ${y}`.trim());
  return out;
})();

export function stickerIndex(n: number, facets: string, which: number) {
  const L = layout(n);
  const cub = [0, 0, 0];
  for (const f of facets) {
    const nr = NORMALS[f as FaceName];
    for (let i = 0; i < 3; i++) cub[i] += nr[i] * (n - 1);
  }
  const nr = NORMALS[facets[which] as FaceName];
  return L.keyToIndex.get(`${cub[0] + nr[0]},${cub[1] + nr[1]},${cub[2] + nr[2]}|${nr[0]},${nr[1]},${nr[2]}`)!;
}

/** Rotation that brings a 3x3's centres home (or a 2x2's DLB corner home). */
export function homeRotation(c: Cube): string {
  for (const r of ROTATIONS) {
    const t = c.clone().apply(r);
    if (c.n === 3) {
      let ok = true;
      for (let f = 0; f < 6; f++) if (t.colors[f * 9 + 4] !== f) { ok = false; break; }
      if (ok) return r;
    } else if (c.n === 2) {
      const cols = [0, 1, 2].map((i) => FC[t.colors[stickerIndex(2, 'DBL', i)]]).join('');
      if (cols === 'DBL') return r;
    }
  }
  throw new Error('cube cannot be held straight');
}

