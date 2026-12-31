// The way of the side stages that are one drawing from end to end (data/strip.js): which pieces it has, where each one is, and where that leaves the floor and the ceiling. No drawing here: draw/strip.js puts the same list on the screen.
import { STRIP as S, STRIPS, stepOf, drawnBy, CLAW as C, MAGNET as M, JET as J, SAW, LANE } from '../data/index.js';
import { rng } from './world.js';
import { ground, seat, surface } from './lane-map.js';
const K = S.k, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const read = {}, bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), blank = (art, n) => read[art + n] ||= bytes(STRIPS[art].parts[n].out), thinOf = (art, n) => read['t' + art + n] ||= bytes(STRIPS[art].parts[n].thin);
const column = (art, o, q) => Math.floor((o.rev ? o.w - .01 - q : q) / o.w * STRIPS[art].parts[o.n].w / 4);
// How far a picture comes out of its edge at a pixel of the way, or 0. `u`: where it begins; `w`: how wide it is; `d`: how much of it is seen.
export function height(art, o, X) { const q = X - o.u; if (q < 0 || q >= o.w) return 0; const p = STRIPS[art].parts[o.n], b = blank(art, o.n)[column(art, o, q)]; return b === 255 ? 0 : Math.max(0, o.d - b * 2 * o.w / p.w); }
// The stretches of the author, beginning at another one each time, and then the same ones back, as in a mirror. `count`: how many are needed.
// It gives, for the ceiling and for the floor, the `parts` in the order in which they are drawn, and the `line`: how far the rock comes out, in units, every 5 of them; `thin`: in which of those there is nothing behind its edge.
// Whether a stretch is one of those where a ship of the middle waits (LANE.mid): there the floor and the ceiling are low.
export const still = (x, wide = 0) => LANE.mid.from.some(at => x + wide > at * 16 - LANE.mid.room[0] && x - wide < at * 16 + LANE.mid.room[1]);
export function strip(art, seed, count) {
  const D = S[art], T = STRIPS[art], r = rng(seed * 613 + 29), all = T.rows, turn = Math.floor(r() * all.length), rows = [], sides = [T.techo, T.suelo], step = stepOf(art), quiet = D.quiet || S.quiet, n = Math.ceil(count * step * S.k / 5), X = c => (c + .5) * 5 / S.k;
  for (let j = -1; j <= count; j++) { const i = j + 1, round = Math.floor(i / all.length), n = i % all.length, q = (round + (D.back ? 1 : 0)) % 2, at = (q ? all.length * 2 - 1 - n + turn : n + turn) % all.length, [a, b, ra, rb, sa, sb, ma = 0, mb = 0] = all[at], hall = j >= quiet[1], mild = !hall && still((j + .5) * step * S.k, step * S.k / 2), low = j < quiet[0]; rows.push({ j, at, q, move: q ? [-ma, -mb] : [ma, mb], ids: [T.techo[a][0], hall && D.calm || T.suelo[b][0]], rev: [!!(ra ^ q), !!(rb ^ q)], size: mild ? [-2, -2] : low ? [0, 0] : [sa, sb], hall }); }
  const piece = (o, s) => { const n = o.ids[s], of = sides[s].find(p => p[0] === n), z = o.hall ? 0 : Math.max(0, o.size[s]), w = of[4 + z] || T.parts[n].w; return { n, w, u: o.j * step + (step - w) / 2 + o.move[s] + (D.shift?.[s] || 0) + (D.lean?.[n] || 0) * (o.rev[s] ? 1 : -1), d: o.hall ? D.hall[s] : of[1 + z] + 40 * Math.min(0, o.size[s]), rev: o.rev[s], o }; };
  const line = [new Float32Array(n), new Float32Array(n)], thin = [new Uint8Array(n), new Uint8Array(n)], raise = (to, p, bare) => { for (let c = Math.max(0, Math.floor(p.u * S.k / 5)); c < n && X(c) < p.u + p.w; c++) { const h = height(art, p, X(c)); if (h <= to[c]) continue; to[c] = h; if (bare) { const i = column(art, p, X(c) - p.u); bare[c] = thinOf(art, p.n)[i >> 3] >> (7 - (i & 7)) & 1; } } };
  const base = [0, 1].map(s => { const out = []; for (let q = -6; q * D.every[s] < count * step + 600; q++) { const [n, w, u, d, rev, flip] = D.base[s](q); if (u + w > -40) out.push({ n, w, u, d, rev, flip, back: true }); } if (D.bridge) out.push(...bridges(art, D, rows, s)); return out; }), floor_ = base.map(list => { const to = new Float32Array(n).fill(D.fill[1]); for (const p of list) raise(to, p); return to; });
  const at = c => Math.max(0, Math.min(n - 1, Math.floor(c * S.k / 5))); let parts, over;
  const lay = () => { parts = [0, 1].map(s => rows.map(o => piece(o, s))); for (const s of [0, 1]) { line[s].set(floor_[s]); thin[s].fill(0); for (const p of parts[s]) raise(line[s], p, thin[s]); } over = joints(art, D, rows, line, at); over.forEach((list, s) => { for (const p of list) raise(line[s], p, thin[s]); }); }; lay();
  // Where the two are too near each other, the one that comes out most goes back a size, or, from the smallest one, 40 pixels at a time.
  for (let k = 0; k < 40; k++) { let worst = S.room, who = null; for (let c = 0; c < n; c++) { const free = S.high - line[0][c] - line[1][c]; if (free >= worst) continue; const near = [0, 1].map(s => parts[s].filter(p => !p.o.hall && p.o.size[s] > -2 && X(c) > p.u - 60 && X(c) < p.u + p.w + 60).map(p => [height(art, p, X(c)), p.o, s]).sort((a, b) => b[0] - a[0])[0]).filter(q => q).sort((a, b) => b[0] - a[0])[0]; if (near) { worst = free; who = near; } } if (!who) break; who[1].size[who[2]]--; lay(); }
  const rank = p => D.rank?.[p.n] || 0; parts = parts.map((list, s) => [...base[s], ...(s ? [...list].sort((a, b) => rank(a) - rank(b)) : list), ...over[s]]);
  return { rows, parts, thin, line: line.map(l => l.map(v => v * S.k)) };
}
// What hides the joints from behind: a third piece, that is neither of the two that meet there.
function bridges(art, D, rows, s) {
  const T = STRIPS[art], all = [T.techo, T.suelo][s], step = stepOf(art), out = []; for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1], b = rows[i], id = a.q !== b.q ? all.findIndex(p => p[0].slice(0, 5) !== b.ids[s].slice(0, 5)) : T.rows[b.q ? a.at : b.at][8 + s]; if (id < 0) continue; const n = all[id][0], [w, d, less] = D.bridge(b.j, s), p = T.parts[n]; out.push({ n, w, u: Math.round(b.j * step + (a.move[s] + b.move[s]) / 2 - w / 2), d: Math.min(d, w * p.h / p.w - less), rev: b.j % 2 !== 0, back: true });
  } return out;
}
// What goes in front of the joints: the snowdrifts of the ice, that go up the step between two pieces, and the posts of the ceiling and the edge of the dock in the scrapyard.
function joints(art, D, rows, line, at) {
  const out = [[], []]; if (art === '01') { for (const [i, o] of rows.entries()) { if (!i) continue; const x = o.j * S.step, rail = [rows[i - 1], o].find(q => q.ids[0] === 'carril'), h = rail ? (rail.hall ? D.hall[0] : STRIPS[art].techo.find(p => p[0] === 'carril')[1 + Math.max(0, rail.size[0])]) - 223 : 0; if (h > 70) out[0].push({ n: 'poste', w: h * 105 / 365, u: x - h * 105 / 730, d: h - 8 }); else out[0].push({ n: 'taco', w: 91, u: x - 45, d: 50 }); } for (const o of rows) out[1].push({ n: 'muelle', w: 1024, u: o.j * S.step, d: 21 }); }
  if (drawnBy(art) === '05') for (let i = 1; i < rows.length; i++) {
    const o = rows[i], x = o.j * S.step, prev = rows[i - 1].ids[1], cur = o.ids[1], e = line[1][at(x - 34)], d = line[1][at(x + 95)], span = Math.abs(e - d), large = Math.max(e, d), is = (a, b) => prev === a && cur === b; let rise = d > e, type = i % 2 ? 1 : 3, h = Math.min(222, large + 24), cx = (rise ? x - 8 : x + 66) + (rise ? -1 : 1) * .065 * h;
    if (span < 48 || Math.min(e, d) > 225 || large > 335 || is('sondeo', 'cornisa') && e >= d || is('serac', 'fosil') && e > d) { type = 2; h = 83 + i % 3 * 17; cx = x + 45; } else if (large < 126) { type = 2; h = Math.max(83, large + 16); cx = x + 36; } else if (cur === 'sondeo' || prev === 'sondeo') { h = Math.min(h, 190); type = 1; }
    if (is('fosil', 'serac') && large < 255) { h = Math.min(201, large + 15); type = 1; } if (is('serac', 'cornisa') && e > d && large > 245) { h = 123; type = 2; } if (type === 1) rise = !rise; let up = 0; for (let u = -130; u <= 130; u += 13) up = Math.max(up, line[0][at(cx + u)]); h = Math.min(h, S.high - S.room - up + 9); if (h < 70) continue; const n = 'enlace' + type, p = STRIPS[art].parts[n], w = h * p.w / p.h; out[1].push({ n, w, u: cx - w / 2, d: h - 9, rev: rise });
  }
  return out;
}
// Where the hooks and the magnets of the scrapyard go (lane-claws.js), near `x`: on an even spot, with their mounting a little inside the wall. Null when there is none.
export function mountClaw(w, x, side, phase) { const s = seat(w, x, side, 120, 120, 19); if (!s || s.rough > 26 || Math.abs(surface(w, s.x, -side) - s.y) < 250) return null; return { x: s.x, y: s.y + side * 5, side, tilt: s.tilt, a: 0, s: 'rest', t: 0, open: .2, phase, ready: 1 + phase % 1, len: C.rest[side > 0 ? 1 : 0] * C.link * C.k }; }
export function mountMagnet(w, x, phase) { let best = null; for (let d = -130; d <= 130; d += 10) { const up = surface(w, x + d, -1), wide = Math.min(...[-40, -20, 0, 20, 40].map(u => surface(w, x + d + u, 1))), low = Math.min(M.low, wide - up - M.high - M.free), cost = -up + Math.abs(d) * .3 + (low < 90 ? 999 : 0); if (!best || cost < best.cost) best = { cost, x: x + d, y: up - 4, low }; } return best.cost > 500 ? null : { x: best.x, y: best.y, low: best.low, phase }; }
// Where a nozzle goes, near `x`: on an even spot, with room for its flame. Its author's rule: the more room there is, near it and to its sides, the larger it is; and its tip always leaves a way. The ground goes up to its lip. Null when there is no place.
export function mountJet(w, x, side, phase) {
  const s = seat(w, x, side, 170, 170, 27); if (!s || s.rough > 46) return null; const base = surface(w, s.x, side); let room = 999; for (let u = -300; u <= 300; u += 10) room = Math.min(room, ground(w, s.x + u, 1) - ground(w, s.x + u, -1) + Math.max(0, Math.abs(u) - 95) * 1.82); room /= K; if (room < J.room) return null;
  const wide = clamp((room - J.less) * J.part, ...J.wide), pad = wide * .405 * K; let low = 0; for (let u = -pad; u <= pad; u += 4) low = Math.max(low, (surface(w, s.x + u, side) - base) * side / K); const lift = clamp(.391 * wide - low, .17 * wide, .32 * wide), long = Math.max(10, Math.min(J.most, room * .76 - lift, room - J.free - lift));
  const { line, top } = w.lane, l = line[side > 0 ? 1 : 0], edge = side > 0 ? top + LANE.half * 32 : top, x0 = w.lane.x0, mouth = base - side * lift * K; for (let c = Math.ceil((s.x - pad * .8 - x0) / 5); c * 5 + x0 < s.x + pad * .8; c++) l[c] = Math.max(l[c], (edge - mouth) * side);
  return { x: s.x, y: mouth, side, wide: wide * K, long: long * K, phase };
}
// Where a saw goes: on the floor, with room over it. `y`: its middle.
export function mountSaw(w, x, i) { const s = seat(w, x, 1, 150, 150, 52); if (!s) return null; const y = surface(w, s.x, 1) - SAW.sunk * K, r = SAW.r * K; let up = -1e9; for (let u = -90; u <= 90; u += 10) up = Math.max(up, surface(w, s.x + u, -1)); if (y - r - up < SAW.least) return null; return { x: s.x, y: y + clamp((Math.max(...[-60, -30, 30, 60].map(u => surface(w, s.x + u, 1))) - y - SAW.sunk * K) * .5, 0, 9), r, turn: i % 2 ? -1 : 1 }; }
