// Flat drawings of a cube for case pictures, built from the model.
import { Cube, layout } from './model';

export const GREY = '#55534e';

export interface Poly { pts: string; fill: string; }

const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgb(${Math.round((n >> 16) * k)},${Math.round(((n >> 8) & 255) * k)},${Math.round((n & 255) * k)})`;
};

/** Isometric view of U, F and R. */
export function iso(cube: Cube, palette: string[], opts: { cx: number; cy: number; s: number; greyed?: Set<number> | null; colorMap?: number[]; shadeSides?: boolean }): Poly[] {
  const { cx, cy, s, greyed, colorMap } = opts;
  const n = cube.n;
  const P = (x: number, y: number, z: number) => `${(cx + (x - z) * 0.866 * s).toFixed(1)},${(cy + (x + z) * 0.5 * s - y * s).toFixed(1)}`;
  // faces: index in URFDLB, origin corner, column vector, row vector (unit cube 0..1), shade
  const faces = [
    { f: 0, o: [0, 1, 0], a: [1, 0, 0], b: [0, 0, 1], sh: 1 },
    { f: 2, o: [0, 1, 1], a: [1, 0, 0], b: [0, -1, 0], sh: 0.82 },
    { f: 1, o: [1, 1, 1], a: [0, 0, -1], b: [0, -1, 0], sh: 0.66 },
  ];
  const out: Poly[] = [];
  const m = 0.07;
  const body = '#141311';
  for (const F of faces) {
    const pt = (u: number, v: number) => P(F.o[0] + F.a[0] * u + F.b[0] * v, F.o[1] + F.a[1] * u + F.b[1] * v, F.o[2] + F.a[2] * u + F.b[2] * v);
    out.push({ pts: [pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)].join(' '), fill: body });
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const slot = F.f * n * n + r * n + c;
      const col = cube.colors[slot];
      let hex = palette[colorMap ? colorMap[col] : col];
      if (greyed && greyed.has(cube.ids[slot])) hex = GREY;
      const u0 = (c + m) / n, u1 = (c + 1 - m) / n, v0 = (r + m) / n, v1 = (r + 1 - m) / n;
      out.push({ pts: [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)].join(' '), fill: opts.shadeSides === false ? hex : shade(hex, F.sh) });
    }
  }
  return out;
}

export interface TopCell { x: number; y: number; w: number; h: number; fill: string; }
export interface Arrow { x1: number; y1: number; x2: number; y2: number; }

/** Top view of a 3x3's last layer: the U face with the side stickers around it. */
export function topView(cube: Cube, palette: string[], opts: { mode: 'oll' | 'pll'; colorMap?: number[]; cell?: number }) {
  const n = 3, c = opts.cell ?? 20, side = c * 0.42, gap = 2;
  const cells: TopCell[] = [];
  const top = 0;
  const colorOf = (slot: number) => {
    const col = cube.colors[slot];
    if (opts.mode === 'oll') return col === top ? palette[opts.colorMap ? opts.colorMap[top] : top] : GREY;
    return palette[opts.colorMap ? opts.colorMap[col] : col];
  };
  const o = side + gap; // offset of the U face
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) cells.push({ x: o + k * c, y: o + r * c, w: c - gap, h: c - gap, fill: colorOf(r * n + k) });
  const per = n * n;
  for (let k = 0; k < n; k++) {
    // back strip: B row 0, col reversed
    cells.push({ x: o + k * c, y: 0, w: c - gap, h: side - gap / 2, fill: colorOf(5 * per + (n - 1 - k)) });
    // front strip: F row 0
    cells.push({ x: o + k * c, y: o + n * c, w: c - gap, h: side - gap / 2, fill: colorOf(2 * per + k) });
    // left strip: L row 0, col = z from back to front
    cells.push({ x: 0, y: o + k * c, w: side - gap / 2, h: c - gap, fill: colorOf(4 * per + k) });
    // right strip: R row 0, col reversed
    cells.push({ x: o + n * c, y: o + k * c, w: side - gap / 2, h: c - gap, fill: colorOf(1 * per + (n - 1 - k)) });
  }
  const arrows: Arrow[] = [];
  if (opts.mode === 'pll') {
    const centre = (slot: number) => { const r = Math.floor(slot / n), k = slot % n; return [o + k * c + (c - gap) / 2, o + r * c + (c - gap) / 2]; };
    for (let i = 0; i < per; i++) {
      if (i === 4) continue;
      const h = cube.ids[i];
      if (h !== i && h < per) {
        const [x1, y1] = centre(i), [x2, y2] = centre(h);
        arrows.push({ x1, y1, x2, y2 });
      }
    }
  }
  return { cells, arrows, size: o * 2 + n * c - gap };
}

/** Home sticker ids outside the first two layers' pair and the bottom: used to grey the top for F2L. */
export function greyTopExcept(keepPieces: number[][]): Set<number> {
  const L = layout(3);
  const keep = new Set<string>(keepPieces.map((p) => p.join(',')));
  const s = new Set<number>();
  for (const st of L.stickers) if (st.cubie[1] === 2 && !keep.has(st.cubie.join(','))) s.add(st.index);
  return s;
}
