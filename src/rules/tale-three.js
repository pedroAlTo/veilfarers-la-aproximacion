// Chapter Three, A Name for It. A, the hive: Linden, Odile and the Wasp Queen. B, the crystal: Bram, Caelis and Boreal.
import { STAGE } from '../data/index.js';
import { THREE as T } from '../story/chapter-three.js';
import { way, wake, mark, hall, fight, doors, open } from './tale-way.js';
import { tr } from '../lang/index.js';
const steps = A => [
  { id: 'arrive', wait: .4, say: () => T.arrive },
  { id: 'look', wait: 5, say: () => A ? T.hive : T.hollow },
  { id: 'waking', at: A ? [62, 122] : [66, 40], look: A ? 'wax' : 'ice', piece: A ? 'p09_3' : 'p05_1', run: wake(() => A ? T.foundA : T.foundB, () => A ? T.awakeA : T.awakeB), step: 1 },
  { id: 'system', wait: 6, at: A ? [124, 48] : [122, 116], room: [96, 62], look: A ? 'cells' : 'voices', piece: A ? 'p09_1' : 'p04_3', step: 2, run: mark(A
    ? { flag: 'hive', first: () => T.sysA, broken: () => T.brokeA, left: () => T.leftA, rel: { valerius: 1, hero: 1, bloomstrider: -1, heroine: -1 }, goal: () => tr('Follow the warmth to the heart of the hive'), pick: () => tr('Shoot the heart to break it, or fly away and leave it') }
    : { flag: 'crystal', first: () => T.sysB, broken: () => T.brokeB, left: () => T.leftB, rel: { joric: 1, heroine: 1, celestiari: -1, hero: -1 }, goal: () => tr('Follow the voices to the crystal'), pick: () => tr('Shoot the crystal to break it, or fly away and leave it'), chant: () => T.hollow.lines[0] }) },
  { id: 'name', wait: 7, calm: true, say: () => A ? T.nameA : T.nameB },
  { id: 'truth', wait: 4, calm: true, mute: true, say: () => [T.truth, T.log], then: open },
  { id: 'hall', mute: true, run: hall(() => A ? T.beforeA : T.beforeB) },
  { id: 'boss', run: fight },
  { id: 'after', mute: true, run: null, say: () => [A ? T.afterA : T.afterB, T.table, T.line] },
  { id: 'doors', run: doors(() => [[STAGE.storm, 0, { chap: 4, way: 'A', call: 'prosperity' }]], () => T.ahead) },
];
const setup = A => ({ boss: A ? 'vespa' : 'boreal', back: S => [T.back1, T.back2, ...S.aboard.filter(w => 'back' + w in T).map(w => T['back' + w])] });
export const three = { A: way(() => steps(true), setup(true)), B: way(() => steps(false), setup(false)) };
