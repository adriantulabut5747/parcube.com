import { it, expect } from 'vitest';
import { averageOf, format, best, mean, type Solve } from '../src/lib/timer/stats';
const mk = (ms: number, penalty: Solve['penalty'] = 0): Solve => ({ id: String(ms), puzzle: 3, session: 's', ms, penalty, scramble: '', at: 0 });
it('ao5 drops best and worst', () => {
  expect(averageOf([10, 12, 11, 30, 9].map((x) => mk(x * 1000)), 5)).toBeCloseTo(11000);
});
it('one DNF in ao5 counts as the worst, two make a DNF', () => {
  expect(averageOf([mk(10000), mk(11000), mk(12000), mk(13000), mk(0, 'dnf')], 5)).toBeCloseTo(12000);
  expect(averageOf([mk(10000), mk(11000), mk(12000), mk(0, 'dnf'), mk(0, 'dnf')], 5)).toBe(Infinity);
});
it('+2 adds two seconds', () => { expect(best([mk(9000, 2), mk(12000)])).toBe(11000); expect(mean([mk(1000), mk(3000), mk(0,'dnf')])).toBe(2000); });
it('formats like a stackmat', () => {
  expect(format(9849)).toBe('9.84'); expect(format(62509)).toBe('1:02.50'); expect(format(Infinity)).toBe('DNF'); expect(format(null)).toBe('-');
});
