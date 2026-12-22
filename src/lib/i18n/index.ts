import { en, type Key } from './en';
import { fil } from './fil';
import { settings } from '../settings.svelte';

export type { Key };

export function t(key: Key, vars?: Record<string, string | number>): string {
  let s = (settings.lang === 'fil' ? fil[key] : undefined) ?? en[key] ?? key;
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
  return s;
}
