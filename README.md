# parcube

All your cubing essentials in one link: a cube timer, a 3D cube from 2x2 to 7x7 that solves itself, every OLL, PLL and F2L case, and lessons from your first solve to two-look last layer. Free, no account, works offline.

## What is in it

| Page | Address | What it does |
| --- | --- | --- |
| The cube (lobby) | `#/play`, and `#/` on phones | 3D cube you turn by swiping a row or column; drag empty space to look around. Scramble, Solve it (2x2 and 3x3 use a real solver, bigger cubes rewind your moves), Teach me this solve (beginner method on your own scramble), undo, reset, sizes 2x2 to 7x7, keyboard moves. |
| Landing | `#/` on computers, `#/home` anywhere | The website front page. |
| Timer | `#/timer` | Hold space or the screen, let go to start, any key or tap to stop. WCA scrambles from cubing.js, optional 15 s inspection (+2 and DNF), sessions, best, ao5, ao12, share card, replay a scramble on the cube. |
| Stats | `#/stats` | Every average now and at its best, a chart of recent solves, the full list. |
| Learn | `#/learn` | Your path, lessons and algorithm sets with learned ticks. |
| Algorithm sets | `#/learn/pll`, `oll`, `f2l`, `2lll` | 21 PLL, 57 OLL, 41 F2L and 16 two-look cases, each drawn from its algorithm and played on a 3D cube. |
| Lessons | `#/learn/lesson/notation`, `beginner`, `twolook` | One idea per screen, each on a 3D cube with the pieces that matter lit up. |
| Photo solver | `#/solve` | Coming soon. |

Times, settings and learned cases stay in the browser on this device (IndexedDB and localStorage). Nothing is sent anywhere. English and Filipino.

## Run it

```sh
npm install
npm run dev      # local server
npm test         # tests: cube model, solver, every algorithm case, timer maths, every page renders
npm run check    # type and Svelte checks
npm run build    # site in dist/
```

`npm run build` first runs `scripts/icons.mjs`, which draws any missing icon or share picture in `public/`.

## Put it online with GitHub Pages

Every push to `main` runs `.github/workflows/pages.yml`, which builds the site and publishes `dist/` to the `gh-pages` branch. GitHub Pages serves that branch at https://adriantulabut5747.github.io/parcube.com/ (Settings, Pages, source: deploy from the `gh-pages` branch, root folder). The site uses relative paths and hash routes, so it works under that subfolder.

## Or put it online with Cloudflare Pages

1. In Cloudflare, Workers and Pages, Create, Pages, Connect to Git, pick this repo.
2. Build command `npm run build`, output folder `dist`, Node 22.
3. Each push to `main` then goes live at the free `*.pages.dev` address. A custom domain can be added later under Custom domains.
4. For visitor counts without cookies, turn on Web Analytics for the site in Cloudflare. No code change is needed.

The site uses relative paths and hash routes, so it also works from any folder or static host.

## How it is built

- Svelte 5, Vite and TypeScript. No server.
- `src/lib/cube/model.ts`: a sticker model for any n x n cube, with full notation (wide moves, slices, rotations).
- `src/lib/cube/view3d.ts`: the three.js cube, with rounded cubies, four finishes, swipe turns that follow your finger and spring into place.
- `src/lib/cube/solve.ts`: scrambles and solving through cubing.js, loaded only when needed. `beginner.ts` breaks any 3x3 solve into the seven beginner stages.
- `src/lib/algs/`: the algorithm sets. `tests/algs.test.ts` proves every case is distinct and touches only what it should.
- `public/sw.js`: offline support; the app can be installed from the browser.

## Licences

parcube's own code: all rights reserved (see `package.json`). It uses:

- [cubing.js](https://github.com/cubing/cubing.js), MPL-2.0 or GPL-3.0, for scrambles and solving
- [three.js](https://threejs.org), MIT
- [Svelte](https://svelte.dev), MIT
- Inter Tight, Source Serif 4 and JetBrains Mono through Fontsource, SIL Open Font License 1.1
