<script lang="ts">
  import { t } from '../lib/i18n';
  import { href } from '../lib/router.svelte';
  import Icon from './Icon.svelte';
</script>

<a class="back" href={href('play')}><Icon name="play" size={20} />{t('nav.back')}</a>

<style>
  .back {
    position: fixed; left: 50%; bottom: max(20px, env(safe-area-inset-bottom)); transform: translateX(-50%); z-index: 30;
    height: 52px; padding: 0 22px 0 16px; border-radius: 999px;
    background: var(--card-glass); border: 1px solid var(--line);
    backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
    display: flex; align-items: center; gap: 10px; font-size: 14px; white-space: nowrap;
    box-shadow: var(--shadow);
    transition: transform var(--fast) var(--ease);
    animation: rise var(--slow) var(--ease) both;
  }
  .back:active { transform: translateX(-50%) scale(0.96); }
</style>
