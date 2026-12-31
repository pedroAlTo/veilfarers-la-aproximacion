// What has to be done in each region before its boss shows up. Three steps in all of them: `g.beacons[region]` counts them.
import { REGION_TIME, MISSIONS, ACES, RISE, FOES, CORES } from '../data/index.js';
import { flow, downhill, slide, MID, TILE, REGION_W, MAP_H, LEGS } from './world.js';
import { heavies, spawn, shard, clock, sturdy, emit, one, earn, hurt, blast } from './game.js';
import { home, depth, grade } from './routes.js';
import { lockOf } from './doors.js';
export const STEPS = 3, RELAY = { reach: 120, time: 9 }, MAST = { reach: 170, time: 13 }, PROBE = { reach: 200, need: r => 7 + r * 8 };
export const dock = r => ({ x: (r * REGION_W + 150) * TILE, y: MID * TILE }); // Where the shuttle waits and the freighter goes.
const away = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

export const ROUNDS = 2; // missions in each region
// Two different missions in each region, never the same one twice in a row. The first of all is a simple one.
export function pickMissions(rng) {
  const all = Object.keys(MISSIONS), mix = list => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
  const first = mix(all.filter(id => MISSIONS[id].first))[0]; const out = [first]; let bag = mix(all.filter(id => id !== first)); while (out.length < LEGS * ROUNDS) { if (!bag.length) bag = mix([...all]); const i = Math.max(0, bag.findIndex(id => id !== out.at(-1) && (out.length !== 1 || MISSIONS[id].first))); out.push(bag.splice(i, 1)[0]); } return out;
}
// Places what the current mission of a region needs.
export function setMission(g, region) {
  g.missions[region] = g.plan[(region * ROUNDS + g.round[region]) % g.plan.length]; const since = depth(g, region) * REGION_TIME, names = g.names.length ? g.names : (g.names = [...ACES]); {
    const id = g.missions[region], sites = g.world.marks.filter(m => m.kind === 'beacon' && m.region === region && m.turn === g.round[region]);
    for (const m of sites) {
      const at = { x: m.x, y: m.y, region, t: 0, still: true };
      if (id === 'beacons') g.items.push({ ...at, kind: 'beacon' }); if (id === 'relay') g.items.push({ ...at, kind: 'relay', charge: 0 }); if (id === 'rescue') g.items.push({ ...at, kind: 'capsule' }); if (id === 'escort') g.items.push({ ...at, kind: g.rng() < .5 ? 'repair' : 'pulse' });
      if (id === 'defend') { const hp = 150 * Math.sqrt(RISE.hp(since)); g.items.push({ ...at, kind: 'mast', charge: 0, hp, maxHp: hp, lost: 0, flash: 0 }); } if (id === 'harvest') g.items.push({ ...at, kind: 'probe', charge: 0 }); if (id === 'charge') g.items.push({ ...at, kind: 'bomb' });
      if (id === 'courier') spawn(g, 'courier', m.x, m.y, { region, goal: true, plain: true }); if (id === 'rifts') spawn(g, 'rift', m.x, m.y, { region, goal: true, shut: true });
      if (id === 'sabotage') spawn(g, 'generator', m.x, m.y, { region, goal: true });
      if (id === 'hunt') { const f = spawn(g, one(g, heavies(g, region)), m.x, m.y, { region, goal: true, asleep: true }); f.name = names.splice(Math.floor(g.rng() * names.length), 1)[0] || 'As'; f.hp = f.maxHp = FOES[f.kind].hp * RISE.hp(since + 45) * 1.15 * sturdy(g); }
    }
    // The shuttle waits by the gate; for the unstable charges, in the empty place that is nearest to all of them.
    if (id === 'charge') { const free = g.world.marks.filter(m => m.kind === 'beacon' && m.region === region && m.turn !== g.round[region] && !lockOf(g, m)), far = m => sites.reduce((n, q) => n + away(m, q), 0); g.depot = free.length ? free.reduce((a, b) => far(b) < far(a) ? b : a) : dock(region); for (const o of g.items) if (o.lit && away(o, g.depot) < 20) o.gone = true; }
    if (id === 'rescue' || id === 'charge') { const { x, y } = id === 'charge' ? g.depot : dock(region); g.items.push({ kind: 'shuttle', x, y, region, t: 0, still: true }); }
  }
}
export function advance(g, region, x, y) {
  const n = ++g.beacons[region]; g.steps++; for (let i = 0; i < 8; i++) shard(g, x + (g.rng() - .5) * 30, y + (g.rng() - .5) * 20, 1.5 + grade(g, region) * 2); g.credits += 3; earn(g, CORES.step, x, y); if (n === STEPS) { earn(g, CORES.mission, x, y); emit(g, 'missiondone', { id: g.missions[region] }); } emit(g, 'beacon', { x, y, count: n, mission: g.missions[region] });
  if (n >= STEPS && g.round[region] < ROUNDS - 1) { g.round[region]++; g.beacons[region] = 0; g.hauler = null; setMission(g, region); emit(g, 'mission', { region, id: g.missions[region] }); }
}
// Items of the missions. True when the item is one of them.
export function missionItem(g, o, dt) {
  const p = g.player, d = away(o, p);
  if (o.kind === 'beacon') { if (d < 32 && !o.lit) { o.lit = true; advance(g, o.region, o.x, o.y); } return true; }
  if (o.kind === 'relay') { if (o.lit) return true; o.near = d < RELAY.reach; if (o.near) { if (!o.charge) emit(g, 'relay', { x: o.x, y: o.y }); o.charge += dt / RELAY.time; g.heat = 1.55; } else o.charge = Math.max(0, o.charge - dt * .04); if (o.charge >= 1) { o.lit = true; advance(g, o.region, o.x, o.y); } return true; }
  if (o.kind === 'capsule') { if (d < 24 && o.t > 1.4) { o.gone = true; g.cargo++; emit(g, 'capsule', { x: o.x, y: o.y, count: g.cargo }); } return true; }
  if (o.kind === 'mast') {
    if (o.lit) return true; o.flash -= dt; if (o.lost > 0) { o.near = false; if ((o.lost -= dt) <= 0) o.hp = o.maxHp; return true; } o.near = d < MAST.reach; if (!o.near) { o.hp = Math.min(o.maxHp, o.hp + o.maxHp * .03 * dt); return true; }
    if (!o.charge) emit(g, 'mast', { x: o.x, y: o.y }); o.charge += dt / MAST.time; g.heat = 1.7; if (o.charge >= 1) { if (++o.rounds < o.need) { o.charge = 0; emit(g, 'beacon', { x: o.x, y: o.y, count: o.rounds, mission: 'defend' }); } else { o.lit = true; if (!g.tale) advance(g, o.region, o.x, o.y); } } return true; // that of the story asks for more than one round
  }
  if (o.kind === 'clearance' || o.kind === 'post') return true;
  if (o.kind === 'probe') { if (o.lit) return true; o.near = d < PROBE.reach; if (o.near) { g.heat = 1.6; if (!o.told) { o.told = true; emit(g, 'probe', { x: o.x, y: o.y }); } } if (o.charge >= .999) { o.lit = true; advance(g, o.region, o.x, o.y); } return true; }
  if (o.kind === 'bomb') { if (d < 24 && o.t > 1 && !g.load) { o.gone = true; const to = g.items.find(q => q.kind === 'shuttle' && q.region === o.region && !q.gone) || dock(o.region), m = flow(g.world, Math.floor(to.x / TILE), Math.floor(to.y / TILE), REGION_W, MAP_H), n = m.dist[(Math.floor(o.y / TILE) - m.y0) * m.W + Math.floor(o.x / TILE) - m.x0] || 0, life = 18 + Math.max(n, Math.hypot(to.x - o.x, to.y - o.y) / TILE) * TILE / 50; g.load = { t: 0, life, x: o.x, y: o.y, region: o.region }; emit(g, 'loaded', { x: o.x, y: o.y, life }); } return true; }
  if (o.kind === 'shuttle') { if (d < 60 && g.load && g.here === o.region) { g.load = null; o.gone = g.beacons[o.region] + 1 >= STEPS; advance(g, o.region, o.x, o.y); } if (d < 60 && g.cargo && g.here === o.region) { const n = g.cargo; g.cargo = 0; o.gone = g.beacons[o.region] + n >= STEPS; for (let i = 0; i < n; i++) advance(g, o.region, o.x, o.y); } return true; }
  return false;
}
export function dropCapsule(g) { if (!g.cargo) return; g.cargo--; g.items.push({ kind: 'capsule', x: g.player.x, y: g.player.y, region: g.here, t: 0, still: true }); emit(g, 'dropped'); }
// The unstable charge on board: it goes off when its time ends, and another one is waiting where it was.
export function stepLoad(g, dt) { const l = g.load; if (!l) return; if ((l.t += dt) < l.life) return; const p = g.player; g.load = null; g.items.push({ kind: 'bomb', x: l.x, y: l.y, region: l.region, t: 0, still: true }); emit(g, 'boom', { x: p.x, y: p.y, r: 40, kind: 'cargo' }); emit(g, 'burnt'); p.inv = 0; hurt(g, 26, 'charge'); blast(g, p.x, p.y, 130, 120); }
// What enemies go for instead of the ship: the freighter, or the mast that is being defended.
const besieged = g => g.items.find(o => o.kind === 'mast' && o.near && !o.lit && !(o.lost > 0)) || null;
export const ward = g => g.tale ? besieged(g) || (g.hauler?.moving && !(g.hauler.lost > 0) ? g.hauler : null) : g.hauler ? g.hauler.lost > 0 ? null : g.hauler : g.missions[g.here] === 'defend' && besieged(g) || null;
export function hitMast(g, o, amount) { o.hp -= amount; o.flash = .1; if (o.hp <= 0) { o.lost = 4; o.charge = 0; emit(g, 'boom', { x: o.x, y: o.y, r: 26, kind: 'cargo' }); emit(g, 'fallen'); } }
// Whoever dies in the circle of a probe charges it. Those that fall further away, with the ship inside, count less: strong ships let nobody come close.
export function reap(g, f) { if (g.missions[g.here] !== 'harvest' || !FOES[f.kind].xp) return; const o = g.items.find(q => q.kind === 'probe' && !q.lit && (q.near || away(q, f) < PROBE.reach)); if (!o) return; o.charge += (away(o, f) < PROBE.reach ? 1 : .35) * (FOES[f.kind].elite ? 6 : f.champ ? 3 : 1) / PROBE.need(grade(g)); emit(g, 'reap', { x: f.x, y: f.y, to: o }); }
// The freighter of the escort: it follows the open way to the gate while the ship is near.
export function stepHauler(g, dt) {
  const r = g.here, h = g.hauler; if (g.missions[r] !== 'escort' || g.beacons[r] >= STEPS) { if (h && h.region !== r) g.hauler = null; return; }
  if (!h) { const max = 240 * Math.sqrt(RISE.hp(clock(g))); const from = g.world.marks.filter(m => m.kind === 'beacon' && m.region === r && m.turn === g.round[r]).reduce((a, m) => m.x < a.x ? m : a); g.hauler = { x: from.x, y: from.y, dir: 1, hp: max, maxHp: max, region: r, t: 0, wait: 0, back: null, version: -1, flash: 0 }; return; }
  h.t += dt; h.flash -= dt; if (h.lost > 0) { if ((h.lost -= dt) <= 0) { h.x = h.back.x; h.y = h.back.y; h.hp = h.maxHp; } return; }
  if (h.version !== g.world.version && (h.wait -= dt) <= 0) { const to = dock(r); h.wait = 1; h.version = g.world.version; h.map = flow(g.world, Math.floor(to.x / TILE), Math.floor(to.y / TILE), REGION_W, MAP_H); h.back ||= { x: h.x, y: h.y }; h.full ||= steps(h); if (!h.full) h.version = -1; }
  if (!h.map || !h.full) return; h.moving = away(h, g.player) < 270; if (h.moving) { const d = downhill(h.map, h.x, h.y); if (d) { h.vx = (h.vx || 0) + (d[0] * 56 - (h.vx || 0)) * Math.min(1, 5 * dt); h.vy = (h.vy || 0) + (d[1] * 56 - (h.vy || 0)) * Math.min(1, 5 * dt); slide(g.world, h, h.vx * dt, h.vy * dt, 7, 6); if (Math.abs(h.vx) > 12) h.dir = Math.sign(h.vx); } const now = steps(h); if (now > 0) h.left = now; else if (away(h, dock(r)) < 40) h.left = 0; const done = 1 - (h.left ?? h.full) / h.full, next = (g.beacons[r] + 1) / STEPS; if (done >= next - .012) { h.back = { x: h.x, y: h.y }; h.hp = Math.min(h.maxHp, h.hp + h.maxHp * .4); advance(g, r, h.x, h.y); if (!g.hauler) return; } }
}
const steps = h => { const x = Math.floor(h.x / TILE) - h.map.x0, y = Math.floor(h.y / TILE) - h.map.y0; return x < 0 || y < 0 || x >= h.map.W || y >= h.map.H ? 0 : Math.max(0, h.map.dist[y * h.map.W + x]); };
export function hitHauler(g, amount) { const h = g.hauler; if (!h || h.lost > 0) return; h.hp -= amount; h.flash = .1; if (h.hp <= 0) { h.lost = 3; emit(g, 'boom', { x: h.x, y: h.y, r: 26, kind: 'cargo' }); emit(g, 'lost'); } }
// In the story two may be asking for help at once: the arrow shows the nearest.
const nearest = g => { const all = [{ x: g.hauler.x, y: g.hauler.y, kind: 'escort', of: g.hauler }, ...g.items.filter(o => o.kind === 'mast' && !o.lit).map(o => ({ x: o.x, y: o.y, kind: 'defend', of: o }))]; return all.reduce((a, b) => away(b, g.player) < away(a, g.player) ? b : a); };
// Where to go now: the nearest pending step.
export function goalOf(g) {
  if (g.tale) return g.aim || g.hauler && !(g.hauler.lost > 0) && nearest(g) || null; const p = g.player, r = g.here, id = g.missions[r], pick = (list, kind) => { if (!list.length) return null; const hard = o => away(o, p) + (lockOf(g, o) ? 1e5 : 0), o = list.reduce((a, b) => hard(b) < hard(a) ? b : a); return { x: o.x, y: o.y, kind, of: o }; };
  const site = { beacons: 'beacon', relay: 'relay', defend: 'mast', harvest: 'probe' }[id]; if (site) return pick(g.items.filter(o => o.kind === site && !o.lit && o.region === r), id);
  if (id === 'charge') { const to = g.items.find(o => o.kind === 'shuttle' && o.region === r) || dock(r); return !g.load && pick(g.items.filter(o => o.kind === 'bomb' && o.region === r && !o.gone), 'bomb') || { x: to.x, y: to.y, kind: 'shuttle' }; }
  if (['sabotage', 'hunt', 'courier', 'rifts'].includes(id)) return pick(g.foes.filter(f => f.goal && f.region === r && !f.gone), id); if (id === 'rescue') return pick(g.items.filter(o => o.kind === 'capsule' && o.region === r && !o.gone), 'capsule') || { ...dock(r), kind: 'shuttle' };
  const h = g.hauler; return h ? { x: h.x, y: h.y, kind: 'escort', of: h } : { ...dock(r), kind: 'shuttle' };
}
