<script lang="ts">
  // A small line of recent solve times; lower is better, so faster solves sit higher.
  import { effective, type Solve } from '../lib/timer/stats';
  let { solves, height = 64, count = 50 }: { solves: Solve[]; height?: number; count?: number } = $props();
  const W = 320;
  const pts = $derived.by(() => {
    const xs = solves.slice(-count).map(effective);
    const ok = xs.filter(isFinite);
    if (ok.length < 2) return null;
    const lo = Math.min(...ok), hi = Math.max(...ok);
    const span = hi - lo || 1;
    const step = W / Math.max(1, xs.length - 1);
    const p = xs.map((v, i) => (isFinite(v) ? { x: i * step, y: 6 + ((v - lo) / span) * (height - 12), dnf: false } : { x: i * step, y: height - 3, dnf: true }));
    const line = p.filter((q) => !q.dnf).map((q, i) => `${i ? 'L' : 'M'}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(' ');
    const bi = xs.indexOf(lo);
    return { p, line, best: p[bi] };
  });
</script>

{#if pts}
  <svg class="spark" viewBox="-4 0 {W + 8} {height}" role="img" aria-label="Recent solve times">
    <path d={pts.line} fill="none" stroke="var(--muted)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
    {#each pts.p as q}{#if q.dnf}<circle cx={q.x} cy={q.y} r="2" fill="var(--danger)" />{/if}{/each}
    <circle cx={pts.best.x} cy={pts.best.y} r="4" fill="var(--accent)" />
  </svg>
{/if}

<style>
  .spark { display: block; width: 100%; height: auto; overflow: visible; }
</style>
