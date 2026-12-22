<script lang="ts">
  import { onMount } from 'svelte';
  import Icon from '../components/Icon.svelte';
  import Net from '../components/Net.svelte';
  import SolveSheet from '../components/SolveSheet.svelte';
  import Sheet from '../components/Sheet.svelte';
  import Toggle from '../components/Toggle.svelte';
  import Spark from '../components/Spark.svelte';
  import { t } from '../lib/i18n';
  import { href } from '../lib/router.svelte';
  import { settings } from '../lib/settings.svelte';
  import { Cube, moveToString } from '../lib/cube/model';
  import { randomMoves } from '../lib/cube/random';
  import { listSolves, putSolve, deleteSolve, newId } from '../lib/timer/db';
  import { averageOf, best, format, formatSolve, mean, type Solve, type Penalty } from '../lib/timer/stats';
  import { chime } from '../lib/sound';

  let { wide = false }: { wide?: boolean } = $props();

  type Phase = 'idle' | 'holding' | 'ready' | 'inspecting' | 'running' | 'done';
  let phase = $state<Phase>('idle');
  let inspecting = $state(false); // holding during inspection
  let shown = $state(0); // ms on the display
  let inspectLeft = $state(15);
  let solves = $state<Solve[]>([]);
  let scramble = $state('');
  let nextScramble: Promise<string> | null = null;
  let loadingScr = $state(true);
  let last = $state<Solve | null>(null);
  let open = $state<Solve | null>(null);
  let newBest = $state(0);
  let puzzleMenu = $state(false);
  let sessionMenu = $state(false);
  let settingsOpen = $state(false);
  let newSessionName = $state('');
  const touch = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;

  const puzzle = $derived(settings.timerPuzzle);
  let startAt = 0, holdTimer = 0, raf = 0, inspectStart = 0, inspectPenalty: Penalty = 0;

  const preview = $derived.by(() => {
    if (!scramble) return null;
    try { return new Cube(puzzle).apply(scramble); } catch { return null; }
  });

  async function load() {
    try { solves = await listSolves(puzzle, settings.session); } catch { solves = []; }
  }

  async function makeScramble(n: number) {
    try {
      const { scramble: gen } = await import('../lib/cube/solve');
      return await gen(n);
    } catch {
      // the official scrambler could not load (blocked WebAssembly, old browser): fall back to random moves
      return randomMoves(n).map(moveToString).join(' ');
    }
  }

  async function newScramble() {
    loadingScr = true;
    const n = puzzle;
    const p = nextScramble ?? makeScramble(n);
    nextScramble = null;
    try {
      const s = await p;
      if (n !== puzzle) return;
      scramble = s;
    } catch { scramble = ''; }
    loadingScr = false;
    nextScramble = makeScramble(n); // get the next one ready while they solve
    nextScramble.catch(() => (nextScramble = null));
  }

  onMount(() => {
    void load();
    void newScramble();
    return () => { cancelAnimationFrame(raf); clearTimeout(holdTimer); };
  });

  function setPuzzle(n: number) {
    puzzleMenu = false;
    if (n === puzzle) return;
    settings.timerPuzzle = n;
    nextScramble = null;
    scramble = '';
    last = null;
    phase = 'idle';
    void load();
    void newScramble();
  }

  function setSession(name: string) {
    sessionMenu = false;
    settings.session = name;
    last = null;
    void load();
  }

  function addSession() {
    const name = newSessionName.trim() || `Session ${settings.sessions.length + 1}`;
    if (!settings.sessions.includes(name)) settings.sessions = [...settings.sessions, name];
    newSessionName = '';
    setSession(name);
  }

  // ---------- the clock ----------

  function press() {
    if (phase === 'running') { stop(); return; }
    if (phase === 'holding' || phase === 'ready') return;
    const insp = phase === 'inspecting';
    if (!scramble && !insp) return;
    inspecting = insp;
    phase = 'holding';
    clearTimeout(holdTimer);
    holdTimer = window.setTimeout(() => { if (phase === 'holding') phase = 'ready'; }, 300);
  }

  function release() {
    clearTimeout(holdTimer);
    if (phase === 'ready') {
      if (settings.inspection && !inspecting) startInspection();
      else start();
    } else if (phase === 'holding') {
      phase = inspecting ? 'inspecting' : last ? 'done' : 'idle';
    }
  }

  function startInspection() {
    phase = 'inspecting';
    inspectStart = performance.now();
    inspectPenalty = 0;
    const tick = () => {
      if (phase !== 'inspecting' && !(inspecting && (phase === 'holding' || phase === 'ready'))) return;
      const e = (performance.now() - inspectStart) / 1000;
      inspectLeft = Math.ceil(15 - e);
      inspectPenalty = e > 17 ? 'dnf' : e > 15 ? 2 : 0;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  function start() {
    cancelAnimationFrame(raf);
    if (!settings.inspection) inspectPenalty = 0;
    phase = 'running';
    startAt = performance.now();
    const tick = () => {
      if (phase !== 'running') return;
      shown = performance.now() - startAt;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  async function stop() {
    const ms = Math.round(performance.now() - startAt);
    cancelAnimationFrame(raf);
    shown = ms;
    phase = 'done';
    inspecting = false;
    const prevBest = best(solves);
    const s: Solve = { id: newId(), puzzle, session: settings.session, ms, penalty: inspectPenalty, scramble, at: Date.now() };
    solves = [...solves, s];
    last = s;
    const nb = best(solves);
    if (solves.length > 1 && nb !== null && prevBest !== null && nb < prevBest && s.penalty !== 'dnf') { newBest++; chime(); }
    try { await putSolve(s); } catch { /* storage full or blocked */ }
    void newScramble();
  }

  async function setPenalty(s: Solve, p: Penalty) {
    const u = { ...s, penalty: p };
    solves = solves.map((x) => (x.id === s.id ? u : x));
    if (last?.id === s.id) last = u;
    if (open?.id === s.id) open = u;
    try { await putSolve(u); } catch { /* ignore */ }
  }

  async function remove(s: Solve) {
    solves = solves.filter((x) => x.id !== s.id);
    if (last?.id === s.id) { last = null; phase = 'idle'; shown = 0; }
    try { await deleteSolve(s.id); } catch { /* ignore */ }
  }

  // ---------- input ----------

  function isTyping(e: Event) {
    const el = e.target as HTMLElement | null;
    return !!el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable);
  }
  const modal = $derived(!!open || puzzleMenu || sessionMenu || settingsOpen);

  function keydown(e: KeyboardEvent) {
    if (isTyping(e) || modal) return;
    if (phase === 'running') { e.preventDefault(); if (!e.repeat) void stop(); return; }
    if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) press(); }
  }
  function keyup(e: KeyboardEvent) {
    if (isTyping(e) || modal) return;
    if (e.code === 'Space') { e.preventDefault(); release(); }
  }
  function padDown(e: PointerEvent) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button, a, input')) return;
    e.preventDefault();
    press();
  }
  function padUp(e: PointerEvent) {
    if ((e.target as HTMLElement).closest('button, a, input')) return;
    release();
  }
  function anyDown(e: PointerEvent) {
    if (phase === 'running') { e.preventDefault(); void stop(); }
  }

  const display = $derived.by(() => {
    if (phase === 'inspecting' || (inspecting && (phase === 'holding' || phase === 'ready'))) {
      return inspectLeft > 0 ? String(inspectLeft) : inspectPenalty === 'dnf' ? 'DNF' : '+2';
    }
    if (phase === 'running') return format(shown).replace(/(\.\d)\d$/, '$1');
    if (phase === 'done' && last) return formatSolve(last);
    if (phase === 'holding' || phase === 'ready') return last ? formatSolve(last) : '0.00';
    return last ? formatSolve(last) : '0.00';
  });
  const hint = $derived.by(() => {
    if (phase === 'holding') return t('timer.wait');
    if (phase === 'ready') return t('timer.ready');
    if (phase === 'running') return t('timer.stop');
    if (phase === 'inspecting') return t('timer.inspect');
    return touch ? t('timer.holdTouch') : t('timer.hold');
  });

  const stats = $derived({
    best: best(solves), ao5: averageOf(solves, 5), ao12: averageOf(solves, 12),
    ao50: averageOf(solves, 50), ao100: averageOf(solves, 100), mean: mean(solves),
  });
  const recent = $derived(solves.slice(-12).reverse());
  const focus = $derived(phase === 'running' || phase === 'holding' || phase === 'ready' || phase === 'inspecting');
</script>

<svelte:window onkeydown={keydown} onkeyup={keyup} onpointerdown={anyDown} />

<div class="timer" class:wide class:focus>
  <div class="glow" style="left: -10%; right: -10%; top: 12%; height: 60%"></div>

  <header class="bar">
    <div class="chips">
      <button class="chip on" type="button" onclick={() => (puzzleMenu = true)}>{puzzle}x{puzzle}<Icon name="chevronDown" size={14} /></button>
      <button class="chip" type="button" onclick={() => (sessionMenu = true)}>{settings.session}<Icon name="chevronDown" size={14} /></button>
    </div>
    <button class="round" type="button" aria-label={t('timer.settings')} onclick={() => (settingsOpen = true)}><Icon name="sliders" size={17} /></button>
  </header>

  <div class="scr">
    {#if loadingScr && !scramble}<p class="mono muted loading">{t('timer.loading')}</p>
    {:else}<p class="mono scramble" class:long={scramble.length > 90}>{scramble}</p>{/if}
    <button class="newscr" type="button" aria-label={t('timer.scrambleNew')} onclick={() => { nextScramble = null; void newScramble(); }} disabled={loadingScr}><Icon name="reset" size={16} /></button>
  </div>

  <div class="pad" role="button" tabindex="-1" aria-label={hint} onpointerdown={padDown} onpointerup={padUp} onpointercancel={() => release()}>
    <span class="time mono" class:hold={phase === 'holding'} class:ready={phase === 'ready'} class:insp={phase === 'inspecting'}>
      {#key newBest}<span class:best={newBest > 0 && phase === 'done' && last && stats.best === last.ms + (last.penalty === 2 ? 2000 : 0)}>{display}</span>{/key}
    </span>
    <span class="hint">{phase === 'done' && newBest > 0 && last && stats.best !== null && stats.best === last.ms + (last.penalty === 2 ? 2000 : 0) ? t('timer.newBest') : hint}</span>
  </div>

  <div class="after" class:hide={!(phase === 'done' && last)}>
    {#if last}
      <button class="chip" class:on={last.penalty === 2} type="button" onclick={() => last && setPenalty(last, last.penalty === 2 ? 0 : 2)}>+2</button>
      <button class="chip" class:on={last.penalty === 'dnf'} type="button" onclick={() => last && setPenalty(last, last.penalty === 'dnf' ? 0 : 'dnf')}>DNF</button>
      <button class="chip" type="button" onclick={() => last && remove(last)}>{t('timer.delete')}</button>
    {/if}
  </div>

  <section class="card statcard">
    <div class="grid">
      <div><span class="lab">{t('timer.best')}</span><span class="mono val accent">{format(stats.best)}</span></div>
      <div><span class="lab">{t('timer.ao5')}</span><span class="mono val">{format(stats.ao5)}</span></div>
      <div><span class="lab">{t('timer.ao12')}</span><span class="mono val">{format(stats.ao12)}</span></div>
      {#if wide}
        <div><span class="lab">{t('timer.ao50')}</span><span class="mono val">{format(stats.ao50)}</span></div>
        <div><span class="lab">{t('timer.ao100')}</span><span class="mono val">{format(stats.ao100)}</span></div>
        <div><span class="lab">{t('timer.mean')}</span><span class="mono val">{format(stats.mean)}</span></div>
      {/if}
    </div>
    {#if recent.length}
      <div class="recent">
        {#each recent as r (r.id)}<button type="button" class="mono rt" class:dnf={r.penalty === 'dnf'} onclick={() => (open = r)}>{formatSolve(r)}</button>{/each}
      </div>
    {:else}
      <p class="muted empty">{t('timer.empty')}</p>
    {/if}
    {#if wide && solves.length > 2}<div class="spark"><Spark {solves} /></div>{/if}
    <div class="foot">
      <p class="muted small">{t('timer.count', { n: solves.length })}</p>
      <a class="more" href={href('stats')}>{t('timer.allStats')}<Icon name="chevron" size={14} /></a>
    </div>
  </section>

  {#if wide && preview}
    <aside class="netcard card"><Net cube={preview} size={16} /></aside>
  {/if}

  {#if !wide}
    <a class="back" class:hide={focus} href={href('play')}><Icon name="play" size={20} />{t('nav.back')}</a>
  {/if}
</div>

<SolveSheet bind:solve={open} onPenalty={setPenalty} onDelete={remove} ao5={format(stats.ao5)} ao12={format(stats.ao12)} />

<Sheet bind:open={puzzleMenu} title={t('lobby.puzzle')}>
  <div class="opts">
    {#each [2, 3, 4, 5, 6, 7] as n}<button class="chip" class:on={n === puzzle} type="button" onclick={() => setPuzzle(n)}>{n}x{n}</button>{/each}
  </div>
</Sheet>

<Sheet bind:open={sessionMenu} title={t('stats.solves')}>
  <div class="opts col">
    {#each settings.sessions as s}<button class="chip big" class:on={s === settings.session} type="button" onclick={() => setSession(s)}>{s}</button>{/each}
  </div>
  <form class="newsess" onsubmit={(e) => { e.preventDefault(); addSession(); }}>
    <input bind:value={newSessionName} placeholder={t('timer.sessionName')} maxlength="32" aria-label={t('timer.sessionName')} />
    <button class="btn solid small" type="submit"><Icon name="plus" size={16} />{t('timer.newSession')}</button>
  </form>
</Sheet>

<Sheet bind:open={settingsOpen} title={t('timer.settings')}>
  <Toggle bind:checked={settings.inspection} label={t('set.inspection')} hint={t('set.inspectionD')} />
  <Toggle bind:checked={settings.sound} label={t('set.sound')} />
</Sheet>

<style>
  .timer {
    position: relative; min-height: 100dvh; display: flex; flex-direction: column;
    padding: max(12px, env(safe-area-inset-top)) 16px 96px; overflow: hidden;
    user-select: none; -webkit-user-select: none;
  }
  .bar { display: flex; align-items: center; justify-content: space-between; position: relative; z-index: 2; transition: opacity var(--mid); }
  .chips { display: flex; gap: 6px; }
  .chip { gap: 4px; }
  .round { width: 44px; height: 44px; border-radius: 999px; border: 1px solid var(--line); background: transparent; color: var(--muted); display: flex; align-items: center; justify-content: center; cursor: pointer; }
  .scr { position: relative; z-index: 2; margin: 16px auto 0; max-width: 640px; display: flex; align-items: flex-start; gap: 8px; transition: opacity var(--mid); }
  .scramble { font-size: 16px; line-height: 1.6; text-align: center; word-spacing: 3px; flex: 1; }
  .scramble.long { font-size: 13px; }
  .loading { flex: 1; text-align: center; font-size: 14px; }
  .newscr { flex: none; width: 36px; height: 36px; border-radius: 999px; border: none; background: transparent; color: var(--muted); display: flex; align-items: center; justify-content: center; cursor: pointer; }
  .newscr:disabled { opacity: 0.3; }

  .pad { position: relative; z-index: 1; flex: 1; min-height: 240px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; cursor: pointer; touch-action: none; outline: none; }
  .time { font-size: clamp(72px, 24vw, 200px); letter-spacing: -0.07em; line-height: 0.9; transition: color var(--fast), transform var(--mid) var(--spring); }
  .time.hold { color: var(--danger); transform: scale(0.98); }
  .time.ready { color: var(--accent); transform: scale(1.02); }
  .time.insp { color: var(--accent); }
  .time .best { display: inline-block; background: linear-gradient(90deg, var(--ink) 0%, var(--accent) 40%, #ffd2b8 50%, var(--accent) 60%, var(--ink) 100%); background-size: 250% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: sweep 1.4s var(--ease) 1 both; }
  @keyframes sweep { from { background-position: 100% 0; } to { background-position: 0% 0; } }
  .hint { font-size: 14px; color: var(--muted); text-align: center; padding: 0 16px; }

  .after { position: relative; z-index: 2; display: flex; justify-content: center; gap: 8px; min-height: 44px; transition: opacity var(--mid); }
  .hide { opacity: 0; pointer-events: none; }

  .statcard { position: relative; z-index: 2; margin-top: 12px; padding: 16px 18px; border-radius: var(--r-big); transition: opacity var(--mid), transform var(--mid) var(--ease); }
  .grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px 8px; }
  .lab { display: block; font-size: 11px; color: var(--muted); }
  .val { font-size: 22px; letter-spacing: -0.04em; }
  .recent { margin-top: 12px; display: flex; gap: 6px; overflow-x: auto; scrollbar-width: none; }
  .recent::-webkit-scrollbar { display: none; }
  .rt { flex: 0 0 auto; min-width: 64px; height: 40px; padding: 0 10px; border-radius: 12px; border: none; background: var(--wash); font-size: 13px; cursor: pointer; transition: background var(--fast); }
  .rt:hover { background: var(--hover); }
  .rt.dnf { color: var(--muted); }
  .empty { margin-top: 10px; font-size: 13px; }
  .foot { margin-top: 10px; display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .small { font-size: 12px; }
  .more { display: inline-flex; align-items: center; gap: 2px; font-size: 13px; color: var(--accent); white-space: nowrap; min-height: 32px; }
  .spark { margin-top: 12px; }

  .focus .bar, .focus .scr, .focus .statcard, .focus .after, .focus .netcard { opacity: 0; pointer-events: none; }
  .focus .statcard { transform: translateY(16px); }

  .back {
    position: fixed; left: 50%; bottom: max(20px, env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 30;
    height: 52px; padding: 0 22px 0 16px; border-radius: 999px; white-space: nowrap;
    background: var(--card-glass); border: 1px solid var(--line); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    display: flex; align-items: center; gap: 10px; font-size: 14px; box-shadow: var(--shadow); transition: opacity var(--mid);
  }

  .opts { display: flex; flex-wrap: wrap; gap: 8px; }
  .opts.col { flex-direction: column; align-items: stretch; }
  .chip.big { min-height: 48px; justify-content: flex-start; padding: 0 18px; font-size: 15px; }
  .newsess { display: flex; gap: 8px; margin-top: 16px; }
  .newsess input { flex: 1; min-width: 0; min-height: 44px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--wash); color: var(--ink); font: inherit; }

  /* desktop */
  .timer.wide { min-height: calc(100dvh - 90px); max-width: var(--max); margin: 0 auto; padding: 8px 40px 40px; display: grid; grid-template-columns: 1fr 360px; grid-template-rows: auto auto 1fr auto; column-gap: 40px; }
  .wide .bar { grid-column: 1; }
  .wide .scr { grid-column: 1; margin-top: 24px; }
  .wide .scramble { font-size: 20px; }
  .wide .pad { grid-column: 1; grid-row: 3; min-height: 360px; }
  .wide .after { grid-column: 1; grid-row: 4; }
  .wide .statcard { grid-column: 2; grid-row: 1 / span 3; margin-top: 0; align-self: start; padding: 22px; }
  .wide .netcard { grid-column: 2; grid-row: 4; padding: 18px; display: flex; justify-content: center; margin-top: 16px; }
  .wide .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .wide .val { font-size: 26px; }
  .wide .recent { flex-wrap: wrap; }
</style>
