<script lang="ts">
  import { route } from './lib/router.svelte';
  import { settings, save, resolvedTheme } from './lib/settings.svelte';
  import { t } from './lib/i18n';
  import Nav from './components/Nav.svelte';
  import BackPill from './components/BackPill.svelte';
  import Home from './routes/Home.svelte';
  import Lobby from './routes/Lobby.svelte';
  import Timer from './routes/Timer.svelte';
  import Stats from './routes/Stats.svelte';
  import Learn from './routes/Learn.svelte';
  import AlgSet from './routes/AlgSet.svelte';
  import Lesson from './routes/Lesson.svelte';
  import Solve from './routes/Solve.svelte';
  import NotFound from './routes/NotFound.svelte';

  let wide = $state(typeof matchMedia !== 'undefined' && matchMedia('(min-width: 900px)').matches);
  const standalone = typeof matchMedia !== 'undefined' && matchMedia('(display-mode: standalone)').matches;
  $effect(() => {
    const mq = matchMedia('(min-width: 900px)');
    const on = () => (wide = mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  });

  // keep settings saved and the page theme in step
  $effect(() => {
    JSON.stringify(settings);
    save();
  });
  $effect(() => {
    const apply = () => {
      const th = resolvedTheme();
      document.documentElement.dataset.theme = th;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', th === 'light' ? '#f5f3ee' : '#1d1c1a');
    };
    void settings.theme;
    apply();
    const mq = matchMedia('(prefers-color-scheme: light)');
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  });
  $effect(() => { document.documentElement.dataset.motion = settings.lessMotion ? 'less' : 'full'; });
  $effect(() => { document.documentElement.lang = settings.lang === 'fil' ? 'fil' : 'en'; });

  const page = $derived(route.parts[0] ?? '');
  const showLanding = $derived(page === '' && wide && !standalone);
  const isLobby = $derived(page === 'play' || (page === '' && !showLanding));
  // scroll to top on page change
  $effect(() => { void route.parts.join('/'); window.scrollTo({ top: 0 }); });
  // a readable title for each page
  $effect(() => {
    const names: Record<string, string> = { timer: t('nav.timer'), stats: t('stats.title'), learn: t('learn.title'), solve: t('solve.title'), play: t('nav.play') };
    document.title = names[page] ? `${names[page]} · parcube` : 'parcube · every cube tool in one link';
  });
</script>

{#if wide}<Nav {page} {isLobby} />{/if}

<main class:lobby={isLobby} class:pill={!wide && !isLobby && page !== 'timer'}>
  {#key route.parts.join('/')}
    {#if showLanding || page === 'home'}<Home />
    {:else if isLobby}<Lobby {wide} />
    {:else if page === 'timer'}<Timer {wide} />
    {:else if page === 'stats'}<Stats />
    {:else if page === 'learn' && route.parts[1] === 'lesson'}<Lesson id={route.parts[2] ?? 'notation'} />
    {:else if page === 'learn' && route.parts[1]}<AlgSet set={route.parts[1]} caseId={route.parts[2]} />
    {:else if page === 'learn'}<Learn />
    {:else if page === 'solve'}<Solve />
    {:else}<NotFound />
    {/if}
  {/key}
</main>

{#if !wide && !isLobby && page !== 'timer'}<BackPill />{/if}

<style>
  main { min-height: 100dvh; }
  main.lobby { min-height: 0; }
  /* room under the content so the floating Back to the cube button never covers it */
  main.pill { padding-bottom: calc(96px + env(safe-area-inset-bottom)); }
</style>
