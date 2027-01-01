// Chapter Five, The Signature. A, the archive: Vashti, Setsu, who signed and what an index gives away. B, the garden: Imani, Eventide and Sorrel. After the boss they are the same for both.
import { STAGE } from '../data/index.js';
import { FIVE as T } from '../story/chapter-five.js';
import { THREE } from '../story/chapter-three.js';
import { emit } from './game.js';
import { say } from './tale.js';
import { idle } from './tale-save.js';
import { way, wake, mark, hall, fight, doors, backs, count } from './tale-way.js';
import { tr } from '../lang/index.js';
// With the engines off the ship goes on by itself, and nothing is heard: at `under` something very large begins to go by below, at `kettle` the water boils, and `past` is how long it takes to be gone.
export const DRIFT = { under: 2.4, stop: 8.6, kettle: 8.2, above: 13.2, past: 22 };
// What is asked when the boss is no longer there, whoever they are.
const after = A => [
  { id: 'after', mute: true, wait: .8, say: () => A ? T.afterA : T.afterB },
  { id: 'waiting', calm: true, mute: true, wait: 5, say: () => T.waiting },
  { id: 'plan', calm: true, mute: true, wait: 4, say: () => T.plan },
  { id: 'drift', calm: true, mute: true, run: Object.assign(drift, { goal: off, own: true }) },
  { id: 'mix', calm: true, mute: true, wait: 5, say: S => S.has('valerius') ? T.mixA : S.has('celestiari') ? T.mixB : null },
  { id: 'line', calm: true, mute: true, wait: 4, say: () => T.line },
  { id: 'table', calm: true, mute: true, wait: 1.2, say: () => A ? T.tableA : T.tableB },
  { id: 'doors', run: doors(() => [[STAGE.temple, -6, { chap: 6, way: 'A', call: 'temple' }], [STAGE.reef, 7, { chap: 6, way: 'B', call: 'favor' }]], () => T.ahead) },
];
const archive = () => [
  { id: 'arrive', wait: .4, say: () => T.bulb },
  { id: 'look', wait: 5, say: () => T.archive },
  { id: 'cards', wait: 9, say: () => T.cards },
  { id: 'waking', at: [62, 122], look: 'desk', piece: 'p10_3', run: wake(() => T.foundA, () => T.awakeA), step: 1 },
  { id: 'seat', wait: 8, calm: true, say: () => T.seat },
  { id: 'record', at: [66, 40], look: 'record', piece: 'p10_1', calm: true, goal: () => tr('Follow the amber light'), say: () => [T.record, T.under], step: 2 },
  { id: 'index', wait: 6, at: [124, 60], room: [96, 62], look: 'index', piece: 'p10_2', step: 3, run: mark({ flag: 'index', names: ['burned', 'whole'], first: () => T.index, broken: () => T.burned, left: () => T.whole, rel: { contact: [2, -2], hero: 1, amaranth: [-3, 2], heroine: -1 }, goal: () => tr('Follow the light to the index'), pick: () => tr('Shoot the index to burn it, or fly away and leave it whole') }) },
  { id: 'hall', mute: true, run: hall(() => T.beforeA) },
  { id: 'boss', run: fight },
  ...after(true),
];
const garden = () => [
  { id: 'arrive', wait: .4, say: () => T.bulb },
  { id: 'gate', wait: 6, say: () => T.gate },
  { id: 'waking', at: [62, 122], look: 'bed', piece: 'p07_2', run: wake(() => T.foundB, () => T.awakeB), step: 1 },
  { id: 'form', wait: 9, say: () => T.form },
  { id: 'five', at: [124, 52], room: [96, 62], look: 'five', piece: 'p07_3', calm: true, goal: () => tr('Go to the clearing'), say: () => [T.five, T.promise], then: (g, S) => { if (S.flags.promise === 'yes') S.flags.twig = true; }, step: 3 },
  { id: 'twig', when: S => S.flags.promise === 'yes', wait: 2.5, say: () => T.twig },
  { id: 'hall', mute: true, run: hall(() => T.beforeB) },
  { id: 'boss', run: fight },
  ...after(false),
];
const off = () => tr('Engines off. Let it go by');
function drift(g, S, dt) {
  const D = DRIFT, p = g.player, P = g.places, was = S.adrift || 0; if (S.part === 1) return true; g.adrift = true; if (!was) emit(g, 'burnt', { x: p.x, y: p.y, r: 40 }); const t = S.adrift = was + dt, now = k => was < k && t >= k; if (t < D.past) count(g, tr('It goes by'), D.past - t);
  if (now(D.under)) emit(g, 'beastby'); if (t >= D.under) P.shadow ||= { x: p.x, y: p.y, u: 0, look: 'shadow', t: 0 };
  // It goes by below, stands still when the kettle is heard, listens, and leaves.
  const o = P.shadow; if (o) { const halt = t > D.stop && t < D.above + 3.4; o.pace = (o.pace ?? 1) + ((halt ? 0 : t > D.above ? 1.9 : 1) - (o.pace ?? 1)) * Math.min(1, dt * 2.4); o.u += o.pace * dt / 12; o.x = p.x; o.y = p.y; }
  if (now(D.kettle)) { emit(g, 'kettle'); say(g, T.kettle); } if (now(D.above)) say(g, T.above); if (t > D.past && idle(g)) { delete P.shadow; S.adrift = 0; S.part = 1; } return false;
}
const setup = A => ({ boss: A ? 'engine' : 'dionea', back: S => { const now = [...backs(T, S), ...A && S.flags.index ? [T.backcard] : []]; return now.length ? now : backs(THREE, S); } });
export const five = { A: way(archive, setup(true)), B: way(garden, setup(false)) };
