<script lang="ts">
  import Icon from '../components/Icon.svelte';
  import CaseArt from '../components/CaseArt.svelte';
  import { t, type Key } from '../lib/i18n';
  import { href } from '../lib/router.svelte';
  import { settings } from '../lib/settings.svelte';
  import { LESSONS } from '../lib/lessons';
  import { SETS, type SetKey } from '../lib/algs';
  import { SET_ORDER, learnedCount, lessonSeen, artKind, lkey } from '../lib/learn/progress';

  const L = (x: { en: string; fil: string }) => (settings.lang === 'fil' ? x.fil : x.en);

  type PathItem = { name: string; done: number; total: number; to: string; unit: string };
  const path = $derived<PathItem[]>([
    ...LESSONS.map((l) => ({ name: L(l.title), done: lessonSeen(l.id), total: l.steps.length, to: `learn/lesson/${l.id}`, unit: 'steps' })),
    ...SET_ORDER.map((s) => ({ name: t(`learn.set.${s}` as Key), done: learnedCount(s), total: SETS[s].length, to: `learn/${s}`, unit: 'cases' })),
  ]);
  const next = $derived(path.find((p) => p.done < p.total));

  let tab = $state<SetKey>('pll');
  const preview = $derived(SETS[tab].slice(0, 6));
  const beginner = LESSONS.find((l) => l.id === 'beginner')!;
</script>

<div class="page learn">
  <header>
    <h1>{t('learn.title')}</h1>
    <p class="muted lead">{t('learn.lead')}</p>
  </header>

  <section class="card pathcard">
    <div class="ph"><span>{t('learn.path')}</span>{#if next}<a class="accent small" href={href(next.to)}>{t('learn.nextUp', { name: next.name })}</a>{:else}<span class="accent small">{t('learn.allDone')}</span>{/if}</div>
    {#each path as p}
      {@const pct = p.total ? (p.done / p.total) * 100 : 0}
      <a class="pi" href={href(p.to)}>
        <span class="mark" class:full={p.done === p.total} class:part={p.done > 0 && p.done < p.total}>
          {#if p.done === p.total}<Icon name="check" size={14} stroke={2.4} />{:else}{Math.round(pct)}{/if}
        </span>
        <span class="pn"><span class="name">{p.name}</span><span class="bar"><span style="width: {pct}%"></span></span></span>
        <span class="cnt muted mono">{p.done}/{p.total}</span>
        <Icon name="chevron" size={16} />
      </a>
    {/each}
  </section>

  <div class="tabs" role="tablist" aria-label={t('learn.algorithms')}>
    {#each SET_ORDER.slice().reverse() as s}
      <button role="tab" aria-selected={tab === s} class="chip" class:on={tab === s} type="button" onclick={() => (tab = s)}>{t(`learn.set.${s}` as Key)}</button>
    {/each}
  </div>

  <section class="cases">
    {#each preview as c (tab + c.id)}
      {@const learned = !!settings.learned[lkey(tab, c.id)]}
      <a class="case card" class:learned href={href(`learn/${tab}/${c.id}`)}>
        <span class="art"><CaseArt alg={c.alg} kind={artKind(tab, c.group)} size={64} /></span>
        <span class="ci">
          <span class="ct"><span class="cn">{c.name}</span>{#if learned}<span class="tag accent"><Icon name="check" size={13} stroke={2.4} />{t('learned')}</span>{/if}</span>
          <span class="mono alg">{c.alg}</span>
        </span>
      </a>
    {/each}
    <a class="btn ghost small all" href={href(`learn/${tab}`)}>{t('learn.seeAll', { n: SETS[tab].length })}<Icon name="chevron" size={16} /></a>
  </section>

  <section class="cream">
    <p class="cm">{t('learn.tutorial', { n: beginner.steps.length })}</p>
    <p class="cl">{t('learn.firstSolve')}</p>
    <div class="cb">
      <a class="btn small dark" href={href('learn/lesson/beginner')}>{lessonSeen('beginner') ? t('learn.continue') : t('learn.start')}</a>
      <a class="btn small ghostdark" href={href('play')}>{t('learn.practise')}</a>
    </div>
  </section>
</div>

<style>
  .learn { display: flex; flex-direction: column; gap: 18px; padding-bottom: 120px; }
  h1 { font-size: 44px; }
  .lead { margin-top: 8px; font-size: 15px; }
  .pathcard { padding: 18px; border-radius: 28px; }
  .ph { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-size: 15px; margin-bottom: 4px; }
  .small { font-size: 13px; }
  .pi { display: flex; align-items: center; gap: 12px; min-height: 56px; border-top: 1px solid var(--line); color: var(--ink); }
  .pi :global(svg:last-child) { color: var(--muted); flex: none; }
  .mark { width: 28px; height: 28px; flex: none; border-radius: 999px; display: flex; align-items: center; justify-content: center; font-size: 10px; font-family: var(--mono); background: var(--wash); color: var(--muted); }
  .mark.part { background: color-mix(in srgb, var(--accent) 18%, transparent); color: var(--accent); }
  .mark.full { background: var(--accent); color: var(--accent-ink); }
  .pn { flex: 1; min-width: 0; }
  .name { display: block; font-size: 15px; }
  .bar { display: block; height: 4px; margin-top: 6px; border-radius: 999px; background: var(--line); overflow: hidden; }
  .bar span { display: block; height: 100%; background: var(--accent); border-radius: 999px; transition: width var(--slow) var(--ease); }
  .cnt { font-size: 12px; width: 44px; text-align: right; }
  .tabs { display: flex; gap: 6px; flex-wrap: wrap; }
  .cases { display: grid; grid-template-columns: 1fr; gap: 10px; }
  .case { display: flex; gap: 14px; align-items: center; padding: 14px; border-radius: 24px; transition: transform var(--mid) var(--spring), border-color var(--fast); }
  .case:hover { transform: translateY(-2px); border-color: var(--line-strong); }
  .case.learned { border-color: color-mix(in srgb, var(--accent) 45%, transparent); }
  .art { flex: none; width: 64px; height: 64px; display: flex; align-items: center; justify-content: center; }
  .ci { flex: 1; min-width: 0; }
  .ct { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
  .cn { font-size: 18px; letter-spacing: -0.02em; }
  .tag { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; }
  .alg { display: block; margin-top: 4px; font-size: 13px; line-height: 1.45; color: var(--accent); }
  .all { justify-self: start; margin-top: 4px; }
  .cream { padding: 24px 22px; border-radius: 40px 40px 24px 24px; background: #f2f0eb; color: #0a0a0a; }
  .cm { font-size: 13px; color: #6b675f; }
  .cl { margin-top: 4px; font-size: 24px; letter-spacing: -0.03em; line-height: 1.1; font-family: var(--serif); }
  .cb { margin-top: 16px; display: flex; gap: 8px; flex-wrap: wrap; }
  .dark { background: #0a0a0a; color: #f2f0eb; border-color: transparent; }
  .dark:hover { background: #2a2a2a; }
  .ghostdark { background: transparent; color: #0a0a0a; border-color: #0a0a0a33; }
  .ghostdark:hover { background: #0a0a0a10; }
  @media (min-width: 700px) {
    .cases { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .all { grid-column: 1 / -1; }
  }
  @media (min-width: 900px) {
    .learn { display: grid; grid-template-columns: 380px 1fr; column-gap: 32px; row-gap: 18px; align-items: start; }
    header { grid-column: 1 / -1; }
    h1 { font-size: var(--t-h2); }
    .pathcard { grid-column: 1; grid-row: 2 / span 2; }
    .cream { grid-column: 1; grid-row: 4; }
    .tabs { grid-column: 2; grid-row: 2; }
    .cases { grid-column: 2; grid-row: 3 / span 2; }
  }
</style>
