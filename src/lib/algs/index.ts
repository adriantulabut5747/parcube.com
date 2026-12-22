export type { AlgCase } from './types';
export { PLL } from './pll';
export { OLL } from './oll';
export { F2L } from './f2l';
export { TWO_LOOK } from './twolook';
import { PLL } from './pll';
import { OLL } from './oll';
import { F2L } from './f2l';
import { TWO_LOOK } from './twolook';
import type { AlgCase } from './types';

export type SetKey = 'pll' | 'oll' | 'f2l' | '2lll';
export const SETS: Record<SetKey, AlgCase[]> = { pll: PLL, oll: OLL, f2l: F2L, '2lll': TWO_LOOK };
