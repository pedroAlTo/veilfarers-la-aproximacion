// Chapter Four, Day One: the same day of the Prosperity twice, in the same region, and with a clock that runs. `S.flags.day` is which of the two.
// At midnight the first one ends in black (`g.state` is 'dawn') and whoever draws the game asks for the next (`morrow`). What happened to the ship the first day (`S.past`) is remembered by one person on the second.
import { STAGE } from '../data/index.js';
import { FOUR as T } from '../story/chapter-four.js';
import { TILE, REGION_W } from './world.js';
import { emit, boss } from './game.js';
import { say, away, HOUR } from './tale.js';
import { idle, pack, unpack, keep } from './tale-save.js';
import { way, hall, fight, doors, open, count } from './tale-way.js';
import { tr } from '../lang/index.js';
// `pace`: minutes that go by each second, an hour every twelve, and `sooner`, how many times faster while the ship waits where it has to be. `weigh`: how long beside the Prosperity is an answer. `memo`: how near a place somebody remembers it, how far from each other they are kept, and how many of each kind.
export const DAY = { pace: 5, sooner: 5, dawn: 6 * 60, night: 24 * 60, memo: { near: 420, apart: 460, most: 5 }, plug: { reach: 74, time: 3.6, far: 560 }, near: 280, weigh: 4 };
const WAITS = ['eleven', 'cups', 'noon', 'paid', 'page', 'gone', 'night'], LISA = [58, 96], SHIP = [152, 62], LIGHT = [96, 138], first = S => S.flags.day !== 2, second = S => S.flags.day === 2, at_ = (h, m) => h * 60 + m, near_ = () => tr('Go to the ship with its lights on'), home = () => tr('Be at the Prosperity before midnight'),
  stay = S => first(S) ? tr('Free until midnight. Beside the Prosperity the hours go by sooner') : tr('The same day again. Free until nightfall, when somebody will ask for something'),
  // What is being waited for, and at what time it comes. `place`: where those hours go by sooner.
  awaited = S => S.at === 'lisa' ? { hour: at_(9, 10), label: tr('Until {h}', { h: '9:10' }) } : S.at === 'cousin' ? { hour: at_(23, 31), label: tr('Midnight') } : !WAITS.includes(S.at) ? null : first(S) ? { hour: at_(23, 50), label: tr('Midnight'), place: 'night' } : { hour: at_(18, 30), label: tr('Nightfall') };
const spotOf = (g, name) => g.places[name] || g.player, point = (g, o, goal) => { g.aim = { x: o.x, y: o.y, kind: 'story' }; g.goal = goal; };
const steps = () => [
  { id: 'storm', when: first, wait: .4, say: () => T.storm, then: (g, S) => { S.min = DAY.dawn; } },
  { id: 'six', wait: .8, hour: DAY.dawn + 1, say: S => first(S) ? T.d1six : T.d2six },
  { id: 'lisa', hour: at_(9, 10), at: LISA, room: [84, 50], look: 'prosperity-out', goal: near_, say: S => first(S) ? T.d1lisa : T.d2lisa, step: 1 },
  { id: 'eleven', hour: at_(11, 40), goal: stay, say: S => first(S) ? T.d1pay : T.unsaid },
  { id: 'cups', when: first, hour: at_(13, 15), goal: stay, say: () => T.d1cups },
  { id: 'noon', hour: at_(14, 26), goal: stay, say: S => first(S) ? T.d1noon : T.d2noon, then: (g, S) => { S.min = at_(14, first(S) ? 28 : 31); } },
  { id: 'paid', hour: at_(16, 0), goal: stay, say: S => first(S) ? T.d1paid : T.d2paid },
  { id: 'page', hour: at_(18, 30), goal: stay, say: S => first(S) ? T.d1page : T.d2page },
  { id: 'gone', when: S => first(S) && S.ways[2] === 'B', hour: at_(18, 50), goal: stay, say: () => T.d1gone, then: (g, S) => S.leave('pilot') },
  // The petition: the big light on one side, and the Prosperity on the other. Whichever is reached first is the answer.
  { id: 'light', when: second, at: LIGHT, room: [90, 56], look: 'glow', run: Object.assign(petition, { goal: asked }) },
  { id: 'night', when: first, hour: at_(23, 50), at: SHIP, room: [120, 66], look: 'prosperity', goal: home, say: () => T.d1night, then: (g, S) => { S.min = DAY.night; g.state = 'dawn'; emit(g, 'dawn'); } },
  { id: 'cousin', when: second, hour: at_(23, 31), at: SHIP, room: [120, 66], look: 'prosperity', goal: () => tr('Go to the Prosperity'), say: () => T.cousin },
  { id: 'plug', when: second, run: Object.assign(plug, { goal: socket }) },
  { id: 'goodbye', when: second, hour: at_(23, 50), calm: true, say: () => T.goodbye, then: open },
  { id: 'hall', mute: true, run: hall(() => T.before) },
  { id: 'boss', run: fight },
  { id: 'over', mute: true, say: () => T.over, then: (g, S) => { S.pace = 0; S.min = S.cap = HOUR; } },
  { id: 'table', mute: true, wait: 1.5, say: () => [T.out, T.table] },
  { id: 'doors', run: doors(() => [[STAGE.slipstream, 0, { chap: 4.5, way: 'A', theme: '11' }]]) },
];
const asked = S => tr(S.ways[2] === 'B' ? 'Take Ivo to the big light, or go to the Prosperity and leave it' : 'Take Hask to the big light, or go to the Prosperity and leave it'), socket = () => tr('Stay beside the Prosperity to plug its box in, or fly away');
function petition(g, S, dt, o) {
  if (S.part === 1) return true; const B = S.ways[2] === 'B', ship = spotOf(g, 'cousin'), near = away(g, o) < away(g, ship); point(g, near ? o : ship, asked(S)); if (!idle(g)) return false; if (g.view.w > 0) g.aim.other = near ? ship : o;
  const went = away(g, o) < DAY.near, by = !went && away(g, ship) < DAY.near, stayed = by && (S.weigh = (S.weigh ?? (near ? 0 : DAY.weigh)) - dt) <= 0; if (by && !stayed) count(g, tr('Staying'), S.weigh); if (!went && !stayed) return false; const n = went ? 1 : -1; S.flags.petition = went ? 'went' : 'stayed'; S.rel(B ? 'pilot' : 'kryx', n * 2); S.rel('hero', n); S.rel('heroine', -n);
  if (went) { o.look = 'receipt'; S.flags.receipt = B ? 'ivo' : 'hask'; g.doom -= 300; } S.said = true; say(g, went ? T.went : T.stayed, () => { S.said = false; S.part = 1; }); return false;
}
// The box of the Prosperity: near its socket for a while, and it is plugged in. Whoever goes away has decided as well.
function plug(g, S, dt) {
  if (S.part === 1) return true; const o = spotOf(g, 'cousin'), d = away(g, o), P = DAY.plug; o.socket = true; g.goal = socket(); if (o.charge) count(g, tr('Plugging it in'), (1 - o.charge) * P.time, o.near); g.aim = { x: o.x, y: o.y, kind: 'story' }; if (!idle(g)) return false;
  o.near = d < P.reach; o.charge = o.near ? Math.min(1, (o.charge || 0) + dt / P.time) : Math.max(0, (o.charge || 0) - dt / P.time * .5); const done = o.charge >= 1; if (!done && d < P.far) return false;
  o.socket = false; o.near = false; o.lit = done; S.flags.cousin = done ? 'plugged' : 'left'; const n = done ? 1 : -1; S.rel('heroine', n); S.rel('hero', -n); S.rel('lisa-park', done ? S.flags.price === 'told' ? -3 : -2 : 1); if (done) emit(g, 'hum');
  S.said = true; say(g, done ? T.plugged : T.unplugged, () => { S.said = false; S.part = 1; if (done) g.pending.push('jewel'); }); return false;
}
// ── What the first day leaves in the second ──
const KINDS = { hull: 'hits', crash: 'rocks', uncover: 'rooms' }, near = (list, x, y, d) => list.find(q => Math.hypot(q[0] - x, q[1] - y) < d);
function note(g, S) { const P = S.past ||= {}; for (const e of g.events) { if (e.noted) continue; e.noted = true; const k = KINDS[e.type]; if (!k) continue; const x = e.x ?? g.player.x, y = e.y ?? g.player.y, list = P[k] ||= []; if (list.length < DAY.memo.most && !near(list, x, y, DAY.memo.apart)) list.push([Math.round(x), Math.round(y)]); } }
const SAYS = [['falls', 'fell'], ['rooms', 'room'], ['hits', 'hit'], ['rocks', 'rock']];
function recall(g, S) {
  const P = S.past || {}, told = P.told ||= [], p = g.player; if (!idle(g) || S.said || boss(g) || !S.has('lisa-park') && S.at !== 'lisa') return;
  if (P.falls?.length && !told.includes('red') && P.falls.some(([x, y]) => Math.hypot(x - p.x, y - p.y) < 300)) { told.push('red'); say(g, T.red); return; }
  for (const [k, id] of SAYS) if (!told.includes(id) && P[k] && near(P[k], p.x + p.dir * 160, p.y, DAY.memo.near)) { told.push(id); say(g, { ...T[id], chat: true }); return; }
  if (!P.hits?.length && !P.falls?.length && !told.includes('clean') && S.min > at_(17, 0)) { told.push('clean'); say(g, { ...T.clean, chat: true }); }
}
const setup = {
  boss: 'sentinel',
  enter(g, S, spot) { if (first(S)) S.past = S.past || {}; else { S.min = DAY.dawn; g.places.wrecks = (S.past?.falls || []).map(([x, y], i) => ({ ...spot(x / TILE - g.here * REGION_W, y / TILE), t: i, seed: i * 1.7 })); } S.pace = DAY.pace; },
  back: S => [T.back1, T.back2, T.back3, ...S.has('pilot') ? [T.backpilot] : [], ...S.has('rift-spinner') ? [T['backrift-spinner']] : []],
  step(g, S) {
    if (S.at === 'storm') { S.cap = HOUR; return; } if (S.pace) { const list = steps_.steps, i = list.findIndex(q => q.id === S.at), n = list.slice(i).find(q => q.hour != null && (!q.when || q.when(S))); S.cap = n ? n.hour : DAY.night - 1; S.min = Math.min(S.min, S.cap); }
    // With nothing left to do but wait at the place, the hours go by sooner.
    if (S.pace) { const W = awaited(S), o = g.places[S.at] || W?.place && g.places[W.place]; if (W && S.min < W.hour) count(g, W.label, (W.hour - S.min) / DAY.pace); if (W?.place) g.aim = { x: o.x, y: o.y, kind: 'story' }; S.pace = DAY.pace * (o && idle(g) && away(g, o) < 300 ? DAY.sooner : 1); }
    if (first(S)) note(g, S); else recall(g, S);
  },
};
const steps_ = way(steps, setup);
export const four = { A: steps_, B: steps_ };
// The second day: the ship and all that has been said, in the region as it was at six.
export function morrow(g, how) { const S = g.tale; S.flags.day = 2; S.at = ''; S.part = 0; S.opening = false; S.said = false; S.paid = 0; const save = pack(g); save.tale.min = DAY.dawn; const next = unpack(save, how); next.saved = null; keep(next); return next; }
