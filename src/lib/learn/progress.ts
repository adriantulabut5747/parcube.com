// How far someone has got with each lesson and algorithm set.
import { settings } from '../settings.svelte';
import { SETS, type SetKey } from '../algs';
import { LESSONS } from '../lessons';

export const SET_ORDER: SetKey[] = ['2lll', 'f2l', 'oll', 'pll'];
export const lkey = (set: string, id: string) => `${set}:${id}`;

export function learnedCount(set: SetKey): number {
  return SETS[set].filter((c) => settings.learned[lkey(set, c.id)]).length;
}

/** Steps seen in a lesson, counting the one on screen. */
export function lessonSeen(id: string): number {
  const l = LESSONS.find((x) => x.id === id);
  if (!l) return 0;
  const at = settings.lessonStep[id];
  return at === undefined ? 0 : Math.min(l.steps.length, at + 1);
}

/** The case art each set uses. */
export function artKind(set: SetKey, group: string): 'oll' | 'pll' | 'f2l' {
  if (set === 'f2l') return 'f2l';
  if (set === 'pll') return 'pll';
  if (set === 'oll') return 'oll';
  return group === 'perm' ? 'pll' : 'oll';
}

export const groupLabel = (g: string) => {
  const w = g.replace(/-/g, ' ');
  return w.length <= 2 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1);
};
