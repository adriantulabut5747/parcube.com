// Renders every page on the server to catch markup and logic errors without a browser.
import { describe, it, expect, beforeAll } from 'vitest';
import { render } from 'svelte/server';

const pages = ['', 'home', 'play', 'timer', 'stats', 'learn', 'learn/pll', 'learn/pll/t', 'learn/oll/27', 'learn/f2l/1', 'learn/2lll', 'learn/lesson/notation', 'learn/lesson/beginner', 'learn/lesson/twolook', 'solve', 'nowhere', 'learn/zzz', 'learn/pll/zzz'];

let App: typeof import('../src/App.svelte').default;
let route: typeof import('../src/lib/router.svelte').route;
let settings: typeof import('../src/lib/settings.svelte').settings;

beforeAll(async () => {
  (globalThis as unknown as { location: { hash: string } }).location = { hash: '' };
  App = (await import('../src/App.svelte')).default;
  route = (await import('../src/lib/router.svelte')).route;
  settings = (await import('../src/lib/settings.svelte')).settings;
});

describe('every page renders', () => {
  for (const lang of ['en', 'fil'] as const) {
    for (const p of pages) {
      it(`${lang} #/${p}`, () => {
        settings.lang = lang;
        route.parts = p.split('/').filter(Boolean);
        route.query = new URLSearchParams();
        const { body } = render(App);
        expect(body.length).toBeGreaterThan(200);
        expect(body).not.toMatch(/undefined|NaN|\[object Object\]/);
        if (p === 'nowhere' || p.endsWith('zzz')) expect(body).toMatch(/does not exist|Walang/);
      });
    }
  }
});
