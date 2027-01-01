// The three endings, after the last door. Home: the corridor, and then the dock. The Captain's Order: a small room with a lever. One Box: half of it in each room, and a field a hundred and three years later.
// `S.done` says which one has been reached: what comes after it is in screens/after.js.
import { STAGE } from '../data/index.js';
import { ENDS as T } from '../story/chapter-ends.js';
import { emit } from './game.js';
import { away } from './tale.js';
import { way, doors, count } from './tale-way.js';
import { tr } from '../lang/index.js';
const back = () => [{ chat: true, lines: [] }], still = more => ({ min: 14 * 60 + 26, back, peace: true, enter(g, S, spot) { S.cap = S.min; more.enter?.(g, S, spot); }, step: more.step });
const fade = (g, dt, to, pace = .5) => { g.dark = (g.dark || 0) + Math.max(-pace * dt, Math.min(pace * dt, to - (g.dark || 0))); if (to > .02 && g.dark < .02) g.dark = .02; };
// Where it ends. The run is over, and nobody has lost.
const over = (g, S, which) => { S.done = which; g.state = 'told'; S.next = 'end'; emit(g, 'told', { done: which }); return false; }, end = which => ({ id: 'over', mute: true, wait: 1.6, run: (g, S) => S.wait <= 0 && over(g, S, which) });
const on = (zone, to) => ({ id: 'doors', mute: true, run: doors(() => [[to, 0, { chap: 8, zone, bare: true }]]) });

// ── Home ──
const corridor = () => [
  { id: 'open', wait: 1.4, mute: true, say: () => T.open },
  { id: 'byeone', wait: 2.4, mute: true, at: [68, 80], look: 'years', reach: 240, goal: () => tr('Go with them'), say: () => T.byeone },
  { id: 'byetwo', wait: 2.4, mute: true, say: () => T.byetwo },
  { id: 'forty', wait: 2.4, mute: true, at: [77, 72], look: 'neighbour', reach: 260, goal: () => tr('Go to the window'), say: () => T.forty },
  { id: 'burning', wait: 2.6, mute: true, then: (g, S) => { S.min = S.cap = 14 * 60 + 28; }, say: () => T.burning },
  on('D', STAGE.threshold),
];
const dock = () => [
  { id: 'dock', wait: 1.6, mute: true, at: [34, 84], room: [96, 62], look: 'lanterns', floor: true, reach: 300, goal: () => tr('Go to the lights'), say: () => T.dock },
  { id: 'captain', wait: 1.6, mute: true, say: () => T.captain },
  { id: 'supper', wait: 1.6, mute: true, at: [70, 84], room: [96, 62], look: 'candle', piece: 'p01_2', reach: 280, goal: () => tr('Go to the candle'), say: () => [T.supper, T.missing] },
  end('home'),
];
export const home = {
  H: way(corridor, still({ step(g, S, dt) { if (S.at === 'burning' && S.wait <= 1.2 && !S.burnt) { S.burnt = true; emit(g, 'warn'); } if ((S.murmur = (S.murmur ?? 1) - dt) <= 0 && !['burning', 'doors'].includes(S.at)) { S.murmur = 7.4; emit(g, 'crowd', { k: .7 }); } fade(g, dt, S.at === 'doors' ? .5 : 0); } })),
  D: way(dock, still({ enter(g, S) { S.min = S.cap = 14 * 60 + 28; }, step(g, S, dt) { fade(g, dt, S.at === 'supper' || S.at === 'over' ? .2 : .42); } })),
};

// ── The Captain's Order ──
// The lever takes two of them, and it takes a while. Whoever moves away has to start again.
export const LEVER = { reach: 90, time: 5 };
const lever = () => tr('Stay beside the lever until it gives');
function pull(g, S, dt) { const o = g.places.lever; if (S.part === 2) return true; g.goal = lever(); count(g, tr('The lever'), (1 - o.charge) * LEVER.time, o.near); g.aim = { x: o.x, y: o.y, kind: 'story' }; o.asks = true; o.near = away(g, o) < LEVER.reach; const was = o.charge; o.charge = o.near ? Math.min(1, o.charge + dt / LEVER.time) : Math.max(0, o.charge - dt / LEVER.time); if (o.charge && Math.floor(was * 5) !== Math.floor(o.charge * 5)) emit(g, 'thud'); if (o.charge < 1) return false; o.asks = o.near = false; o.done = true; S.part = 2; emit(g, 'blackout'); return true; }
const room = () => [
  { id: 'lever', wait: 1.4, mute: true, at: [74, 90], look: 'lever', floor: true, reach: 260, goal: () => tr('Go to the lamp'), say: () => T.lever },
  { id: 'print', wait: 1.6, mute: true, say: () => T.print },
  { id: 'people', wait: 1.6, mute: true, say: () => T.people },
  { id: 'pen', wait: 1.6, mute: true, say: () => T.pen },
  { id: 'pull', mute: true, run: Object.assign(pull, { goal: lever }) },
  { id: 'goodnight', wait: 1.8, mute: true, then: (g, S) => { S.min = S.cap = 14 * 60 + 27; }, say: () => T.goodnight },
  { id: 'passing', wait: 5.4, mute: true, say: () => T.passing },
  { id: 'relief', wait: 5, mute: true, say: () => [T.relief, T.asleep] },
  end('order'),
];
const DIM = { goodnight: .3, passing: .5, relief: .5, over: .92 };
export const order = {
  O: way(room, still({ step(g, S, dt) {
    fade(g, dt, DIM[S.at] || 0, .22); const P = g.places, p = g.player; if (S.at === 'goodnight' && S.wait > 0 && (S.murmur = (S.murmur || 0) - dt) <= 0) { S.murmur = 9; emit(g, 'crowd', { k: .5 }); }
    // It goes by outside, stands still to listen, and goes on.
    if (S.at === 'passing' || P.shadow) { const o = P.shadow ||= { u: 0, look: 'shadow', t: 0, x: p.x, y: p.y }; if (!o.told) { o.told = true; emit(g, 'beastby'); } const halt = S.at === 'passing' && o.u > .46; o.pace = (o.pace ?? 1) + ((halt ? 0 : 1) - (o.pace ?? 1)) * Math.min(1, dt * 2); o.u += o.pace * dt / 10; o.x = p.x; o.y = p.y; if (o.u > 1.1) delete P.shadow; }
  } })),
};

// ── One Box ──
const halves = () => [
  { id: 'split', wait: 1.4, mute: true, say: () => T.split },
  { id: 'halves', wait: 3, mute: true, at: [64, 80], look: 'seam', reach: 260, goal: () => tr('Go to the end of the region'), say: () => T.halves },
  on('Y', STAGE.garden),
];
const meadow = () => [
  { id: 'field', wait: 1.8, mute: true, say: () => T.field },
  { id: 'cushion', wait: 1, mute: true, at: [62, 96], room: [96, 62], look: 'rusted', floor: true, reach: 230, goal: () => tr('Go and look'), say: () => T.cushion },
  end('box'),
];
export const box = {
  X: way(halves, still({ step(g, S, dt) { fade(g, dt, S.at === 'doors' ? .6 : S.at === 'halves' ? .25 : 0); if (S.at === 'doors') S.min = S.cap = 14 * 60 + 27; } })),
  // Whoever wakes up there is the one who stayed. The red ship went where the player did.
  Y: way(meadow, still({ enter(g, S) { S.min = S.cap = 14 * 60 + 27; S.hull = S.flags.mine ? null : 'human'; } })),
};
