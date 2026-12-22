<script lang="ts">
  // A flat net of the cube: U on top, L F R B across, D below.
  import type { Cube } from '../lib/cube/model';
  import { settings } from '../lib/settings.svelte';
  let { cube, size = 14, gap = 1.5, colorMap = undefined }: { cube: Cube; size?: number; gap?: number; colorMap?: number[] } = $props();
  // face index in URFDLB, and its place on the net (column, row) in face units
  const PLACE: [number, number, number][] = [[0, 1, 0], [1, 2, 1], [2, 1, 1], [3, 1, 2], [4, 0, 1], [5, 3, 1]];
  const n = $derived(cube.n);
  const cell = $derived(size * (3 / Math.max(3, n)));
  const faceW = $derived(cell * n + gap * 2);
  const rects = $derived.by(() => {
    const out: { x: number; y: number; c: string }[] = [];
    for (const [f, fx, fy] of PLACE) {
      const rows = cube.face(f);
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        const col = rows[r][c];
        out.push({ x: fx * faceW + c * cell, y: fy * faceW + r * cell, c: settings.colors[colorMap ? colorMap[col] : col] });
      }
    }
    return out;
  });
</script>

<svg width={faceW * 4} height={faceW * 3} viewBox="0 0 {faceW * 4} {faceW * 3}" aria-hidden="true" class="net">
  {#each rects as r}
    <rect x={r.x + gap / 2} y={r.y + gap / 2} width={cell - gap} height={cell - gap} rx={Math.max(1, cell * 0.18)} fill={r.c} />
  {/each}
</svg>

<style>.net { display: block; max-width: 100%; height: auto; }</style>
