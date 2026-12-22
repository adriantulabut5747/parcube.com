// Solve times and the averages cubers use (WCA rules: drop the best and worst 5%).
export type Penalty = 0 | 2 | 'dnf';
export interface Solve {
  id: string;
  puzzle: number; // 2..7
  session: string;
  ms: number; // raw time
  penalty: Penalty;
  scramble: string;
  at: number; // epoch ms
}

/** Time that counts, in ms; Infinity for a DNF. */
export function effective(s: Pick<Solve, 'ms' | 'penalty'>): number {
  if (s.penalty === 'dnf') return Infinity;
  return s.ms + (s.penalty === 2 ? 2000 : 0);
}

/** Average of the last k solves (newest last). null if not enough solves; Infinity if it is a DNF average. */
export function averageOf(list: Solve[], k: number): number | null {
  if (list.length < k) return null;
  const xs = list.slice(-k).map(effective).sort((a, b) => a - b);
  const trim = k <= 12 ? 1 : Math.ceil(k * 0.05);
  const kept = xs.slice(trim, k - trim);
  if (kept.some((x) => !isFinite(x))) return Infinity;
  return kept.reduce((a, b) => a + b, 0) / kept.length;
}

export function mean(list: Solve[]): number | null {
  const xs = list.map(effective).filter(isFinite);
  if (!xs.length) return null;
  return xs.reduce((a, b) => a + b, 0) / xs.length;
}

export function best(list: Solve[]): number | null {
  const xs = list.map(effective).filter(isFinite);
  return xs.length ? Math.min(...xs) : null;
}

/** Best rolling average of k over the whole list. */
export function bestAverage(list: Solve[], k: number): number | null {
  let b: number | null = null;
  for (let i = k; i <= list.length; i++) {
    const a = averageOf(list.slice(0, i), k);
    if (a !== null && isFinite(a) && (b === null || a < b)) b = a;
  }
  return b;
}

/** 12.34, 1:02.50, DNF. Hundredths are truncated, as stackmat timers do. */
export function format(ms: number | null | undefined, empty = '-'): string {
  if (ms === null || ms === undefined) return empty;
  if (!isFinite(ms)) return 'DNF';
  const cs = Math.floor(ms / 10);
  const m = Math.floor(cs / 6000), s = Math.floor((cs % 6000) / 100), h = cs % 100;
  const hh = String(h).padStart(2, '0');
  return m ? `${m}:${String(s).padStart(2, '0')}.${hh}` : `${s}.${hh}`;
}

export function formatSolve(s: Solve): string {
  if (s.penalty === 'dnf') return 'DNF';
  return format(effective(s)) + (s.penalty === 2 ? '+' : '');
}
