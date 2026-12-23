// What has to be done in each region before its boss shows up. Three steps in all of them: `g.beacons[region]` counts them.
import { REGION_TIME, MISSIONS, STAGES, ACES, RISE, FOES } from './catalog.js';
import { flow, downhill, slide, MID, TILE, REGION_W } from './world.js';
import { spawn, shard, clock, emit, one } from './game.js';
export const STEPS = 3, RELAY = { reach: 120, time: 9 };
export const dock = r => ({ x: (r * REGION_W + 170) * TILE, y: MID * TILE }); // Where the shuttle waits and the freighter goes.
const away = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

export const ROUNDS = 2; // missions in each region
// Two different missions in each region, never the same one twice in a row. The first of all is a simple one.
export function pickMissions(rng) {
  const all = Object.keys(MISSIONS), mix = list => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
  const first = mix(all.filter(id => MISSIONS[id].first))[0]; const out = [first]; let bag = mix(all.filter(id => id !== first)); while (out.length < 4 * ROUNDS) { if (!bag.length) bag = mix([...all]); const i = Math.max(0, bag.findIndex(id => id !== out.at(-1) && (out.length !== 1 || MISSIONS[id].first))); out.push(bag.splice(i, 1)[0]); } return out;
}
// Places what the current mission of a region needs.
export function setMission(g, region) {
  g.missions[region] = g.plan[region * ROUNDS + g.round[region]]; const names = g.names.length ? g.names : (g.names = [...ACES]); {
    const id = g.missions[region], sites = g.world.marks.filter(m => m.kind === 'beacon' && m.region === region && m.turn === g.round[region]);
    for (const m of sites) {
      const at = { x: m.x, y: m.y, region, t: 0, still: true };
      if (id === 'beacons') g.items.push({ ...at, kind: 'beacon' }); if (id === 'relay') g.items.push({ ...at, kind: 'relay', charge: 0 }); if (id === 'rescue') g.items.push({ ...at, kind: 'capsule' }); if (id === 'escort') g.items.push({ ...at, kind: g.rng() < .5 ? 'repair' : 'pulse' });
      if (id === 'sabotage') spawn(g, 'generator', m.x, m.y, { region, goal: true });
      if (id === 'hunt') { const f = spawn(g, one(g, STAGES[region].elites), m.x, m.y, { region, goal: true, asleep: true }); f.name = names.splice(Math.floor(g.rng() * names.length), 1)[0] || 'As'; f.hp = f.maxHp = FOES[f.kind].hp * RISE.hp(region * REGION_TIME + 45) * 1.15; }
    }
    if (id === 'rescue') g.items.push({ kind: 'shuttle', ...dock(region), region, t: 0, still: true });
  }
}
export function advance(g, region, x, y) {
  const n = ++g.beacons[region]; for (let i = 0; i < 8; i++) shard(g, x + (g.rng() - .5) * 30, y + (g.rng() - .5) * 20, 1.5 + region * 2); g.credits += 3; emit(g, 'beacon', { x, y, count: n, mission: g.missions[region] });
  if (n >= STEPS && g.round[region] < ROUNDS - 1) { g.round[region]++; g.beacons[region] = 0; g.hauler = null; setMission(g, region); emit(g, 'mission', { region, id: g.missions[region] }); }
}
// Items of the missions. True when the item is one of them.
export function missionItem(g, o, dt) {
  const p = g.player, d = away(o, p);
  if (o.kind === 'beacon') { if (d < 32 && !o.lit) { o.lit = true; advance(g, o.region, o.x, o.y); } return true; }
  if (o.kind === 'relay') { if (o.lit) return true; o.near = d < RELAY.reach; if (o.near) { if (!o.charge) emit(g, 'relay', { x: o.x, y: o.y }); o.charge += dt / RELAY.time; g.heat = 1.55; } else o.charge = Math.max(0, o.charge - dt * .04); if (o.charge >= 1) { o.lit = true; advance(g, o.region, o.x, o.y); } return true; }
  if (o.kind === 'capsule') { if (d < 24 && o.t > 1.4) { o.gone = true; g.cargo++; emit(g, 'capsule', { x: o.x, y: o.y, count: g.cargo }); } return true; }
  if (o.kind === 'shuttle') { if (d < 60 && g.cargo && g.here === o.region) { const n = g.cargo; g.cargo = 0; o.gone = g.beacons[o.region] + n >= STEPS; for (let i = 0; i < n; i++) advance(g, o.region, o.x, o.y); } return true; }
  return false;
}
export function dropCapsule(g) { if (!g.cargo) return; g.cargo--; g.items.push({ kind: 'capsule', x: g.player.x, y: g.player.y, region: g.here, t: 0, still: true }); emit(g, 'dropped'); }
// The freighter of the escort: it follows the open way to the gate while the ship is near.
export function stepHauler(g, dt) {
  const r = g.here, h = g.hauler; if (g.missions[r] !== 'escort' || g.beacons[r] >= STEPS) { if (h && h.region !== r) g.hauler = null; return; }
  if (!h) { const max = 240 * Math.sqrt(RISE.hp(clock(g))); const from = g.world.marks.filter(m => m.kind === 'beacon' && m.region === r && m.turn === g.round[r]).reduce((a, m) => m.x < a.x ? m : a); g.hauler = { x: from.x, y: from.y, dir: 1, hp: max, maxHp: max, region: r, t: 0, wait: 0, back: null, version: -1, flash: 0 }; return; }
  h.t += dt; h.flash -= dt; if (h.lost > 0) { if ((h.lost -= dt) <= 0) { h.x = h.back.x; h.y = h.back.y; h.hp = h.maxHp; } return; }
  if (h.version !== g.world.version && (h.wait -= dt) <= 0) { const to = dock(r); h.wait = 1; h.version = g.world.version; h.map = flow(g.world, Math.floor(to.x / TILE), Math.floor(to.y / TILE), 172, 64); h.back ||= { x: h.x, y: h.y }; h.full ||= Math.max(1, steps(h)); }
  if (!h.map) return; h.moving = away(h, g.player) < 270; if (h.moving) { const d = downhill(h.map, h.x, h.y); if (d) { h.vx = (h.vx || 0) + (d[0] * 60 - (h.vx || 0)) * Math.min(1, 5 * dt); h.vy = (h.vy || 0) + (d[1] * 60 - (h.vy || 0)) * Math.min(1, 5 * dt); slide(g.world, h, h.vx * dt, h.vy * dt, 7, 6); if (Math.abs(h.vx) > 12) h.dir = Math.sign(h.vx); } const now = steps(h); if (now > 0) h.left = now; else if (away(h, dock(r)) < 40) h.left = 0; const done = 1 - (h.left ?? h.full) / h.full, next = (g.beacons[r] + 1) / STEPS; if (done >= next - .012) { h.back = { x: h.x, y: h.y }; h.hp = Math.min(h.maxHp, h.hp + h.maxHp * .4); advance(g, r, h.x, h.y); if (!g.hauler) return; } }
}
const steps = h => { const x = Math.floor(h.x / TILE) - h.map.x0, y = Math.floor(h.y / TILE) - h.map.y0; return x < 0 || y < 0 || x >= h.map.W || y >= h.map.H ? 0 : Math.max(0, h.map.dist[y * h.map.W + x]); };
export function hitHauler(g, amount) { const h = g.hauler; if (!h || h.lost > 0) return; h.hp -= amount; h.flash = .1; if (h.hp <= 0) { h.lost = 3; emit(g, 'boom', { x: h.x, y: h.y, r: 26, kind: 'cargo' }); emit(g, 'lost'); } }
// Where to go now: the nearest pending step.
export function goalOf(g) {
  const p = g.player, r = g.here, id = g.missions[r], pick = (list, kind) => { if (!list.length) return null; const o = list.reduce((a, b) => away(b, p) < away(a, p) ? b : a); return { x: o.x, y: o.y, kind, of: o }; };
  if (id === 'beacons' || id === 'relay') return pick(g.items.filter(o => o.kind === (id === 'relay' ? 'relay' : 'beacon') && !o.lit && o.region === r), id);
  if (id === 'sabotage' || id === 'hunt') return pick(g.foes.filter(f => f.goal && f.region === r && !f.gone), id); if (id === 'rescue') return pick(g.items.filter(o => o.kind === 'capsule' && o.region === r && !o.gone), 'capsule') || { ...dock(r), kind: 'shuttle' };
  const h = g.hauler; return h ? { x: h.x, y: h.y, kind: 'escort', of: h } : { ...dock(r), kind: 'shuttle' };
}
