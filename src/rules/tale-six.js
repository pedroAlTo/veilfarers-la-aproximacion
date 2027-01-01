// Chapter Six, A Favor. A, the temple: Leandro, the hundred and twelve and a lamp that says that somebody is home. B, the reef: a light to follow, and a capsule that is not for whoever reads its label. C, the way out of both, with Celestia.
import { STAGE } from '../data/index.js';
import { SIX as T } from '../story/chapter-six.js';
import { emit } from './game.js';
import { TILE } from './world.js';
import { CY, X0 } from './lane.js';
import { say, away } from './tale.js';
import { idle } from './tale-save.js';
import { way, wake, mark, give, pay, price, hall, fight, doors, backs, tell, count, GIVE, MARK } from './tale-way.js';
import { tr } from '../lang/index.js';
const follow = () => tr('Follow the light');
// The way out, that somebody hums in.
const out = said => ({ id: 'doors', run: doors(() => [[STAGE.slipstream, 0, { chap: 6, zone: 'C', theme: '08', call: 'curtains' }]], said) });
// Minutes farther or nearer, now and from now on.
export const nearer = (g, S, n) => { S.flags.lead = (S.flags.lead || 0) - n; g.doom -= n * 60; };
const temple = () => [
  { id: 'coffee', wait: .4, say: () => T.coffee },
  { id: 'cloak', at: [56, 118], look: 'hooks', piece: 'p08_3', calm: true, goal: follow, say: () => T.cloak },
  { id: 'waking', at: [68, 44], look: 'guest', piece: 'p08_1', run: wake(() => T.foundA, () => T.awakeA), step: 1 },
  { id: 'deposit', beside: ['waking', 34], look: 'guard', run: give({ flag: 'varga', names: ['paid', 'kept'], first: () => T.deposit, given: () => T.paid, kept: () => T.kept, rel: { solari: [1, -2], hero: 1 }, goal: () => tr('Go to the capsule that is going out') }), step: 2 },
  { id: 'beam', wait: 5, at: [126, 62], room: [96, 62], look: 'house', piece: 'p08_4', run: mark({ flag: 'beam', names: ['off', 'on'], first: () => T.lamp, broken: () => T.beamoff, left: () => T.beamon, rel: { heroine: 1, hero: -1, solari: -1 }, goal: () => tr('Go to the lamp of the temple'), pick: () => tr('Shoot the lamp to put it out, or fly away and leave it on'), after: (g, S, off) => nearer(g, S, off ? -5 : 3) }), step: 3 },
  { id: 'hall', mute: true, run: hall(() => T.beforeA) },
  { id: 'boss', run: fight },
  { id: 'after', mute: true, wait: .8, say: () => T.afterA },
  { id: 'deposited', mute: true, wait: 1.4, say: () => T.deposited },
  out(),
];
const reef = () => [
  { id: 'coffee', wait: .4, say: () => T.coffee },
  { id: 'follow', wait: 2.5, calm: true, say: () => T.follow },
  { id: 'guide', run: Object.assign(guide, { goal: after_ }) },
  { id: 'waking', at: [68, 44], look: 'tied', piece: 'p11_2', run: wake(() => T.foundB, () => T.hold), step: 1 },
  { id: 'kilos', wait: 7, calm: true, mute: true, say: (S, g) => T.kilos, then: (g, S) => { S.flags.button = true; } },
  { id: 'button', at: [126, 62], room: [96, 62], look: 'socket', piece: 'p11_1', run: Object.assign(choose, { goal: () => tr('Go to the light on the rock') }), step: 3 },
  { id: 'hall', mute: true, run: hall(() => T.beforeB) },
  { id: 'boss', run: fight },
  { id: 'after', mute: true, wait: .8, say: () => T.afterB },
  { id: 'dinner', mute: true, wait: 1.4, say: S => S.flags.capsule === 'open' ? T.warm : T.cup },
  out(),
];
// The light of whoever goes ahead: it waits until the ship is near, and then it goes on.
export const GUIDE = { path: [[52, 118], [60, 84], [68, 50]], near: 230, speed: 520 };
const after_ = () => tr('Go after the light');
function guide(g, S, dt) {
  const o = g.places.guide; if (!o) return true; const to = o.path[o.leg]; g.goal = after_(); g.aim = { x: o.x, y: o.y, kind: 'story' }; const d = Math.hypot(to.x - o.x, to.y - o.y); o.on = true; o.going = d > 4; if (o.going) { const k = Math.min(1, GUIDE.speed * dt / d); o.x += (to.x - o.x) * k; o.y += (to.y - o.y) * k; return false; }
  if (away(g, o) > GUIDE.near) return false; if (o.leg < o.path.length - 1) { o.leg++; return false; } o.on = false; return true;
}
// Two ways of keeping it alive, and both of them take a while on purpose: holding down the button that is lit on the panel, or staying beside the light on the rock, that takes the best that there is on board.
export const HOLD = 1.2, CALLS = [9, 26, 44];
function choose(g, S, dt, o) {
  g.aim = { x: o.x, y: o.y, kind: 'story' }; if (S.part === 2) return true; if (!o.priced) { o.priced = true; price(g, S); } g.goal = tr('Hold down the green button to open the capsule, or stay beside the light on the rock: it will cost you {best}', { best: tr(S.best || '') }); o.asks = true; if (!idle(g)) { S.held = 0; return false; }
  S.rang = (S.rang || 0) + dt; const n = S.calls || 0; if (n < 3 && S.rang > CALLS[n]) { S.calls = n + 1; say(g, T['call' + (n + 1)]); return false; }
  S.held = g.pressing ? Math.min(1, (S.held || 0) + dt / HOLD) : Math.max(0, (S.held || 0) - dt * 2); const d = away(g, o); o.near = d < GIVE.reach; o.charge = o.near ? Math.min(1, o.charge + dt / GIVE.time) : Math.max(0, o.charge - dt / GIVE.time * .5); if (o.charge) count(g, tr('Handing it over'), (1 - o.charge) * GIVE.time, o.near);
  const open = S.held >= 1, shut = o.charge >= 1; if (!open && !shut) return false; o.asks = o.near = false; o.charge = 0; o.on = shut; S.held = 0; S.flags.button = false; S.flags.capsule = open ? 'open' : 'shut'; if (shut) pay(g, o); else emit(g, 'pickup');
  S.rel('contact', open ? -3 : 3); S.rel('heroine', open ? 1 : -1); S.rel('hero', open ? -1 : 1); tell(g, S, open ? T.opened : T.shut, 2); if (open) { S.board('nyx'); S.rel('nyx', 1); } return false;
}
const back = S => { const now = backs(T, S); return [...now, T.backfourteen]; };
// The way out: a launch with curtains, what the Devourer liked best, an argument that nobody stops flying for, and a whole evening.
export const OUT = { hum: 30, curtains: 84, row: 260 };
const way_out = () => [
  { id: 'hum', tile: OUT.hum, say: () => T.hum },
  { id: 'curtains', tile: OUT.curtains, calm: true, say: () => T.curtains, then: g => { const o = g.places.singer; if (o) o.leaving = true; } },
  { id: 'party', wait: 14, say: () => T.party },
  { id: 'row', tile: OUT.row, say: () => T.row },
  { id: 'answer', wait: .4, calm: true, say: () => T.answer },
  { id: 'later', say: S => ({ truth: T.truth, cover: T.cover, on: T.goon })[S.flags.row] },
  { id: 'boss', run: fight },
  { id: 'alone', mute: true, wait: 1.6, say: () => T.alone },
  { id: 'mess', mute: true, wait: 1.2, say: () => T.mess },
  { id: 'morning', mute: true, wait: 1.2, say: () => T.morning },
  { id: 'dinner', mute: true, wait: 1.6, say: () => T.dinner },
  { id: 'table', mute: true, wait: 1.2, say: S => S.has('celestiari') ? T.brother : T.others },
  { id: 'threshold', mute: true, wait: 1.6, say: () => T.threshold },
  { id: 'doors', run: doors(() => [[STAGE.eater, 0, { chap: 7, way: 'A', call: 'emergency' }]]) },
];
export const six = {
  A: way(temple, { boss: 'meridiano', back }),
  B: way(reef, { boss: 'fosa', back, enter(g, S, spot) { const path = GUIDE.path.map(q => spot(...q)); g.places.guide = { ...path[0], path, leg: 0, look: 'guide', on: false, t: 0 }; } }),
  C: way(way_out, {
    back,
    enter(g) { g.places.singer = { x: X0 + (OUT.curtains + 14) * TILE, y: CY - 24, look: 'curtains', t: 0, on: true }; },
    // Somebody hums in her sleep, until she is woken.
    step(g, S, dt) { const o = g.places.singer; if (!o || o.leaving) { if (o) o.x += dt * 46; return; } S.lull = (S.lull || 0) - dt; if (S.lull <= 0 && o.x - g.lane.x < 1100 && !g.talk?.stop) { S.lull = 6.2; emit(g, 'lull', { x: o.x, y: o.y }); } },
  }),
};
