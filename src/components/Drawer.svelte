<script lang="ts">
  import { t } from '../lib/i18n';
  import { settings, STANDARD_COLORS } from '../lib/settings.svelte';
  import Toggle from './Toggle.svelte';
  import Segmented from './Segmented.svelte';
  import Icon from './Icon.svelte';
  import Mark from './Mark.svelte';
  import { install, askInstall } from '../lib/install.svelte';

  let { open = $bindable(false), side = 'left' }: { open?: boolean; side?: 'left' | 'right' } = $props();
  const NAMES = ['U', 'R', 'F', 'D', 'L', 'B'];
  let panel = $state<HTMLElement | undefined>();

  $effect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    queueMicrotask(() => panel?.querySelector<HTMLElement>('button, input, a')?.focus());
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') open = false; };
    addEventListener('keydown', key);
    return () => { removeEventListener('keydown', key); prev?.focus?.(); };
  });
</script>

{#if open}
  <div class="scrim" onclick={() => (open = false)} aria-hidden="true"></div>
  <div bind:this={panel} class="panel {side}" role="dialog" aria-modal="true" aria-label={t('nav.menu')}>
    <div class="head">
      <h2>{t('nav.menu')}</h2>
      <button class="x" type="button" aria-label={t('nav.close')} onclick={() => (open = false)}><Icon name="close" size={18} /></button>
    </div>

    <section>
      <h3><Icon name="globe" size={16} />{t('drawer.language')}</h3>
      <Segmented label={t('drawer.language')} bind:value={settings.lang} options={[{ value: 'en', label: 'English' }, { value: 'fil', label: 'Filipino' }]} />
    </section>

    <section>
      <h3><Icon name="moon" size={16} />{t('drawer.theme')}</h3>
      <Segmented label={t('drawer.theme')} bind:value={settings.theme} options={[{ value: 'dark', label: t('theme.dark') }, { value: 'light', label: t('theme.light') }, { value: 'system', label: t('theme.system') }]} />
    </section>

    <section>
      <h3><Icon name="play" size={16} />{t('drawer.finish')}</h3>
      <Segmented label={t('drawer.finish')} bind:value={settings.finish} options={[{ value: 'gloss', label: t('finish.gloss') }, { value: 'matte', label: t('finish.matte') }, { value: 'metal', label: t('finish.metal') }, { value: 'glass', label: t('finish.glass') }]} />
      <Toggle bind:checked={settings.lite} label={t('set.lite')} hint={t('set.liteD')} />
    </section>

    <section>
      <h3><Icon name="palette" size={16} />{t('drawer.colors')}</h3>
      <div class="swatches">
        {#each settings.colors as c, i}
          <label class="sw" style="--c:{c}">
            <input type="color" value={c} oninput={(e) => (settings.colors[i] = (e.currentTarget as HTMLInputElement).value)} aria-label="{NAMES[i]} face colour" />
            <span>{NAMES[i]}</span>
          </label>
        {/each}
      </div>
      {#if settings.colors.join() !== STANDARD_COLORS.join()}
        <button class="link" type="button" onclick={() => (settings.colors = [...STANDARD_COLORS])}>{t('set.resetColors')}</button>
      {/if}
      <Toggle bind:checked={settings.letters} label={t('set.letters')} hint={t('set.lettersD')} />
    </section>

    <section>
      <h3><Icon name="sound" size={16} />{t('drawer.sound')}</h3>
      <Toggle bind:checked={settings.sound} label={t('set.sound')} />
      <Toggle bind:checked={settings.vibrate} label={t('set.vibrate')} />
      <Toggle bind:checked={settings.lessMotion} label={t('set.lessMotion')} />
    </section>

    {#if install.prompt}
      <section class="inst">
        <div><p class="it">{t('install.title')}</p><p class="muted small">{t('install.body')}</p></div>
        <button class="btn solid small" type="button" onclick={askInstall}>{t('install.button')}</button>
      </section>
    {/if}

    <section class="about">
      <h3><Icon name="info" size={16} />{t('drawer.about')}</h3>
      <p>{t('about.body')}</p>
      <p class="muted small">{t('about.credits')}</p>
      <div class="sig"><Mark size={20} /><span>parcube · {t('app.tagline')}</span></div>
    </section>
  </div>
{/if}

<style>
  .scrim { position: fixed; inset: 0; z-index: 60; background: rgba(0, 0, 0, 0.5); animation: fade var(--mid) var(--ease); }
  .panel {
    position: fixed; top: 0; bottom: 0; z-index: 61; width: min(360px, 88vw);
    background: var(--card); border-right: 1px solid var(--line);
    padding: max(20px, env(safe-area-inset-top)) 20px 32px; overflow-y: auto; overscroll-behavior: contain;
    animation: slideL var(--mid) var(--ease);
    box-shadow: 0 0 60px rgba(0, 0, 0, 0.35);
  }
  .panel.left { left: 0; }
  .panel.right { right: 0; left: auto; border-right: none; border-left: 1px solid var(--line); animation-name: slideR; }
  .head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
  .head h2 { font-size: 30px; }
  .x { width: 44px; height: 44px; border-radius: 999px; border: 1px solid var(--line); background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer; }
  section { padding: 18px 0; border-bottom: 1px solid var(--line); display: flex; flex-direction: column; gap: 10px; }
  section:last-child { border-bottom: none; }
  h3 { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--muted); font-weight: 500; letter-spacing: 0.02em; }
  .swatches { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; }
  .sw { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; font-size: 11px; color: var(--muted); cursor: pointer; }
  .sw::before { content: ''; width: 100%; aspect-ratio: 1; border-radius: 12px; background: var(--c); box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.15); transition: transform var(--fast) var(--spring); }
  .sw:hover::before { transform: scale(1.06); }
  .sw input { position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%; }
  .link { align-self: flex-start; background: none; border: none; color: var(--accent); padding: 4px 0; cursor: pointer; font-size: 14px; }
  .about p { font-size: 14px; line-height: 1.5; }
  .inst { flex-direction: row; align-items: center; justify-content: space-between; gap: 12px; }
  .it { font-size: 15px; font-weight: 500; }
  .small { font-size: 12px; }
  .sig { display: flex; align-items: center; gap: 8px; color: var(--muted); font-size: 12px; margin-top: 6px; }
  @keyframes slideL { from { transform: translateX(-100%); } }
  @keyframes slideR { from { transform: translateX(100%); } }
  @keyframes fade { from { opacity: 0; } }
</style>
