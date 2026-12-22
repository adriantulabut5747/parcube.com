<script lang="ts">
  import Icon from '../components/Icon.svelte';
  import Player from '../components/Player.svelte';
  import Cube3D from '../components/Cube3D.svelte';
  import { t } from '../lib/i18n';
  import { href, go } from '../lib/router.svelte';
  import { settings } from '../lib/settings.svelte';
  import { LESSONS } from '../lib/lessons';
  import { Cube } from '../lib/cube/model';
  import { caseState } from '../lib/cube/llcase';
  import { YELLOW_TOP, greyFor } from '../lib/learn/focus';
  import NotFound from './NotFound.svelte';

  let { id }: { id: string } = $props();
  const lesson = $derived(LESSONS.find((l) => l.id === id));
  const L = (x: { en: string; fil: string }) => (settings.lang === 'fil' ? x.fil : x.en);
  let i = $state(0);
  $effect.pre(() => {
    if (!lesson) return;
    const saved = settings.lessonStep[lesson.id] ?? 0;
    i = Math.min(Math.max(0, saved), lesson.steps.length - 1);
  });
  const step = $derived(lesson ? lesson.steps[i] : null);
  const total = $derived(lesson?.steps.length ?? 0);
  let dir = $state(1);

  function goTo(k: number) {
    if (!lesson) return;
    dir = k > i ? 1 : -1;
    i = Math.max(0, Math.min(total - 1, k));
    settings.lessonStep = { ...settings.lessonStep, [lesson.id]: i };
  }
  function keydown(e: KeyboardEvent) {
    const el = e.target as HTMLElement;
    if (el.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight') goTo(i + 1);
    if (e.key === 'ArrowLeft') goTo(i - 1);
  }
  const start = $derived.by(() => {
    const s = step;
    if (!s?.alg) return () => new Cube(3);
    const alg = s.alg;
    return s.fromSolved ? () => new Cube(3) : () => caseState(alg);
  });
</script>

<svelte:window onkeydown={keydown} />

{#if !lesson || !step}
  <NotFound />
{:else}
  <div class="page lesson">
    <a class="up muted" href={href('learn')}><Icon name="back" size={16} />{t('learn.title')}</a>
    <div class="top">
      <p class="muted small">{L(lesson.title)} · {t('learn.stepOf', { i: i + 1, n: total })}</p>
      <div class="dots" aria-hidden="true">
        {#each lesson.steps as _, k}<button type="button" tabindex="-1" class="d" class:on={k === i} class:past={k < i} onclick={() => goTo(k)} aria-label="Step {k + 1}"></button>{/each}
      </div>
    </div>

    <div class="body">
      <div class="cube card">
        {#key `${lesson.id}-${i}`}
          {#if step.alg}
            <Player start={start} alg={step.alg} colorMap={step.yellowTop ? YELLOW_TOP : undefined} greyed={greyFor(step.focus)} label="{L(step.title)} on a 3D cube" />
          {:else}
            <div class="still"><Cube3D n={3} idle={true} turnable={false} sound={false} colorMap={step.yellowTop ? YELLOW_TOP : undefined} label="A solved cube" /></div>
          {/if}
        {/key}
      </div>
      {#key i}
        <div class="text" style="--from: {dir * 18}px">
          <h1>{L(step.title)}</h1>
          <p class="lead">{L(step.body)}</p>
          {#if step.alg && !step.fromSolved}<p class="hint muted small">{t('learn.yellowUp')}</p>{/if}
        </div>
      {/key}
    </div>

    <nav class="nav">
      <button class="btn ghost" type="button" onclick={() => goTo(i - 1)} disabled={i === 0}><Icon name="back" size={18} />{t('learn.prev')}</button>
      {#if i < total - 1}
        <button class="btn solid" type="button" onclick={() => goTo(i + 1)}>{t('learn.next')}<span class="dot-arrow"><Icon name="arrow" size={16} stroke={2} /></span></button>
      {:else}
        <button class="btn solid" type="button" onclick={() => go(lesson.id === 'notation' ? 'learn/lesson/beginner' : lesson.id === 'beginner' ? 'play' : 'learn')}>{t('learn.done')}<span class="dot-arrow"><Icon name="check" size={16} stroke={2.2} /></span></button>
      {/if}
    </nav>
  </div>
{/if}

<style>
  .lesson { display: flex; flex-direction: column; gap: 12px; max-width: 980px; }
  .up { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; min-height: 40px; align-self: flex-start; }
  .up:hover { color: var(--ink); }
  .small { font-size: 13px; }
  .top { display: flex; flex-direction: column; gap: 10px; }
  .dots { display: flex; gap: 5px; }
  .d { flex: 1; height: 5px; border-radius: 999px; border: none; padding: 0; background: var(--line); cursor: pointer; transition: background var(--mid) var(--ease); }
  .d.past { background: color-mix(in srgb, var(--accent) 45%, transparent); }
  .d.on { background: var(--accent); }
  .body { display: flex; flex-direction: column; gap: 18px; }
  .cube { padding: 12px; border-radius: 28px; }
  .still { width: 100%; aspect-ratio: 1 / 1; max-height: 46dvh; margin: 0 auto; max-width: 420px; }
  .text { animation: slidein var(--slow) var(--ease) both; }
  @keyframes slidein { from { opacity: 0; transform: translateX(var(--from)); } to { opacity: 1; transform: none; } }
  h1 { font-size: 38px; }
  .lead { margin-top: 12px; font-size: 17px; line-height: 1.55; color: var(--ink); opacity: 0.86; max-width: 520px; }
  .hint { margin-top: 10px; }
  .nav { position: sticky; bottom: max(84px, calc(env(safe-area-inset-bottom) + 76px)); display: flex; justify-content: space-between; gap: 8px; padding-top: 8px; }
  @media (min-width: 900px) {
    .body { flex-direction: row; align-items: center; gap: 48px; }
    .cube { flex: 0 0 440px; }
    .text { flex: 1; }
    h1 { font-size: var(--t-h2); }
    .nav { position: static; margin-top: 12px; }
  }
  @media (prefers-reduced-motion: reduce) { .text { animation: none; } }
  :global([data-motion='less']) .text { animation: none; }
</style>
