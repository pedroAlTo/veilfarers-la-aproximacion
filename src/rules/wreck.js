// The end of a boss. It does not vanish: its body stays for a while, falling and blowing up, and one great explosion takes it away.
// A boss in pieces comes apart: each piece comes loose in its turn, and falls slowly, turning, until it lies on the floor. One made of a single drawing sinks whole and leans over.
// It hurts nobody and stops nothing: what the boss leaves and its portals are there from the first moment. Drawn in draw/wreck-show.js.
//   `g.wreck`: `f`, the boss as it died; `t`; `still`, one that only stops (the last one of the story): it stays where it was, whole and without a light; `parts`: middle (`x`, `y`), turn (`a`, `va`), speed, half of its height (`low`), seconds until it comes loose (`wait`), `down` once it lies on the floor. The pieces of a rig bring their drawing (`key`, `k`, `face`...).
import { WRECK as W, DOME, FOES } from '../data/index.js';
import { RIG } from '../data/rig-frames.js';
import { emit } from './game.js';
import { arena } from './world.js';
import { ground } from './lane-map.js';
const { sin, cos, min, max, abs, floor } = Math;
// Chance of its own: a corpse does not change the luck of the run.
const luck = n => { const v = sin(n * 127.1 + 11.7) * 43758.5453; return v - floor(v); };
// One of the pieces: the larger, the more often, so that the fire is where most of the body is.
const most = (all, u) => { let left = u * all.reduce((s, q) => s + q.wide * q.low, 0); return all.find(q => (left -= q.wide * q.low) <= 0) || all[0]; };
export function fall(g, f) {
  const parts = [], P = RIG[f.kind]?.pieces; if (P) for (const s of f.shapes || []) {
    const q = P[s.key]; if (!q || !(s.alpha > .1)) continue; const flip = s.free ? s.face > 0 : f.dir > 0, a = flip && !s.free ? -s.a : s.a, u = (q.w / 2 - q.at[0]) * s.k * (flip ? -1 : 1), v = (q.h / 2 - q.at[1]) * s.k, n = parts.length, x = (s.free ? s.x : f.x - f.dir * s.x) + u * cos(a) - v * sin(a), y = (s.free ? s.y : f.y + s.y) + u * sin(a) + v * cos(a); if (y > arena(f.region).y1) continue; // under the floor already
    parts.push({ key: s.key, k: s.k, dim: s.dim, face: flip ? 1 : -1, alpha: s.alpha, x, y, a, wide: q.w * s.k, low: min(q.w, q.h) * s.k * .42, vx: (x - f.x) * W.apart + (luck(n) - .5) * 14, vy: 0, va: (luck(n + 40) < .5 ? -1 : 1) * (W.turn[0] + (W.turn[1] - W.turn[0]) * luck(n + 80)), wait: W.loose * luck(n + 120) });
  }
  if (!parts.length) { const [w, h] = f.own?.size || f.size || DOME.size[f.kind] || [FOES[f.kind].r * 4, FOES[f.kind].r * 2]; parts.push({ whole: true, x: f.x + (f.mid?.[0] || 0), y: f.y + (f.mid?.[1] || 0), a: f.tilt || 0, wide: w * .8, low: h * .36, vx: 0, vy: 0, va: -(f.dir || 1) * W.lean / 8, wait: .6 }); }
  g.wreck = { f, t: 0, n: 0, next: .15, still: !!f.hushes, parts, lane: !!g.lane, region: g.here };
}
export function stepWreck(g, dt) {
  const w = g.wreck; if (!w) return; if (Math.floor(w.region) !== g.here || w.lane !== !!g.lane) { g.wreck = null; return; } w.t += dt; if (w.still) return; const floorY = x => w.lane ? ground(g.world, x, 1) : arena(w.region).y1;
  for (const q of w.parts) {
    if ((q.wait -= dt) > 0) { q.jolt = (luck(floor(w.t * 30) + q.x) - .5) * 3; continue; } q.jolt = 0; if (q.down) continue; q.v ??= max(W.v, (floorY(q.x) - q.y) / 5); q.vy = min(q.v, q.vy + W.g * dt); /* what starts very high falls faster: all of it has to arrive */ q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.va * dt; if (q.whole && abs(q.a) > W.lean) q.va = 0;
    if (q.y + q.low >= floorY(q.x)) { q.y = min(q.y, max(floorY(q.x) - q.low, q.y - q.vy * dt)); q.down = true; emit(g, 'boom', { x: q.x, y: q.y + q.low * .6, r: 20, kind: 'wreck' }); }
  }
  // More and more often, and larger and larger, all over what is left of it.
  if ((w.next -= dt) <= 0) { const n = ++w.n, q = most(w.parts, luck(n)), u = min(1, w.t / W.life); w.next = (W.every[0] + (W.every[1] - W.every[0]) * u ** .5) * (.8 + .4 * luck(n + 7)); emit(g, 'boom', { x: q.x + (luck(n + 3) - .5) * q.wide * .8, y: q.y + (luck(n + 5) - .5) * q.low * 1.8, r: (W.size[0] + (W.size[1] - W.size[0]) * u * u) * (.8 + .4 * luck(n + 9)), kind: 'wreck' }); }
  if (w.t < W.life) return;
  const x = w.parts.reduce((s, q) => s + q.x, 0) / w.parts.length, y = w.parts.reduce((s, q) => s + q.y, 0) / w.parts.length; emit(g, 'boom', { x, y, r: 46, kind: 'wreck' }); emit(g, 'perish', { x, y, kind: w.f.kind, at: w.parts.map(q => [q.x, q.y, q.wide, q.low]) }); g.wreck = null;
}
