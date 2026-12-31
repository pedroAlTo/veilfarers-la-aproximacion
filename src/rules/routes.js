// The way of the run: which two portals open after each boss, and what happens on going through one.
// `g.route[leg]` is the region of each leg, and `g.depths[leg]` its step: how hard it is. The way back does not exist.
import { land } from './tale.js';
import { STAGES, STAGE, DEEP, FOES, BOSS_HP, RIVAL, WAY, SECRETS, OPTIONS, DRIFT, crowdAt, bossAt, gradeAt } from '../data/index.js';
import { buildRegion, wipe, flow, solidAt, LEGS, REGION_W, TILE, MID, END, ROOM } from './world.js';
import { emit, settle, solid } from './game.js';
import { setMission, STEPS } from './missions.js';
import { shake } from './devourer.js';
import { enterLane, wake } from './lane.js';
import { pack } from './classic.js';
import { wayOut } from './throat.js';
// `hold`: seconds inside before it takes the ship, so that whoever flies past at full speed does not go in by accident.
export const PORTAL = { w: 34, h: 58, wait: 1.1, hold: .45 };
export const MAIN = [0, 1, 2, 3]; // The way a test or a tool takes when it does not say.
export const home = (g, leg = g.here) => STAGES[g.route[leg]];
export const depth = (g, leg = g.here) => g.depths[leg], grade = (g, leg = g.here) => gradeAt(g.depths[leg]), crowdOf = g => home(g).room ? [0, 0] : crowdAt(depth(g));
export const bossLife = (kind, d) => FOES[kind].hp * bossAt(d) / BOSS_HP[Math.min(FOES[kind].at, 3)];
// Half way between what the clock asks and what the level asks; if they are far apart, nearer the greater.
export const blend = (a, b) => { const top = Math.max(a, b), low = Math.min(a, b), [from, to] = RIVAL.apart, far = Math.max(0, Math.min(1, (top / low - from) / (to - from))), mean = (top + low) / 2; return mean + (top - mean) / 2 * far; };
export const levelLife = (kind, life, level) => blend(life, FOES[kind].hp / BOSS_HP[Math.min(FOES[kind].at, 3)] * RIVAL.life * level ** 3);
export const levelBlow = level => blend(1, Math.min(RIVAL.most, 1 + RIVAL.blow * Math.max(0, level - RIVAL.calm)));
// Secret rooms and the Slipstream are extras: they take no step of the run.
const extra = k => !!(STAGES[k].room || STAGES[k].lane), regions = route => route.filter(k => !extra(k));
export const depthsOf = route => route.map((_, i) => extra(route[i]) ? regions(route.slice(0, i)).length : regions(route.slice(0, i + 1)).length - 1);
const dice = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// The secret way that the regions taken so far have opened, if there is one that has not been used.
export function secretOf(route) { const names = regions(route).map(k => STAGES[k].id), hit = SECRETS.find(s => !route.includes(STAGE[s.to]) && s.path.length <= names.length && s.path.every((id, i) => names[names.length - s.path.length + i] === id)); return hit && !STAGES[route.at(-1)].room ? STAGE[hit.to] : null; }
// Where the two portals of this leg lead: { to: region or 'win', secret }.
export function choices(g) {
  const route = g.route, next = regions(route).length, r = dice(g.seed * 97 + next * 13 + 5), last = regions(route).slice(-2), fits = s => s.at && (next < WAY ? s.at.includes(next) : s.at.some(n => n > 0)) || s.needs && g.known[s.needs] && next > WAY;
  if (route.length >= LEGS - 2) return [{ to: 'win' }]; let pool = STAGES.map((s, i) => i).filter(i => !extra(i) && fits(STAGES[i])), fresh = pool.filter(i => !last.includes(i)); if (fresh.length >= OPTIONS) pool = fresh; for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  // The secret region comes first of all once it is open. If a step had a single region, any other one fills the gap.
  pool.sort((a, b) => !!STAGES[b].needs && !route.includes(b) ? 1 : !!STAGES[a].needs && !route.includes(a) ? -1 : 0); if (pool.length < OPTIONS) pool.push(...STAGES.map((s, i) => i).filter(i => STAGES[i].at && !STAGES[i].at.includes(0) && !pool.includes(i)));
  const out = next < WAY ? pool.slice(0, OPTIONS).map(to => ({ to })) : [{ to: 'win' }, { to: pool[0] }], hidden = secretOf(route); if (hidden != null) out[1] = { to: hidden, secret: true }; return r() < .5 ? out : out.reverse();
}
// The Slipstream opens as a third portal, between the other two.
export const drifts = g => { const n = regions(g.route).length; return n >= DRIFT.first && (n - DRIFT.first) % DRIFT.every === 0 && !extra(g.route.at(-1)) && g.route.length < LEGS - 3; };
// At the end of the long throat there is only one: to the Slipstream, by its hardest way.
export function openPortals(g, leg = g.here) { if (g.tale) return; if (home(g, leg).tunnel) { g.portals.push({ to: STAGE.slipstream, theme: DEEP.id, secret: true, ...wayOut(leg), leg, t: 0 }); return; } const x = (leg * REGION_W + (home(g, leg).room ? ROOM.x1 - 7 : END - 9)) * TILE, all = choices(g), gap = home(g, leg).room ? 7 : 13; all.forEach((o, i) => g.portals.push({ ...o, x, y: (MID + (all.length > 1 ? (i ? gap : -gap) : 0)) * TILE, leg, t: 0 })); if (drifts(g)) g.portals.push({ to: STAGE.slipstream, lane: true, x: x + 34, y: MID * TILE, leg, t: 0 }); }
// A portal in the open, near a point the ship can reach.
export function tearPortal(g, to, x, y) { if (g.tale) return; const p = g.player, m = g.flow; let best = null; for (let i = 0; i < 90; i++) { const a = i * 2.4, d = 60 + i * 3, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .8, tx = Math.floor(px / TILE) - m.x0, ty = Math.floor(py / TILE) - m.y0, k = tx >= 0 && ty >= 0 && tx < m.W && ty < m.H ? m.dist[ty * m.W + tx] : -1; if (k < 0 || solid(g, px, py - 40) || solid(g, px, py + 40) || Math.hypot(px - p.x, py - p.y) < 90) continue; best = [px, py]; break; } best ||= [p.x + p.dir * 100, p.y]; g.portals.push({ to, secret: false, torn: true, x: best[0], y: best[1], leg: g.here, t: 0 }); }
export function stepPortals(g, dt) { const p = g.player; for (const o of g.portals) { o.t += dt; if (o.mute) continue; const inside = o.t > PORTAL.wait && ((p.x - o.x) / PORTAL.w) ** 2 + ((p.y - o.y) / PORTAL.h) ** 2 < .9; o.held = inside ? (o.held || 0) + dt : Math.max(0, (o.held || 0) - dt * 2); if (o.held > PORTAL.hold) { cross(g, o); return; } } }
// Everything of the leg that is left behind disappears, and the next one is built.
export function cross(g, o) {
  const p = g.player; if (o.to === 'win') { g.state = 'win'; emit(g, 'win'); return; } if (o.end) { g.state = 'told'; g.tale.next = o.end; emit(g, 'told'); return; } if (!extra(g.route[g.here])) shake(g); wake(g); if (g.classic) pack(g, o); g.lane = null; const old = g.here, leg = old + 1, beast = g.beast; g.route.push(o.to); g.depths = depthsOf(g.route); const s = STAGES[o.to];
  const usual = g.world.theme; g.world.theme = o.theme || usual; buildRegion(g.world, leg, o.to); g.world.theme = usual; wipe(g.world, old); g.here = leg; g.stage = leg; g.pass = null; g.portals.length = 0; g.foes.length = g.shots.length = g.bullets.length = g.items.length = g.lines.length = g.beams.length = g.lashes.length = g.snares.near.length = g.snares.drops.length = g.rays.length = g.zones.length = g.darks.length = 0;
  g.cover = g.snares.front = null; p.x = (leg * REGION_W + (s.room ? ROOM.x0 + 4 : 12)) * TILE; p.y = MID * TILE; p.dir = 1; p.vx = 27; p.kx = p.ky = 0; p.vy = 0; p.inv = Math.max(p.inv, 1.4); p.trail.length = 0; g.past = []; for (const q of [...g.options, ...g.allies]) { q.x = p.x - 20; q.y = p.y; } g.shards = g.shards.filter(q => q.pulled); for (const q of g.shards) { q.x = p.x - 60 - g.rng() * 60; q.y = p.y + (g.rng() - .5) * 90; }
  Object.assign(g, { stay: 0, eventWait: 16, event: null, dark: 0, cargo: 0, load: null, hauler: null, depot: null, decoy: null, pull: 0, warned: false, note: 0, spawnWait: 1.2 }); g.round[leg] = g.beacons[leg] = g.bossOf[leg] = 0; g.flow = flow(g.world, Math.floor(p.x / TILE), MID, 46, 34); g.flowWait = .22;
  if (beast && !beast.gone) { g.beast = null; g.scent = { hp: beast.hp, t: beast.t, crack: beast.crack, wait: 6 }; }
  settle(g, leg); emit(g, 'cross', { x: p.x, y: p.y, to: o.to, secret: !!o.secret }); emit(g, 'stage', { index: leg, kind: o.to, depth: g.depths[leg] }); arrive(g, leg, o);
}
// What a leg starts with: its first mission, or in a secret room the portals at its end.
export function arrive(g, leg, o) { if (g.tale) { land(g, leg, o); return; } if (home(g, leg).lane) { enterLane(g); return; } if (home(g, leg).room) { g.bossOf[leg] = 2; g.beacons[leg] = STEPS; openPortals(g, leg); } else setMission(g, leg); }
export const nextPortal = g => g.portals.filter(o => !o.lane && !o.hid).reduce((a, b) => !a || Math.hypot(b.x - g.player.x, b.y - g.player.y) < Math.hypot(a.x - g.player.x, a.y - g.player.y) ? b : a, null);
