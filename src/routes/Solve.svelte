<script lang="ts">
  import Icon from '../components/Icon.svelte';
  import { t } from '../lib/i18n';
  import { href } from '../lib/router.svelte';
  import { settings } from '../lib/settings.svelte';

  // Six faces of a flat net, drawn as empty frames that fill in turn.
  const faces = [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]];
</script>

<div class="page solve">
  <span class="badge"><span class="dot"></span>{t('soon')}</span>
  <h1>{t('solve.title')}</h1>
  <p class="lead muted">{t('solve.lead')}</p>

  <div class="net card" aria-hidden="true">
    <svg viewBox="0 0 196 148" width="100%">
      {#each faces as [x, y], k}
        <g transform="translate({x * 48 + 2} {y * 48 + 2})" style="--d: {k * 260}ms">
          {#each [0, 1, 2] as r}{#each [0, 1, 2] as c}
            <rect class="st" x={c * 15 + 1} y={r * 15 + 1} width="13" height="13" rx="3" fill={settings.colors[k]} style="--i: {r * 3 + c}" />
          {/each}{/each}
          <rect x="0" y="0" width="46" height="46" rx="7" fill="none" stroke="var(--line-strong)" stroke-dasharray="3 4" />
        </g>
      {/each}
    </svg>
    <Icon name="camera" size={22} />
  </div>

  <p class="why">{t('solve.why')}</p>
  <div class="acts">
    <a class="btn solid" href={href('play')}>{t('solve.open')}<span class="dot-arrow"><Icon name="arrow" size={16} stroke={2} /></span></a>
  </div>

  <section class="card scan">
    <div class="si"><Icon name="sparkle" size={20} /></div>
    <div><p class="st2">{t('solve.scan')} <span class="badge sm">{t('soon')}</span></p><p class="muted small">{t('solve.scanD')}</p></div>
  </section>
</div>

<style>
  .solve { display: flex; flex-direction: column; gap: 16px; max-width: 620px; padding-top: 32px; }
  .badge { align-self: flex-start; display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; border: 1px solid var(--line); background: var(--card-glass); color: var(--muted); font-size: 13px; }
  .badge.sm { padding: 2px 10px; font-size: 11px; vertical-align: 2px; margin-left: 6px; }
  .dot { width: 6px; height: 6px; border-radius: 999px; background: var(--accent); animation: pulse 1.6s var(--ease) infinite; }
  @keyframes pulse { 50% { opacity: 0.35; } }
  h1 { font-size: clamp(44px, 12vw, 88px); }
  .lead { font-size: var(--t-lead); line-height: 1.45; }
  .net { position: relative; padding: 24px; border-radius: 28px; color: var(--muted); }
  .net :global(svg:last-child) { position: absolute; right: 18px; top: 16px; }
  .st { opacity: 0; animation: fill 5.2s var(--ease) infinite; animation-delay: calc(var(--d) + var(--i) * 22ms); }
  @keyframes fill { 0%, 6% { opacity: 0; transform: scale(0.6); } 14%, 80% { opacity: 1; transform: none; } 92%, 100% { opacity: 0; } }
  .st { transform-box: fill-box; transform-origin: center; }
  .why { font-size: 16px; line-height: 1.55; }
  .acts { display: flex; gap: 8px; }
  .scan { display: flex; gap: 14px; align-items: center; padding: 16px 18px; border-radius: 24px; }
  .si { width: 44px; height: 44px; flex: none; border-radius: 999px; background: var(--wash); display: flex; align-items: center; justify-content: center; color: var(--accent); }
  .st2 { font-size: 16px; }
  .small { font-size: 13px; margin-top: 2px; }
  @media (prefers-reduced-motion: reduce) { .st { animation: none; opacity: 1; } .dot { animation: none; } }
  :global([data-motion='less']) .st { animation: none; opacity: 1; }
</style>
