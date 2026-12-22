// "Teach me this solve": solves a 3x3 with the beginner method, step by step,
// so a cuber can follow along with their own cube.
import { Cube, layout, parseAlg, rawPerm, toRaw, moveToString, type Move } from './model';
import { homeRotation, ROTATIONS } from './orient';

export type StageKey = 'hold' | 'cross' | 'corners' | 'middle' | 'ycross' | 'yedges' | 'cplace' | 'ctwist';
export interface Stage { key: StageKey; moves: string; chunks: string[] }

const L = layout(3);
const N = 54;

function permOf(alg: string): Int16Array {
  const out = new Int16Array(N);
  for (let i = 0; i < N; i++) out[i] = i;
  for (const m of parseAlg(alg)) {
    const d = rawPerm(3, toRaw(3, m));
    for (let i = 0; i < N; i++) out[i] = d[out[i]];
  }
  return out;
}

// cubies, as lists of sticker indices
const cubies = new Map<string, number[]>();
for (const s of L.stickers) {
  const k = s.cubie.join(',');
  if (!cubies.has(k)) cubies.set(k, []);
  cubies.get(k)!.push(s.index);
}
const pieceList = [...cubies.values()].filter((p) => p.length > 1);

interface Target { track: number; home: number; anyTwist?: number[] }

/** For a piece whose home cubie is given, find where its sticker of colour `col` sits now. */
function locate(c: Cube, homeCubie: number[], col: number): Target {
  const centre = (f: number) => c.colors[f * 9 + 4];
  const want = homeCubie.map((i) => centre(L.stickers[i].faceIndex)).sort().join(',');
  const homeSticker = homeCubie.find((i) => centre(L.stickers[i].faceIndex) === col)!;
  for (const p of pieceList) {
    if (p.length !== homeCubie.length) continue;
    if (p.map((i) => c.colors[i]).sort().join(',') !== want) continue;
    const track = p.find((i) => c.colors[i] === col)!;
    return { track, home: homeSticker, anyTwist: homeCubie };
  }
  throw new Error('piece not found');
}

const faceOf = (i: number) => L.stickers[i].face;
const onLayer = (p: number[], axis: number, v: number) => L.stickers[p[0]].cubie[axis] === v;
const isEdge = (p: number[]) => p.length === 2;
const isCorner = (p: number[]) => p.length === 3;

type Goal = (pos: number[]) => boolean;

/** Breadth-first search over a small set of moves or algorithms, following only a few stickers. */
function search(start: number[], macros: { alg: string; perm: Int16Array }[], goal: Goal, maxDepth: number): string[] {
  if (goal(start)) return [];
  let frontier: { pos: number[]; path: number[] }[] = [{ pos: start, path: [] }];
  const seen = new Set<string>([start.join(',')]);
  for (let d = 0; d < maxDepth; d++) {
    const next: typeof frontier = [];
    for (const node of frontier) {
      for (let m = 0; m < macros.length; m++) {
        const perm = macros[m].perm;
        const pos = node.pos.map((p) => perm[p]);
        const k = pos.join(',');
        if (seen.has(k)) continue;
        seen.add(k);
        const path = [...node.path, m];
        if (goal(pos)) return path.map((i) => macros[i].alg);
        next.push({ pos, path });
      }
    }
    frontier = next;
  }
  throw new Error('no answer found');
}

const mk = (algs: string[]) => algs.map((alg) => ({ alg, perm: permOf(alg) }));
const FACE_MOVES = mk(['U', "U'", 'U2', 'D', "D'", 'D2', 'R', "R'", 'R2', 'L', "L'", 'L2', 'F', "F'", 'F2', 'B', "B'", 'B2']);
const AUF = ['U', "U'", 'U2'];
const CORNER_MACROS = mk([...AUF, "R U R' U'", "B U B' U'", "L U L' U'", "F U F' U'"]);
const MIDDLE_MACROS = mk([
  ...AUF,
  "U R U' R' U' F' U F", "U' L' U L U F U' F'",
  "U B U' B' U' R' U R", "U' F' U F U R U' R'",
  "U L U' L' U' B' U B", "U' R' U R U B U' B'",
  "U F U' F' U' L' U L", "U' B' U B U L U' L'",
]);
const YCROSS_MACROS = mk([...AUF, "F R U R' U' F'"]);
const YEDGE_MACROS = mk([...AUF, "R U R' U R U2 R' U", "B U B' U B U2 B' U", "L U L' U L U2 L' U", "F U F' U F U2 F' U"]);
const CPLACE_MACROS = mk(["U R U' L' U R' U' L", "U B U' F' U B' U' F", "U L U' R' U L' U' R", "U F U' B' U F' U' B"]);

/** Merge neighbouring turns of the same face (U U -> U2, R R' -> nothing). */
export function simplify(alg: string): string {
  const out: Move[] = [];
  for (const m of parseAlg(alg)) {
    const last = out[out.length - 1];
    if (last && last.family === m.family && last.from === m.from && last.to === m.to) {
      const q = ((last.amount === 2 ? 2 : last.amount === 1 ? 1 : 3) + (m.amount === 2 ? 2 : m.amount === 1 ? 1 : 3)) % 4;
      out.pop();
      if (q) out.push({ ...m, amount: q === 2 ? 2 : q === 1 ? 1 : -1 });
    } else out.push(m);
  }
  return out.map(moveToString).join(' ');
}

export function beginnerSolve(input: Cube): Stage[] {
  if (input.n !== 3) throw new Error('3x3 only');
  const rawHold = `${homeRotation(input)} z2`.trim();
  const target = new Cube(3).apply(rawHold);
  const hold = ROTATIONS.find((r) => new Cube(3).apply(r).equals(target)) ?? rawHold;
  const c = input.clone().apply(hold);
  const stages: Stage[] = [{ key: 'hold', moves: hold, chunks: hold ? [hold] : [] }];
  const centre = (f: number) => c.colors[f * 9 + 4];
  const white = centre(3), yellow = centre(0);

  const dEdges = pieceList.filter((p) => isEdge(p) && onLayer(p, 1, -2));
  const dCorners = pieceList.filter((p) => isCorner(p) && onLayer(p, 1, -2));
  const midEdges = pieceList.filter((p) => isEdge(p) && onLayer(p, 1, 0));
  const uEdges = pieceList.filter((p) => isEdge(p) && onLayer(p, 1, 2));
  const uCorners = pieceList.filter((p) => isCorner(p) && onLayer(p, 1, 2));

  const run = (key: StageKey, algs: string[]) => {
    const chunks: string[] = [];
    let pending = '';
    for (const a of algs) {
      if (/^U['2]?$/.test(a)) { pending = `${pending} ${a}`; continue; }
      const merged = simplify(`${pending} ${a}`);
      pending = '';
      if (merged) chunks.push(merged);
    }
    const tail = simplify(pending);
    if (tail) chunks.push(tail);
    if (key === 'cross' && chunks.length) chunks.splice(0, chunks.length, simplify(chunks.join(' ')));
    const moves = chunks.join(' ');
    c.apply(moves);
    stages.push({ key, moves, chunks });
  };
  const exact = (ts: Target[]): Goal => (pos) => ts.every((t, i) => pos[i] === t.home);

  // 1. white cross, found by a full search
  const cross = dEdges.map((p) => locate(c, p, white));
  run('cross', search(cross.map((t) => t.track), FACE_MOVES, exact(cross), 9));

  // 2. first-layer corners, one at a time
  const fixed = () => dEdges.map((p) => locate(c, p, white));
  let done: Target[] = fixed();
  const cornerAlgs: string[] = [];
  for (const p of dCorners) {
    const t = locate(c, p, white);
    const all = [...done, t];
    const path = search(all.map((x) => x.track), CORNER_MACROS, exact(all), 9);
    c.apply(path.join(' ')); cornerAlgs.push(...path);
    done = [...done.map((x) => ({ ...x, track: x.home })), { ...t, track: t.home }];
  }
  c.apply(parseAlg(cornerAlgs.join(' ')).length ? invert(cornerAlgs.join(' ')) : '');
  run('corners', cornerAlgs);

  // 3. middle-layer edges
  done = [...dEdges, ...dCorners].map((p) => locate(c, p, c.colors[p.find((i) => faceOf(i) === 'D')!]));
  const midAlgs: string[] = [];
  for (const p of midEdges) {
    const col = centre(L.stickers[p.find((i) => faceOf(i) === 'F' || faceOf(i) === 'B')!].faceIndex);
    const t = locate(c, p, col);
    const all = [...done, t];
    const path = search(all.map((x) => x.track), MIDDLE_MACROS, exact(all), 6);
    c.apply(path.join(' ')); midAlgs.push(...path);
    done = [...done.map((x) => ({ ...x, track: x.home })), { ...t, track: t.home }];
  }
  c.apply(midAlgs.length ? invert(midAlgs.join(' ')) : '');
  run('middle', midAlgs);

  // F2L stickers to keep in place from now on
  const f2l = [...dEdges, ...dCorners, ...midEdges].map((p) => ({ track: p[0], home: p[0] }));

  // 4. yellow cross: the yellow sticker of each top edge on top
  const ye = uEdges.map((p) => locate(c, p, yellow));
  const allY = [...f2l, ...ye];
  run('ycross', search(allY.map((t) => t.track), YCROSS_MACROS, (pos) =>
    pos.every((x, i) => i < f2l.length ? x === f2l[i].home : faceOf(x) === 'U'), 6));

  // 5. top edges matched to their centres
  const ye2 = uEdges.map((p) => locate(c, p, yellow));
  const allE = [...f2l, ...ye2];
  run('yedges', search(allE.map((t) => t.track), YEDGE_MACROS, exact(allE), 5));

  // 6. top corners into their places, any twist
  const edgesDone = [...f2l, ...uEdges.map((p) => ({ track: p[0], home: p[0] }))];
  const yc = uCorners.map((p) => locate(c, p, yellow));
  const allC = [...edgesDone, ...yc];
  run('cplace', search(allC.map((t) => t.track), CPLACE_MACROS, (pos) =>
    pos.every((x, i) => i < edgesDone.length ? x === edgesDone[i].home : yc[i - edgesDone.length].anyTwist!.includes(x)), 4));

  // 7. twist the top corners: R' D' R D at the front-right corner, then U to the next
  const twist: string[] = [];
  const ufr = L.keyToIndex.get('2,3,2|0,1,0')!;
  for (let k = 0; k < 4; k++) {
    let guard = 0;
    while (c.colors[ufr] !== yellow && guard++ < 3) { c.apply("R' D' R D R' D' R D"); twist.push("R' D' R D R' D' R D"); }
    c.apply('U'); twist.push('U');
  }
  c.apply(invert(twist.join(' ')));
  run('ctwist', twist);
  if (!c.isSolved()) {
    for (const a of AUF) if (c.clone().apply(a).isSolved()) { run('ctwist', [a]); break; }
  }
  // fold a trailing alignment into the last stage
  const last = stages[stages.length - 1], prev = stages[stages.length - 2];
  if (last.key === prev.key) { prev.chunks.push(...last.chunks); prev.moves = prev.chunks.join(' '); stages.pop(); }
  return stages.filter((s) => s.key === 'hold' || s.moves.length);
}

function invert(alg: string) {
  return parseAlg(alg).reverse().map((m) => ({ ...m, amount: m.amount === 2 ? 2 : -m.amount }) as Move).map(moveToString).join(' ');
}
