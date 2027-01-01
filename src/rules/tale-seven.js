// Chapter Seven, Two Chairs. There is only one way, in several regions: inside the Star-Eater, with the emergency room and the fight; Red Wake, with whoever sits in the second seat; the ship of Corvane, for whoever goes after him; the way out of the beast, and a night.
import { STAGE, ROOTS, LANE } from '../data/index.js';
import { SEVEN as T } from '../story/chapter-seven.js';
import { emit, boss } from './game.js';
import { TILE, arena } from './world.js';
import { CY, X0, smash, wake as arm, right, left } from './lane.js';
import { ground } from './lane-map.js';
import { touchesTooth } from './lane-teeth.js';
import { wayOut } from './throat.js';
import { say } from './tale.js';
import { idle } from './tale-save.js';
import { way, hall, fight, doors, backs, tell, count, MARK } from './tale-way.js';
import { nearer } from './tale-six.js';
import { tr } from '../lang/index.js';
const inner = () => [
  { id: 'room', wait: 1, at: [62, 122], room: [96, 62], look: 'sos', piece: 'p03_1', calm: true, goal: () => tr('Follow the beacon'), say: () => [T.room, T.tenths], step: 1 },
  { id: 'strip', wait: 4, at: [66, 40], look: 'lull', calm: true, goal: () => tr('Look for somewhere quieter'), say: () => T.strip, step: 2 },
  { id: 'yet', wait: 6, at: [124, 60], room: [96, 62], look: 'pulse', calm: true, goal: () => tr('Follow the beat'), say: () => [T.yet, T.whose], step: 3 },
  { id: 'bridge', calm: true, mute: true, run: hall(() => [T.fight, T.behind]) },
  { id: 'board', calm: true, mute: true, wait: 3, say: () => T.board },
  { id: 'doors', run: doors(() => [[STAGE.slipstream, 0, { chap: 7, zone: 'B', theme: '12', call: 'corvane' }]]) },
];
// Behind a wall that breaks: a long way with teeth, that comes back to where it was, and leaves the other one farther behind.
export const AHEAD = 5;
const long = () => [{ id: 'doors', run: (g, S) => { g.goal = tr('Enter the portal'); if (!g.portals.length) g.portals.push({ to: STAGE.eater, chap: 7, way: 'A', back: true, secret: true, ...wayOut(g.here), leg: g.here, t: 0 }); return false; } }];

// ── Red Wake ──
export const WAKE_ = { passage: 190, receipt: 400, release: 520, truce: 17, near: 86, apart: 230, flank: 2.4 };
const crew = S => S.has('pilot') ? 'pilot' : S.has('volkov') ? 'volkov' : '', took = v => S => S.flags.pods === v;
const chase = () => [
  { id: 'seat', wait: 1, say: () => T.seatA },
  { id: 'passage', when: S => crew(S) === 'pilot', tile: WAKE_.passage, say: () => [T.passage, T.clear], then: (g, S) => { S.truce = WAKE_.truce; if (g.places.lure) g.places.lure.on = false; } },
  { id: 'aft', when: S => !crew(S), tile: WAKE_.passage, say: () => T.aft },
  { id: 'receipt', when: S => !!S.flags.receipt, tile: WAKE_.receipt, calm: true, say: () => T.receipt },
  { id: 'release', tile: WAKE_.release, calm: true, mute: true, say: () => T.release },
  { id: 'pods', calm: true, mute: true, run: Object.assign(choose, { goal: whom, own: true }) },
  { id: 'boss', when: took('picked'), run: fight },
  { id: 'doors', when: took('picked'), run: doors(() => [[STAGE.slipstream, 0, { chap: 7, zone: 'C', theme: '03', call: 'down' }]]) },
  { id: 'hunt', when: took('chase'), run: (g, S) => { if (!g.lane.done) stop(g); return after(g, S); } },
];
const after = doors(() => [[STAGE.graveyard, 0, { chap: 7, zone: 'R', call: 'corvane' }]]);
// A side stage that ends before its boss: nobody else comes, and the ship has all of its own again.
function stop(g) { const L = g.lane; L.done = true; L.held = false; for (const f of g.foes) f.gone = true; g.bullets.length = g.lashes.length = g.shots.length = 0; g.bossOf[g.here] = 2; arm(g); }
// Those who are let go drift to one side, and he goes to the other. Flying to either of them is the answer.
const whom = () => tr('Fly to the lights to save them, or up to Corvane to go after him');
function choose(g, S, dt) {
  const L = g.lane, P = g.places, p = g.player, o = P.flock, k = P.corvane; if (S.part === 2) return true; L.pause = true; if (!o || S.part) return false; o.x += (L.x - g.view.w * .3 - o.x) * Math.min(1, dt * .8); o.y = Math.min(CY + 120, o.y + 26 * dt); g.goal = whom(); g.aim = { x: o.x, y: o.y, kind: 'story', other: k }; if (!idle(g) || Math.hypot(o.x - k.x, o.y - k.y) < WAKE_.apart) return false;
  const picked = Math.hypot(o.x - p.x, o.y - p.y) < WAKE_.near, gone = !picked && p.x > L.x + g.view.w * .42 && p.y < CY + 60; if (!picked && !gone) return false; const n = picked ? 1 : -1; S.flags.pods = picked ? 'picked' : 'chase'; o.way = S.flags.pods; o.u = 0; k.off = true; S.rel('hero', n); S.rel('heroine', -n); if (S.has('kryx')) S.rel('kryx', picked ? 1 : -2); if (S.has('rift-spinner') && picked) S.rel('rift-spinner', 1);
  emit(g, picked ? 'gift' : 'lampout', { x: o.x, y: o.y, to: { x: p.x, y: p.y } }); S.wait = 1.4; S.said = true; say(g, picked ? T.picked : T.chased, () => { S.said = false; S.part = 2; L.pause = false; }); return false;
}
const wake = {
  back,
  enter(g, S) { if (S.flags.lamp === 'broken') g.lane.thin = .5; g.places.corvane = { x: right(g) + 400, y: CY - 96, look: 'corvane', t: 0, on: true, u: 0 }; if (crew(S) === 'pilot') g.places.lure = { x: X0 + (WAKE_.passage + 34) * TILE, y: CY, look: 'lure', t: 0, on: true }; },
  step(g, S, dt) {
    const L = g.lane, P = g.places, k = P.corvane, here = ['receipt', 'release', 'pods'].includes(S.at) && L.x > X0 + (WAKE_.receipt - 40) * TILE && !k.off; k.u += ((here ? 1 : 0) - k.u) * Math.min(1, dt * (k.off ? .7 : 1.1)); k.x = L.x + g.view.w * (1.9 - 1.28 * k.u); k.y = CY - 96 + Math.sin(k.t * .7) * 7; if (S.truce > 0) { S.truce -= dt; count(g, tr('They let us by'), S.truce); }
    if (S.at === 'release' && S.said && !P.flock) P.flock = { x: k.x - 60, y: CY - 40, look: 'flock', t: 0, on: true, n: 11 }; if (S.at === 'pods' && !P.flock) P.flock = { x: L.x, y: CY + 60, look: 'flock', t: 0, on: true, n: 11 }; if (P.flock?.way) { P.flock.u += dt; if (P.flock.way === 'chase') P.flock.x -= 60 * dt; }
    // Whoever has the flank says nothing: whatever gets behind the ship is not there any more.
    if (crew(S) === 'volkov' && !L.done && (S.flank = (S.flank || 0) - dt) <= 0) { const f = g.foes.find(f => !f.gone && f !== L.boss && !f.still && f.way !== 'mid' && f.hp < 200 && f.x < g.player.x - 20 && f.x > left(g) + 10 && ['sine', 'loop', 'dive', 'chase', 'drift'].includes(f.way)); if (f) { S.flank = WAKE_.flank; f.gone = true; g.kills++; emit(g, 'boom', { x: f.x, y: f.y, r: 10, kind: f.kind }); } }
  },
};

// ── After him ──
const ship = () => [
  { id: 'defend', run: hall(() => T.defend) },
  { id: 'boss', run: fight },
  { id: 'tea', mute: true, wait: 1.8, say: () => T.tea },
  { id: 'doors', run: doors(() => [[STAGE.slipstream, 0, { chap: 7, zone: 'C', theme: '03', call: 'down' }]]) },
];

// ── The way out ──
// Thorns, from the floor and from the ceiling: `up`, how closed they are. Whoever promised finds them open; whoever refused shoots at them for a while, and the ship waits in front of them.
export const THORNS = { tile: 44, need: 5, most: 1, half: .52, open: .16, apart: 44, k: .6, front: 74 };
function plant(g, S) {
  const w = g.world, x0 = X0 + THORNS.tile * TILE, roots = [], tall = ROOTS.root4.tall; for (const side of [1, -1]) for (let i = 0; i < 4; i++) { const x = x0 + (i - 1.5) * THORNS.apart + (side > 0 ? 0 : 20), out = ground(w, x, side) + side * 14, high = Math.abs(out - CY) + 8, k = Math.min(.95, Math.max(.4, high / tall)); roots.push({ skin: true, s: 'up', old: 9, x0: x, x, y: out, out, side, k, high: tall * k, tilt: (i - 1.5) * .05 * side, flip: i % 2 ? 1 : -1, wind: 0, flash: 0 }); }
  const how = S.ways[5] === 'A' ? 'no' : S.flags.promise || 'no'; return { x: x0, y: CY, look: 'thorns', t: 0, on: true, how, up: how === 'quiet' ? THORNS.half : THORNS.most, hurt: 0, sore: 0, roots };
}
const thorns = () => tr('Go through the thorns');
function pass(g, S, dt) {
  const L = g.lane, p = g.player, o = g.places.briar, F = THORNS; if (!o) return true; const near = o.x - L.x < g.view.w * .55, past = L.x > o.x + g.view.w; if (past) { delete g.places.briar; return true; } if (o.how === 'yes' && near) o.up = Math.max(F.open, o.up - dt * .55);
  if (o.how === 'no') { const shut = o.hurt < F.need; L.pause = shut && near; o.sore = Math.max(0, o.sore - dt); if (shut) { g.goal = tr('Shoot the thorns to clear the way'); if (near) count(g, tr('Keep firing'), F.need - o.hurt, o.sore > 0); g.aim = { x: o.x, y: o.y, kind: 'story' }; for (const q of g.shots) if (!q.gone && Math.abs(q.x - o.x + F.front * .4) < 26) { q.gone = true; o.sore = .3; emit(g, 'spark', { x: q.x, y: q.y }); } if (o.sore) o.hurt += dt; if (o.hurt >= F.need) emit(g, 'crumble', { x: o.x, y: o.y }); p.x = Math.min(p.x, o.x - F.front); } else o.up = Math.max(F.open, o.up - dt * .8); }
  for (const r of o.roots) { r.up = o.up; r.flash = o.sore > .2 ? .1 : 0; r.y = r.out - r.side * r.high * o.up * .6; } if (!L.down && o.roots.some(r => touchesTooth(r, p.x, p.y, 15, 5))) smash(g, 'tooth'); return false;
}
const gullet = () => [
  { id: 'thorns', wait: .8, say: () => T.thorns },
  { id: 'pass', run: Object.assign(pass, { goal: thorns }) },
  { id: 'near', tile: LANE.stop - 30, mute: true, say: () => T.near },
  { id: 'boss', run: fight },
  { id: 'heart', mute: true, run: Object.assign(spare, { goal: heart, own: true }) },
  { id: 'doors', run: doors(() => [[STAGE.hour, 0, { chap: 7, zone: 'N', call: 'night' }]]) },
];
// The heart is there, and so is the way out. Going out is sparing it.
const heart = () => tr('Leave by the way out, or kill the heart');
function spare(g, S, dt) {
  const L = g.lane, p = g.player; if (S.part === 2) return true; if (!S.part) { if (!S.wait && idle(g)) tell(g, S, T.heart, 1); return false; } if (!L.heart && !S.flags.heart) { S.flags.heart = 'left'; }
  if (S.flags.heart) return true; if (!g.portals.length) { g.portals.push({ to: STAGE.hour, x: gate(g), y: CY, leg: g.here, t: 0, mute: true, name: tr('The way out') }); emit(g, 'open'); }
  const o = g.portals[0], dead = L.heart.gone, out = !L.heart.dying && !dead && o.t > 1.1 && Math.hypot(o.x - p.x, o.y - p.y) < 44; g.goal = L.heart.dying ? '' : heart(); g.aim = L.heart.dying ? null : { x: o.x, y: o.y, kind: 'story', other: L.heart }; if (!dead && !out || !idle(g)) return false;
  g.portals.length = 0; S.flags.heart = dead ? 'killed' : 'left'; S.rel(dead ? 'heroine' : 'hero', 1); if (dead) nearer(g, S, -AHEAD); else { L.heart = null; arm(g); g.shots.length = 0; } S.said = true; say(g, dead ? T.killed : T.spared, () => { S.said = false; S.part = 2; }); return false;
}
const gate = g => { const W = g.world.lane; return Math.min(g.lane.x + g.view.w * .5, W.heart ? W.x0 + W.heart.at - W.heart.wide / 2 - 62 : 1e9); };
const down = {
  back,
  enter(g, S) { g.places.briar = plant(g, S); },
  // With the lamp of the temple still on, it is so near that it can be heard through the walls.
  step(g, S, dt) { if (S.flags.beam !== 'on' || g.lane.done || boss(g) || g.talk?.stop) return; S.steps = (S.steps ?? 16) - dt; if (S.steps <= 0) { S.steps = 38; emit(g, 'beastby'); } },
};

// ── The night ──
const night = () => [
  { id: 'plates', wait: 1.4, mute: true, say: () => T.plates },
  { id: 'letters', wait: 3, mute: true, say: () => T.letters },
  { id: 'line', wait: 4, mute: true, say: () => T.line },
  { id: 'goodnight', wait: 4, mute: true, say: () => T.goodnight },
  { id: 'door', wait: 2, mute: true, at: [78, 80], look: 'ajar', reach: 260, goal: () => tr('Go to the door'), say: () => T.door },
  { id: 'doors', run: doors(() => [[STAGE.maw, 0, { chap: 8, way: 'A', call: 'last' }]]) },
];
function back(S) { const F = S.flags; return [...backs(T, S), F.fight ? T.backfourteen : T.backany]; }
export const seven = {
  A: way(inner, { boss: 'sistole', back }),
  L: way(long, { back, enter: g => { g.bossOf[g.here] = 2; g.beacons[g.here] = 3; } }),
  B: way(chase, wake),
  R: way(ship, { boss: 'almirante', back, enter(g) { const a = arena(g.here), p = g.player; g.beacons[g.here] = 3; p.x = a.x0 - 250; p.y = (a.y0 + a.y1) / 2; } }),
  C: way(gullet, down),
  N: way(night, { back, peace: true, step(g, S, dt) { g.dark = S.at === 'line' || S.at === 'goodnight' ? Math.min(.55, (g.dark || 0) + dt * .5) : Math.max(0, (g.dark || 0) - dt * .4); if (['door', 'doors'].includes(S.at) && (S.murmur = (S.murmur || 0) - dt) <= 0) { S.murmur = 7.4; emit(g, 'crowd'); } } }),
};
export { MARK };
