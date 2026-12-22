<script lang="ts">
  import Mark from '../components/Mark.svelte';
  import { t } from '../lib/i18n';
  import { href } from '../lib/router.svelte';
</script>

<div class="page nf">
  <div class="m"><Mark size={72} /></div>
  <h1>{t('nf.title')}</h1>
  <a class="btn solid" href={href('')}>{t('nf.back')}</a>
</div>

<style>
  .nf { min-height: 70dvh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 24px; text-align: center; }
  .m { animation: wob 2.4s var(--ease) infinite; }
  @keyframes wob { 50% { transform: rotate(-8deg) translateY(-4px); } }
  h1 { font-size: clamp(40px, 9vw, 72px); max-width: 640px; }
</style>
