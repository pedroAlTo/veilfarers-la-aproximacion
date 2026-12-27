// The connector of the honeycomb stage: a tentacle rooted on the floor or on the ceiling that looks for the ship. Each blow takes one of its links, and they grow back one by one.
// `tilt`: how its root is turned, like its ground. All of it is worked out in its own frame: `x` towards where the ship comes from, `y` away from its ground, both in units from its first joint. Numbers in data/stalks.js.
import { SNARE, STALK as S, STALK_PIECES as P } from '../data/index.js';
import { emit, clamp } from './game.js';
import { right, left } from './lane.js';
import { solidAt, sight } from './world.js';
import { spit } from './lane-drops.js';
const LINK = [P.link.to[0] - P.link.at[0], P.link.to[1] - P.link.at[1]], STEP = Math.hypot(...LINK), TIP = Math.hypot(...S.body.spike.at(-1).slice(0, 2));
// Its joints, from the root to the spike: where each piece begins and how it is turned.
export function joints(f) {
  let x = 0, y = 0, a = f.tilt || 0; const out = []; for (let i = 0; i <= f.links; i++) { a += f.bend[i]; out.push([x, y, a]); if (i === f.links) break; const l = f.k * (i === f.links - 1 ? f.fresh : 1), c = Math.cos(a), s = Math.sin(a); x += (LINK[0] * c - LINK[1] * s) * l; y += (LINK[0] * s + LINK[1] * c) * l; } return out;
}
// What can be touched of it, in the world: x, y, radius and whether a blow there takes a link.
export function limbs(f) {
  if (f.limbs) return f.limbs; const out = [], way = f.face || 1, put = (list, x, y, a, soft) => { const c = Math.cos(a), s = Math.sin(a); for (const [u, v, r] of list) out.push([f.x0 - (x + (u * c - v * s) * f.k) * way, f.y0 + (y + (u * s + v * c) * f.k) * f.side, r * f.k, soft]); };
  put(S.body.root, 0, 0, f.tilt || 0, false); joints(f).forEach(([x, y, a], i) => put(i === f.links ? S.body.spike : S.body.link, x, y, a, true)); return f.limbs = out;
}
export const grazes = (f, x, y, w = 0, h = 0) => limbs(f).some(([u, v, r]) => ((u - x) / (r + w)) ** 2 + ((v - y) / (r + h)) ** 2 < 1);
const rangeOf = (f, i) => i === f.links ? S.bend.spike : i ? S.bend.link : S.bend.root;
const poseOf = (f, i, P = S.pose) => i === f.links ? P.spike : i ? P.link ?? (i <= f.links / 2 ? P.low : P.high) : P.root;
export const tipOf = f => { const [x, y, a] = joints(f).at(-1), t = S.body.spike.at(-1); return [x + (t[0] * Math.cos(a) - t[1] * Math.sin(a)) * f.k, y + (t[0] * Math.sin(a) + t[1] * Math.cos(a)) * f.k]; };
export function moveStalk(g, f, dt) {
  if (!f.bend) { f.habit ||= S.habits[g.lane?.theme.art]?.[0] || 'chase'; f.links = f.habit === 'sting' ? f.most : Math.min(S.least, f.most); f.young = f.links < f.most; f.fresh = 1; f.bend = Array.from({ length: f.links + 1 }, (_, i) => poseOf(f, i)); f.lack = f.sore = f.wind = 0; f.load = 0; f.s = 'rest'; }
  f.sore = Math.max(0, f.sore - dt / (f.pace || 1)); f.fresh = Math.min(1, f.fresh + dt / S.out);
  // In a normal map the ship comes from either side: once past it, it turns round. And it only knows of a ship that it sees.
  if (f.free) { const d = f.x0 - g.player.x; if (d * f.face < -SNARE.turn && f.s === 'rest') { f.face *= -1; f.bend = f.bend.map((b, i) => clamp(-b, ...rangeOf(f, i))); f.limbs = null; } if ((f.peek = (f.peek ?? 0) - dt) <= 0) { f.peek = .2; f.sees = sight(g.world, f.x0, f.y0 - f.side * 40, g.player.x, g.player.y); } }
  const face = f.face || 1, p = g.player, tx = (f.x0 - p.x) * face, ty = (p.y - f.y0) * f.side, away = Math.hypot(tx, ty), whole = (f.most * STEP + TIP) * f.k, seen = f.x0 < right(g) + 40 && !(g.lane?.down > 0) && (f.free ? f.sees : tx > -120), near = seen && away < whole + S.far;
  // One that is `calm` this time grows and sways, but lets the ship be.
  // The first time it only grows when the ship is near. What is cut off comes back always.
  if (f.links < f.most && (!f.young || near) && (f.lack += dt) >= (f.young ? S.sprout : S.grow)) { f.lack = 0; const a = f.bend.pop(), [lo, hi] = f.links ? S.bend.link : S.bend.root, q = clamp(a * .5, lo, hi); f.bend.push(q, clamp(a - q, ...S.bend.spike)); f.links++; f.fresh = 0; if (f.links === f.most) f.young = false; }
  const was = f.hunt, say = type => emit(g, type, { x: f.x0, y: f.y0, side: f.side }); let v = S.v[f.habit], goal = null, pose = S.pose; f.hunt = false;
  if (f.habit === 'sting') {
    const Q = S.sting; f.wind += dt; if (f.s === 'rest' && !f.calm && f.wind >= Q.rest && f.links && f.x0 < right(g) - 10 && seen && away < (f.links * STEP + TIP) * f.k + Q.near) { f.s = 'coil'; f.wind = 0; f.mark = null; say('stalk'); }
    if (f.s === 'coil') { pose = Q.pose; v = Q.back; if (f.wind >= Q.coil - Q.lock) f.mark ||= [tx, ty]; if (f.wind >= Q.coil) { f.s = 'dash'; f.wind = 0; say('sting'); } } else if (f.s === 'dash') { goal = f.mark; v = Q.v; f.hunt = true; if (f.wind >= Q.dash) { f.s = 'stay'; f.wind = 0; } } else if (f.s === 'stay') { goal = f.mark; v = 0; f.hunt = true; if (f.wind >= Q.stay) { f.s = 'rest'; f.wind = 0; } }
  } else if (near && !f.calm) { f.hunt = true; goal = [tx, ty]; if (!was && f.x0 < right(g)) say('stalk'); }
  const all = joints(f), tip = tipOf(f), rate = v * dt / all.reduce((n, [x, y]) => n + Math.hypot(tip[0] - x, tip[1] - y), 0) * (goal || pose !== S.pose ? 1 : .6);
  // Its spike does not go into the ground: when it gets there, it opens up.
  const buried = solidAt(g.world, f.x0 - tip[0] * face, f.y0 + tip[1] * f.side) && Math.hypot(...tip) > TIP * f.k * .5, close = goal && Math.hypot(goal[0] - tip[0], goal[1] - tip[1]) < 6;
  all.forEach(([x, y], i) => { const sway = pose === S.pose ? Math.sin(f.t * S.sway[1] + f.seed - i * .7) * S.sway[0] : 0; let d = buried && f.s !== 'dash' ? -.2 - f.bend[i] : goal ? close ? 0 : Math.atan2(goal[1] - y, goal[0] - x) - Math.atan2(tip[1] - y, tip[0] - x) : poseOf(f, i, pose) + sway - f.bend[i]; d = Math.atan2(Math.sin(d), Math.cos(d)); f.bend[i] = clamp(f.bend[i] + clamp(d, -rate, rate), ...rangeOf(f, i)); });
  if (f.habit === 'spit') { const Q = S.spit; if (seen && !f.calm && away < Q.far && f.x0 < right(g) && tx > 0) { f.wind += dt; f.load = clamp((f.wind - Q.every + Q.load) / Q.load, 0, 1); if (f.wind >= Q.every) { f.wind = f.load = 0; const [x, y] = tipOf(f); spit(g, f.x0 - x * face, f.y0 + y * f.side); } } else { f.wind = Math.min(f.wind, Q.every - Q.load); f.load = 0; } }
  f.limbs = null; const m = limbs(f).at(-4); f.x = m[0]; f.y = m[1]; if (f.x0 < left(g) - 330) f.gone = true;
}
// A blow. It takes the last link, whatever its strength; the root feels nothing, and the spike stays. False when it does nothing.
export function sever(g, f, q) {
  if (!f.bend || q !== f && q.r != null && !limbs(f).some(([x, y, r, soft]) => soft && Math.hypot(q.x - x, q.y - y) < r + q.r + 12)) return false; if (f.sore > 0) return true; f.flash = .1; if (!f.links) return false;
  const [x, y, a] = joints(f)[f.links - 1], at = [x + LINK[0] * .5 * f.k - LINK[1] * Math.sin(a) * .5 * f.k, y + LINK[1] * Math.cos(a) * .5 * f.k]; const spike = f.bend.pop(), last = f.bend.pop(); f.bend.push(clamp(last + spike, ...S.bend.spike)); f.links--; f.fresh = 1; f.sore = S.wait; f.lack = 0; f.young = false; f.limbs = null;
  emit(g, 'severed', { x: f.x0 - at[0] * (f.face || 1), y: f.y0 + at[1] * f.side, k: f.k }); return true;
}
