<script lang="ts" generics="T extends string | number">
  let { value = $bindable(), options, label }: { value: T; options: { value: T; label: string }[]; label: string } = $props();
</script>

<div class="seg" role="radiogroup" aria-label={label}>
  {#each options as o}
    <button type="button" role="radio" aria-checked={value === o.value} class:on={value === o.value} onclick={() => (value = o.value)}>{o.label}</button>
  {/each}
</div>

<style>
  .seg { display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: var(--wash); flex-wrap: wrap; }
  button { flex: 1; min-height: 40px; padding: 0 12px; border-radius: 999px; border: none; background: transparent; color: var(--muted); font-size: 14px; cursor: pointer; transition: background var(--fast), color var(--fast); white-space: nowrap; }
  button:hover { color: var(--ink); }
  button.on { background: var(--solid); color: var(--solid-ink); font-weight: 500; }
</style>
