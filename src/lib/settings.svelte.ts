// Settings kept on this device.
export type Theme = 'dark' | 'light' | 'system';
export type Finish = 'gloss' | 'matte' | 'metal' | 'glass';
export type Lang = 'en' | 'fil';

export interface Settings {
  theme: Theme;
  lang: Lang;
  finish: Finish;
  colors: string[]; // U R F D L B
  letters: boolean; // sticker letters for colour-blind cubers
  lessMotion: boolean;
  lite: boolean; // simpler 3D for slow phones
  sound: boolean;
  vibrate: boolean;
  inspection: boolean;
  puzzle: number; // lobby cube size
  timerPuzzle: number;
  session: string;
  sessions: string[];
  hints: Record<string, boolean>;
  learned: Record<string, boolean>;
  lessonStep: Record<string, number>;
}

export const STANDARD_COLORS = ['#ECEDEF', '#EF5B5B', '#3DBE7A', '#F4D35E', '#F59A3E', '#4D7CFE'];
export const COLOR_LETTERS = ['W', 'R', 'G', 'Y', 'O', 'B'];

const KEY = 'parcube.settings.v1';
const defaults: Settings = {
  theme: 'dark',
  lang: 'en',
  finish: 'gloss',
  colors: [...STANDARD_COLORS],
  letters: false,
  lessMotion: false,
  lite: false,
  sound: false,
  vibrate: false,
  inspection: false,
  puzzle: 3,
  timerPuzzle: 3,
  session: 'Session 1',
  sessions: ['Session 1'],
  hints: {},
  learned: {},
  lessonStep: {},
};

function load(): Settings {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
    if (raw) return { ...defaults, ...JSON.parse(raw) };
  } catch { /* storage blocked or broken: use defaults */ }
  const s = { ...defaults };
  if (typeof navigator !== 'undefined' && /^fil|^tl/i.test(navigator.language)) s.lang = 'fil';
  return s;
}

export const settings: Settings = $state(load());

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch { /* ignore */ }
}

export function resolvedTheme(): 'dark' | 'light' {
  if (settings.theme !== 'system') return settings.theme;
  return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function reducedMotion() {
  return settings.lessMotion || (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
}
