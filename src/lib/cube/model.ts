// A sticker-level model of any NxN cube.
// Coordinates are doubled so every cubie centre is an integer:
// a cubie centre sits at one of -(N-1), -(N-3), ..., N-1 on each axis,
// and a sticker sits one unit outside its cubie, along the face normal.
// x points right, y up, z towards the viewer (the front face).

export type Vec3 = [number, number, number];
export type FaceName = 'U' | 'R' | 'F' | 'D' | 'L' | 'B';
export const FACES: FaceName[] = ['U', 'R', 'F', 'D', 'L', 'B'];

/** Unit normal of each face. */
export const NORMALS: Record<FaceName, Vec3> = {
  U: [0, 1, 0], R: [1, 0, 0], F: [0, 0, 1], D: [0, -1, 0], L: [-1, 0, 0], B: [0, 0, -1],
};

/** Each face's columns and rows as seen from outside, for the flat net. */
const FRAMES: Record<FaceName, { col: Vec3; row: Vec3 }> = {
  U: { col: [1, 0, 0], row: [0, 0, 1] },
  F: { col: [1, 0, 0], row: [0, -1, 0] },
  R: { col: [0, 0, -1], row: [0, -1, 0] },
  B: { col: [-1, 0, 0], row: [0, -1, 0] },
  L: { col: [0, 0, 1], row: [0, -1, 0] },
  D: { col: [1, 0, 0], row: [0, 0, -1] },
};

export interface Sticker {
  index: number;
  face: FaceName;
  faceIndex: number; // 0..5 in FACES order
  row: number;
  col: number;
  pos: Vec3; // sticker position (doubled coords)
  normal: Vec3;
  cubie: Vec3; // centre of the cubie it belongs to
}

export interface Layout {
  n: number;
  stickers: Sticker[];
  keyToIndex: Map<string, number>;
}

const layouts = new Map<number, Layout>();
const key = (p: Vec3, nrm: Vec3) => `${p[0]},${p[1]},${p[2]}|${nrm[0]},${nrm[1]},${nrm[2]}`;
const add = (a: Vec3, b: Vec3, k = 1): Vec3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export function layout(n: number): Layout {
  const cached = layouts.get(n);
  if (cached) return cached;
  const stickers: Sticker[] = [];
  const keyToIndex = new Map<string, number>();
  FACES.forEach((face, faceIndex) => {
    const nrm = NORMALS[face];
    const { col, row } = FRAMES[face];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        // cubie centre: face layer on the normal axis, then row and column offsets
        let cubie: Vec3 = [nrm[0] * (n - 1), nrm[1] * (n - 1), nrm[2] * (n - 1)];
        cubie = add(cubie, col, -(n - 1) + 2 * c);
        cubie = add(cubie, row, -(n - 1) + 2 * r);
        const pos = add(cubie, nrm);
        const index = stickers.length;
        stickers.push({ index, face, faceIndex, row: r, col: c, pos, normal: nrm, cubie });
        keyToIndex.set(key(pos, nrm), index);
      }
    }
  });
  const l = { n, stickers, keyToIndex };
  layouts.set(n, l);
  return l;
}

/** Rotate an integer vector a quarter turn (dir = +1 counter-clockwise, -1 clockwise) about axis 0/1/2. */
export function rot(v: Vec3, axis: number, dir: number): Vec3 {
  const [x, y, z] = v;
  if (axis === 0) return [x, -dir * z, dir * y];
  if (axis === 1) return [dir * z, y, -dir * x];
  return [-dir * y, dir * x, z];
}

/** A move in its plainest form: quarter turns (1..3) counter-clockwise about +axis, on a set of layer coordinates. */
export interface RawMove {
  axis: number;
  layers: number[]; // cubie coordinates along the axis
  quarters: number; // 1, 2 or 3 counter-clockwise quarter turns about +axis
}

const permCache = new Map<string, Int16Array>();

/** Permutation for a raw move: dest[i] is where the sticker in slot i goes. */
export function rawPerm(n: number, m: RawMove): Int16Array {
  const ck = `${n}:${m.axis}:${m.layers.join(',')}:${m.quarters}`;
  const hit = permCache.get(ck);
  if (hit) return hit;
  const { stickers, keyToIndex } = layout(n);
  const dest = new Int16Array(stickers.length);
  const set = new Set(m.layers);
  for (const s of stickers) {
    if (!set.has(s.cubie[m.axis])) { dest[s.index] = s.index; continue; }
    let p = s.pos, nr = s.normal;
    for (let q = 0; q < m.quarters; q++) { p = rot(p, m.axis, 1); nr = rot(nr, m.axis, 1); }
    const d = keyToIndex.get(key(p, nr));
    if (d === undefined) throw new Error('bad move geometry');
    dest[s.index] = d;
  }
  permCache.set(ck, dest);
  return dest;
}

// ---------- notation ----------

const FACE_AXIS: Record<string, { axis: number; sign: number }> = {
  R: { axis: 0, sign: 1 }, L: { axis: 0, sign: -1 },
  U: { axis: 1, sign: 1 }, D: { axis: 1, sign: -1 },
  F: { axis: 2, sign: 1 }, B: { axis: 2, sign: -1 },
};

/** One parsed move token, kept in readable form. */
export interface Move {
  /** Face letter (R, U...), slice (M, E, S) or rotation (x, y, z). */
  family: string;
  /** Outer layer index (1 = the face itself), for face moves. */
  from: number;
  /** Inner layer index; from..to are turned together. */
  to: number;
  /** +1 clockwise, -1 anticlockwise, 2 half turn. */
  amount: 1 | -1 | 2;
}

const TOKEN = /^(\d+)?(?:-(\d+))?([RLUDFBrludfbMESxyz])(w)?(2|3)?('?)(2)?$/;

export function parseMove(tok: string): Move {
  const m = TOKEN.exec(tok.trim());
  if (!m) throw new Error(`Unknown move: ${tok}`);
  const [, a, b, letter, w, num, prime, num2] = m;
  let amount: 1 | -1 | 2 = 1;
  const count = Number(num || num2 || 1);
  if (count === 2) amount = 2;
  else if (count === 3) amount = -1;
  if (prime && amount !== 2) amount = (amount === 1 ? -1 : 1) as 1 | -1;
  let family = letter;
  let from = 1, to = 1;
  if (/[rludfb]/.test(letter)) { family = letter.toUpperCase(); to = 2; if (a) to = Number(a); }
  else if (/[RLUDFB]/.test(letter)) {
    if (w) { to = a ? Number(a) : 2; }
    else if (a && b) { from = Number(a); to = Number(b); }
    else if (a) { from = to = Number(a); }
  }
  return { family, from, to, amount };
}

export function parseAlg(alg: string): Move[] {
  return alg
    .replace(/[()\[\]]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map(parseMove);
}

export function moveToString(m: Move): string {
  const suffix = m.amount === 2 ? '2' : m.amount === -1 ? "'" : '';
  if (/[MESxyz]/.test(m.family)) return m.family + suffix;
  let prefix = '';
  if (m.from === 1 && m.to === 1) prefix = '';
  else if (m.from === 1 && m.to === 2) return `${m.family}w${suffix}`;
  else if (m.from === 1) return `${m.to}${m.family}w${suffix}`;
  else if (m.from === m.to) prefix = String(m.from);
  else prefix = `${m.from}-${m.to}`;
  return prefix + m.family + suffix;
}

export function invertMove(m: Move): Move {
  return { ...m, amount: m.amount === 2 ? 2 : ((-m.amount) as 1 | -1) };
}

export function invertAlg(alg: string): string {
  return parseAlg(alg).reverse().map(invertMove).map(moveToString).join(' ');
}

/** Turn a readable move into a raw rotation for a cube of size n. */
export function toRaw(n: number, m: Move): RawMove {
  const all: number[] = [];
  for (let c = -(n - 1); c <= n - 1; c += 2) all.push(c);
  let axis: number, sign: number, layers: number[];
  if (m.family === 'x' || m.family === 'y' || m.family === 'z') {
    axis = 'xyz'.indexOf(m.family); sign = 1; layers = all;
  } else if (m.family === 'M' || m.family === 'E' || m.family === 'S') {
    // M follows L, E follows D, S follows F; the middle layer(s) on any size
    axis = m.family === 'M' ? 0 : m.family === 'E' ? 1 : 2;
    sign = m.family === 'S' ? 1 : -1;
    layers = n % 2 === 1 ? [0] : all.filter((c) => Math.abs(c) < n - 1);
  } else {
    const fa = FACE_AXIS[m.family];
    axis = fa.axis; sign = fa.sign;
    const from = Math.max(1, m.from), to = Math.min(n, m.to);
    layers = [];
    for (let i = from; i <= to; i++) layers.push(sign * ((n - 1) - 2 * (i - 1)));
  }
  // clockwise looking at the face from outside = negative rotation about the face's outward axis
  const quartersCcw = m.amount === 2 ? 2 : m.amount === 1 ? (sign > 0 ? 3 : 1) : (sign > 0 ? 1 : 3);
  return { axis, layers, quarters: quartersCcw };
}

// ---------- state ----------

export class Cube {
  readonly n: number;
  /** Colour at each sticker slot: 0..5 = the face it belongs to when solved (U R F D L B). */
  colors: Uint8Array;
  /** Which home sticker sits in each slot, so pieces can be followed. */
  ids: Int16Array;

  constructor(n: number) {
    this.n = n;
    const { stickers } = layout(n);
    this.colors = new Uint8Array(stickers.length);
    this.ids = new Int16Array(stickers.length);
    for (const s of stickers) { this.colors[s.index] = s.faceIndex; this.ids[s.index] = s.index; }
  }

  clone(): Cube {
    const c = new Cube(this.n);
    c.colors.set(this.colors);
    c.ids.set(this.ids);
    return c;
  }

  reset() {
    const { stickers } = layout(this.n);
    for (const s of stickers) { this.colors[s.index] = s.faceIndex; this.ids[s.index] = s.index; }
  }

  applyRaw(m: RawMove) {
    const dest = rawPerm(this.n, m);
    const c = new Uint8Array(this.colors.length);
    const id = new Int16Array(this.ids.length);
    for (let i = 0; i < dest.length; i++) { c[dest[i]] = this.colors[i]; id[dest[i]] = this.ids[i]; }
    this.colors = c; this.ids = id;
  }

  apply(moves: string | Move | Move[]) {
    const list = typeof moves === 'string' ? parseAlg(moves) : Array.isArray(moves) ? moves : [moves];
    for (const m of list) this.applyRaw(toRaw(this.n, m));
    return this;
  }

  /** Solved when every face shows one colour (whatever way the cube is held). */
  isSolved(): boolean {
    const per = this.n * this.n;
    for (let f = 0; f < 6; f++) {
      const c0 = this.colors[f * per];
      for (let i = 1; i < per; i++) if (this.colors[f * per + i] !== c0) return false;
    }
    return true;
  }

  /** The face's stickers as rows of colour indices. */
  face(f: number): number[][] {
    const per = this.n * this.n, out: number[][] = [];
    for (let r = 0; r < this.n; r++) {
      const row: number[] = [];
      for (let c = 0; c < this.n; c++) row.push(this.colors[f * per + r * this.n + c]);
      out.push(row);
    }
    return out;
  }

  equals(o: Cube) {
    if (o.n !== this.n) return false;
    for (let i = 0; i < this.colors.length; i++) if (this.colors[i] !== o.colors[i]) return false;
    return true;
  }
}

export { dot };

/** The readable move for turning one layer: axis 0/1/2, layer coordinate, CCW quarters about +axis. */
export function fromRaw(n: number, axis: number, layer: number, quarters: number): Move {
  const q = ((quarters % 4) + 4) % 4;
  const pos = 'RUF'[axis], neg = 'LDB'[axis];
  let family: string, from: number, sign: number;
  if (n % 2 === 1 && layer === 0 && n >= 3) {
    family = 'MES'[axis]; from = 1; sign = axis === 2 ? 1 : -1;
  } else if (layer > 0) {
    family = pos; from = ((n - 1) - layer) / 2 + 1; sign = 1;
  } else {
    family = neg; from = ((n - 1) + layer) / 2 + 1; sign = -1;
  }
  // clockwise about the face (amount 1) is -sign quarter about +axis, i.e. q = 3 when sign > 0
  let amount: 1 | -1 | 2;
  if (q === 2) amount = 2;
  else if (q === 1) amount = sign > 0 ? -1 : 1;
  else amount = sign > 0 ? 1 : -1;
  return { family, from, to: from, amount };
}

/** Simplify a move list by merging neighbours on the same layer set. */
export function mergeMoves(list: Move[]): Move[] {
  const out: Move[] = [];
  const q = (m: Move) => (m.amount === 2 ? 2 : m.amount === 1 ? 1 : 3);
  for (const m of list) {
    const last = out[out.length - 1];
    if (last && last.family === m.family && last.from === m.from && last.to === m.to) {
      const s = (q(last) + q(m)) % 4;
      out.pop();
      if (s) out.push({ ...m, amount: s === 2 ? 2 : s === 1 ? 1 : -1 });
    } else out.push(m);
  }
  return out;
}
