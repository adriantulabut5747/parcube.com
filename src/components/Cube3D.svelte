<script lang="ts">
  import { onMount } from 'svelte';
  import { CubeView, webglAvailable } from '../lib/cube/view3d';
  import { Cube, type Move } from '../lib/cube/model';
  import { settings, reducedMotion } from '../lib/settings.svelte';
  import { click } from '../lib/sound';
  import Net from './Net.svelte';
  import { iso } from '../lib/cube/art';

  let {
    n = 3,
    cube = undefined,
    turnable = true,
    spinnable = true,
    idle = false,
    sound = true,
    colorMap = undefined,
    greyed = null,
    tilt = undefined,
    label = 'A 3D cube',
    onUserMove = undefined,
    onView = undefined,
    onFallback = undefined,
  }: {
    n?: number;
    cube?: Cube;
    turnable?: boolean;
    spinnable?: boolean;
    idle?: boolean;
    sound?: boolean;
    colorMap?: number[];
    greyed?: Set<number> | null;
    tilt?: [number, number];
    label?: string;
    onUserMove?: (m: Move) => void;
    onView?: (v: CubeView) => void;
    onFallback?: () => void;
  } = $props();

  let canvas = $state<HTMLCanvasElement>();
  let view = $state<CubeView | null>(null);
  let fallback = $state(false);
  let fallbackCube = $state<Cube | null>(null);
  // Without WebGL, a cube that only shows itself is drawn as a still 3D picture; one you would turn shows its net.
  const isoPolys = $derived(fallbackCube && !turnable ? iso(fallbackCube, settings.colors, { cx: 100, cy: 104, s: 64, shadeSides: true, colorMap, greyed }) : null);

  onMount(() => {
    if (!webglAvailable()) { fallback = true; fallbackCube = cube ?? new Cube(n); onFallback?.(); return; }
    try {
      const v = new CubeView(canvas!, {
        n, colors: [...settings.colors], finish: settings.finish, lite: settings.lite, letters: settings.letters,
        turnable, spinnable, idle, colorMap, greyed, tilt, lessMotion: reducedMotion(),
      }, cube);
      v.onUserMove = (m) => onUserMove?.(m);
      v.onTurn = () => { if (sound) click(); };
      view = v;
      onView?.(v);
    } catch {
      fallback = true;
      fallbackCube = cube ?? new Cube(n);
      onFallback?.();
    }
    return () => view?.dispose();
  });

  $effect(() => {
    const colors = [...settings.colors];
    const o = { finish: settings.finish, letters: settings.letters, lite: settings.lite, colors, lessMotion: reducedMotion() };
    view?.setOptions(o);
  });
  $effect(() => { view?.setOptions({ greyed, colorMap }); });
  $effect(() => { if (view && n !== view.cube.n) view.setOptions({ n }); });
</script>

<div class="cube3d" role="img" aria-label={label}>
  {#if fallback && fallbackCube}
    {#if isoPolys}
      <div class="fb"><svg class="iso" class:float={idle} viewBox="30 28 140 152" aria-hidden="true">
        {#each isoPolys as p}<polygon points={p.pts} fill={p.fill} stroke={p.fill} stroke-width="1" stroke-linejoin="round" />{/each}
      </svg></div>
    {:else}
      <div class="fb"><Net cube={fallbackCube} /></div>
    {/if}
  {:else}
    <canvas bind:this={canvas} class:still={!turnable && !spinnable}></canvas>
  {/if}
</div>

<style>
  .cube3d { position: relative; width: 100%; height: 100%; }
  canvas { display: block; width: 100%; height: 100%; touch-action: none; cursor: grab; outline: none; }
  canvas:active { cursor: grabbing; }
  canvas.still { touch-action: auto; cursor: default; }
  .fb { display: flex; align-items: center; justify-content: center; height: 100%; padding: 16px; }
  .iso { width: min(100%, 420px); height: auto; max-height: 100%; filter: drop-shadow(0 30px 40px rgba(0, 0, 0, 0.35)); }
  .float { animation: float 6s ease-in-out infinite; }
  @keyframes float { 0%, 100% { transform: translateY(0) rotate(-2deg); } 50% { transform: translateY(-12px) rotate(2deg); } }
  @media (prefers-reduced-motion: reduce) { .float { animation: none; } }
</style>
