<script lang="ts">
  let { checked = $bindable(false), label, hint = '' }: { checked?: boolean; label: string; hint?: string } = $props();
</script>

<label class="row">
  <span class="txt"><span>{label}</span>{#if hint}<small>{hint}</small>{/if}</span>
  <input type="checkbox" role="switch" bind:checked />
  <span class="sw" aria-hidden="true"></span>
</label>

<style>
  .row { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 52px; padding: 6px 0; cursor: pointer; }
  .txt { display: flex; flex-direction: column; font-size: 15px; }
  small { color: var(--muted); font-size: 12px; line-height: 1.35; }
  input { position: absolute; opacity: 0; width: 1px; height: 1px; }
  .sw { flex: none; width: 46px; height: 28px; border-radius: 999px; background: var(--line-strong); position: relative; transition: background var(--mid) var(--ease); }
  .sw::after { content: ''; position: absolute; top: 3px; left: 3px; width: 22px; height: 22px; border-radius: 999px; background: var(--ink); transition: transform var(--mid) var(--spring), background var(--mid); }
  input:checked + .sw { background: var(--accent); }
  input:checked + .sw::after { transform: translateX(18px); background: #fff; }
  input:focus-visible + .sw { outline: 2px solid var(--accent); outline-offset: 3px; }
</style>
