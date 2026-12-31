// The chapters of the story from the third on: each one is a list of steps, one after another, that says what happens, where, and what comes next.
// `S.at` is the step that is going on and `S.part` how far it has got, so that whoever saves comes back to it. Two regions of the same chapter are two lists (rules/tale-three.js and those that follow).
// A step: { id, wait: seconds before it, hour: the time of the clock it waits for, tile: how far along a side stage, at: [x, y] in tiles of the region, reach: how near, goal: S => words, say: S => a scene or several,
//   when: S => whether it happens at all, run: (g, S, dt, o) => true when it has finished, then: (g, S) => what it changes, step: which light of the hall it turns on (1, 2 or 3), calm: nobody attacks, mute: nobody chats, look: how its place is drawn,
//   piece: the large piece of the scenery that stands there }
import { TILE, MID, REGION_W, MAP_W, MAP_H, SOLID, boxHits, flow } from './world.js';
import { emit, boss } from './game.js';
import { say, hang, at, away, doorway, stepDone, lead, HOUR } from './tale.js';
import { keep, idle } from './tale-save.js';
import { inside } from './tale-one.js';
import { FOES } from '../data/index.js';
import { X0 } from './lane.js';
import { tr } from '../lang/index.js';
const REACH = 300, WAKE = { reach: 120, time: 17, noise: 1.9 };
export const MARK = { reach: 430, near: 330, far: 620, need: 3.2, r: 46 };
// Free water near a place, that the ship can reach.
export function clear(g, x, y, map, w = 62, h = 30) { for (let i = 0; i < 260; i++) { const a = i * 2.4, d = i * 2.6, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d, tx = Math.floor(px / TILE) - map.x0, ty = Math.floor(py / TILE) - map.y0; if (tx > 1 && ty > 1 && tx < map.W - 1 && ty < map.H - 1 && map.dist[ty * map.W + tx] > 0 && !boxHits(g.world, px, py, w, h)) return { x: px, y: py }; } return null; }
// A floor near a place, wide enough for a large piece of the scenery, that the ship can reach. The piece stands there and what there was makes room for it: { x, y } is its middle.
export const PIECE = { wide: 5, tall: 6, half: 44 };
export function stand(g, x, y, map, kind) {
  const w = g.world, at = (a, b) => a < 0 || b < 0 || a >= MAP_W || b >= MAP_H ? 1 : w.tiles[b * MAP_W + a], tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
  const good = (a, b) => { if (b >= MAP_H - 1) return false; for (let k = 0; k < PIECE.wide; k++) { if (at(a + k, b) !== SOLID) return false; for (let j = 1; j <= PIECE.tall; j++) if (at(a + k, b - j)) return false; } const px = (a + PIECE.wide / 2) * TILE; if (g.items.some(o => o.kind === 'post' && Math.abs(o.x - px) < 74 && Math.abs(o.y - b * TILE) < 90)) return false; const mx = a + 2 - map.x0, my = b - 3 - map.y0; return mx > 0 && my > 0 && mx < map.W && my < map.H && map.dist[my * map.W + mx] > 0; };
  let best = null, least = Infinity; for (let a = tx - 34; a < tx + 34; a++) for (let b = Math.max(8, ty - 24); b < ty + 34; b++) { const d = Math.hypot(a + 2 - tx, b - 3 - ty); if (d < least && Math.floor(a / REGION_W) === g.here && good(a, b)) { least = d; best = [a, b]; } }
  if (!best) return null; const px = (best[0] + PIECE.wide / 2) * TILE, py = best[1] * TILE, near = (o, m) => Math.abs(o.x - px) < m && o.y > py - 110 && o.y < py + 30; w.decor[g.here] = w.decor[g.here].filter(d => d.far || !d.side || !near(d, 74)); w.decor[g.here].push({ kind, x: px, y: py, side: 1, region: g.here, phase: .3, tale: true });
  for (const list of [w.marks, w.traps, w.snares]) for (let i = list.length - 1; i >= 0; i--) if (list[i].region === g.here && near({ x: list[i].x, y: list[i].y ?? list[i].out ?? list[i].y1 ?? py }, 80)) list.splice(i, 1); g.foes = g.foes.filter(f => !FOES[f.kind].fixed || !near(f, 80)); return { x: px, y: py - PIECE.half, base: py };
}
const list = v => v == null ? [] : [v].flat().filter(Boolean);
// The steps of a chapter. `setup`: { boss, min, enter(g, S, spot) }, what the place needs besides.
export function way(list_, setup = {}) {
  let steps = null; const all_ = () => steps ||= list_(), of = S => all_().find(q => q.id === S.at), first = S => all_().find(q => !q.when || q.when(S));
  const go = (g, S, q) => { S.said = false; S.part = 0; S.at = q ? q.id : 'end'; S.wait = q?.wait || 0; };
  const next = (g, S) => { let i = all_().findIndex(q => q.id === S.at) + 1; while (steps[i]?.when && !steps[i].when(S)) i++; go(g, S, steps[i]); };
  const finish = (g, S, q) => { const o = g.places[q.id], opening = q === first(S) && S.opening; q.then?.(g, S); if (q.step) stepDone(g, o?.x ?? g.player.x, o?.y ?? g.player.y, q.step); if (S.at !== q.id) return; next(g, S); if (opening) { S.opening = false; keep(g); } };
  return {
    get steps() { return all_(); },
    // A chapter starts at its first step; whoever comes back does it further on.
    enter(g, S) {
      S.min = S.cap = setup.min ?? HOUR; const chief = setup.boss; g.want = typeof chief === 'function' ? chief(S) : chief; g.slain = false; g.woken = false; g.doom = g.time + lead(S) * 60;
      const p = g.player; let map; const spot = (x, y, w, h) => { const q = at(g, x, y); return clear(g, q.x, q.y, map ||= flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), REGION_W, MAP_H), w, h) || q; };
      const floor = q => { if (!q.piece || g.lane) return null; const c = at(g, ...q.at); return stand(g, c.x, c.y, map ||= flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), REGION_W, MAP_H), q.piece); };
      for (const q of all_()) if (q.at) g.places[q.id] = { ...(floor(q) || spot(...q.at, ...(q.room || [60, 34]))), look: q.look || '', charge: 0, hurt: 0, on: true, t: 0 }; setup.enter?.(g, S, spot); if (!of(S)) go(g, S, first(S));
    },
    back(g, S) { const list = setup.back(S); say(g, list[(S.deaths - 1) % list.length]); },
    busy: S => { const q = of(S); return !q || q.mute || q.id === 'boss' || S.said || S.opening; },
    step(g, S, dt) {
      const q = of(S); g.aim = null; g.goal = ''; for (const o of Object.values(g.places)) if (o && typeof o === 'object' && 't' in o) o.t += dt; setup.step?.(g, S, dt); if (!q) return; const o = g.places[q.id]; const far = q.tile != null && g.lane ? q.tile - (g.lane.x - X0) / TILE : 0; g.still = !!q.calm && far < 30; if (q.goal) { g.goal = q.goal(S, g); if (o) g.aim = { x: o.x, y: o.y, kind: 'story' }; }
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
export const wake = (found, awake) => (g, S, dt, o) => {
  const d = away(g, o); g.goal = tr('Follow the beacon'); g.aim = { x: o.x, y: o.y, kind: 'story' };
  if (!S.part) { if (d < 400 && idle(g) && !S.wait) { S.part = 1; list(found(S)).forEach(s => say(g, s)); } return false; } if (S.part === 2) return true;
  o.near = d < WAKE.reach; if (o.near) { o.charge = Math.min(1, o.charge + dt / WAKE.time); g.noise = WAKE.noise; } g.goal = o.charge ? tr('Waking them {n}%', { n: Math.floor(o.charge * 100) }) : tr('Stay close to them');
  if (o.charge >= 1 && idle(g)) { o.open = true; o.near = false; tell(g, S, awake(S), 2); } return false;
};
// What is decided flying: the ship shoots at it, or goes past. `L.need`, seconds of its own fire on it, almost in a row, once everybody has said what they think. It is not an enemy: nothing aims at it.
// `flag`: where it is written, as 'broken' or 'left'; `rel`: who wanted it broken, with a 1, and who did not, with a -1.
export const mark = ({ flag, first, broken, left, rel = {}, goal = () => tr('Follow the light'), chant }) => (g, S, dt, L) => {
  const d = away(g, L), p = g.player; g.goal = goal(); g.aim = { x: L.x, y: L.y, kind: 'story' }; if (S.part === 2) return true;
  if (!S.part) { if (d < MARK.reach && idle(g) && !S.wait) tell(g, S, first(S), 1); return false; }
  if (d < MARK.near) L.met = true; L.voice = (L.voice || 0) + dt; if (chant && idle(g) && d < MARK.far && L.voice > 11) { L.voice = 0; say(g, { chat: true, lines: [chant(S)] }); }
  const hit = !g.talk && (g.shots.some(q => Math.hypot(q.x - L.x, q.y - L.y) < MARK.r) || g.beams.some(b => { const dir = p.dir * (b.back || 1), e = (L.x - p.x) * dir; return e > 0 && e < b.len + MARK.r && Math.abs(L.y - p.y) < MARK.r + b.width / 2; }));
  if (hit) for (const q of g.shots) if (Math.hypot(q.x - L.x, q.y - L.y) < MARK.r * .7) { q.gone = true; emit(g, 'spark', { x: q.x, y: q.y }); } if (hit) L.sore = .3; L.sore = Math.max(0, (L.sore || 0) - dt); L.hurt = L.sore ? L.hurt + dt : Math.max(0, L.hurt - dt * .5);
  const down = L.hurt >= MARK.need, gone = !down && L.met && d > MARK.far && idle(g); if (!down && !gone) return false; if (down) { L.on = false; hang(g); g.talks.length = 0; emit(g, 'boom', { x: L.x, y: L.y, r: 60, kind: 'cargo' }); emit(g, 'lampout', { x: L.x, y: L.y }); }
  S.flags[flag] = down ? 'broken' : 'left'; for (const w in rel) S.rel(w, down ? rel[w] : -rel[w]); tell(g, S, down ? broken(S) : left(S), 2); return false;
};
// The hall: once inside, a few words, and its boss.
export const hall = said => (g, S) => { g.goal = tr('Go to the end of the region'); if (S.part === 1) return true; if (inside(g) && idle(g)) tell(g, S, said?.(S), 1); return false; };
export const fight = (g, S) => { if (S.at !== 'boss') return false; if (!g.bossOf[g.here]) g.hold = false; if (g.bossOf[g.here] !== 2 || boss(g)) return false; S.wait = 1.2; if (!g.beast) g.slain = true; return true; };
// The hall is open before anybody goes in, because a step may need it: the three lights at once.
export const open = g => { if (g.beacons[g.here] < 3) { g.beacons[g.here] = 3; emit(g, 'beacon', { x: g.player.x, y: g.player.y, count: 3, mission: 'story' }); } };
// The way on. `doors`: S => [[region, height, { chap, way, call }]]. `said` goes over it, in flight.
export const doors = (list_, said) => (g, S) => { g.goal = tr(list_(S).length > 1 ? 'Choose a portal' : 'Enter the portal'); if (!g.portals.length) { for (const [to, y, more] of list_(S)) doorway(g, to, y, more); emit(g, 'open'); } if (!S.part && idle(g)) { S.part = 1; for (const s of list(said?.(S))) say(g, s); } return false; };
