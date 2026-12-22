<script lang="ts">
  // parcube mark: a dark cube with one small orange corner.
  let { size = 28 }: { size?: number } = $props();
  const s = 46, cx = 60, cy = 64;
  const P = (x: number, y: number, z: number) => `${(cx + (x - z) * 0.866 * s).toFixed(1)},${(cy + (x + z) * 0.5 * s - y * s).toFixed(1)}`;
  type F = { o: number[]; a: number[]; b: number[]; sh: number };
  const faces: F[] = [
    { o: [0, 1, 0], a: [1, 0, 0], b: [0, 0, 1], sh: 1 },
    { o: [0, 1, 1], a: [1, 0, 0], b: [0, -1, 0], sh: 0.78 },
    { o: [1, 1, 1], a: [0, 0, -1], b: [0, -1, 0], sh: 0.62 },
  ];
  const polys: { pts: string; cls: string }[] = [];
  const m = 0.09;
  faces.forEach((f, fi) => {
    const pt = (u: number, v: number) => P(f.o[0] + f.a[0] * u + f.b[0] * v, f.o[1] + f.a[1] * u + f.b[1] * v, f.o[2] + f.a[2] * u + f.b[2] * v);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const u0 = (j + m) / 3, u1 = (j + 1 - m) / 3, v0 = (i + m) / 3, v1 = (i + 1 - m) / 3;
      // the corner sticker nearest the viewer on each face is orange
      const corner = (fi === 0 && i === 2 && j === 2) || (fi === 1 && i === 0 && j === 2) || (fi === 2 && i === 0 && j === 0);
      polys.push({ pts: [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)].join(' '), cls: corner ? `o${fi}` : `d${fi}` });
    }
  });
</script>

<svg width={size} height={size} viewBox="0 0 120 120" aria-hidden="true" class="mark">
  {#each polys as p}<polygon points={p.pts} class={p.cls} stroke-linejoin="round" stroke-width="3" />{/each}
</svg>

<style>
  .mark { display: block; flex: none; }
  .d0 { fill: #4a4844; stroke: #4a4844; }
  .d1 { fill: #37352f; stroke: #37352f; }
  .d2 { fill: #2a2925; stroke: #2a2925; }
  :global([data-theme='light']) .d0 { fill: #3b3a36; stroke: #3b3a36; }
  :global([data-theme='light']) .d1 { fill: #2a2925; stroke: #2a2925; }
  :global([data-theme='light']) .d2 { fill: #1d1c1a; stroke: #1d1c1a; }
  .o0 { fill: #ee9a70; stroke: #ee9a70; }
  .o1 { fill: #e5804e; stroke: #e5804e; }
  .o2 { fill: #c9622f; stroke: #c9622f; }
</style>
