<script lang="ts">
  import type { Snippet } from 'svelte';
  import Icon from './Icon.svelte';
  import { t } from '../lib/i18n';
  let { open = $bindable(false), title, children }: { open?: boolean; title: string; children: Snippet } = $props();
  $effect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); open = false; } };
    addEventListener('keydown', k, true);
    return () => removeEventListener('keydown', k, true);
  });
</script>

{#if open}
  <div class="scrim" onclick={() => (open = false)} aria-hidden="true"></div>
  <div class="sheet" role="dialog" aria-modal="true" aria-label={title}>
    <div class="grab" aria-hidden="true"></div>
    <div class="head"><h2>{title}</h2><button class="x" type="button" aria-label={t('nav.close')} onclick={() => (open = false)}><Icon name="close" size={18} /></button></div>
    {@render children()}
  </div>
{/if}

<style>
  .scrim { position: fixed; inset: 0; z-index: 70; background: rgba(0, 0, 0, 0.5); animation: fade var(--mid) var(--ease); }
  .sheet {
    position: fixed; z-index: 71; left: 50%; bottom: 0; transform: translateX(-50%);
    width: min(560px, 100%); max-height: 86dvh; overflow-y: auto;
    background: var(--card); border: 1px solid var(--line); border-bottom: none;
    border-radius: 28px 28px 0 0; padding: 10px 20px max(24px, env(safe-area-inset-bottom));
    animation: up var(--mid) var(--ease); box-shadow: 0 -20px 60px rgba(0, 0, 0, 0.3);
  }
  @media (min-width: 900px) { .sheet { bottom: 50%; transform: translate(-50%, 50%); border-radius: 28px; border-bottom: 1px solid var(--line); animation: pop var(--mid) var(--ease); } }
  .grab { width: 40px; height: 4px; border-radius: 999px; background: var(--line-strong); margin: 0 auto 8px; }
  .head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
  .head h2 { font-size: 28px; }
  .x { width: 44px; height: 44px; border-radius: 999px; border: 1px solid var(--line); background: transparent; display: flex; align-items: center; justify-content: center; cursor: pointer; }
  @keyframes up { from { transform: translate(-50%, 100%); } }
  @keyframes pop { from { opacity: 0; transform: translate(-50%, 54%) scale(0.97); } }
  @keyframes fade { from { opacity: 0; } }
</style>
