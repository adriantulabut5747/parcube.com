<script lang="ts">
  import Sheet from './Sheet.svelte';
  import Icon from './Icon.svelte';
  import { t } from '../lib/i18n';
  import { href } from '../lib/router.svelte';
  import { formatSolve, type Solve, type Penalty } from '../lib/timer/stats';
  import { shareTime } from '../lib/share';
  import { settings } from '../lib/settings.svelte';

  let { solve = $bindable(null), onPenalty, onDelete, ao5 = '', ao12 = '' }: {
    solve: Solve | null;
    onPenalty: (s: Solve, p: Penalty) => void;
    onDelete: (s: Solve) => void;
    ao5?: string; ao12?: string;
  } = $props();
  let open = $state(false);
  $effect(() => { open = !!solve; });
  $effect(() => { if (!open) solve = null; });
  const when = $derived(solve ? new Date(solve.at).toLocaleString(settings.lang === 'fil' ? 'fil-PH' : undefined, { dateStyle: 'medium', timeStyle: 'short' }) : '');
</script>

<Sheet bind:open title={solve ? formatSolve(solve) : ''}>
  {#if solve}
    {@const s = solve}
    <p class="meta muted">{s.puzzle}x{s.puzzle} · {s.session} · {when}</p>
    <h3 class="lbl">{t('stats.scramble')}</h3>
    <p class="mono scr">{s.scramble}</p>
    <div class="pen">
      <button class="chip" class:on={s.penalty === 0} type="button" onclick={() => onPenalty(s, 0)}>OK</button>
      <button class="chip" class:on={s.penalty === 2} type="button" onclick={() => onPenalty(s, 2)}>+2</button>
      <button class="chip" class:on={s.penalty === 'dnf'} type="button" onclick={() => onPenalty(s, 'dnf')}>DNF</button>
    </div>
    <div class="btns">
      <a class="btn solid" href={href(`play?n=${s.puzzle}&alg=${encodeURIComponent(s.scramble)}`)}><Icon name="play" size={18} />{t('stats.replay')}</a>
      <button class="btn" type="button" onclick={() => shareTime({ time: formatSolve(s), puzzle: s.puzzle, ao5, ao12, caption: t('share.text', { puzzle: `${s.puzzle}x${s.puzzle}` }) })}><Icon name="share" size={18} />{t('share.button')}</button>
      <button class="btn ghost danger" type="button" onclick={() => { onDelete(s); open = false; }}><Icon name="trash" size={18} />{t('timer.delete')}</button>
    </div>
  {/if}
</Sheet>

<style>
  .meta { font-size: 13px; margin-bottom: 16px; }
  .lbl { font-size: 12px; color: var(--muted); font-weight: 500; margin-bottom: 6px; }
  .scr { font-size: 15px; line-height: 1.6; word-spacing: 3px; padding: 12px 14px; border-radius: 14px; background: var(--wash); }
  .pen { display: flex; gap: 6px; margin: 16px 0; }
  .btns { display: flex; flex-wrap: wrap; gap: 8px; }
  .btns .btn { flex: 1 1 auto; }
  .danger { color: var(--danger); }
</style>
