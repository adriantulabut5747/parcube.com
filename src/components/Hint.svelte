<script lang="ts">
  // A first-use hint that shows once and remembers it was seen.
  import { settings } from '../lib/settings.svelte';
  import { t } from '../lib/i18n';
  let { id, text, sub = '' }: { id: string; text: string; sub?: string } = $props();
  let show = $state(false);
  $effect(() => {
    if (settings.hints[id]) return;
    const timer = setTimeout(() => (show = true), 900);
    return () => clearTimeout(timer);
  });
  function done() { show = false; settings.hints[id] = true; }
</script>

{#if show && !settings.hints[id]}
  <div class="hint rise" role="status">
    <svg class="hand" width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
      <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10M12 10V8.5a1.5 1.5 0 0 1 3 0V11M15 11v-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-.5a6 6 0 0 1-5-2.7L4 14.5a1.5 1.5 0 0 1 2.4-1.8L9 15" />
    </svg>
    <div><p>{text}</p>{#if sub}<p class="sub">{sub}</p>{/if}</div>
    <button type="button" onclick={done}>{t('hint.dismiss')}</button>
  </div>
{/if}

<style>
  .hint {
    position: absolute; left: 50%; bottom: 8px; transform: translateX(-50%); z-index: 4;
    width: min(360px, calc(100% - 16px)); padding: 12px 12px 12px 14px; border-radius: 20px;
    background: var(--card); border: 1px solid var(--line); box-shadow: var(--shadow);
    display: flex; align-items: center; gap: 12px; font-size: 13px; line-height: 1.35;
  }
  .hint div { flex: 1; }
  .sub { color: var(--muted); margin-top: 2px; }
  .hand { flex: none; color: var(--accent); animation: swipe 1.8s var(--ease) infinite; }
  @keyframes swipe { 0%, 100% { transform: translateX(-4px); } 50% { transform: translateX(6px); } }
  button { flex: none; min-height: 40px; padding: 0 14px; border-radius: 999px; border: none; background: var(--solid); color: var(--solid-ink); font-size: 13px; font-weight: 500; cursor: pointer; }
</style>
