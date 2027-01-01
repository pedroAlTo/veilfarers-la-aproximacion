// The chapters of the story from the third on: each one is a list of steps, one after another, that says what happens, where, and what comes next.
// `S.at` is the step that is going on and `S.part` how far it has got, so that whoever saves comes back to it. Two regions of the same chapter are two lists (rules/tale-three.js and those that follow).
// A step: { id, wait: seconds before it, hour: the time of the clock it waits for, tile: how far along a side stage, at: [x, y] in tiles of the region, reach: how near, goal: S => what has to be done, in words (without it, that of the next step that has one), say: S => a scene or several,
//   when: S => whether it happens at all, run: (g, S, dt, o) => true when it has finished, then: (g, S) => what it changes, step: which light of the hall it turns on (1, 2 or 3), calm: nobody else comes (near its place, if it has one), but the ship goes on firing at whoever was there already, mute: nobody chats, look: how its place is drawn, beside: [another place, how far from it] instead of `at`,
//   piece: the large piece of the scenery that stands there; floor: on the ground, with nothing on it }
import { unlock, TILE, REGION_W, MAP_W, MAP_H, SOLID, boxHits, flow } from './world.js';
import { emit, boss } from './game.js';
import { say, hang, at, away, doorway, stepDone, lead, HOUR } from './tale.js';
import { keep, idle } from './tale-save.js';
import { inside } from './tale-one.js';
import { FOES, SHIPS, WEAPONS, MODULES, EVOLUTIONS, FUSIONS } from '../data/index.js';
import { WHO } from '../story/script.js';
import { X0 } from './lane.js';
import { tr } from '../lang/index.js';
const REACH = 300, CALM = 700, WAKE = { reach: 120, time: 17, noise: 1.9 };
export const MARK = { reach: 430, near: 330, far: 620, need: 3.2, r: 46 };
// Free water near a place, that the ship can reach.
export function clear(g, x, y, map, w = 62, h = 30) { for (let i = 0; i < 260; i++) { const a = i * 2.4, d = i * 2.6, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d, tx = Math.floor(px / TILE) - map.x0, ty = Math.floor(py / TILE) - map.y0; if (tx > 1 && ty > 1 && tx < map.W - 1 && ty < map.H - 1 && map.dist[ty * map.W + tx] > 0 && !boxHits(g.world, px, py, w, h)) return { x: px, y: py }; } return null; }
// A floor near a place, wide enough for a large piece of the scenery, that the ship can reach. The piece stands there and what there was makes room for it: { x, y } is its middle.
export const PIECE = { wide: 5, tall: 6, half: 44 };
export function stand(g, x, y, map, kind) {
  const w = g.world, at = (a, b) => a < 0 || b < 0 || a >= MAP_W || b >= MAP_H ? 1 : w.tiles[b * MAP_W + a], tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
  const good = (a, b) => { if (b >= MAP_H - 1) return false; for (let k = 0; k < PIECE.wide; k++) { if (at(a + k, b) !== SOLID) return false; for (let j = 1; j <= PIECE.tall; j++) if (at(a + k, b - j)) return false; } const px = (a + PIECE.wide / 2) * TILE; if (g.items.some(o => o.kind === 'post' && Math.abs(o.x - px) < 74 && Math.abs(o.y - b * TILE) < 90)) return false; const mx = a + 2 - map.x0, my = b - 3 - map.y0; return mx > 0 && my > 0 && mx < map.W && my < map.H && map.dist[my * map.W + mx] > 0; };
  let best = null, least = Infinity; for (let a = tx - 34; a < tx + 34; a++) for (let b = Math.max(8, ty - 24); b < ty + 34; b++) { const d = Math.hypot(a + 2 - tx, b - 3 - ty); if (d < least && Math.floor(a / REGION_W) === g.here && good(a, b)) { least = d; best = [a, b]; } }
  if (!best) return null; const px = (best[0] + PIECE.wide / 2) * TILE, py = best[1] * TILE, near = (o, m) => Math.abs(o.x - px) < m && o.y > py - 110 && o.y < py + 30; w.decor[g.here] = w.decor[g.here].filter(d => d.far || !d.side || !near(d, 74)); if (kind) w.decor[g.here].push({ kind, x: px, y: py, side: 1, region: g.here, phase: .3, tale: true });
  for (const list of [w.marks, w.traps, w.snares]) for (let i = list.length - 1; i >= 0; i--) if (list[i].region === g.here && near({ x: list[i].x, y: list[i].y ?? list[i].out ?? list[i].y1 ?? py }, 80)) list.splice(i, 1); g.foes = g.foes.filter(f => !FOES[f.kind].fixed || !near(f, 80)); return { x: px, y: py - PIECE.half, base: py };
}
const list = v => v == null ? [] : [v].flat().filter(Boolean);
// What has to be done, always in words: what `f.goal` says is read before its turn comes as well, unless it has `own`.
const aimed = (goal, f) => Object.assign(f, { goal }), asks = (q, S, g) => q.goal ? q.goal(S, g) : q.run?.goal ? q.run.goal(S, g) : '', hallway = () => tr('Go to the end of the region');
export const onward = () => tr('Wait for the way out to open');
// Whatever takes a while is counted on the glass (`g.count`): what it is, the seconds that are left, and whether they are going by.
export const count = (g, label, left, runs = true) => { g.count = { label, left: Math.max(0, left), runs }; };
// A place where nothing happens to anybody: no enemies, no traps, no shut doors and no guns, neither theirs nor ours (`peace` in the setup of a list).
function empty(g) { const w = g.world; for (const k of ['foes', 'items', 'shards', 'bullets', 'shots', 'zones']) g[k].length = 0; for (const list of [w.marks, w.traps, w.snares]) for (let i = list.length - 1; i >= 0; i--) if (list[i].region === g.here) list.splice(i, 1); for (const d of w.doors) if (d.region === g.here && !d.lair) { unlock(w, d); d.u = 1; } g.bossOf[g.here] = 2; g.beacons[g.here] = 3; }
// `g.still`: nobody else comes. `g.sheathed`: the weapons are put away as well, only where there is nobody to fire at (`peace`, and the dark of 14:27).
// The steps of a chapter. `setup`: { boss, min, peace, enter(g, S, spot) }, what the place needs besides.
export function way(list_, setup = {}) {
  let steps = null; const all_ = () => steps ||= list_(), of = S => all_().find(q => q.id === S.at), first = S => all_().find(q => !q.when || q.when(S));
  const go = (g, S, q) => { S.said = false; S.part = 0; S.at = q ? q.id : 'end'; S.wait = q?.wait || 0; };
  const next = (g, S) => { let i = all_().findIndex(q => q.id === S.at) + 1; while (steps[i]?.when && !steps[i].when(S)) i++; go(g, S, steps[i]); };
  const finish = (g, S, q) => { const o = g.places[q.id], opening = q === first(S) && (S.opening || !!S.zone); q.then?.(g, S); if (q.step) stepDone(g, o?.x ?? g.player.x, o?.y ?? g.player.y, q.step); if (S.at !== q.id) return; next(g, S); if (opening) { S.opening = false; keep(g); } };
  return {
    get steps() { return all_(); },
    // A chapter starts at its first step; whoever comes back does it further on.
    enter(g, S) {
      S.min = S.cap = setup.min ?? HOUR; S.truce = 0; g.peace = !!setup.peace; if (g.peace) empty(g); const chief = setup.boss; g.want = typeof chief === 'function' ? chief(S) : chief; g.slain = false; g.woken = false; g.doom = g.time + lead(S) * 60;
      const p = g.player; let map; const spot = (x, y, w, h) => { const q = at(g, x, y); return clear(g, q.x, q.y, map ||= flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), REGION_W, MAP_H), w, h) || q; };
      const floor = q => { if (!q.piece && !q.floor || g.lane) return null; const c = at(g, ...q.at); return stand(g, c.x, c.y, map ||= flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), REGION_W, MAP_H), q.piece); };
      for (const q of all_()) if (q.at) g.places[q.id] = { ...(floor(q) || spot(...q.at, ...(q.room || [60, 34]))), look: q.look || '', charge: 0, hurt: 0, on: true, t: 0 }; for (const q of all_()) if (q.beside) { const o = g.places[q.beside[0]]; g.places[q.id] = { x: o.x + q.beside[1], y: o.y, base: o.base, look: q.look || '', charge: 0, hurt: 0, on: true, t: 0 }; } setup.enter?.(g, S, spot); if (!of(S)) go(g, S, first(S));
    },
    back(g, S) { const list = setup.back(S); say(g, { ...list[(S.deaths - 1) % list.length], again: true }); },
    busy: S => { const q = of(S); return !q || q.mute || q.id === 'boss' || S.said || S.opening; },
    step(g, S, dt) {
      const q = of(S); g.aim = null; g.goal = ''; g.adrift = false; for (const o of Object.values(g.places)) if (o && typeof o === 'object' && 't' in o) o.t += dt; setup.step?.(g, S, dt); if (!q) return; const o = g.places[q.id]; const far = q.tile != null && g.lane ? q.tile - (g.lane.x - X0) / TILE : 0; g.still = S.truce > 0 || !!q.calm && far < 30 && (!o || g.lane || away(g, o) < CALM); g.sheathed = !!setup.peace; if (setup.peace) { g.still = true; g.player.inv = Math.max(g.player.inv, .12); } const due = asks(q, S, g) ? q : all_().slice(all_().indexOf(q) + 1).find(n => (!n.when || n.when(S)) && !n.run?.own && asks(n, S, g)), spot = due && g.places[due.id]; if (due) { g.goal = asks(due, S, g); if (spot) g.aim = { x: spot.x, y: spot.y, kind: 'story' }; } else if (g.lane && !g.lane.done) g.goal = tr('Survive to the end of the current');
      if (S.said) return; if (q.run) { if (q.run(g, S, dt, o)) finish(g, S, q); return; }
      if (S.wait > 0 || far > 0 || q.hour != null && S.min < q.hour || !idle(g) || o && away(g, o) > (q.reach || REACH)) return;
      const all = list(q.say?.(S)); if (!all.length) { finish(g, S, q); return; } S.said = true; all.forEach((s, i) => say(g, s, i < all.length - 1 ? null : () => finish(g, S, q)));
    },
  };
}
// Says something in the middle of a step, and goes to its next part when it has been heard.
export const tell = (g, S, scenes, part) => { const all = list(scenes); if (!all.length) { S.part = part; return; } S.said = true; all.forEach((s, i) => say(g, s, i < all.length - 1 ? null : () => { S.said = false; S.part = part; })); };

// ── What can be done in a place ──
// Those who sleep: found, and then it takes a while beside them, with a lot of noise.
const find = () => tr('Find those who sleep: follow the beacon');
export const wake = (found, awake) => aimed(find, (g, S, dt, o) => {
  const d = away(g, o); g.goal = find(); g.aim = { x: o.x, y: o.y, kind: 'story' };
  if (!S.part) { if (d < 400 && idle(g) && !S.wait) { S.part = 1; list(found(S)).forEach(s => say(g, s)); } return false; } if (S.part === 2) return true;
  o.near = d < WAKE.reach; if (o.near) { o.charge = Math.min(1, o.charge + dt / WAKE.time); g.noise = WAKE.noise; } g.goal = tr('Stay beside them until they wake'); count(g, tr('Waking them'), (1 - o.charge) * WAKE.time, o.near);
  if (o.charge >= 1 && idle(g)) { o.open = true; o.near = false; tell(g, S, awake(S), 2); } return false;
});
// What is decided flying: the ship shoots at it, or goes past. `L.need`, seconds of its own fire on it, almost in a row, once everybody has said what they think. It is not an enemy: nothing aims at it.
// `flag`: where it is written, as 'broken' or 'left', or as `names` says; `rel`: who wanted it broken, with a 1, and who did not, with a -1, or [what breaking it does, and what leaving it does]; `after`: what else changes; `goal` and `pick`: what has to be done on the way there, and once there.
const weigh = (S, rel, yes) => { for (const w in rel) { const r = rel[w], n = Array.isArray(r) ? r[yes ? 0 : 1] : yes ? r : -r; if (n) S.rel(w, n); } };
export const mark = ({ flag, names = ['broken', 'left'], first, broken, left, rel = {}, after, goal = () => tr('Follow the light'), pick = () => tr('Shoot it to put it out, or fly away and leave it'), chant }) => aimed(goal, (g, S, dt, L) => {
  const d = away(g, L), p = g.player; g.goal = goal(); g.aim = { x: L.x, y: L.y, kind: 'story' }; if (S.part === 2) return true;
  if (!S.part) { if (d < MARK.reach && idle(g) && !S.wait) tell(g, S, first(S), 1); return false; }
  g.goal = pick(); if (L.hurt) count(g, tr('Keep firing'), MARK.need - L.hurt, L.sore > 0); if (d < MARK.near) L.met = true; L.voice = (L.voice || 0) + dt; if (chant && idle(g) && d < MARK.far && L.voice > 11) { L.voice = 0; say(g, { chat: true, lines: [chant(S)] }); }
  const hit = !g.talk && (g.shots.some(q => Math.hypot(q.x - L.x, q.y - L.y) < MARK.r) || g.beams.some(b => { const dir = p.dir * (b.back || 1), e = (L.x - p.x) * dir; return e > 0 && e < b.len + MARK.r && Math.abs(L.y - p.y) < MARK.r + b.width / 2; }));
  if (hit) for (const q of g.shots) if (Math.hypot(q.x - L.x, q.y - L.y) < MARK.r * .7) { q.gone = true; emit(g, 'spark', { x: q.x, y: q.y }); } if (hit) L.sore = .3; L.sore = Math.max(0, (L.sore || 0) - dt); L.hurt = L.sore ? L.hurt + dt : Math.max(0, L.hurt - dt * .5);
  const down = L.hurt >= MARK.need, gone = !down && L.met && d > MARK.far && idle(g); if (!down && !gone) return false; if (down) { L.on = false; hang(g); g.talks.length = 0; emit(g, 'boom', { x: L.x, y: L.y, r: 60, kind: 'cargo' }); emit(g, 'lampout', { x: L.x, y: L.y }); }
  S.flags[flag] = names[down ? 0 : 1]; weigh(S, rel, down); after?.(g, S, down); tell(g, S, down ? broken(S) : left(S), 2); return false;
});
// What the ship has that is worth most: the highest evolution, or else the highest fusion, weapon or module, but never the gun it was born with. In a side stage, that of the arsenal that is asleep.
export function best(g) {
  for (const [kind, table] of [['evolved', EVOLUTIONS], ['fused', FUSIONS], ['weapons', WEAPONS], ['modules', MODULES]]) { const all = Object.entries(g[kind] || {}).filter(([id, n]) => n > 0 && table[id] && !(id in SHIPS[g.ship].start)).sort((a, b) => b[1] - a[1]); if (all.length) return { kind, id: all[0][0], name: table[all[0][0]].name }; } return null;
}
export const price = (g, S) => { S.best = best({ ...g, ...g.lane?.kept })?.name || tr('The best thing on board'); };
export function pay(g, o) { const b = best(g), p = g.player; if (b) delete g[b.kind][b.id]; emit(g, 'burn', { x: p.x, y: p.y }); if (o) emit(g, 'gift', { x: p.x, y: p.y, to: { x: o.x, y: o.y } }); }
// What costs the best piece of the ship: staying beside it for a while is giving it, and going away is keeping it. `names`, `rel` and `after`, as in `mark`.
export const GIVE = { reach: 84, time: 4.5, far: 620 };
export const give = ({ flag, names, first, given, kept, rel = {}, after, goal = () => tr('Follow the light'), pick = S => tr('Stay beside the capsule to save it: it will cost you {best}. Or fly away', { best: tr(S.best || '') }) }) => aimed(goal, (g, S, dt, o) => {
  const d = away(g, o); g.goal = goal(); g.aim = { x: o.x, y: o.y, kind: 'story' }; if (S.part === 2) return true; o.near = false; if (!S.part) { if (d < MARK.reach && idle(g) && !S.wait) { price(g, S); tell(g, S, first(S), 1); } return false; }
  o.asks = true; if (!idle(g)) return false; if (d < MARK.near) o.met = true; o.near = d < GIVE.reach; o.charge = o.near ? Math.min(1, o.charge + dt / GIVE.time) : Math.max(0, o.charge - dt / GIVE.time * .5); g.goal = pick(S); if (o.charge) count(g, tr('Handing it over'), (1 - o.charge) * GIVE.time, o.near);
  const yes = o.charge >= 1; if (!yes && !(o.met && d > GIVE.far)) return false; o.asks = o.near = false; o.on = yes; o.charge = 0; if (yes) pay(g, o); else emit(g, 'lampout', { x: o.x, y: o.y }); S.flags[flag] = names[yes ? 0 : 1]; weigh(S, rel, yes); after?.(g, S, yes); tell(g, S, yes ? given(S) : kept(S), 2); return false;
});
// Those aboard who say something of their own when they come back, by the names of the script.
const ALIAS = Object.fromEntries(Object.entries(WHO).map(([a, w]) => [w, a]));
export const backs = (T, S) => S.aboard.flatMap(w => T['back' + ALIAS[w]] || T['back' + w] || []);
// The hall: once inside, a few words, and its boss.
export const hall = said => aimed(hallway, (g, S) => { g.goal = hallway(); if (S.part === 1) return true; if (inside(g) && idle(g)) tell(g, S, said?.(S), 1); return false; });
export const fight = aimed((S, g) => g.lane ? tr('Survive to the end of the current') : hallway(), (g, S) => { if (S.at !== 'boss') return false; if (!g.bossOf[g.here]) g.hold = false; if (g.bossOf[g.here] !== 2 || boss(g)) return false; S.wait = 1.2; if (!g.beast) g.slain = true; return true; });
// The hall is open before anybody goes in, because a step may need it: the three lights at once.
export const open = g => { if (g.beacons[g.here] < 3) { g.beacons[g.here] = 3; emit(g, 'beacon', { x: g.player.x, y: g.player.y, count: 3, mission: 'story' }); } };
// The way on. `doors`: S => [[region, height, { chap, way, call }]]. `said` goes over it, in flight.
export const doors = (list_, said) => aimed(onward, (g, S) => { g.goal = tr(list_(S).length > 1 ? 'Choose a portal' : 'Enter the portal'); if (!g.portals.length) { for (const [to, y, more] of list_(S)) doorway(g, to, y, more); emit(g, 'open'); } if (!S.part && idle(g)) { S.part = 1; for (const s of list(said?.(S))) say(g, s); } return false; });
