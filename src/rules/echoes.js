// What the crystals of the desert (mirrors.js) do to all that flies there: shots that turn back, rays that go on from crystal to crystal, and torpedoes, that blow up against them.
// Everybody asks for it here: lane.js, lane-shots.js and lane-arsenal.js for the ship; lane-machines.js, midboss.js and lane-reliquary.js for the others; tools.js and powers.js for the powers of the ship. `echo`: that a crystal has sent it back, and then it hurts anybody.
import { MIRROR, LANE, FOES } from '../data/index.js';
import { emit } from './game.js';
import { touches, wound, strikeShip, toughness, right, left } from './lane.js';
import { bounce, lightPath, offRay } from './mirrors.js';
const { hypot, max } = Math;
// The crystal lights up, and rings. `quiet`: a ray, that is there all the time.
export function ringing(g, hits, quiet) { const t = g.lane.t; for (const { m, x, y } of hits) { const was = m.lit; m.lit = t; m.at = [x, y]; if (!quiet || t - was > .3 || t < was) emit(g, 'glint', { x, y, of: m.n }); } }
// Moves a shot, of the ship or of anybody, with what the screen moves. True when a crystal has sent it back.
export function sent(g, q, dt, drift, pace = 1) {
  const dx = q.vx * dt * pace + drift, dy = q.vy * dt * pace, o = dt > 0 && pace > 0 && g.world.lane?.mirrors ? bounce(g.world, q.x, q.y, dx, dy) : null; if (!o) { q.x += dx; q.y += dy; return false; }
  const v = hypot(dx, dy) / dt / pace, slip = drift / dt / pace; q.x = o.x; q.y = o.y; q.vx = o.ux * v - slip; q.vy = o.uy * v; q.echo = true; q.hit?.clear?.(); if (q.way === 'seek' || q.way === 'zig') q.way = null; if (q.a != null) q.a = Math.atan2(q.vy, q.vx); ringing(g, o.hits); return true;
}
// Whether one that came back touches the ship, and hurts it: a round less than a charge or a ray.
export function stings(g, q, why = 'glass') { const p = g.player, r = Math.min(q.r || 4, 18); return !!q.echo && Math.abs(q.x - p.x) < r + 8 && Math.abs(q.y - p.y) < r + 3 && strikeShip(g, q.wide || q.big ? LANE.hit.normal : LANE.hit.minor, why); }
// One of an enemy that a crystal has sent back, against the others. True when it is spent.
export function strays(g, b) { if (!b.echo) return false; for (const f of g.foes) { if (f.gone || !touches(g, f, b)) continue; emit(g, wound(g, f, burns(g) * (b.big ? 1.6 : 1), b) ? 'spark' : 'block', { x: b.x, y: b.y }); return true; } return false; }
export const mirrored = g => !!g.lane && !!g.world.lane?.mirrors;
// What a ray burns once a crystal has sent it back: everybody in its way, and the ship as well. `from`: which stretch of `path` is the first one that counts. `dmg`: to the others; `share`, `why`: to the ship, when it can hurt it.
export function sear(g, path, { w = 5, dmg = 0, share = 0, why = 'glass', from = 1 }) {
  const p = g.player; for (let i = from; i < path.length - 1; i++) {
    const A = path[i], B = path[i + 1], far = hypot(B[0] - A[0], B[1] - A[1]); if (far < 1) continue; const ux = (B[0] - A[0]) / far, uy = (B[1] - A[1]) / far; if (share && offRay(A, B, p.x, p.y) < w + 8) strikeShip(g, share, why);
    if (dmg) for (const f of [...g.foes]) { if (f.gone || f !== g.lane.boss && offRay(A, B, f.x, f.y) > FOES[f.kind].r + w + 130) continue; for (let d = 2; d < far; d += 7) { const q = { x: A[0] + ux * d, y: A[1] + uy * d, r: w, vx: ux * 500, vy: uy * 500, echo: true }; if (q.x > right(g) + 20 || q.x < left(g) - 20) break; if (!touches(g, f, q)) continue; emit(g, wound(g, f, dmg, q) ? 'spark' : 'block', { x: q.x, y: q.y }); break; } }
  }
}
// What a shot or a ray of the enemies does to the others.
export const burns = (g, base = MIRROR.foe) => base * g.lane.hard * toughness(g);
// A ray of somebody, every moment that it is lit: its way and what it burns past the first crystal. `o.beat`: the clock of its burns. `o.hot`: whether it burns already, or only aims. Gives the way back, to draw it.
export function shine(g, o, dt, x, y, a, len, { hot = true, w = 5, dmg = burns(g, MIRROR.ray), share = LANE.hit.strong, why, through } = {}) {
  const { path, hits } = lightPath(g.world, x, y, a, len, through); if (!hits.length) return path; if (hot) { ringing(g, hits, true); o.sear = (o.sear || 0) - dt; const now = o.sear <= 0; if (now) o.sear = MIRROR.beat; sear(g, path, { w, dmg: now ? dmg : 0, share, why }); } return path;
}
// A torpedo against a crystal: its own blast, and another one that the crystal gives back, brighter, that only is seen.
export function shattered(g, q, m) { m.lit = g.lane.t; m.at = [q.x, q.y]; emit(g, 'dazzle', { x: q.x, y: q.y, r: max(MIRROR.bright, (q.area || 0) * .8), of: m.n }); }
