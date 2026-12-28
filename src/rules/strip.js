// The way of the two side stages that are one drawing from end to end (data/strip.js): which stretches it has, and where its floor and its ceiling are. No drawing here.
import { STRIP as S, STRIPS, CLAW as C, MAGNET as M } from '../data/index.js';
import { rng } from './world.js';
import { seat, surface } from './lane-map.js';
const read = {}, outline = (art, side, n) => read[art + side + n] ||= Uint8Array.from(atob(STRIPS[art][side ? 'suelo' : 'techo'][n]), c => c.charCodeAt(0));
// How a piece is cut near its two ends: how far in, at a height `v` from the edge of the screen (from 0 to 1 of the band).
export const taper = (D, v) => D.cut[0] + D.cut[1] * v + 12 * Math.sin(13 * v) + 5 * Math.sin(53 * v);
const reach = D => D.reach_ ||= (() => { const out = []; let v = 0; for (let e = 0; e < D.cut[0] + D.cut[1] + 20; e++) { while (v < 1 && taper(D, v) <= e) v += .004; out.push(v * S.band); } return out; })();
// The great wreck of the scrapyard keeps its prow and its stern: only the dock under it is cut.
export const whole = (D, n, side) => side === 1 && n === D.ship;
const placeOf = (D, o, side, last) => { const n = o.ids[side]; return S.step * o.j + D.at + (side ? D.shift : 0) + (whole(D, n, side) ? last?.ids[1] === D.crusher ? 54 : -44 : 0); };
// How far a piece comes out of its edge at a pixel of the way, or 0.
export function height(D, art, o, side, X) {
  const q = X - o.u[side]; if (q < 0 || q >= D.wide) return 0; const n = o.ids[side], e = Math.min(q, D.wide - q), p = outline(art, side, n)[Math.floor((o.rev[side] ? D.wide - .01 - q : q) / 4)] * 2, h = D.whole ? p - (D.tall - o.h[side]) - (side ? 0 : D.sunk[n]) : p * o.h[side] / D.tall - D.out;
  return Math.max(0, whole(D, n, side) && h > o.h[side] - 365 ? h : Math.min(h, reach(D)[Math.floor(e)] ?? S.band));
}
// The twelve stretches of the author, beginning at another one each time, and then the same ones back, as in a mirror. `count`: how many are needed.
export function strip(art, seed, count) {
  const D = S[art], r = rng(seed * 613 + 29), all = STRIPS[art].rows, turn = Math.floor(r() * all.length), rows = [];
  for (let j = -1; j <= count; j++) { const i = j + 1, round = Math.floor(i / all.length), n = i % all.length, [a, b, ra, rb, sa, sb] = all[(round % 2 ? all.length * 2 - 1 - n + turn : n + turn) % all.length], q = round % 2, hall = j >= S.quiet[1], low = j < S.quiet[0]; rows.push({ j, ids: [a, hall && D.calm != null ? D.calm : b], rev: [!!(ra ^ q), !!(rb ^ q)], size: low ? [0, 0] : [sa, sb], hall }); }
  const settle = () => rows.forEach((o, i) => { o.h = o.hall ? [...D.hall] : o.size.map(n => D.sizes[n]); o.u = [placeOf(D, o, 0, rows[i - 1]), placeOf(D, o, 1, rows[i - 1])]; }); settle();
  const n = Math.ceil(count * S.step / 10), at = (side, c) => { const X = c * 10 + 5, j = Math.floor(X / S.step); let best = D.lip, by = null; for (const o of rows.slice(Math.max(0, j - 1), j + 3)) { const h = height(D, art, o, side, X); if (h > best) { best = h; by = o; } } return [best, by]; };
  // Where the two are too near each other, the one that comes out most goes back a size.
  for (let k = 0; k < 40; k++) { let worst = S.room, who = null; for (let c = 0; c < n; c += 2) { const [a, x] = at(0, c), [b, y] = at(1, c), free = S.high - a - b; if (free < worst) { const pick = [[a, x, 0], [b, y, 1]].filter(q => q[1] && !q[1].hall && q[1].size[q[2]]).sort((p, q) => q[0] - p[0])[0]; if (pick) { worst = free; who = pick; } } } if (!who) break; who[1].size[who[2]]--; settle(); }
  return { rows, line: [0, 1].map(side => Float32Array.from({ length: n }, (_, c) => at(side, c)[0] / 2)) };
}
// Where the hooks and the magnets of the scrapyard go (lane-claws.js), near `x`: on an even spot, with their mounting a little inside the wall. Null when there is none.
export function mountClaw(w, x, side, phase) { const s = seat(w, x, side, 120, 120, 19); if (!s || s.rough > 26 || Math.abs(surface(w, s.x, -side) - s.y) < 250) return null; return { x: s.x, y: s.y + side * 5, side, tilt: s.tilt, a: 0, s: 'rest', t: 0, open: .2, phase, ready: 1 + phase % 1, len: C.rest[side > 0 ? 1 : 0] * C.link * C.k }; }
export function mountMagnet(w, x, phase) { let best = null; for (let d = -130; d <= 130; d += 10) { const up = surface(w, x + d, -1), wide = Math.min(...[-40, -20, 0, 20, 40].map(u => surface(w, x + d + u, 1))), low = Math.min(M.low, wide - up - M.high - M.free), cost = -up + Math.abs(d) * .3 + (low < 90 ? 999 : 0); if (!best || cost < best.cost) best = { cost, x: x + d, y: up - 4, low }; } return best.cost > 500 ? null : { x: best.x, y: best.y, low: best.low, phase }; }
