<script lang="ts">
  import { onMount } from 'svelte';
  import { CubeView, webglAvailable } from '../lib/cube/view3d';
  import { Cube, type Move } from '../lib/cube/model';
  import { settings, reducedMotion } from '../lib/settings.svelte';
  import { click } from '../lib/sound';
  import Net from './Net.svelte';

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
  } = $props();

  let canvas = $state<HTMLCanvasElement>();
  let view = $state<CubeView | null>(null);
  let fallback = $state(false);
  let fallbackCube = $state<Cube | null>(null);

  onMount(() => {
    if (!webglAvailable()) { fallback = true; fallbackCube = cube ?? new Cube(n); return; }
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
    <div class="fb"><Net cube={fallbackCube} /></div>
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
</style>
