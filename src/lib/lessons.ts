// Lessons: one idea per screen, each shown on a 3D cube.
import type { StageKey } from './cube/beginner';

type L = { en: string; fil: string };
export type Focus = 'all' | 'cross' | 'firstLayer' | 'f2l' | 'top';

export interface LessonStep {
  title: L;
  body: L;
  /** Moves the cube plays for this screen. Lesson cubes start in the case this alg solves (or solved, for notation). */
  alg?: string;
  /** Notation screens start solved and show the move itself. */
  fromSolved?: boolean;
  /** Which pieces stay coloured; the rest are grey. */
  focus?: Focus;
  /** Show the cube yellow side up. */
  yellowTop?: boolean;
  stage?: StageKey;
}

export interface Lesson {
  id: string;
  title: L;
  blurb: L;
  steps: LessonStep[];
}

export const LESSONS: Lesson[] = [
  {
    id: 'notation',
    title: { en: 'Notation', fil: 'Notation' },
    blurb: { en: 'The letters every guide uses', fil: 'Ang mga titik na gamit ng bawat gabay' },
    steps: [
      { title: { en: 'Six faces, six letters', fil: 'Anim na mukha, anim na titik' }, body: { en: 'R is the right face, L left, U up, D down, F front and B back. A letter alone means turn that face a quarter turn clockwise, as if you were looking straight at it.', fil: 'R ang kanan, L ang kaliwa, U ang taas, D ang baba, F ang harap at B ang likod. Kapag titik lang, paikutin ang mukhang iyon nang isang quarter pakanan, na parang nakatingin ka mismo rito.' } },
      { title: { en: 'R', fil: 'R' }, body: { en: 'The right face turns clockwise: the front of it moves up.', fil: 'Pakanan ang kanang mukha: tumataas ang harap nito.' }, fromSolved: true, alg: 'R' },
      { title: { en: 'L', fil: 'L' }, body: { en: 'The left face turns clockwise from the left: the front of it moves down.', fil: 'Pakanan ang kaliwang mukha kung titingnan mula sa kaliwa: bumababa ang harap nito.' }, fromSolved: true, alg: 'L' },
      { title: { en: 'U', fil: 'U' }, body: { en: 'The top turns clockwise: the front stickers move to the left.', fil: 'Pakanan ang taas: lumilipat pakaliwa ang mga sticker sa harap.' }, fromSolved: true, alg: 'U' },
      { title: { en: 'D', fil: 'D' }, body: { en: 'The bottom turns clockwise from below: the front stickers move to the right.', fil: 'Pakanan ang ilalim kung titingnan mula sa baba: lumilipat pakanan ang mga sticker sa harap.' }, fromSolved: true, alg: 'D' },
      { title: { en: 'F', fil: 'F' }, body: { en: 'The front face turns clockwise, like a steering wheel to the right.', fil: 'Pakanan ang harap, parang manibelang iniikot pakanan.' }, fromSolved: true, alg: 'F' },
      { title: { en: 'B', fil: 'B' }, body: { en: 'The back face turns clockwise as seen from behind, so from the front it looks anticlockwise.', fil: 'Pakanan ang likod kung titingnan mula sa likod, kaya mula sa harap mukha itong pakaliwa.' }, fromSolved: true, alg: 'B' },
      { title: { en: 'Prime means backwards', fil: 'Prime ay pabaligtad' }, body: { en: "An apostrophe turns the other way. R' undoes R.", fil: "Ang kudlit ay pabaligtad na ikot. Binabawi ng R' ang R." }, fromSolved: true, alg: "R R'" },
      { title: { en: '2 means twice', fil: '2 ay dalawang beses' }, body: { en: 'U2 is a half turn. The direction does not matter.', fil: 'Ang U2 ay kalahating ikot. Hindi mahalaga ang direksyon.' }, fromSolved: true, alg: 'U2' },
      { title: { en: 'Wide moves', fil: 'Wide moves' }, body: { en: 'A small letter, or a w, turns two layers together. r is the same as Rw.', fil: 'Ang maliit na titik, o may w, ay umiikot ng dalawang layer nang sabay. Pareho ang r at Rw.' }, fromSolved: true, alg: 'r' },
      { title: { en: 'Middle slices', fil: 'Gitnang hiwa' }, body: { en: 'M turns the middle layer between R and L, the same way as L. E follows D and S follows F.', fil: 'Ang M ay ang gitnang layer sa pagitan ng R at L, kapareho ng ikot ng L. Sumusunod ang E sa D at ang S sa F.' }, fromSolved: true, alg: 'M' },
      { title: { en: 'Turning the whole cube', fil: 'Pag-ikot ng buong cube' }, body: { en: 'x, y and z turn the whole cube in your hands: x like R, y like U, z like F.', fil: 'Ang x, y at z ay pag-ikot ng buong cube sa kamay mo: x tulad ng R, y tulad ng U, z tulad ng F.' }, fromSolved: true, alg: 'y' },
      { title: { en: 'Your first algorithm', fil: 'Ang unang algorithm mo' }, body: { en: "R U R' U' is the move set cubers do most. Do it six times and the cube comes back solved.", fil: "Ang R U R' U' ang pinakamadalas gawin ng mga cuber. Gawin ito nang anim na beses at babalik sa ayos ang cube." }, fromSolved: true, alg: "R U R' U'" },
    ],
  },
  {
    id: 'beginner',
    title: { en: 'Beginner method', fil: 'Beginner method' },
    blurb: { en: 'Solve the whole cube in seven steps', fil: 'Lutasin ang buong cube sa pitong hakbang' },
    steps: [
      { title: { en: 'How it works', fil: 'Paano ito gumagana' }, body: { en: 'We solve layer by layer: white first, then the middle, then yellow. Hold white on the bottom from step 2 onward.', fil: 'Lulutasin natin nang layer kada layer: puti muna, tapos ang gitna, tapos dilaw. Hawakan na puti sa ilalim simula hakbang 2.' }, yellowTop: true },
      { stage: 'cross', title: { en: '1 · White cross', fil: '1 · Puting cross' }, body: { en: 'Bring the four white edges to the bottom so each one also matches the centre beside it. This step is done by feel; try it on the cube and take your time.', fil: 'Dalhin ang apat na puting gilid sa ilalim, at dapat tugma rin ang bawat isa sa centre sa tabi nito. Sa pakiramdam ginagawa ito; subukan sa cube at dahan-dahan lang.' }, yellowTop: true, alg: "F2 R' D R F'", focus: 'cross' },
      { stage: 'corners', title: { en: '2 · White corners', fil: '2 · Puting kanto' }, body: { en: "Put a white corner on top, right above its slot at front right. Repeat R U R' U' until it drops in the right way round.", fil: "Ilagay ang puting kanto sa taas, sa ibabaw mismo ng puwesto nito sa harap-kanan. Ulitin ang R U R' U' hanggang bumaba ito nang tama." }, yellowTop: true, alg: "R U R' U' R U R' U' R U R' U'", focus: 'firstLayer' },
      { stage: 'middle', title: { en: '3 · Middle layer', fil: '3 · Gitnang layer' }, body: { en: "Find a top edge with no yellow. Line it up with its centre, then send it right with U R U' R' U' F' U F, or left with the mirror.", fil: "Humanap ng gilid sa taas na walang dilaw. Itapat ito sa centre nito, tapos ipadala pakanan gamit ang U R U' R' U' F' U F, o pakaliwa gamit ang salamin nito." }, yellowTop: true, alg: "U R U' R' U' F' U F", focus: 'f2l' },
      { stage: 'ycross', title: { en: '4 · Yellow cross', fil: '4 · Dilaw na cross' }, body: { en: "Make a yellow cross on top with F R U R' U' F'. From a dot do it once, from an L hold it at back left, from a line hold it flat.", fil: "Gumawa ng dilaw na cross sa taas gamit ang F R U R' U' F'. Mula sa tuldok gawin nang isang beses, mula sa L hawakan ito sa likod-kaliwa, mula sa linya hawakan nang pahiga." }, yellowTop: true, alg: "F R U R' U' F'", focus: 'top' },
      { stage: 'yedges', title: { en: '5 · Yellow edges', fil: '5 · Dilaw na gilid' }, body: { en: "Turn the top until two edges match their centres, hold them at back and right, then do R U R' U R U2 R' U.", fil: "Paikutin ang taas hanggang dalawang gilid ang tugma sa centre, hawakan sa likod at kanan, tapos gawin ang R U R' U R U2 R' U." }, yellowTop: true, alg: "R U R' U R U2 R' U", focus: 'top' },
      { stage: 'cplace', title: { en: '6 · Place the corners', fil: '6 · Ilagay ang mga kanto' }, body: { en: "Find a corner already in its spot, hold it at front right, then do U R U' L' U R' U' L until all four are in place.", fil: "Humanap ng kantong nasa tamang puwesto na, hawakan sa harap-kanan, tapos gawin ang U R U' L' U R' U' L hanggang nasa lugar ang apat." }, yellowTop: true, alg: "U R U' L' U R' U' L", focus: 'top' },
      { stage: 'ctwist', title: { en: '7 · Twist the corners', fil: '7 · Pihitin ang mga kanto' }, body: { en: "Hold the cube still. Repeat R' D' R D until the corner at front right shows yellow on top, then turn only U to bring the next one there. The cube looks broken halfway; keep going.", fil: "Huwag ikutin ang buong cube. Ulitin ang R' D' R D hanggang dilaw ang nasa taas ng kanto sa harap-kanan, tapos U lang ang ikutin para dalhin ang susunod doon. Mukhang sira ang cube sa gitna; ituloy lang." }, yellowTop: true, alg: "R' D' R D R' D' R D", focus: 'all' },
      { title: { en: 'Solved', fil: 'Lutas na' }, body: { en: 'That is the whole method. Scramble the play cube and press Teach me to practise on any scramble.', fil: 'Iyan ang buong method. I-scramble ang play cube at pindutin ang Turuan mo ako para magsanay sa kahit anong scramble.' }, yellowTop: true },
    ],
  },
  {
    id: 'twolook',
    title: { en: 'Two-look last layer', fil: 'Two-look last layer' },
    blurb: { en: 'The next step after the beginner method', fil: 'Ang susunod pagkatapos ng beginner method' },
    steps: [
      { title: { en: 'Four looks become two', fil: 'Ang apat na tingin ay nagiging dalawa' }, body: { en: 'First make the whole top yellow, then move the pieces into place. Sixteen short algorithms cover every case.', fil: 'Gawin munang dilaw ang buong taas, tapos ilipat ang mga piraso sa tamang lugar. Labing-anim na maikling algorithm ang sakop ng lahat ng case.' }, yellowTop: true },
      { title: { en: 'Yellow cross', fil: 'Dilaw na cross' }, body: { en: "Same as the beginner method, with f R U R' U' f' to go straight from the L shape.", fil: "Kapareho ng beginner method, may f R U R' U' f' para diretso mula sa hugis L." }, yellowTop: true, alg: "f R U R' U' f'", focus: 'top' },
      { title: { en: 'Yellow corners', fil: 'Dilaw na kanto' }, body: { en: 'Seven cases. The Sune and the Antisune solve the ones with one corner already yellow.', fil: 'Pitong case. Ang Sune at Antisune ang lumulutas sa may isang kantong dilaw na.' }, yellowTop: true, alg: "R U R' U R U2 R'", focus: 'top' },
      { title: { en: 'Corners into place', fil: 'Kanto sa tamang lugar' }, body: { en: 'Swap two corners with the T perm. If no two sit side by side, swap across with the Y perm.', fil: 'Pagpalitin ang dalawang kanto gamit ang T perm. Kung walang dalawang magkatabi, magpalit nang pahilis gamit ang Y perm.' }, yellowTop: true, alg: "R U R' U' R' F R2 U' R' U' R U R' F'" },
      { title: { en: 'Edges into place', fil: 'Gilid sa tamang lugar' }, body: { en: 'Four cases: Ua, Ub, H and Z. All four use only M and U.', fil: 'Apat na case: Ua, Ub, H at Z. M at U lang ang gamit ng lahat.' }, yellowTop: true, alg: "M2 U M U2 M' U M2" },
    ],
  },
];

export const STAGE_TEXT: Record<Exclude<StageKey, 'hold'>, L> = {
  cross: { en: 'Bring the white edges down, each matching its centre.', fil: 'Ibaba ang mga puting gilid, bawat isa tugma sa centre nito.' },
  corners: { en: 'Drop each white corner into the bottom layer.', fil: 'Ibaba ang bawat puting kanto sa ilalim na layer.' },
  middle: { en: 'Slot the four middle edges between the centres.', fil: 'Ilagay ang apat na gitnang gilid sa pagitan ng mga centre.' },
  ycross: { en: 'Make a yellow cross on top.', fil: 'Gumawa ng dilaw na cross sa taas.' },
  yedges: { en: 'Match the yellow edges to their centres.', fil: 'Itugma ang mga dilaw na gilid sa centre nila.' },
  cplace: { en: 'Move each yellow corner to its own spot.', fil: 'Ilipat ang bawat dilaw na kanto sa sarili nitong puwesto.' },
  ctwist: { en: "Twist each corner yellow side up with R' D' R D.", fil: "Pihitin ang bawat kanto para dilaw ang nasa taas gamit ang R' D' R D." },
};
