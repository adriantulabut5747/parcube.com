<script lang="ts">
  import { onMount } from 'svelte';
  import Cube3D from '../components/Cube3D.svelte';
  import Icon, { type IconName } from '../components/Icon.svelte';
  import Mark from '../components/Mark.svelte';
  import Drawer from '../components/Drawer.svelte';
  import Hint from '../components/Hint.svelte';
  import { t } from '../lib/i18n';
  import { href, route } from '../lib/router.svelte';
  import { settings } from '../lib/settings.svelte';
  import { Cube, invertMove, moveToString, mergeMoves, parseAlg, parseMove, type Move } from '../lib/cube/model';
  import type { CubeView } from '../lib/cube/view3d';
  import { randomMoves } from '../lib/cube/random';
  import { listSolves } from '../lib/timer/db';
  import { best as bestOf, format } from '../lib/timer/stats';
  import { chime } from '../lib/sound';
  import { STAGE_TEXT } from '../lib/lessons';
  import type { Stage } from '../lib/cube/beginner';

  let { wide = false }: { wide?: boolean } = $props();

  type Status = 'solved' | 'scrambled' | 'free' | 'scrambling' | 'thinking' | 'playing' | 'rewinding';
  let view = $state<CubeView | null>(null);
  let status = $state<Status>('solved');
  let trail = $state<Move[]>([]); // every move since the cube was last solved
  let solution = $state<string[]>([]);
  let playIndex = $state(-1);
  let picker = $state(false);
  let drawer = $state(false);
  let bestMs = $state<number | null>(null);
  let celebrate = $state(0);
  let teach = $state<{ stages: Stage[]; si: number; ci: number; playing: boolean } | null>(null);
  let note = $state('');
  let no3d = $state(false);

  const n = $derived(settings.puzzle);
  const SIZES = [2, 3, 4, 5, 6, 7];

  async function loadBest() {
    try { bestMs = bestOf(await listSolves(n, settings.session)); } catch { bestMs = null; }
  }

  onMount(() => {
    void loadBest();
    // a replay link from the timer: #/play?n=3&alg=...
    const alg = route.query.get('alg');
    const qn = Number(route.query.get('n'));
    if (alg && SIZES.includes(qn)) {
      settings.puzzle = qn;
      queueMicrotask(() => setTimeout(() => replay(alg), 300));
    }
  });

  function onView(v: CubeView) { view = v; }

  function setSize(size: number) {
    picker = false;
    if (size === n) return;
    stopAll();
    settings.puzzle = size;
    trail = [];
    status = 'solved';
    note = '';
    void loadBest();
  }

  function stopAll() {
    if (status === 'scrambling') return; // the scramble is short; let it land so the move list stays true
    teach = null;
    view?.stop();
    solution = [];
    playIndex = -1;
    if (status === 'playing' || status === 'rewinding' || status === 'thinking') status = view?.cube.isSolved() ? 'solved' : 'free';
  }

  function onUserMove(m: Move) {
    if (teach) teach = null;
    solution = [];
    playIndex = -1;
    note = '';
    trail = [...trail, m];
    afterMove();
  }

  function afterMove() {
    if (!view) return;
    if (view.cube.isSolved()) {
      if (trail.length > 0 && status !== 'playing' && status !== 'rewinding') { celebrate++; chime(); }
      trail = [];
      status = 'solved';
    } else if (status === 'solved') status = 'free';
  }

  async function scramble() {
    if (!view) return;
    stopAll();
    note = '';
    const moves = randomMoves(n);
    status = 'scrambling';
    const per = Math.max(28, Math.min(90, 1500 / moves.length));
    trail = [...trail, ...moves];
    await view.play(moves, per);
    if (status === 'scrambling') status = 'scrambled';
  }

  async function replay(alg: string) {
    if (!view) return;
    stopAll();
    view.setCube(new Cube(n));
    view.resetView();
    trail = parseAlg(alg);
    status = 'scrambling';
    await view.play(trail, 60);
    status = 'scrambled';
  }

  async function solveIt() {
    if (!view || status === 'scrambling') return;
    stopAll();
    if (view.cube.isSolved()) return;
    if (n <= 3) {
      status = 'thinking';
      note = '';
      try {
        const { solve } = await import('../lib/cube/solve');
        const res = await solve(view.cube.clone());
        if (status !== 'thinking') return;
        view.reorient(res.rotation);
        solution = res.moves ? res.moves.split(/\s+/).filter(Boolean) : [];
        await playSolution(220);
      } catch {
        // solver unavailable: rewind the moves instead
        if (status !== 'thinking') return;
        solution = mergeMoves([...trail].reverse().map(invertMove)).map(moveToString);
        if (!solution.length) { status = 'free'; return; }
        status = 'rewinding';
        await playSolution(Math.max(40, Math.min(160, 6000 / Math.max(1, solution.length))));
      }
    } else {
      note = t('lobby.rewind');
      solution = mergeMoves([...trail].reverse().map(invertMove)).map(moveToString);
      status = 'rewinding';
      await playSolution(Math.max(40, Math.min(160, 6000 / Math.max(1, solution.length))));
    }
  }

  async function playSolution(ms: number) {
    if (!view) return;
    if (status === 'thinking') status = 'playing';
    const st = status;
    for (let i = 0; i < solution.length; i++) {
      if (status !== st) return;
      playIndex = i;
      await view.play(parseMove(solution[i]), ms);
    }
    if (status === st) {
      playIndex = solution.length;
      trail = [];
      status = 'solved';
      celebrate++;
    }
  }

  async function undo() {
    if (!view || view.busy || !trail.length) return;
    teach = null;
    const last = trail[trail.length - 1];
    trail = trail.slice(0, -1);
    await view.play(invertMove(last), 160);
    if (view.cube.isSolved()) { trail = []; status = 'solved'; } else if (!trail.length) status = 'free';
  }

  function reset() {
    if (!view) return;
    stopAll();
    view.setCube(new Cube(n));
    view.resetView();
    trail = [];
    note = '';
    status = 'solved';
  }

  // ---------- teach me ----------

  async function startTeach() {
    if (!view || n !== 3) { note = t('teach.only3'); return; }
    stopAll();
    const { beginnerSolve } = await import('../lib/cube/beginner');
    const stages = beginnerSolve(view.cube.clone()).filter((s) => s.moves || s.key === 'hold');
    teach = { stages, si: 0, ci: 0, playing: false };
  }

  const teachStage = $derived(teach ? teach.stages[teach.si] : null);
  const teachChunk = $derived(teach && teachStage ? teachStage.chunks[teach.ci] ?? teachStage.moves : '');
  const realStages = $derived(teach ? teach.stages.filter((s) => s.key !== 'hold') : []);

  async function teachPlay() {
    if (!view || !teach || !teachStage) return;
    teach.playing = true;
    const moves = teachChunk;
    const my = teach;
    if (moves) {
      const list = parseAlg(moves);
      trail = [...trail, ...list];
      for (const m of list) {
        if (teach !== my) return;
        await view.play(m, 420);
      }
    }
    if (teach !== my) return;
    teach.playing = false;
    teachNext();
  }

  function teachNext() {
    if (!teach || !teachStage) return;
    if (teach.ci + 1 < teachStage.chunks.length) teach.ci++;
    else if (teach.si + 1 < teach.stages.length) { teach.si++; teach.ci = 0; }
    else { teach = null; trail = []; status = 'solved'; celebrate++; chime(); }
  }

  // ---------- keyboard ----------

  function onKey(e: KeyboardEvent) {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.metaKey || e.ctrlKey || e.altKey) return;
    if (drawer) return;
    const k = e.key;
    if (k === 'Backspace') { e.preventDefault(); void undo(); return; }
    if (k === 'Escape') { picker = false; stopAll(); return; }
    const letter = k.length === 1 ? k : '';
    let tok = '';
    if (/^[rludfbmesxyz]$/i.test(letter)) {
      const up = letter.toUpperCase();
      tok = 'XYZ'.includes(up) ? up.toLowerCase() : up;
      if (e.shiftKey) tok += "'";
    }
    if (!tok || !view) return;
    if (/[MES]/.test(tok[0]) && n === 2) return;
    e.preventDefault();
    if (status === 'playing' || status === 'rewinding' || status === 'thinking') stopAll();
    teach = null;
    const m = parseMove(tok);
    trail = [...trail, m];
    void view.play(m, 140).then(afterMove);
    if (status === 'solved' || status === 'scrambled') status = 'free';
  }

  const statusText = $derived.by(() => {
    if (status === 'thinking') return t('lobby.thinking');
    if (status === 'playing' || status === 'rewinding') return `${t('lobby.playing')} · ${t('lobby.moves', { n: solution.length })}`;
    if (status === 'solved') return t('lobby.solved');
    if (status === 'scrambled') return t('lobby.scrambled');
    if (status === 'scrambling') return '…';
    return t('lobby.moves', { n: trail.length });
  });

  const logMoves = $derived(solution.length ? solution : trail.slice(-40).map(moveToString));
  let logEl = $state<HTMLElement | undefined>();
  $effect(() => {
    void logMoves.length; void playIndex;
    if (!logEl) return;
    const cur = logEl.querySelector('.cur') as HTMLElement | null;
    if (cur) logEl.scrollTo({ left: cur.offsetLeft - logEl.clientWidth / 2 + cur.clientWidth / 2, behavior: 'smooth' });
    else logEl.scrollTo({ left: logEl.scrollWidth, behavior: 'smooth' });
  });

  const topTiles: { icon: IconName; label: string; to: string; soon?: boolean }[] = $derived([
    { icon: 'time', label: t('nav.timer'), to: 'timer' },
    { icon: 'solve', label: t('nav.photo'), to: 'solve', soon: true },
    { icon: 'learn', label: t('nav.lessons'), to: 'learn' },
    { icon: 'stats', label: t('nav.stats'), to: 'stats' },
  ]);
  const busy = $derived(status === 'thinking' || status === 'playing' || status === 'rewinding' || status === 'scrambling');
</script>

<svelte:window onkeydown={onKey} />

<div class="lobby" class:wide>
  {#if !wide}
    <header class="top">
      <div class="brand">
        <button class="round" type="button" aria-label={t('nav.menu')} onclick={() => (drawer = true)}><Icon name="menu" size={18} stroke={1.7} /></button>
        <Mark size={22} />
        <h1>parcube</h1>
      </div>
      <a class="best mono" href={href('timer')}><span class="muted">{t('lobby.best')}</span>{format(bestMs)}</a>
    </header>
    <nav class="tiles" aria-label="Pages">
      {#each topTiles as b}
        <a class="tile" href={href(b.to)}>
          {#if b.soon}<span class="soon">{t('soon')}</span>{/if}
          <i><Icon name={b.icon} /></i>{b.label}
        </a>
      {/each}
    </nav>
  {/if}

  <section class="stage">
    <div class="glow" style="inset: 6% -10%"></div>
    <div class="canvas" class:cheer={celebrate > 0}>
      {#key celebrate}<span class="ring" aria-hidden="true"></span>{/key}
      <Cube3D {n} label="{n}x{n} cube" {onView} {onUserMove} onFallback={() => { no3d = true; note = t('lobby.no3d'); }} />
    </div>
    {#if !no3d}<Hint id="lobby" text={t('lobby.hint1')} sub={t('lobby.hint2')} />{/if}
  </section>

  <div class="panel">
    {#if wide}
      <div class="ptitle">
        <h1>{t('nav.play')}</h1>
        <button class="round" type="button" aria-label={t('lobby.settings')} onclick={() => (drawer = true)}><Icon name="gear" size={18} /></button>
      </div>
      <div class="sizes" role="radiogroup" aria-label={t('lobby.puzzle')}>
        {#each SIZES as s}<button type="button" role="radio" aria-checked={s === n} class="chip" class:on={s === n} onclick={() => setSize(s)}>{s}x{s}</button>{/each}
      </div>
    {/if}

    <p class="status" class:good={status === 'solved'} aria-live="polite">{#key celebrate}<span class:shimmer={status === 'solved' && celebrate > 0}>{statusText}</span>{/key}</p>

    <div class="log mono" bind:this={logEl} aria-label="Moves">
      {#if logMoves.length}
        {#each logMoves as m, i}<span class:cur={i === playIndex} class:done={solution.length > 0 && i < playIndex}>{m}</span>{/each}
      {:else}<span class="empty">{t('lobby.empty')}</span>{/if}
    </div>
    {#if note}<p class="note">{note}</p>{/if}

    {#if teach && teachStage}
      <div class="teach card rise">
        <div class="trow">
          <span class="muted small">{teachStage.key === 'hold' ? t('teach.hold') : t('teach.stage', { i: realStages.indexOf(teachStage) + 1, n: realStages.length })}</span>
          <button class="x" type="button" aria-label={t('lobby.stop')} onclick={() => stopAll()}><Icon name="close" size={16} /></button>
        </div>
        <h3>{teachStage.key === 'hold' ? t('teach.hold') : t(`stage.${teachStage.key}` as never)}</h3>
        <p class="muted">{teachStage.key === 'hold' ? t('teach.holdD') : STAGE_TEXT[teachStage.key as Exclude<typeof teachStage.key, 'hold'>][settings.lang]}</p>
        <p class="mono alg">{teachChunk}</p>
        <div class="tbtns">
          <button class="btn solid" type="button" disabled={teach.playing} onclick={teachPlay}><Icon name="playTri" size={16} fill />{t('learn.show')}</button>
          <button class="btn ghost" type="button" disabled={teach.playing} onclick={teachNext}>{t('learn.next')}</button>
        </div>
      </div>
    {:else}
      <div class="actions">
        <button class="btn solid big" type="button" onclick={scramble} disabled={no3d || status === 'scrambling'}>{t('lobby.scramble')}</button>
        <button class="btn big" type="button" onclick={busy ? stopAll : solveIt} disabled={no3d || (status === 'solved' && !busy) || status === 'scrambling'}>{busy && status !== 'scrambling' ? t('lobby.stop') : t('lobby.solveIt')}</button>
      </div>
      {#if n === 3 && status !== 'solved' && !busy}
        <button class="teachme" type="button" onclick={startTeach}><Icon name="learn" size={16} />{t('lobby.teach')}</button>
      {/if}
    {/if}

    {#if wide}
      <div class="row2">
        <button class="btn small ghost" type="button" onclick={undo} disabled={!trail.length || busy}><Icon name="undo" size={16} />{t('lobby.undo')}</button>
        <button class="btn small ghost" type="button" onclick={reset}><Icon name="reset" size={16} />{t('lobby.reset')}</button>
        <a class="btn small ghost" href={href('timer')}><Icon name="time" size={16} />{t('lobby.best')} {format(bestMs)}</a>
      </div>
      <p class="keys muted"><Icon name="keyboard" size={16} />{t('lobby.keys')}</p>
    {/if}
  </div>

  {#if !wide}
    <div class="tiles bottom">
      <div class="pick-wrap">
        <button class="tile" type="button" aria-expanded={picker} onclick={() => (picker = !picker)}><i><Icon name="grid" /></i>{n}x{n}</button>
        {#if picker}
          <div class="picker" role="radiogroup" aria-label={t('lobby.puzzle')}>
            {#each SIZES as s}<button type="button" role="radio" aria-checked={s === n} class:on={s === n} onclick={() => setSize(s)}>{s}x{s}</button>{/each}
          </div>
        {/if}
      </div>
      <button class="tile" type="button" onclick={undo} disabled={!trail.length || busy}><i><Icon name="undo" /></i>{t('lobby.undo')}</button>
      <button class="tile" type="button" onclick={reset}><i><Icon name="reset" /></i>{t('lobby.reset')}</button>
      <button class="tile" type="button" onclick={() => (drawer = true)}><i><Icon name="gear" /></i>{t('lobby.settings')}</button>
    </div>
  {/if}
</div>

<Drawer bind:open={drawer} side={wide ? 'right' : 'left'} />

<style>
  .lobby {
    position: relative; height: 100dvh; display: flex; flex-direction: column;
    padding: max(10px, env(safe-area-inset-top)) 16px max(18px, env(safe-area-inset-bottom));
    overflow: hidden;
  }
  .top { display: flex; align-items: center; justify-content: space-between; position: relative; z-index: 3; }
  .brand { display: flex; align-items: center; gap: 10px; }
  .brand h1 { font-size: 24px; letter-spacing: -0.04em; }
  .round { width: 44px; height: 44px; border-radius: 999px; background: var(--card-glass); border: 1px solid var(--line); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform var(--fast); }
  .round:active { transform: scale(0.94); }
  .best { height: 36px; padding: 0 14px; border-radius: 999px; background: var(--card-glass); border: 1px solid var(--line); display: flex; align-items: center; gap: 8px; font-size: 13px; }

  .tiles { display: flex; justify-content: space-between; gap: 6px; margin-top: 14px; position: relative; z-index: 3; }
  .tiles.bottom { margin-top: 12px; }
  .tile { position: relative; width: 25%; max-width: 76px; display: flex; flex-direction: column; align-items: center; gap: 6px; font-size: 11px; color: var(--muted); background: none; border: none; padding: 0; cursor: pointer; text-align: center; line-height: 1.2; }
  .tile i { width: 56px; height: 56px; border-radius: 18px; background: var(--card-glass); border: 1px solid var(--line); display: flex; align-items: center; justify-content: center; color: var(--ink); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.22); transition: transform var(--fast) var(--spring), background var(--fast); }
  .tile:active i { transform: scale(0.92); }
  .tile:hover i { background: var(--card); }
  .tile:disabled { opacity: 0.4; cursor: default; }
  .soon { position: absolute; top: -7px; right: 2px; padding: 1px 7px; border-radius: 999px; background: var(--accent); color: #fff; font-size: 9.5px; line-height: 15px; z-index: 1; }
  .pick-wrap { position: relative; width: 25%; max-width: 76px; display: flex; justify-content: center; }
  .pick-wrap .tile { width: 100%; }
  .picker { position: absolute; left: 0; bottom: calc(100% + 10px); padding: 8px; border-radius: 20px; background: var(--card); border: 1px solid var(--line); display: grid; grid-template-columns: repeat(3, 64px); gap: 6px; z-index: 5; box-shadow: var(--shadow); animation: rise var(--mid) var(--ease); }
  .picker button { height: 44px; border-radius: 12px; border: none; background: var(--wash); font-size: 14px; cursor: pointer; }
  .picker button.on { background: var(--solid); color: var(--solid-ink); font-weight: 500; }

  .stage { position: relative; flex: 1; min-height: 180px; display: flex; }
  .canvas { position: relative; flex: 1; }
  .ring { position: absolute; left: 50%; top: 50%; width: 70%; aspect-ratio: 1; transform: translate(-50%, -50%) scale(0.6); border-radius: 999px; border: 1.5px solid var(--accent); opacity: 0; pointer-events: none; }
  .cheer .ring { animation: ring 900ms var(--ease) both; }
  @keyframes ring { 0% { opacity: 0.7; transform: translate(-50%, -50%) scale(0.6); } 100% { opacity: 0; transform: translate(-50%, -50%) scale(1.15); } }

  .panel { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 10px; }
  .status { text-align: center; font-size: 13px; color: var(--muted); min-height: 20px; }
  .status.good { color: var(--accent); }
  .shimmer { background: linear-gradient(90deg, var(--accent) 0%, #ffd2b8 50%, var(--accent) 100%); background-size: 200% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: shimmer 1.2s var(--ease) 1; }
  @keyframes shimmer { from { background-position: 100% 0; } to { background-position: -100% 0; } }
  .log { height: 40px; border-radius: 14px; background: var(--wash); display: flex; align-items: center; gap: 10px; padding: 0 14px; overflow-x: auto; white-space: nowrap; font-size: 13px; color: var(--muted); scrollbar-width: none; }
  .log::-webkit-scrollbar { display: none; }
  .log span { flex: none; transition: color var(--fast); }
  .log span:last-child:not(.empty) { color: var(--ink); }
  .log .done { color: var(--muted); opacity: 0.5; }
  .log .cur { color: var(--accent) !important; font-weight: 500; }
  .log .empty { margin: 0 auto; opacity: 0.8; font-family: var(--sans); }
  .note { font-size: 12px; color: var(--muted); text-align: center; }
  .actions { display: flex; gap: 10px; }
  .actions .big { flex: 1; min-height: 56px; font-size: 17px; }
  .actions .big:last-child { flex: 0 0 auto; min-width: 132px; }
  .teachme { align-self: center; display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 14px; border-radius: 999px; border: none; background: transparent; color: var(--accent); font-size: 14px; cursor: pointer; }
  .teach { padding: 16px 18px; display: flex; flex-direction: column; gap: 8px; }
  .trow { display: flex; justify-content: space-between; align-items: center; }
  .teach h3 { font-size: 20px; }
  .teach p { font-size: 14px; }
  .teach .alg { font-size: 16px; color: var(--ink); line-height: 1.5; word-spacing: 4px; }
  .tbtns { display: flex; gap: 8px; margin-top: 4px; }
  .tbtns .btn { flex: 1; }
  .x { width: 36px; height: 36px; border-radius: 999px; border: 1px solid var(--line); background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer; }
  .small { font-size: 12px; }

  /* desktop: big cube on the left, controls on the right */
  .lobby.wide { height: calc(100dvh - 90px); min-height: 560px; max-width: var(--max); margin: 0 auto; padding: 0 40px 32px; flex-direction: row; gap: 40px; align-items: stretch; }
  .wide .stage { flex: 1.4; }
  .wide .panel { flex: 1; max-width: 400px; justify-content: center; gap: 14px; }
  .ptitle { display: flex; align-items: center; justify-content: space-between; }
  .ptitle h1 { font-size: 64px; }
  .sizes { display: flex; gap: 6px; flex-wrap: wrap; }
  .wide .status { text-align: left; font-size: 14px; }
  .wide .note { text-align: left; }
  .row2 { display: flex; gap: 6px; flex-wrap: wrap; }
  .keys { display: flex; align-items: center; gap: 8px; font-size: 13px; }
  .wide .teachme { align-self: flex-start; padding: 0; }
</style>
