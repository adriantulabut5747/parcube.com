import type { AlgCase } from './types';
// The two-look last layer: orient in two looks, then permute in two looks.
export const TWO_LOOK: AlgCase[] = [
  { id: 'eo-line', name: 'Line', group: 'edges', alg: "F R U R' U' F'" },
  { id: 'eo-l', name: 'L shape', group: 'edges', alg: "f R U R' U' f'" },
  { id: 'eo-dot', name: 'Dot', group: 'edges', alg: "F R U R' U' F' f R U R' U' f'" },
  { id: 'co-sune', name: 'Sune', group: 'corners', alg: "R U R' U R U2 R'" },
  { id: 'co-antisune', name: 'Antisune', group: 'corners', alg: "R U2 R' U' R U' R'" },
  { id: 'co-h', name: 'H', group: 'corners', alg: "R U R' U R U' R' U R U2 R'" },
  { id: 'co-pi', name: 'Pi', group: 'corners', alg: "R U2 R2 U' R2 U' R2 U2 R" },
  { id: 'co-headlights', name: 'Headlights', group: 'corners', alg: "R2 D' R U2 R' D R U2 R" },
  { id: 'co-t', name: 'Chameleon', group: 'corners', alg: "r U R' U' r' F R F'" },
  { id: 'co-bowtie', name: 'Bowtie', group: 'corners', alg: "F' r U R' U' r' F R" },
  { id: 'cp-adj', name: 'Corner swap, side by side', group: 'perm', alg: "R U R' U' R' F R2 U' R' U' R U R' F'" },
  { id: 'cp-diag', name: 'Corner swap, across', group: 'perm', alg: "F R U' R' U' R U R' F' R U R' U' R' F R F'" },
  { id: 'ep-ua', name: 'Ua, edges clockwise', group: 'perm', alg: "M2 U M U2 M' U M2" },
  { id: 'ep-ub', name: 'Ub, edges anticlockwise', group: 'perm', alg: "M2 U' M U2 M' U' M2" },
  { id: 'ep-h', name: 'H, opposite swap', group: 'perm', alg: 'M2 U M2 U2 M2 U M2' },
  { id: 'ep-z', name: 'Z, neighbour swap', group: 'perm', alg: "M' U M2 U M2 U M' U2 M2" },
];
