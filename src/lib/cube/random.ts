// Quick random-move scrambles for the play cube (the timer uses official random-state scrambles).
import { fromRaw, type Move } from './model';

export const SCRAMBLE_LENGTH: Record<number, number> = { 2: 11, 3: 22, 4: 40, 5: 60, 6: 80, 7: 100 };

export function randomMoves(n: number, count = SCRAMBLE_LENGTH[n] ?? 25, rand = Math.random): Move[] {
  const layers: number[] = [];
  for (let c = -(n - 1); c <= n - 1; c += 2) layers.push(c);
  const out: Move[] = [];
  let lastAxis = -1, lastLayer = 99;
  while (out.length < count) {
    const axis = Math.floor(rand() * 3);
    // turn outer layers and inner layers, never the same layer twice in a row
    const pool = n <= 3 ? layers.filter((c) => c !== 0) : layers;
    const layer = pool[Math.floor(rand() * pool.length)];
    if (axis === lastAxis && layer === lastLayer) continue;
    if (axis === lastAxis && out.length >= 2 && rand() < 0.5) continue;
    const q = 1 + Math.floor(rand() * 3);
    out.push(fromRaw(n, axis, layer, q));
    lastAxis = axis; lastLayer = layer;
  }
  return out;
}
