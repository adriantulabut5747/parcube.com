<script lang="ts">
  // A 3D cube that plays one algorithm from its case, with play, pause and replay.
  // Wrap it in {#key} when the alg changes.
  import Cube3D from './Cube3D.svelte';
  import Icon from './Icon.svelte';
  import { t } from '../lib/i18n';
  import { parseAlg, moveToString, type Cube } from '../lib/cube/model';
  import type { CubeView } from '../lib/cube/view3d';

  let {
    start,
    alg,
    colorMap = undefined,
    greyed = null,
    autoplay = true,
    label = 'Algorithm on a 3D cube',
    speed = 420,
  }: { start: () => Cube; alg: string; colorMap?: number[]; greyed?: Set<number> | null; autoplay?: boolean; label?: string; speed?: number } = $props();

  let view: CubeView | null = null;
  let playing = $state(false);
  let at = $state(-1); // index of the move on the cube now
  let run = 0;
  const moves = $derived(alg ? parseAlg(alg).map(moveToString) : []);

  function reset() {
    run++;
    view?.stop();
    view?.setCube(start());
    view?.resetView();
    playing = false;
    at = -1;
  }

  async function play() {
    if (!view || !moves.length) return;
    if (at >= moves.length - 1) reset();
    const id = ++run;
    playing = true;
    for (let i = at + 1; i < moves.length; i++) {
      if (id !== run) return;
      at = i;
      await view.play(moves[i], speed);
      if (id !== run) return;
    }
    playing = false;
  }

  function pause() {
    run++;
    playing = false;
  }

  function onView(v: CubeView) {
    view = v;
    v.setCube(start());
    if (autoplay && moves.length) setTimeout(() => void play(), 650);
  }

</script>

<div class="player">
  <div class="stage">
    <Cube3D {label} cube={start()} turnable={false} {colorMap} {greyed} {onView} sound={true} />
  </div>
  {#if moves.length}
    <div class="moves mono" aria-hidden="true">
      {#each moves as m, i}<span class:done={i < at} class:cur={i === at}>{m}</span>{/each}
    </div>
    <div class="ctrl">
      {#if playing}
        <button class="btn ghost small" type="button" onclick={pause}><Icon name="pause" size={16} />{t('learn.pause')}</button>
      {:else}
        <button class="btn solid small" type="button" onclick={() => void play()}><Icon name="playTri" size={16} fill />{at >= moves.length - 1 ? t('learn.replay') : t('learn.play')}</button>
      {/if}
      <button class="btn ghost small" type="button" onclick={reset} aria-label={t('lobby.reset')}><Icon name="reset" size={16} /></button>
    </div>
  {/if}
</div>

<style>
  .player { display: flex; flex-direction: column; align-items: center; gap: 12px; width: 100%; }
  .stage { width: 100%; aspect-ratio: 1 / 1; max-width: 420px; max-height: 46dvh; }
  .moves { display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 8px; font-size: 17px; min-height: 26px; padding: 0 12px; }
  .moves span { color: var(--muted); transition: color var(--fast); }
  .moves .done { color: var(--ink); }
  .moves .cur { color: var(--accent); font-weight: 500; }
  .ctrl { display: flex; gap: 8px; }
</style>
