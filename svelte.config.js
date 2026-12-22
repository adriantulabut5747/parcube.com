import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// class: directives and {@const} still work; newer Svelte only prefers other forms.
const quiet = new Set(['class_directive_deprecated', 'const_tag_deprecated']);

export default {
  preprocess: vitePreprocess(),
  compilerOptions: { warningFilter: (w) => !quiet.has(w.code) },
};
