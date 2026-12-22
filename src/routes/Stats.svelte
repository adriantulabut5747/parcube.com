<script lang="ts">
  import { onMount } from 'svelte';
  import Icon from '../components/Icon.svelte';
  import Spark from '../components/Spark.svelte';
  import SolveSheet from '../components/SolveSheet.svelte';
  import Sheet from '../components/Sheet.svelte';
  import { t } from '../lib/i18n';
  import { href } from '../lib/router.svelte';
  import { settings } from '../lib/settings.svelte';
  import { listSolves, putSolve, deleteSolve, deleteSession } from '../lib/timer/db';
  import { averageOf, best, bestAverage, format, formatSolve, mean, type Solve, type Penalty } from '../lib/timer/stats';

  let solves = $state<Solve[]>([]);
  let loaded = $state(false);
  let open = $state<Solve | null>(null);
  let confirm = $state(false);
  const puzzle = $derived(settings.timerPuzzle);

  async function load() {
    try { solves = await listSolves(puzzle, settings.session); } catch { solves = []; }
    loaded = true;
  }
  onMount(load);

  function pick(n: number) { settings.timerPuzzle = n; void load(); }
  function pickSession(s: string) { settings.session = s; void load(); }

  async function setPenalty(s: Solve, p: Penalty) {
    const u = { ...s, penalty: p };
    solves = solves.map((x) => (x.id === s.id ? u : x));
    if (open?.id === s.id) open = u;
    try { await putSolve(u); } catch { /* ignore */ }
  }
  async function remove(s: Solve) {
    solves = solves.filter((x) => x.id !== s.id);
    try { await deleteSolve(s.id); } catch { /* ignore */ }
  }
  async function wipe() {
    confirm = false;
    try { await deleteSession(puzzle, settings.session); } catch { /* ignore */ }
    solves = [];
  }

  const rows = $derived([
    { k: t('timer.best'), now: best(solves), top: best(solves) },
    { k: t('timer.ao5'), now: averageOf(solves, 5), top: bestAverage(solves, 5) },
    { k: t('timer.ao12'), now: averageOf(solves, 12), top: bestAverage(solves, 12) },
    { k: t('timer.ao50'), now: averageOf(solves, 50), top: bestAverage(solves, 50) },
    { k: t('timer.ao100'), now: averageOf(solves, 100), top: bestAverage(solves, 100) },
    { k: t('timer.mean'), now: mean(solves), top: null },
  ]);
  const list = $derived(solves.slice().reverse());
  const bestMs = $derived(best(solves));
</script>

<div class="page stats">
  <header class="head">
    <h1 class="title">{t('stats.title')}</h1>
    <a class="btn solid small" href={href('timer')}><Icon name="time" size={16} />{t('nav.timer')}</a>
  </header>

  <div class="chips" role="group" aria-label={t('lobby.puzzle')}>
    {#each [2, 3, 4, 5, 6, 7] as n}<button class="chip" class:on={n === puzzle} type="button" onclick={() => pick(n)}>{n}x{n}</button>{/each}
  </div>
  {#if settings.sessions.length > 1}
    <div class="chips" role="group" aria-label={t('stats.solves')}>
      {#each settings.sessions as s}<button class="chip" class:on={s === settings.session} type="button" onclick={() => pickSession(s)}>{s}</button>{/each}
    </div>
  {/if}

  <section class="card table">
    <div class="tr th"><span></span><span>Now</span><span>Best</span></div>
    {#each rows as r}
      <div class="tr"><span class="muted">{r.k}</span><span class="mono">{format(r.now)}</span><span class="mono accent">{r.top === null && r.k === t('timer.mean') ? '' : format(r.top)}</span></div>
    {/each}
  </section>

  {#if solves.length > 2}
    <section class="card chart">
      <h2 class="h2">{t('stats.chart')}</h2>
      <Spark {solves} height={80} />
    </section>
  {/if}

  <section class="card listcard">
    <h2 class="h2">{t('stats.solves')} <span class="muted count">{solves.length}</span></h2>
    {#if !loaded}
      <p class="muted">…</p>
    {:else if !list.length}
      <p class="muted">{t('stats.none')}</p>
    {:else}
      <ol class="list">
        {#each list as s, i (s.id)}
          <li>
            <button type="button" class="row" onclick={() => (open = s)}>
              <span class="num muted mono">{solves.length - i}</span>
              <span class="mono time" class:accent={s.penalty !== 'dnf' && bestMs !== null && s.ms + (s.penalty === 2 ? 2000 : 0) === bestMs}>{formatSolve(s)}</span>
              <span class="mono scr muted">{s.scramble}</span>
              <Icon name="chevron" size={16} />
            </button>
          </li>
        {/each}
      </ol>
    {/if}
  </section>

  {#if solves.length}
    <button class="btn ghost small danger" type="button" onclick={() => (confirm = true)}><Icon name="trash" size={16} />{t('stats.deleteSession')}</button>
  {/if}
</div>

<SolveSheet bind:solve={open} onPenalty={setPenalty} onDelete={remove} ao5={format(averageOf(solves, 5))} ao12={format(averageOf(solves, 12))} />

<Sheet bind:open={confirm} title={t('stats.deleteSession')}>
  <p>{t('stats.confirmDelete', { name: settings.session })}</p>
  <div class="confirm">
    <button class="btn ghost small" type="button" onclick={() => (confirm = false)}>{t('nav.close')}</button>
    <button class="btn solid small dangerbtn" type="button" onclick={wipe}><Icon name="trash" size={16} />{t('timer.delete')}</button>
  </div>
</Sheet>

<style>
  .stats { display: flex; flex-direction: column; gap: 14px; padding-bottom: 110px; }
  .head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .title { font-family: var(--serif); font-size: var(--t-h2); }
  .chips { display: flex; flex-wrap: wrap; gap: 6px; }
  .card { padding: 16px 18px; border-radius: var(--r-big); }
  .h2 { font-size: 15px; font-weight: 500; margin-bottom: 10px; }
  .count { font-weight: 400; margin-left: 4px; }
  .tr { display: grid; grid-template-columns: 1.2fr 1fr 1fr; gap: 8px; align-items: baseline; padding: 7px 0; border-bottom: 1px solid var(--line); font-size: 16px; }
  .tr:last-child { border-bottom: none; }
  .th { font-size: 12px; color: var(--muted); padding-top: 0; }
  .list { list-style: none; margin: 0; padding: 0; }
  .row { width: 100%; display: grid; grid-template-columns: 34px 82px 1fr 16px; gap: 10px; align-items: center; min-height: 48px; padding: 0 4px; border: none; border-bottom: 1px solid var(--line); background: none; color: var(--ink); text-align: left; cursor: pointer; font: inherit; }
  .row:hover { background: var(--hover); }
  .num { font-size: 12px; }
  .time { font-size: 16px; }
  .scr { font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .danger { align-self: flex-start; color: var(--danger); }
  .confirm { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; }
  .dangerbtn { background: var(--danger); color: #fff; }
  @media (min-width: 900px) {
    .stats { display: grid; grid-template-columns: 380px 1fr; align-items: start; column-gap: 24px; }
    .head, .chips { grid-column: 1 / -1; }
    .table { grid-column: 1; }
    .chart { grid-column: 1; }
    .listcard { grid-column: 2; grid-row: 3 / span 3; }
    .danger { grid-column: 1; }
  }
</style>
