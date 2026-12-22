<script lang="ts">
  import Cube3D from '../components/Cube3D.svelte';
  import Icon from '../components/Icon.svelte';
  import { t } from '../lib/i18n';
  import { href } from '../lib/router.svelte';
  import { settings } from '../lib/settings.svelte';
  import { Cube } from '../lib/cube/model';
  import { iso } from '../lib/cube/art';
  import { randomMoves } from '../lib/cube/random';

  // A fixed, pretty 4x4 for the simulator row.
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const mini = new Cube(4).apply(randomMoves(4, 24, rand));
  const miniPolys = $derived(iso(mini, settings.colors, { cx: 60, cy: 64, s: 44, shadeSides: true }));
  const sizes = [2, 3, 4, 5, 6, 7];
  // On touch screens the hero cube only turns by itself, so the page still scrolls.
  const fine = typeof matchMedia !== 'undefined' && matchMedia('(pointer: fine)').matches;

  const rows = [
    { n: '01', title: 'home.r1', body: 'home.r1d', to: 'timer' },
    { n: '02', title: 'home.r2', body: 'home.r2d', to: 'solve' },
    { n: '03', title: 'home.r3', body: 'home.r3d', to: 'play' },
    { n: '04', title: 'home.r4', body: 'home.r4d', to: 'learn' },
    { n: '05', title: 'home.r5', body: 'home.r5d', to: 'learn/lesson/beginner' },
  ] as const;
  const steps = [['home.s1', 'home.s1d', 'learn/lesson/notation'], ['home.s2', 'home.s2d', 'learn/lesson/beginner'], ['home.s3', 'home.s3d', 'play']] as const;
  const faq = [['home.q1', 'home.a1'], ['home.q2', 'home.a2'], ['home.q3', 'home.a3'], ['home.q4', 'home.a4']] as const;
</script>

<div class="home">
  <section class="hero wrap">
    <div class="glow" style="right: -160px; top: 0; width: 820px; height: 660px"></div>
    <div class="copy">
      <span class="eyebrow"><span class="dot"></span>{t('home.eyebrow')}</span>
      <h1>{t('home.title')}</h1>
      <p class="lead">{t('home.lead')}</p>
      <div class="ctas">
        <a class="btn solid big" href={href('timer')}>{t('home.start')}<span class="dot-arrow"><Icon name="arrow" size={18} stroke={2} /></span></a>
        <a class="btn ghost big" href={href('play')}>{t('home.solve')}</a>
      </div>
    </div>
    <div class="art">
      <Cube3D n={3} idle={true} turnable={false} spinnable={fine} sound={false} label="A 3D cube turning by itself" />
    </div>
  </section>

  <section class="wrap sizes">
    <p class="kicker">{t('home.sizes')}</p>
    <div class="chips">
      {#each sizes as n}<a class="chip" href={href(`play?n=${n}`)}>{n}x{n}</a>{/each}
    </div>
  </section>

  <section class="wrap rows">
    {#each rows as r}
      <a class="row" href={href(r.to)}>
        <span class="num mono">{r.n}</span>
        <div class="txt"><div class="rowtitle">{t(r.title)}</div><p>{t(r.body)}</p></div>
        <div class="tile card">
          {#if r.n === '01'}
            <span class="mono big9">9.84</span><span class="accent small">{t('home.r1c')}</span>
          {:else if r.n === '02'}
            <Icon name="camera" size={30} /><span class="soon">{t('home.r2c')}</span>
          {:else if r.n === '03'}
            <svg width="112" height="116" viewBox="0 0 120 124" aria-hidden="true">
              {#each miniPolys as p}<polygon points={p.pts} fill={p.fill} stroke={p.fill} stroke-width="1" stroke-linejoin="round" />{/each}
            </svg>
          {:else if r.n === '04'}
            <span class="mono alg">R U R' U' R' F R2 U' R'</span><span class="muted small">T perm · PLL</span>
          {:else}
            <div class="prog">
              <span class="muted small">{t('home.r5c')}</span>
              <span class="bar"><span style="width: 43%"></span></span>
              <span>{t('home.r5s')}</span>
            </div>
          {/if}
        </div>
      </a>
    {/each}
  </section>

  <section class="cream">
    <div class="wrap">
      <h2>{t('home.stepsTitle')}</h2>
      <div class="steps">
        {#each steps as [h, d, to], i}
          <a class="step" href={href(to)}>
            <div class="mono accent">0{i + 1}</div>
            <h3>{t(h)}</h3>
            <p>{t(d)}</p>
          </a>
        {/each}
      </div>
      <div class="faq">
        <h2>{t('home.faq')}</h2>
        <div class="qs">
          {#each faq as [q, a]}
            <details>
              <summary>{t(q)}<Icon name="plus" size={18} /></summary>
              <p>{t(a)}</p>
            </details>
          {/each}
        </div>
      </div>
    </div>
  </section>

  <section class="closing">
    <div class="glow" style="left: 50%; top: 80px; width: 640px; height: 400px; transform: translateX(-50%)"></div>
    <h2 class="big">{t('home.closing')}</h2>
    <a class="circle" href={href('timer')} aria-label={t('home.start')}><Icon name="arrow" size={36} stroke={2} /></a>
    <p class="foot">{t('home.footer')}</p>
  </section>
</div>

<style>
  .home { overflow: hidden; }
  .wrap { max-width: var(--max); margin: 0 auto; padding-left: 20px; padding-right: 20px; position: relative; }
  .hero { padding-top: 40px; padding-bottom: 72px; display: flex; flex-direction: column; gap: 24px; }
  .copy { position: relative; }
  .eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--card-glass); color: var(--muted); font-size: 13px; }
  .dot { width: 6px; height: 6px; border-radius: 999px; background: var(--accent); }
  h1 { margin-top: 24px; animation: rise var(--slow) var(--ease) both; }
  .lead { margin-top: 22px; max-width: 470px; color: var(--muted); font-size: var(--t-lead); line-height: 1.45; animation: rise var(--slow) var(--ease) 80ms both; }
  .ctas { margin-top: 32px; display: flex; gap: 12px; flex-wrap: wrap; animation: rise var(--slow) var(--ease) 160ms both; }
  .btn.big { min-height: 56px; font-size: 16px; padding: 0 24px; }
  .btn.big .dot-arrow { margin-right: -16px; }
  .art { position: relative; height: min(92vw, 460px); }

  .sizes { padding-bottom: 96px; }
  .kicker { margin-bottom: 16px; color: var(--muted); font-size: 13px; letter-spacing: 0.04em; text-transform: uppercase; }
  .chips { display: flex; gap: 8px; flex-wrap: wrap; }
  .chips .chip { min-height: 44px; padding: 0 18px; background: var(--card); color: var(--ink); }

  .rows { padding-bottom: 120px; }
  .row { display: grid; grid-template-columns: 44px 1fr; gap: 12px 16px; padding: 32px 0; border-top: 1px solid var(--line); align-items: center; }
  .num { color: var(--muted); font-size: 15px; align-self: start; padding-top: 10px; }
  .rowtitle { font-family: var(--serif); font-size: 48px; letter-spacing: -0.05em; line-height: 0.98; transition: color var(--fast), transform var(--mid) var(--ease); }
  .row:hover .rowtitle { color: var(--accent); transform: translateX(6px); }
  .txt p { margin-top: 12px; color: var(--muted); font-size: 16px; max-width: 460px; }
  .tile { grid-column: 2; width: 100%; max-width: 280px; height: 140px; border-radius: 20px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; transition: transform var(--mid) var(--spring), border-color var(--fast); }
  .row:hover .tile { transform: translateY(-4px) rotate(-1deg); border-color: var(--line-strong); }
  .big9 { font-size: 46px; letter-spacing: -0.04em; }
  .small { font-size: 13px; }
  .soon { font-size: 13px; padding: 4px 12px; border-radius: 999px; border: 1px solid var(--line); color: var(--muted); }
  .alg { font-size: 15px; text-align: center; padding: 0 20px; }
  .prog { display: flex; flex-direction: column; gap: 10px; width: 100%; padding: 0 26px; }
  .bar { height: 6px; border-radius: 999px; background: var(--line); overflow: hidden; }
  .bar span { display: block; height: 100%; background: var(--accent); }

  .cream { background: #f2f0eb; color: #1d1c1a; border-radius: 40px 40px 0 0; padding: 88px 0 100px; --muted: #5d6067; --line: #1d1c1a1f; }
  :global([data-theme='light']) .cream { background: #e9e5dc; }
  .steps { margin-top: 40px; display: grid; grid-template-columns: 1fr; gap: 16px; }
  .step { padding: 28px; border-radius: 24px; background: #fff; box-shadow: 0 30px 60px -40px #1d1c1a40; transition: transform var(--mid) var(--spring), box-shadow var(--mid); }
  .step:hover { transform: translateY(-4px); box-shadow: 0 34px 60px -36px #1d1c1a55; }
  .step .mono { font-size: 14px; color: #C9622F; }
  .step h3 { margin: 14px 0 8px; font-size: 22px; }
  .step p { color: var(--muted); font-size: 15px; }
  .faq { margin-top: 80px; display: flex; flex-direction: column; gap: 24px; }
  details { border-top: 1px solid var(--line); }
  details:last-child { border-bottom: 1px solid var(--line); }
  summary { list-style: none; display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 64px; font-size: 19px; font-weight: 500; cursor: pointer; }
  summary::-webkit-details-marker { display: none; }
  summary :global(svg) { flex: none; transition: transform var(--mid) var(--ease); }
  details[open] summary :global(svg) { transform: rotate(45deg); }
  details p { padding: 0 0 22px; color: var(--muted); max-width: 560px; }

  .closing { position: relative; padding: 120px 20px 60px; text-align: center; }
  .closing .big { position: relative; font-size: clamp(56px, 12vw, 112px); }
  .circle { position: relative; margin: 44px auto 0; width: 112px; height: 112px; border-radius: 999px; background: var(--solid); color: var(--accent); display: flex; align-items: center; justify-content: center; box-shadow: 0 30px 60px -30px #000000b3; transition: transform var(--mid) var(--spring); }
  .circle:hover { transform: scale(1.06) rotate(-8deg); }
  .circle:active { transform: scale(0.96); }
  .foot { position: relative; margin-top: 96px; color: var(--muted); font-size: 13px; }

  @media (min-width: 900px) {
    .wrap { padding-left: 40px; padding-right: 40px; }
    .hero { flex-direction: row; align-items: center; padding-top: 64px; padding-bottom: 120px; gap: 40px; }
    .copy { flex: 1 1 560px; min-width: 0; }
    .art { flex: 1 1 420px; height: 520px; }
    .sizes { padding-bottom: 140px; }
    .rows { padding-bottom: 180px; }
    .row { grid-template-columns: 80px 1fr 280px; gap: 40px; padding: 44px 0; }
    .num { font-size: 20px; padding-top: 14px; }
    .rowtitle { font-size: 72px; }
    .txt p { font-size: 17px; }
    .tile { grid-column: auto; height: 150px; }
    .cream { border-radius: 56px 56px 0 0; padding: 120px 0 140px; }
    .steps { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; margin-top: 56px; }
    .faq { flex-direction: row; gap: 40px; margin-top: 96px; }
    .faq h2 { flex: 1 1 280px; }
    .qs { flex: 2 1 520px; }
    .closing { padding: 160px 40px 80px; }
    .foot { margin-top: 120px; }
  }
</style>
