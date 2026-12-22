<script lang="ts">
  import Icon from '../components/Icon.svelte';
  import CaseArt from '../components/CaseArt.svelte';
  import Player from '../components/Player.svelte';
  import { t, type Key } from '../lib/i18n';
  import { href, go } from '../lib/router.svelte';
  import { settings } from '../lib/settings.svelte';
  import { SETS, type SetKey } from '../lib/algs';
  import { caseState } from '../lib/cube/llcase';
  import { parseAlg, invertAlg } from '../lib/cube/model';
  import { YELLOW_TOP } from '../lib/learn/focus';
  import { artKind, groupLabel, learnedCount, lkey } from '../lib/learn/progress';
  import NotFound from './NotFound.svelte';

  let { set, caseId = undefined }: { set: string; caseId?: string } = $props();
  const valid = $derived(set in SETS);
  const key = $derived(set as SetKey);
  const list = $derived(valid ? SETS[key] : []);
  const groups = $derived([...new Set(list.map((c) => c.group))]);
  let group = $state('all');
  const shown = $derived(group === 'all' ? list : list.filter((c) => c.group === group));
  const idx = $derived(caseId ? list.findIndex((c) => c.id === caseId) : -1);
  const cur = $derived(idx >= 0 ? list[idx] : null);
  const prev = $derived(idx > 0 ? list[idx - 1] : null);
  const next = $derived(idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null);

  function toggle(id: string) {
    const k = lkey(key, id);
    const l = { ...settings.learned };
    if (l[k]) delete l[k]; else l[k] = true;
    settings.learned = l;
  }

  function keydown(e: KeyboardEvent) {
    if (!cur) return;
    if (e.key === 'ArrowRight' && next) go(`learn/${key}/${next.id}`);
    if (e.key === 'ArrowLeft' && prev) go(`learn/${key}/${prev.id}`);
  }
</script>

<svelte:window onkeydown={keydown} />

{#if !valid || (caseId && !cur)}
  <NotFound />
{:else if cur}
  {@const learned = !!settings.learned[lkey(key, cur.id)]}
  <div class="page detail">
    <a class="up muted" href={href(`learn/${key}`)}><Icon name="back" size={16} />{t(`learn.set.${key}` as Key)}</a>
    <div class="dh">
      <div>
        <p class="muted small">{groupLabel(cur.group)} · {t('learn.moves', { n: parseAlg(cur.alg).length })}</p>
        <h1>{cur.name}</h1>
      </div>
      <CaseArt alg={cur.alg} kind={artKind(key, cur.group)} size={72} />
    </div>
    <div class="playwrap card">
      {#key cur.id}
        <Player start={() => caseState(cur.alg)} alg={cur.alg} colorMap={YELLOW_TOP} label="{cur.name} played on a 3D cube" />
      {/key}
      <p class="muted small hold">{t('learn.yellowUp')}</p>
    </div>
    <p class="mono bigalg">{cur.alg}</p>
    <div class="acts">
      <button class="btn small" class:solid={!learned} class:learnedbtn={learned} type="button" onclick={() => toggle(cur.id)}>
        <Icon name="check" size={16} stroke={2.2} />{learned ? t('learned') : t('learn.markLearned')}
      </button>
      <a class="btn ghost small" href={href(`play?n=3&alg=${encodeURIComponent(`z2 ${invertAlg(cur.alg)}`)}`)}>{t('learn.tryIt')}</a>
    </div>
    <nav class="pn">
      {#if prev}<a class="btn ghost small" href={href(`learn/${key}/${prev.id}`)}><Icon name="back" size={16} />{prev.name}</a>{:else}<span></span>{/if}
      {#if next}<a class="btn ghost small" href={href(`learn/${key}/${next.id}`)}>{next.name}<Icon name="chevron" size={16} /></a>{/if}
    </nav>
  </div>
{:else}
  <div class="page setlist">
    <a class="up muted" href={href('learn')}><Icon name="back" size={16} />{t('learn.title')}</a>
    <header>
      <h1>{t(`learn.set.${key}` as Key)}</h1>
      <p class="muted">{t(`learn.setD.${key}` as Key)} · {t('learn.learned', { n: learnedCount(key) })} / {list.length}</p>
    </header>
    <div class="chips" role="group" aria-label="Groups">
      <button class="chip" class:on={group === 'all'} type="button" onclick={() => (group = 'all')}>{t('learn.all')}</button>
      {#each groups as g}<button class="chip" class:on={group === g} type="button" onclick={() => (group = g)}>{groupLabel(g)}</button>{/each}
    </div>
    <div class="grid">
      {#each shown as c (c.id)}
        {@const learned = !!settings.learned[lkey(key, c.id)]}
        <a class="tile card" class:learned href={href(`learn/${key}/${c.id}`)}>
          <span class="art"><CaseArt alg={c.alg} kind={artKind(key, c.group)} size={84} /></span>
          <span class="tn">{c.name}{#if learned}<span class="tick" aria-label={t('learned')}><Icon name="check" size={12} stroke={2.6} /></span>{/if}</span>
          <span class="mono talg">{c.alg}</span>
        </a>
      {/each}
    </div>
  </div>
{/if}

<style>
  .up { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; min-height: 40px; }
  .up:hover { color: var(--ink); }
  .small { font-size: 13px; }
  h1 { font-size: 44px; }
  .setlist { display: flex; flex-direction: column; gap: 16px; }
  .setlist header p { margin-top: 8px; font-size: 15px; }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .tile { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 16px 12px 14px; border-radius: 22px; text-align: center; transition: transform var(--mid) var(--spring), border-color var(--fast); position: relative; }
  .tile:hover { transform: translateY(-3px); border-color: var(--line-strong); }
  .tile.learned { border-color: color-mix(in srgb, var(--accent) 45%, transparent); }
  .art { height: 84px; display: flex; align-items: center; }
  .tn { font-size: 16px; display: inline-flex; align-items: center; gap: 6px; }
  .tick { width: 18px; height: 18px; border-radius: 999px; background: var(--accent); color: var(--accent-ink); display: inline-flex; align-items: center; justify-content: center; }
  .talg { font-size: 11.5px; color: var(--muted); line-height: 1.45; }

  .detail { display: flex; flex-direction: column; gap: 14px; max-width: 640px; }
  .dh { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; }
  .dh h1 { margin-top: 6px; }
  .playwrap { padding: 12px 12px 14px; border-radius: 28px; display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .hold { text-align: center; }
  .bigalg { font-size: clamp(20px, 5.4vw, 28px); line-height: 1.45; text-align: center; color: var(--accent); letter-spacing: -0.02em; }
  .acts { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
  .learnedbtn { background: color-mix(in srgb, var(--accent) 18%, transparent); border-color: transparent; color: var(--accent); }
  .pn { display: flex; justify-content: space-between; gap: 8px; margin-top: 8px; }
  @media (min-width: 600px) { .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
  @media (min-width: 900px) {
    h1 { font-size: var(--t-h2); }
    .grid { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }
    .detail { margin: 0 auto; }
  }
  @media (min-width: 1100px) { .grid { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
</style>
