<script lang="ts">
  import { t } from '../lib/i18n';
  import { href } from '../lib/router.svelte';
  import Mark from './Mark.svelte';
  import Icon from './Icon.svelte';
  let { page, isLobby }: { page: string; isLobby: boolean } = $props();
  const links = $derived([
    { id: '', label: t('nav.home'), on: page === '' && !isLobby },
    { id: 'timer', label: t('nav.time'), on: page === 'timer' || page === 'stats' },
    { id: 'solve', label: t('nav.solve'), on: page === 'solve' },
    { id: 'play', label: t('nav.play'), on: isLobby },
    { id: 'learn', label: t('nav.learn'), on: page === 'learn' },
  ]);
</script>

<header class="nav">
  <a class="brand" href={href('')} aria-label="parcube home"><Mark size={30} /><span>parcube</span></a>
  <nav aria-label="Main">
    {#each links as l}<a href={href(l.id)} class:on={l.on} aria-current={l.on ? 'page' : undefined}>{l.label}</a>{/each}
  </nav>
  <a class="btn small cta" href={href('timer')}>{t('home.start')}<span class="dot"><Icon name="arrow" size={14} stroke={2.2} /></span></a>
</header>

<style>
  .nav {
    position: sticky; top: 0; z-index: 20;
    max-width: var(--max); margin: 0 auto; padding: 20px 40px;
    display: flex; align-items: center; justify-content: space-between; gap: 24px;
  }
  .nav::before {
    content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none;
    background: linear-gradient(var(--bg) 40%, transparent);
  }
  .brand { display: flex; align-items: center; gap: 10px; font-size: 20px; font-weight: 500; letter-spacing: -0.03em; }
  nav {
    display: flex; gap: 4px; padding: 6px; border-radius: 999px;
    background: var(--card-glass); border: 1px solid var(--line);
    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  }
  nav a { padding: 8px 18px; border-radius: 999px; font-size: 14px; transition: background var(--fast), color var(--fast); }
  nav a:hover { background: var(--hover); }
  nav a.on { background: var(--solid); color: var(--solid-ink); font-weight: 500; }
  .cta { padding: 4px 4px 4px 18px; gap: 10px; }
  .dot { width: 32px; height: 32px; border-radius: 999px; background: var(--accent); color: var(--accent-ink); display: inline-flex; align-items: center; justify-content: center; transition: transform var(--mid) var(--spring); }
  .cta:hover .dot { transform: translateX(3px); }
</style>
