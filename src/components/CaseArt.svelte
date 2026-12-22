<script lang="ts">
  import { caseState } from '../lib/cube/llcase';
  import { iso, topView, greyTopExcept } from '../lib/cube/art';
  import { settings } from '../lib/settings.svelte';

  let { alg, kind, size = 88 }: { alg: string; kind: 'oll' | 'pll' | 'f2l'; size?: number } = $props();
  const YELLOW_TOP = [3, 4, 2, 0, 1, 5];
  const state = $derived(caseState(alg));
  const top = $derived(kind === 'f2l' ? null : topView(state, settings.colors, { mode: kind as 'oll' | 'pll', colorMap: YELLOW_TOP }));
  const isoPolys = $derived(kind === 'f2l' ? iso(state, settings.colors, { cx: 60, cy: 64, s: 46, greyed: greyTopExcept([]), colorMap: YELLOW_TOP }) : []);
  const uid = Math.random().toString(36).slice(2, 8);
</script>

{#if top}
  <svg width={size} height={size} viewBox="-2 -2 {top.size + 4} {top.size + 4}" aria-hidden="true">
    <defs>
      <marker id="ah{uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto-start-reverse">
        <path d="M0 0L10 5L0 10z" fill="#1d1c1a" />
      </marker>
    </defs>
    {#each top.cells as c}<rect x={c.x} y={c.y} width={c.w} height={c.h} rx="3" fill={c.fill} />{/each}
    {#each top.arrows as a}
      <line x1={a.x1} y1={a.y1} x2={a.x1 + (a.x2 - a.x1) * 0.82} y2={a.y1 + (a.y2 - a.y1) * 0.82} stroke="#1d1c1a" stroke-width="2.4" stroke-linecap="round" marker-end="url(#ah{uid})" />
    {/each}
  </svg>
{:else}
  <svg width={size} height={size} viewBox="0 0 120 124" aria-hidden="true">
    {#each isoPolys as p}<polygon points={p.pts} fill={p.fill} stroke={p.fill} stroke-width="1.2" stroke-linejoin="round" />{/each}
  </svg>
{/if}
