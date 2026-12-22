// Which home stickers to grey out so a lesson shows only the pieces that matter.
import { layout } from '../cube/model';
import type { Focus } from '../lessons';

const kind = (c: [number, number, number]) => c.filter((x) => x !== 0).length; // 1 centre, 2 edge, 3 corner

/** Colour map that shows the cube yellow side up (a z2 view): model U shows yellow, D white, F green. */
export const YELLOW_TOP = [3, 4, 2, 0, 1, 5];

export function greyFor(focus: Focus | undefined): Set<number> | null {
  if (!focus || focus === 'all' || focus === 'top') return null;
  const grey = new Set<number>();
  for (const s of layout(3).stickers) {
    const k = kind(s.cubie);
    const bottom = s.cubie[1] === -2;
    const top = s.cubie[1] === 2;
    let keep = true;
    if (focus === 'cross') keep = k === 1 || (bottom && k === 2);
    else if (focus === 'firstLayer') keep = k === 1 || bottom;
    else if (focus === 'f2l') keep = !top || k === 1;
    if (!keep) grey.add(s.index);
  }
  return grey;
}
