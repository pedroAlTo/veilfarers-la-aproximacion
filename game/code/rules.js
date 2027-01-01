define(['exports', './data', './story', './lang'], (function (exports, data, story$1, lang) { 'use strict';

  // The avenue of the eclipse: its districts, one after the other, and the line of its ground. Numbers in data/avenue.js; how it looks, in draw/avenue.js.
  const CELL$1 = 5, OFF = data.LANE.half * 32 * (1 - data.AVENUE.size * 2);
  // Where a height of the viewer is, in units from the upper edge of the way.
  const down$2 = y => OFF + y * data.AVENUE.size;
  // Where each part of a district begins, in pixels: street, arches, stairs, square, stairs down, and its end.
  const partsOf$2 = (o, u) => { const v = u + data.AVENUE.run, w = v + o.n * data.AVENUE.bay, s = data.AVENUE.stairs[o.level], q = w + s, r = q + data.AVENUE.plaza; return [u, v, w, q, r, r + s]; };
  function avenue(seed) {
    // All of them, and then again in another order, while they fit before the gates.
    const r = rng(seed * 6151 + 23), end = data.AVENUE.gate * data.MODULE.step / data.AVENUE.size, zones = []; let u = 0; for (let n = 0; n < 3; n++) for (const o of shuffle([...data.AVENUE.districts], r)) { const at = partsOf$2(o, u); if (at[5] > end - data.AVENUE.door || zones.at(-1)?.parts === o.parts) continue; zones.push({ ...o, at, high: data.AVENUE.street - data.AVENUE.rise[o.level] }); u = at[5]; }
    // `line`: the points where the ground turns; it comes from behind the edge of the screen, and its last stretch is the street that leads to the gates.
    const line = [[-1024, data.AVENUE.street], ...zones.flatMap(({ at: [, , w, q, r, e], high }) => high === data.AVENUE.street ? [] : [[w, data.AVENUE.street], [q, high], [r, high], [e, data.AVENUE.street]]), [end, data.AVENUE.street], [end + data.AVENUE.steps, data.AVENUE.floor]];
    const street = new Float32Array(Math.ceil((end + data.AVENUE.steps) * data.AVENUE.size / CELL$1)); let k = 0; for (let i = 0; i < street.length; i++) { const x = (i + .5) * CELL$1 / data.AVENUE.size; while (k < line.length - 2 && x > line[k + 1][0]) k++; const [x0, y0] = line[k], [x1, y1] = line[k + 1]; street[i] = down$2(y0 + (y1 - y0) * Math.min(1, Math.max(0, (x - x0) / (x1 - x0)))); }
    return { zones, line, end, last: u, street, gate: data.AVENUE.gate };
  }

  // The way of the side stages that are one drawing from end to end (data/strip.js): which pieces it has, where each one is, and where that leaves the floor and the ceiling. No drawing here: draw/strip.js puts the same list on the screen.
  const K$5 = data.STRIP.k, W$3 = K$5 * data.STRIP.wall, HIGH$4 = data.STRIP.high / data.STRIP.wall, ROOM$1 = data.STRIP.room / data.STRIP.wall, clamp$6 = (v, a, b) => Math.max(a, Math.min(b, v));
  const read$4 = {}, bytes$3 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), blank = (art, n) => read$4[art + n] ||= bytes$3(data.STRIPS[art].parts[n].out), thinOf = (art, n) => read$4['t' + art + n] ||= bytes$3(data.STRIPS[art].parts[n].thin);
  const column$1 = (art, o, q) => Math.floor((o.rev ? o.w - .01 - q : q) / o.w * data.STRIPS[art].parts[o.n].w / 4);
  // How far a picture comes out of its edge at a pixel of the way, or 0. `u`: where it begins; `w`: how wide it is; `d`: how much of it is seen.
  function height$2(art, o, X) { const q = X - o.u; if (q < 0 || q >= o.w) return 0; const p = data.STRIPS[art].parts[o.n], b = blank(art, o.n)[column$1(art, o, q)]; return b === 255 ? 0 : Math.max(0, o.d - b * 2 * o.w / p.w); }
  // How far from its upper side a picture begins: at its highest point, where a third of it has begun already, and at its two ends. In its own pixels.
  const crest = (art, n) => read$4['c' + art + n] ||= (() => { const all = [...blank(art, n)].filter(v => v < 255).sort((a, b) => a - b); const own = [...blank(art, n)].filter(v => v < 255), side = Math.min(...own.slice(0, 3), ...own.slice(-3)); return [all[0] * 2, all[Math.floor(all.length / 3)] * 2, side * 2]; })();
  // The stretches of the author, beginning at another one each time, and then the same ones back, as in a mirror. `count`: how many are needed.
  // It gives, for the ceiling and for the floor, the `parts` in the order in which they are drawn, and the `line`: how far the rock comes out, in units, every 5 of them; `thin`: in which of those there is nothing behind its edge.
  // Whether a stretch is one of those where a ship of the middle waits (LANE.mid): there the floor and the ceiling are low.
  const still$1 = (x, wide = 0) => data.LANE.mid.from.some(at => x + wide > at * 16 - data.LANE.mid.room[0] && x - wide < at * 16 + data.LANE.mid.room[1]);
  function strip(art, seed, count) {
    const D = data.STRIP[art], T = data.STRIPS[art], r = rng(seed * 613 + 29), all = T.rows, turn = Math.floor(r() * all.length), rows = [], sides = [T.techo, T.suelo], step = data.stepOf(art), quiet = D.quiet || data.STRIP.quiet, n = Math.ceil(count * step * W$3 / 5), X = c => (c + .5) * 5 / W$3;
    for (let j = -1; j <= count; j++) { const i = j + 1, round = Math.floor(i / all.length), n = i % all.length, q = (round + (D.back ? 1 : 0)) % 2, at = (q ? all.length * 2 - 1 - n + turn : n + turn) % all.length, [a, b, ra, rb, sa, sb, ma = 0, mb = 0] = all[at], hall = j >= Math.floor(quiet[1] / data.STRIP.wall), mild = !hall && still$1((j + .5) * step * W$3, step * W$3 / 2), low = j < quiet[0] / data.STRIP.wall; rows.push({ j, at, q, move: q ? [-ma, -mb] : [ma, mb], ids: [T.techo[a][0], hall && D.calm || T.suelo[b][0]], rev: [!!(ra ^ q), !!(rb ^ q)], size: mild ? [-2, -2] : low ? [0, 0] : [sa, sb], hall }); }
    const piece = (o, s) => { const n = o.ids[s], of = sides[s].find(p => p[0] === n), z = o.hall ? 0 : Math.max(0, o.size[s]), big = o.big || 1, w = (of[4 + z] || T.parts[n].w) * big; return { n, w, u: o.j * step + (step - w) / 2 + o.move[s] + (D.shift?.[s] || 0) + (D.lean?.[n] || 0) * (o.rev[s] ? 1 : -1), d: o.hall ? D.hall[s] : (of[1 + z] + 40 * Math.min(0, o.size[s])) * big, rev: o.rev[s], o }; };
    const line = [new Float32Array(n), new Float32Array(n)], thin = [new Uint8Array(n), new Uint8Array(n)], raise = (to, p, bare) => { for (let c = Math.max(0, Math.floor(p.u * W$3 / 5)); c < n && X(c) < p.u + p.w; c++) { const h = height$2(art, p, X(c)); if (h <= to[c]) continue; to[c] = h; if (bare) { const i = column$1(art, p, X(c) - p.u); bare[c] = thinOf(art, p.n)[i >> 3] >> (7 - (i & 7)) & 1; } } };
    const base = [0, 1].map(s => { const out = []; for (let q = -6; q * D.every[s] < count * step + 600; q++) { const [n, w, u, d, rev, flip] = D.base[s](q); if (u + w > -40) out.push({ n, w, u, d, rev, flip, back: true }); } if (D.bridge) out.push(...bridges(art, D, rows, s)); return out; }), floor_ = base.map(list => { const to = new Float32Array(n).fill(D.fill[1]); for (const p of list) raise(to, p); return to; });
    const at = c => Math.max(0, Math.min(n - 1, Math.floor(c * W$3 / 5))); let parts, over;
    const lay = () => { parts = [0, 1].map(s => rows.map(o => piece(o, s))); for (const s of [0, 1]) { line[s].set(floor_[s]); thin[s].fill(0); for (const p of parts[s]) raise(line[s], p, thin[s]); } over = joints$1(art, D, rows, line, at); over.forEach((list, s) => { for (const p of list) raise(line[s], p, thin[s]); }); }; lay();
    // Where the two are too near each other, the one that comes out most goes back a size, or, from the smallest one, 40 pixels at a time.
    for (let k = 0; k < 40; k++) { let worst = ROOM$1, who = null; for (let c = 0; c < n; c++) { const free = HIGH$4 - line[0][c] - line[1][c]; if (free >= worst) continue; const near = [0, 1].map(s => parts[s].filter(p => !p.o.hall && p.o.size[s] > -2 && X(c) > p.u - 60 && X(c) < p.u + p.w + 60).map(p => [height$2(art, p, X(c)), p.o, s]).sort((a, b) => b[0] - a[0])[0]).filter(q => q).sort((a, b) => b[0] - a[0])[0]; if (near) { worst = free; who = near; } } if (!who) break; who[1].size[who[2]]--; lay(); }
    // The narrow ones: both grow little by little. What counts is from the floor to the highest point of the ceiling about it, as an icicle comes out from behind the rock.
    const free = (o, reach = 8, more = -0.1) => { let least = 1e9; for (let c = at((o.j - more) * step); c <= at((o.j + 1 + more) * step); c++) least = Math.min(least, HIGH$4 - Math.min(...line[0].subarray(Math.max(0, c - reach), c + reach + 1)) - line[1][c]); return least * W$3; }, tight = [];
    if (D.tight) { const some = rows.filter(o => !o.hall && o.j >= 3 && o.size[0] > -2); for (let i = 0; i < D.tight; i++) { const o = [0, 1, 2, 3].map(() => some[Math.floor((i + .15 + r() * .7) / D.tight * some.length)]).sort((a, b) => free(a) - free(b))[0]; tight.push(o); } for (let k = 0; k < 14; k++) { lay(); let some = false; for (const o of tight) if ((o.big || 1) < 1 / data.STRIP.wall - .05 && free(o) > data.STRIP.neck && free(o, 0) > data.STRIP.room * K$5 + 12) { o.big = (o.big || 1) + .05; some = true; } if (!some) break; }
      for (let k = 0, some = true; k < 9 && some; k++) { some = false; for (const o of tight) if (o.big > 1 && free(o, 0, .3) < data.STRIP.room * K$5 + 1) { o.big -= .05; some = true; } if (some) lay(); } }
    const rank = p => D.rank?.[p.n] || 0; parts = parts.map((list, s) => [...base[s], ...(s ? [...list].sort((a, b) => rank(a) - rank(b)) : list), ...over[s]]);
    return { rows, parts, thin, tight: tight.map(o => (o.j + .5) * step * W$3), line: line.map(l => l.map(v => v * W$3)) };
  }
  // What hides the joints from behind: a third piece, that is neither of the two that meet there.
  function bridges(art, D, rows, s) {
    const T = data.STRIPS[art], all = [T.techo, T.suelo][s], step = data.stepOf(art), out = []; for (let i = 1; i < rows.length; i++) {
      const a = rows[i - 1], b = rows[i], id = a.q !== b.q ? all.findIndex(p => p[0].slice(0, 5) !== b.ids[s].slice(0, 5)) : T.rows[b.q ? a.at : b.at][8 + s]; if (id < 0) continue; const n = all[id][0], [w, d, less] = D.bridge(b.j, s), p = T.parts[n]; out.push({ n, w, u: Math.round(b.j * step + (a.move[s] + b.move[s]) / 2 - w / 2), d: Math.min(d, w * p.h / p.w - less), rev: b.j % 2 !== 0, back: true });
    } return out;
  }
  // What goes in front of the joints: the snowdrifts of the ice, that go up the step between two pieces, and the posts of the ceiling and the edge of the dock in the scrapyard.
  function joints$1(art, D, rows, line, at) {
    const out = [[], []]; if (art === '01') { for (const [i, o] of rows.entries()) { if (!i) continue; const x = o.j * data.STRIP.step, rail = [rows[i - 1], o].find(q => q.ids[0] === 'carril'), h = rail ? (rail.hall ? D.hall[0] : data.STRIPS[art].techo.find(p => p[0] === 'carril')[1 + Math.max(0, rail.size[0])]) - 223 : 0; if (h > 70) out[0].push({ n: 'poste', w: h * 105 / 365, u: x - h * 105 / 730, d: h - 8 }); else out[0].push({ n: 'taco', w: 91, u: x - 45, d: 50 }); } for (const o of rows) out[1].push({ n: 'muelle', w: 1024, u: o.j * data.STRIP.step, d: 21 }); }
    if (data.drawnBy(art) === '05') for (let i = 1; i < rows.length; i++) {
      const o = rows[i], x = o.j * data.STRIP.step, prev = rows[i - 1].ids[1], cur = o.ids[1], e = line[1][at(x - 34)], d = line[1][at(x + 95)], span = Math.abs(e - d), large = Math.max(e, d), is = (a, b) => prev === a && cur === b; let rise = d > e, type = i % 2 ? 1 : 3, h = Math.min(222, large + 24), cx = (rise ? x - 8 : x + 66) + (rise ? -1 : 1) * .065 * h;
      if (span < 48 || Math.min(e, d) > 225 || large > 335 || is('sondeo', 'cornisa') && e >= d || is('serac', 'fosil') && e > d) { type = 2; h = 83 + i % 3 * 17; cx = x + 45; } else if (large < 126) { type = 2; h = Math.max(83, large + 16); cx = x + 36; } else if (cur === 'sondeo' || prev === 'sondeo') { h = Math.min(h, 190); type = 1; }
      if (is('fosil', 'serac') && large < 255) { h = Math.min(201, large + 15); type = 1; } if (is('serac', 'cornisa') && e > d && large > 245) { h = 123; type = 2; } if (type === 1) rise = !rise; let up = 0; for (let u = -130; u <= 130; u += 13) up = Math.max(up, line[0][at(cx + u)]); h = Math.min(h, HIGH$4 - ROOM$1 - up + 9); if (h < 70) continue; const n = 'enlace' + type, p = data.STRIPS[art].parts[n], w = h * p.w / p.h; out[1].push({ n, w, u: cx - w / 2, d: h - 9, rev: rise });
    }
    return out;
  }
  // Where the hooks and the magnets of the scrapyard go (lane-claws.js), near `x`: on an even spot, with their mounting a little inside the wall. Null when there is none.
  function mountClaw(w, x, side, phase) { const s = seat$2(w, x, side, 120, 120, 19); if (!s || s.rough > 26 || Math.abs(surface(w, s.x, -side) - s.y) < 250) return null; return { x: s.x, y: s.y + side * 5, side, tilt: s.tilt, a: 0, s: 'rest', t: 0, open: .2, phase, ready: 1 + phase % 1, len: data.CLAW.rest[side > 0 ? 1 : 0] * data.CLAW.link * data.CLAW.k }; }
  function mountMagnet(w, x, phase) { let best = null; for (let d = -130; d <= 130; d += 10) { const up = surface(w, x + d, -1), wide = Math.min(...[-40, -20, 0, 20, 40].map(u => surface(w, x + d + u, 1))), low = Math.min(data.MAGNET.low, wide - up - data.MAGNET.high - data.MAGNET.free), cost = -up + Math.abs(d) * .3 + (low < 90 ? 999 : 0); if (!best || cost < best.cost) best = { cost, x: x + d, y: up - 4, low }; } return best.cost > 500 ? null : { x: best.x, y: best.y, low: best.low, phase }; }
  // Where a nozzle goes, near `x`: on an even spot, with room for its flame. Its author's rule: the more room there is, near it and to its sides, the larger it is; and its tip always leaves a way. The ground goes up to its lip. Null when there is no place.
  function mountJet(w, x, side, phase) {
    const s = seat$2(w, x, side, 170, 170, 27); if (!s || s.rough > 46) return null; const base = surface(w, s.x, side); let room = 999; for (let u = -300; u <= 300; u += 10) room = Math.min(room, ground$1(w, s.x + u, 1) - ground$1(w, s.x + u, -1) + Math.max(0, Math.abs(u) - 95) * 1.82); room /= K$5; if (room < data.JET.room) return null;
    const wide = clamp$6((room - data.JET.less) * data.JET.part, ...data.JET.wide), pad = wide * .405 * K$5; let low = 0; for (let u = -pad; u <= pad; u += 4) low = Math.max(low, (surface(w, s.x + u, side) - base) * side / K$5); const lift = clamp$6(.391 * wide - low, .17 * wide, .32 * wide), long = Math.max(10, Math.min(data.JET.most, room * .76 - lift, room - data.JET.free - lift));
    const { line, top } = w.lane, l = line[side > 0 ? 1 : 0], edge = side > 0 ? top + data.LANE.half * 32 : top, x0 = w.lane.x0, mouth = base - side * lift * K$5; for (let c = Math.ceil((s.x - pad * .8 - x0) / 5); c * 5 + x0 < s.x + pad * .8; c++) l[c] = Math.max(l[c], (edge - mouth) * side);
    return { x: s.x, y: mouth, side, wide: wide * K$5, long: long * K$5, phase };
  }
  // Where a saw goes: on the floor, with room over it. `y`: its middle.
  function mountSaw(w, x, i) { const s = seat$2(w, x, 1, 150, 150, 52); if (!s) return null; const y = surface(w, s.x, 1) - data.SAW.sunk * K$5, r = data.SAW.r * K$5; let up = -1e9; for (let u = -90; u <= 90; u += 10) up = Math.max(up, surface(w, s.x + u, -1)); if (y - r - up < data.SAW.least) return null; return { x: s.x, y: y + clamp$6((Math.max(...[-60, -30, 30, 60].map(u => surface(w, s.x + u, 1))) - y - data.SAW.sunk * K$5) * .5, 0, 9), r, turn: i % 2 ? -1 : 1 }; }

  // The way of the stage of the flesh (data/gullet.js): the stretches of the author, one after another, at half the size of his viewer. No drawing here: draw/gullet-show.js puts the same list on the screen.
  // First the stretches as he left them, one after another; then the ceiling of one over the floor of another, in an order that depends on the run. Never turned round: he says that no picture of his is.
  // It gives `items`: every piece, in the order in which they are drawn, in units from the start of the way and from its upper edge; `line`: how far the floor and the ceiling come out, every 5 units; `thin`: where something hangs, or there is nothing behind the edge; `deep`: down to where the crest has no hole;
  // `hung`: what hangs from the ceiling, that sways and is as solid as the rest (hits); `isles`: what floats; `mouths`: where there is room for a row of teeth; `heart`: the hall of the boss, when it has one.
  const TILE_ = 16, HIGH$3 = data.LANE.half * TILE_ * 2, WIDE$4 = data.FLESH.step * data.FLESH.k, HALL$2 = data.FLESH.step * data.FLESH.hall, COL$4 = 5, RAD = Math.PI / 180, { sin: sin$k, cos: cos$g, max: max$g, min: min$i, abs: abs$i, floor: floor$7, ceil: ceil$2, round } = Math;
  const read$3 = {}, bytes$2 = s => read$3[s] ||= Uint8Array.from(atob(s), c => c.charCodeAt(0)), clamp$5 = (v, a, b) => max$g(a, min$i(b, v));
  const START$2 = data.LANE.stop * TILE_ - HALL$2 / 2 - ceil$2((data.LANE.stop * TILE_ - HALL$2 / 2) / WIDE$4) * WIDE$4; // the hall has the stop of the screen in its middle
  const tall$2 = o => o.w * data.GULLET.pieces[o.n].h / data.GULLET.pieces[o.n].w;
  // How it is turned at a moment, in radians, and how much larger what beats is.
  const swing = (o, t) => o.way === 'sway' ? o.tilt + (data.FLESH.sway[0][0] * sin$k((t + o.phase) * data.FLESH.sway[0][1]) + data.FLESH.sway[1][0] * sin$k((t + o.phase) * data.FLESH.sway[1][1])) * RAD : o.tilt;
  const pulse$1 = t => max$g(0, cos$g(t * data.FLESH.pulse)) ** 12 + .52 * max$g(0, cos$g(t * data.FLESH.pulse - 1.42)) ** 24;
  const grown$2 = (o, t) => o.way === 'beat' ? 1 + data.FLESH.beat * pulse$1(t + o.phase) : 1;
  // Whether something that hangs is at a point of the way, now. `t`: the clock of the stage.
  function hits(o, x, y, t) {
    if (y < o.y || abs$i(x - o.x) > o.far) return false; if (o.at !== t) { const a = swing(o, t); o.at = t; o.c = cos$g(a); o.s = sin$k(a); } const dx = x - o.x, dy = y - o.y, h = o.high, v = (dy * o.c - dx * o.s) / h, r = floor$7(v * 64); if (r < 0 || r > 63) return false;
    const rows = o.rows, u = ((dx * o.c + dy * o.s) / o.w + .5) * 254; return u >= rows[r * 2] && u <= rows[r * 2 + 1] && rows[r * 2 + 1] > 0;
  }
  const inHung = (L, x, y) => { const list = L.hung.bins[floor$7((x - L.x0) / 80)]; if (!list) return false; for (const o of list) if (hits(o, x - L.x0, y - L.top, L.t || 0)) return true; return false; };
  function gullet$1(theme, seed) {
    const r = rng(seed * 769 + 41), first = theme.id === '03', heart = !!theme.heart, order = data.GULLET.order.filter(k => k !== data.GULLET.arena.section).concat('09'), count = ceil$2((data.LANE.length * TILE_ - START$2) / WIDE$4) + 1, atHall = round((data.LANE.stop * TILE_ - HALL$2 / 2 - START$2) / WIDE$4), n = ceil$2(data.LANE.length * TILE_ / COL$4), rows = [], own = k => k === '05';
    // Its way, stretch by stretch: [ceiling, floor]. The one with something in the middle keeps both.
    const pairs = first ? order.map(k => [k, k]) : [[data.GULLET.order[0], data.GULLET.order[0]]]; while (pairs.length < count) { const up = shuffle(order, r), down = shuffle(order, r); for (const [i, k] of up.entries()) { const last = pairs.at(-1), below = own(k) ? k : own(down[i]) ? down[(i + 1) % down.length] : down[i]; if (k !== last[0] && below !== last[1]) pairs.push([k, below]); } }
    const X = j => START$2 + j * WIDE$4; for (let j = 0; j < count; j++) { const x = X(j); if (heart && (j === atHall + 1)) continue; rows.push({ j, x, ids: pairs[j], hall: heart && j === atHall, low: j > atHall || !heart && j >= atHall - 1 }); }
    // The mouths: each one under a stretch where nothing hangs.
    const free = rows.filter(o => o.j > 1 && o.j < atHall - 1 && !o.low && !own(o.ids[0]) && !still$1(o.x + WIDE$4 / 2, WIDE$4 / 2)), mouths = []; for (let i = 0, m = theme.has.teeth; i < m && free.length; i++) { const goal = (i + .5) / m * atHall, k = free.reduce((a, b) => abs$i(b.j - goal) < abs$i(a.j - goal) ? b : a); k.bare = true; mouths.push(k.x + WIDE$4 / 2); const near = free.filter(o => abs$i(o.j - k.j) > 1); free.splice(0, free.length, ...near.length ? near : free.filter(o => o !== k)); }
    // The pieces of one stretch, in units.
    const lay = o => {
      if (o.hall) return stretch(o, data.GULLET.sections[data.GULLET.arena.section], [0, 1, 2], data.FLESH.hall); const [a, b] = o.ids, up = data.GULLET.sections[a], down = data.GULLET.sections[b]; return [...stretch(o, up, [0], data.FLESH.k), ...stretch(o, down, [1], data.FLESH.k), ...stretch(o, up, [2], data.FLESH.k)];
    };
    function stretch(row, S, sides, k) {
      const out = []; for (const [i, q] of S.items.entries()) {
        if (!sides.includes(q.s)) continue; const P = data.GULLET.pieces[q.n], o = { n: q.n, s: q.s, layer: q.layer, x: row.x + q.x * k, y: q.s === 1 ? HIGH$3 - (data.FLESH.deep - q.y) * k : q.s ? HIGH$3 / 2 : q.y * k, w: q.w * k, tilt: (q.tilt || 0) * RAD, way: q.way || '', phase: q.phase || 0, j: row.j, i, base: data.FLESH.base.includes(q.n), hung: !!P.rows, heart: row.hall && i === data.GULLET.arena.heart };
        o.eyes = S.eyes.filter(e => e.of === i).map(e => ({ skin: e.skin, u: e.u, v: e.v, d: e.w * k, roll: e.roll * RAD, phase: e.phase })); if (!row.hall && !fit(row, o)) continue; out.push(o);
      } return out;
    }
    const size = (o, k) => { o.w *= k; for (const e of o.eyes) e.d *= k; };
    // Smaller, deeper or not there, where the way has to be clear.
    function fit(row, o) {
      const calm = row.low || still$1(o.x, 60), high = tall$2(o); if (!calm && !row.bare) return true; if (o.s === 2) return false; if ((o.hung || data.FLESH.holes.includes(o.n)) && row.bare && !calm) return false; if (o.base) { if (!calm) size(o, min$i(data.FLESH.gums, data.GULLET.pieces[o.n].w * data.FLESH.most / o.w)); else if (high > data.FLESH.low[0]) o.y += (o.s ? 1 : -1) * (high - data.FLESH.low[0]); return true; }
      const most = o.hung ? data.FLESH.low[1] : calm ? data.FLESH.low[0] : data.FLESH.bare, k = most / high; if (k < 1) { if (k < data.FLESH.least) return false; size(o, k); } return true;
    }
    let items = rows.flatMap(lay); const L = data.FLESH.large;
    for (const o of rows) { if (o.hall || o.low || o.bare || still$1(o.x + WIDE$4 / 2, WIDE$4 / 2)) continue; const all = items.filter(q => q.j === o.j), isle = all.find(q => q.s === 2); if (isle) size(isle, min$i(L.island, data.GULLET.pieces[isle.n].w * data.FLESH.most / isle.w)); if (r() > L.share) continue; const some = all.filter(q => L.of.includes(q.n)); if (!some.length) continue; const q = some[floor$7(r() * some.length)], k = min$i(L.by[0] + (L.by[1] - L.by[0]) * r(), data.GULLET.pieces[q.n].w * data.FLESH.most / q.w); if (k > 1) { size(q, k); q.large = k; } }
    // What hides where two of them meet.
    const joints = []; for (const o of rows) for (const q of data.GULLET.joints) { const k = o.hall ? data.FLESH.hall : data.FLESH.k, low = o.low || still$1(o.x, 60), y = q.s ? HIGH$3 - (data.FLESH.deep - q.y) * k : q.y * k, piece = { n: q.n, s: q.s, layer: 5, x: o.x + q.x * k, y, w: q.w * k, tilt: 0, way: '', phase: 0, j: o.j, i: 99, base: true, eyes: [] }; if (low && !o.hall) piece.y += (q.s ? 1 : -1) * max$g(0, tall$2(piece) - data.FLESH.low[0]); joints.push(piece); if (o.hall) joints.push({ ...piece, x: piece.x + HALL$2, j: o.j + 1 }); }
    // ── Where that leaves the floor and the ceiling ──
    const line = [new Float32Array(n), new Float32Array(n)], hang = new Float32Array(n), thin = [new Uint8Array(n), new Uint8Array(n)], deep = [new Float32Array(n), new Float32Array(n)];
    const each = (from, to, f) => { for (let c = max$g(0, floor$7(from / COL$4)); c < min$i(n, to / COL$4); c++) f(c, (c + .5) * COL$4); };
    function outline(skip) {
      for (const s of [0, 1]) line[s].fill(0); hang.fill(0); for (const o of [...items, ...joints]) {
        if (o.s === 2 || o === skip) continue; const P = data.GULLET.pieces[o.n], h = tall$2(o); if (!o.hung) { const out = bytes$2(P.out), sunk = o.s ? o.y - HIGH$3 : -o.y; each(o.x - o.w / 2, o.x + o.w / 2, (c, x) => { const v = out[clamp$5(floor$7(((x - o.x) / o.w + .5) * 96), 0, 95)]; if (v) line[o.s][c] = max$g(line[o.s][c], v / 255 * h - sunk); }); continue; }
        const rows = bytes$2(P.rows), far = o.way ? 4.1 * RAD : 0; for (let v = 0; v < 64; v++) { if (!rows[v * 2 + 1]) continue; const d = (v + .5) / 64 * h; for (const a of [o.tilt - far, o.tilt, o.tilt + far]) { const [p, q] = [rows[v * 2], rows[v * 2 + 1]].map(u => (u / 254 - .5) * o.w), y = o.y + d * cos$g(a), x = o.x - d * sin$k(a); each(x + p - 2, x + q + 2, c => { hang[c] = max$g(hang[c], y); }); } }
      }
    }
    // Where there is not enough room, what is largest there goes back.
    outline(); const isles = () => items.filter(o => o.s === 2), room = c => HIGH$3 - max$g(line[0][c], hang[c]) - line[1][c];
    for (let k = 0; k < 60; k++) {
      let worst = null, less = 0; for (let c = 0; c < n; c++) { const x = (c + .5) * COL$4; if (heart && abs$i(x - data.LANE.stop * TILE_) < HALL$2 / 2) continue; let lack = data.FLESH.room - room(c); for (const o of isles()) if (abs$i(x - o.x) < o.w / 2) lack = max$g(lack, data.FLESH.around - (o.y - tall$2(o) / 2 - max$g(line[0][c], hang[c])), data.FLESH.around - (HIGH$3 - line[1][c] - o.y - tall$2(o) / 2)); if (lack > less) { less = lack; worst = x; } }
      if (worst == null) break; const near = items.filter(o => !o.base && abs$i(o.x - worst) < o.w / 2 + tall$2(o) * abs$i(sin$k(o.tilt)) + 14).sort((a, b) => tall$2(b) - tall$2(a))[0]; if (!near) break; size(near, .9); outline();
    }
    // `under`: the floor that is left when the heart is gone.
    const core = items.find(o => o.heart); let under = null; if (core) { outline(core); under = line[1].map(v => max$g(v, 6)); outline(); }
    // Where there is a hole under the crest, nothing can stand: its foot would be seen through it.
    const runs = [[], []]; for (const o of [...items, ...joints]) { if (o.s === 2 || o.hung) continue; const P = data.GULLET.pieces[o.n], h = tall$2(o), out = bytes$2(P.out), low = bytes$2(P.from), sunk = o.s ? o.y - HIGH$3 : -o.y; each(o.x - o.w / 2, o.x + o.w / 2, (c, x) => { const u = clamp$5(floor$7(((x - o.x) / o.w + .5) * 96), 0, 95); if (out[u]) (runs[o.s][c] ||= []).push([low[u] / 255 * h - sunk, out[u] / 255 * h - sunk]); }); }
    for (const s of [0, 1]) for (let c = 0; c < n; c++) { let y = line[s][c]; for (let more = true; more;) { more = false; for (const [a, b] of runs[s][c] || []) if (b >= y - 5 && a < y - .1) { y = a; more = true; } } deep[s][c] = max$g(0, y); if (y > 6 && line[s][c] - y < data.FLESH.crest) thin[s][c] = 1; }
    for (let c = 0; c < n; c++) { if (hang[c] > line[0][c] + 3) thin[0][c] = 1; for (const s of [0, 1]) { if (line[s][c] < 9) thin[s][c] = 1; line[s][c] = max$g(line[s][c], 6); } }
    const hung = items.filter(o => o.hung).map(o => Object.assign(o, { high: tall$2(o), rows: bytes$2(data.GULLET.pieces[o.n].rows) })), bins = []; for (const o of hung) { o.far = max$g(...[-4.2, 0, 4.2].map(a => abs$i(sin$k(o.tilt + (o.way ? a : 0) * RAD)))) * o.high + o.w; for (let b = floor$7((o.x - o.far) / 80); b <= floor$7((o.x + o.far) / 80); b++) if (b >= 0) (bins[b] ||= []).push(o); }
    hung.bins = bins; items = [...items.map((o, i) => [o, i]).sort(([a, i], [b, k]) => a.layer - b.layer || a.j - b.j || i - k).map(q => q[0]), ...joints]; const top = isles().map(o => ({ art: o.n, x: o.x, y: o.y, wide: o.w, high: tall$2(o), flip: false, float: true, bits: bytes$2(data.GULLET.pieces[o.n].bits) }));
    return { rows, items, line, thin, deep, hung, isles: top, mouths, tight: [], heart: heart ? { x: data.LANE.stop * TILE_ - HALL$2 / 2, k: data.FLESH.hall, at: core.x, wide: core.w, under } : null };
  }

  // The way of the stage of the sky city (data/zenith.js): the stretches of the author, one after another, at half the size of his viewer. No drawing here: draw/zenith-show.js puts the same list on the screen.
  // Each time of day has first its own four stretches, whole, in an order that depends on the run. What is left, and where the way has to be clear, has the floor of one under the ceiling of another, or under the open sky.
  // It gives `items`: every piece, in the order in which they are drawn, in units from the start of the way and from its upper edge; `line`: how far the floor and the ceiling come out, every 5 units; `thin`: where there is nothing behind the edge, or only the walkway; `isles`: what floats; `zones`: from where to where each time of day goes; `tracks`: where a train fits.
  const HIGH$2 = data.LANE.half * 32, LONG$1 = data.LANE.length * 16, WIDE$3 = data.CITY.step * data.CITY.k, COL$3 = 5, { max: max$f, min: min$h, abs: abs$h, floor: floor$6, ceil: ceil$1 } = Math, read$2 = {}, bytes$1 = s => read$2[s] ||= Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const tall$1 = o => o.w * data.ZENITH.pieces[o.n].h / data.ZENITH.pieces[o.n].w;
  const most$1 = (id, side) => max$f(...bytes$1(data.ZENITH.sections[id].out[side])) * 4 * data.CITY.k, floating = id => data.ZENITH.sections[id].items.some(o => o.s === 2);
  function zenith(seed) {
    const r = rng(seed * 613 + 29), count = ceil$1(LONG$1 / WIDE$3), hall = floor$6((data.LANE.stop * 16 - 700) / WIDE$3), n = ceil$1(LONG$1 / COL$3), any = list => list[floor$6(r() * list.length)], floors = data.ZENITH.order.filter(k => most$1(k, 1) <= data.CITY.low[0]), roofs = [...data.ZENITH.order.filter(k => { const h = most$1(k, 0); return h > 0 && h <= data.CITY.low[1]; }), null], tops = data.ZENITH.order.filter(k => most$1(k, 0) > 0);
    const zones = data.CITY.moods.map(([mood, from], i) => ({ mood, from: from * WIDE$3, to: i + 1 < data.CITY.moods.length ? data.CITY.moods[i + 1][1] * WIDE$3 : count * WIDE$3, first: from, last: (data.CITY.moods[i + 1]?.[1] ?? count) - 1 })), rows = [];
    for (const q of zones) {
      const own = shuffle(data.ZENITH.order.filter(k => data.ZENITH.sections[k].mood === q.mood), r); for (let j = q.first; j <= q.last; j++) {
        const x = j * WIDE$3, end = j >= hall, calm = end || !j || still$1(x + WIDE$3 / 2, WIDE$3 / 2), was = rows.at(-1), other = (list, old) => { const some = list.filter(k => k !== old); return any(some.length ? some : list); }; if (calm) { rows.push({ j, x, calm, mood: q.mood, ids: [end || !j ? null : other(roofs, was?.ids[0]), other(floors, was?.ids[1])] }); continue; }
        const k = own.shift(); if (k) { rows.push({ j, x, mood: q.mood, ids: [k, k], isle: floating(k) }); continue; } const up = other([...tops, null], was?.ids[0]), down = other(data.ZENITH.order.filter(k => !floating(k)), was?.ids[1]); rows.push({ j, x, mood: q.mood, ids: [up, down] });
      }
    }
    // The pieces, in units. What floats goes up to where the ship fits over it and under it.
    const items = rows.flatMap(o => [0, 1, 2].flatMap(s => { const id = s === 2 ? o.isle && o.ids[1] : o.ids[s]; return id ? data.ZENITH.sections[id].items.filter(q => q.s === s).map(q => { const p = { n: q.n, s, layer: q.layer, j: o.j, x: o.x + q.x * data.CITY.k, y: s ? HIGH$2 - (data.CITY.deep - q.y) * data.CITY.k : q.y * data.CITY.k, w: q.w * data.CITY.k }; if (s === 2) p.y = data.CITY.isle[0] + (data.CITY.isle[1] - data.CITY.isle[0]) * r() - tall$1(p) / 2; return p; }) : []; }).sort((a, b) => a.layer - b.layer));
    const line = [new Float32Array(n), new Float32Array(n)], thin = [new Uint8Array(n).fill(1), new Uint8Array(n).fill(1)]; for (const o of rows) for (const s of [0, 1]) {
      const id = o.ids[s]; if (!id) continue; const out = bytes$1(data.ZENITH.sections[id].out[s]), whole = bytes$1(data.ZENITH.sections[id].whole[s]); for (let c = floor$6(o.x / COL$3); c < min$h(n, (o.x + WIDE$3) / COL$3); c++) { const u = floor$6(((c + .5) * COL$3 - o.x) / data.CITY.k / 4); if (c < 0 || u < 0 || u > 479) continue; line[s][c] = out[u] * 4 * data.CITY.k; thin[s][c] = +(whole[u] < data.CITY.bare || line[s][c] < (s ? 30 : 9)); }
    }
    const isles = items.filter(o => o.s === 2).map(o => ({ art: o.n, x: o.x + o.w / 2, y: o.y + tall$1(o) / 2, wide: o.w, high: tall$1(o), flip: false, float: true, bits: bytes$1(data.ZENITH.pieces[o.n].bits) }));
    for (const o of isles) { const at = [floor$6((o.x - o.wide / 2) / COL$3), ceil$1((o.x + o.wide / 2) / COL$3)]; let up = 0, down = 0; for (let c = max$f(0, at[0]); c < min$h(n, at[1]); c++) { up = max$f(up, line[0][c]); down = max$f(down, line[1][c]); } const y = min$h(HIGH$2 - down - data.CITY.around - o.high / 2, max$f(up + data.CITY.around + o.high / 2, o.y)), p = items.find(q => q.s === 2 && abs$h(q.x + q.w / 2 - o.x) < 1); p.y += y - o.y; o.y = y; }
    return { rows, items, line, thin, isles, zones, tight: [], open: x => { for (let c = floor$6((x - 40) / COL$3); c < (x + 330) / COL$3; c++) if (thin[0][c] === 0) return false; return true; } };
  }
  // The lines along which a train meets nothing from one edge of the screen to the other, when its right edge is at `x`: [highest, lowest], one or more.
  function tracks({ line, isles }, x, view = 1300) {
    const a = max$f(0, floor$6((x - view) / COL$3)), b = min$h(line[0].length - 1, floor$6((x + 240) / COL$3)); let up = 0, down = 0; for (let c = a; c <= b; c++) { up = max$f(up, line[0][c]); down = max$f(down, line[1][c]); } const gap = data.TRAIN.high / 2 + data.TRAIN.clear; let free = [[up + gap, HIGH$2 - down - gap]];
    for (const o of isles) if (o.x + o.wide / 2 > x - view && o.x - o.wide / 2 < x + 240) free = free.flatMap(([p, q]) => [[p, min$h(q, o.y - o.high / 2 - gap)], [max$f(p, o.y + o.high / 2 + gap), q]]); return free.filter(([p, q]) => q - p > 8);
  }
  // Where the trains come, from the third stretch to the last one before the boss, none while a ship of the middle is there. `mate`: a second one, in another line.
  function layTrains(whole, n, x0, top, seed) {
    const r = rng(seed * 409 + 7), from = 1500, to = data.LANE.stop * 16 - 500, all = []; for (let i = 0; i < n; i++) for (let k = 0; k < 60; k++) {
      const x = from + (k < 20 ? (i + .15 + r() * .7) / n : r()) * (to - from); if (data.LANE.mid.from.some(at => x > at * 16 - 260 && x < at * 16 + data.TRAIN.quiet) || all.some(o => abs$h(o.x - x0 - x) < 330)) continue; const free = tracks(whole, x).map(q => q.map(y => y + top)); if (!free.length) continue;
      all.push({ x: x0 + x, free, own: i % data.TRAIN.seek === data.TRAIN.seek - 1 ? r() : null, mate: i / n >= data.TRAIN.pairs && i % 2 === 0, side: r() < .5 ? -1 : 1, by: data.TRAIN.apart[0] + (data.TRAIN.apart[1] - data.TRAIN.apart[0]) * r() }); break;
    } return all.sort((a, b) => a.x - b.x);
  }

  // The way of the stage of the crystal desert (data/glass.js): the stretches of the author, one after another, with the open sky over all of them. No drawing here: draw/glass-show.js puts the same list on the screen.
  // Each stretch keeps its own sand and its own crystals, whole, and every second one is seen as in a mirror, so that the sand of one always goes on in the next. Their order depends on the run. What stands behind does not change: it is the walk of the author, from the day to the night.
  // It gives `rows`: which stretch goes where; `line`: how high the sand is, every 5 units; `mirrors`: its crystals, for rules/mirrors.js, in units from the start of the way and from its upper edge.
  const HIGH$1 = data.LANE.half * 32, LONG = data.LANE.length * 16, WIDE$2 = data.GLASS.step * data.GLASS.k, COL$2 = 5, { min: min$g, floor: floor$5, ceil } = Math, read$1 = {}, bytes = s => read$1[s] ||= Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const HALL$1 = data.LANE.stop * 16; // the middle of the screen before the boss
  // One crystal: its left side, its foot and its height, in units.
  const crystal$1 = (n, x, foot, h, flip) => ({ n, x, y: foot - h, w: h * data.GLASS_MAP.pieces[n].w / data.GLASS_MAP.pieces[n].h, h, flip });
  function glass(theme, seed) {
    const r = rng(seed * 613 + 29), count = ceil(LONG / WIDE$2), n = ceil(LONG / COL$2), all = data.GLASS_MAP.route.slice(0, -1), rows = [], sand = bytes(data.GLASS_MAP.ground), bag = [];
    for (let j = 0; j < count; j++) { if (!bag.length) { bag.push(...shuffle(all, r)); if (bag[0] === rows.at(-1)?.id) bag.push(bag.shift()); } rows.push({ j, x: j * WIDE$2, id: bag.shift(), flip: j % 2 === 1 }); }
    const line = [new Float32Array(n), new Float32Array(n)]; for (const o of rows) for (let c = floor$5(o.x / COL$2); c < min$g(n, (o.x + WIDE$2) / COL$2); c++) { const u = floor$5(((c + .5) * COL$2 - o.x) / data.GLASS.k / 4); if (u >= 0 && u < 480) line[1][c] = sand[o.flip ? 479 - u : u] * data.GLASS.k; }
    const mirrors = [], foot = HIGH$1 - (data.GLASS.deep - 919) * data.GLASS.k; let turn = floor$5(r() * data.GLASS.by.length), edge = -1e9; for (const o of rows) {
      const list = data.GLASS_MAP.sections[o.id].mirrors.map(q => { const w = q.h * data.GLASS_MAP.pieces[q.n].w / data.GLASS_MAP.pieces[q.n].h; return { ...q, mid: (o.flip ? data.GLASS.step - q.x - w / 2 : q.x + w / 2) * data.GLASS.k + o.x }; }).sort((a, b) => a.mid - b.mid);
      for (const q of list) {
        const h0 = q.h * data.GLASS.k, calm = still$1(q.mid, 60); if (q.mid < data.GLASS.clear[0] || q.mid > HALL$1 - data.GLASS.clear[1] || calm && h0 > data.GLASS.low) continue; const by = calm ? 1 : data.GLASS.by[turn++ % data.GLASS.by.length];
        for (const k of by > 1 ? [by, 1] : [1]) { const h = min$g(data.GLASS.high, h0 * k), c = crystal$1(q.n, 0, foot, h, o.flip); c.x = q.mid - c.w / 2; if (c.x < edge + data.GLASS.apart) continue; edge = c.x + c.w; mirrors.push(c); break; }
      }
    }
    if (theme.bare !== true) { const q = data.GLASS.hall; mirrors.push(crystal$1(q.n, HALL$1 + q.x * data.GLASS.view, HIGH$1 - (data.GLASS.deep - q.base) * data.GLASS.view, q.h * data.GLASS.view, false)); }
    return { rows, line, mirrors, thin: null, tight: [], isles: [], open: () => true };
  }

  // The crystals of the desert (data/glass.js, MIRROR): they send back everything that is made of energy, whoever fired it, at the angle at which it came; and what they have sent back hurts anybody.
  // The outline of each one is that of its picture (glass-map.js). Here is only where a shot or a ray meets it and where it goes from there; what that does, in echoes.js.
  // `L.mirrors`: all of them. In the world: `x`, `y`, `w`, `h`, its box; `edges`: its sides, with what is outside them; `lit`: when something hit it last, and `at`: where.
  const COL$1 = 64, { hypot: hypot$g, max: max$e, min: min$f, floor: floor$4, abs: abs$g, cos: cos$f, sin: sin$j } = Math;
  function setMirrors(L, list, x0, top) {
    L.mirrors = list.map(o => {
      const k = o.h / data.GLASS_MAP.pieces[o.n].h, x = o.x + x0, y = o.y + top, poly = data.GLASS_MAP.edges[o.n].map(([u, v]) => [x + (o.flip ? o.w - u * k : u * k), y + v * k]), area = poly.reduce((s, [a, b], i) => { const [c, d] = poly[(i + 1) % poly.length]; return s + a * d - c * b; }, 0), way = area > 0 ? 1 : -1;
      const edges = poly.map(([a, b], i) => { const [c, d] = poly[(i + 1) % poly.length], l = hypot$g(c - a, d - b) || 1; return [a, b, c - a, d - b, way * (d - b) / l, -way * (c - a) / l]; }), xs = poly.map(q => q[0]), ys = poly.map(q => q[1]); return { ...o, x, y, k, poly, edges, x0: min$f(...xs), x1: max$e(...xs), y0: min$f(...ys), y1: max$e(...ys), tone: data.GLASS.tones[o.n], lit: -9, at: null };
    });
    L.shelf = new Map(); for (const m of L.mirrors) for (let c = floor$4((m.x0 - x0) / COL$1); c <= floor$4((m.x1 - x0) / COL$1); c++) { if (!L.shelf.has(c)) L.shelf.set(c, []); L.shelf.get(c).push(m); }
  }
  const NONE = [];
  function inMirror(L, x, y) {
    for (const m of L.shelf.get(floor$4((x - L.x0) / COL$1)) || NONE) { if (x < m.x0 || x > m.x1 || y < m.y0 || y > m.y1) continue; let into = false; for (const [a, b, u, v] of m.edges) if (b > y !== b + v > y && x < a + (y - b) / v * u) into = !into; if (into) return m; } return null;
  }
  // The side that a straight step meets first, or the last one that it goes in by: how far along it, from 0 to 1, and what is outside that side.
  function facet(L, x, y, dx, dy, last) {
    let best = null; const a = floor$4((min$f(x, x + dx) - L.x0) / COL$1), b = floor$4((max$e(x, x + dx) - L.x0) / COL$1), y0 = min$f(y, y + dy), y1 = max$e(y, y + dy); let seen = null; for (let c = a; c <= b; c++) for (const m of L.shelf.get(c) || NONE) {
      if (m === seen || m.y0 > y1 || m.y1 < y0) continue; seen = m; for (const [p, q, u, v, nx, ny] of m.edges) { if (dx * nx + dy * ny >= 0) continue; const det = dx * v - dy * u; if (abs$g(det) < 1e-9) continue; const t = ((p - x) * v - (q - y) * u) / det, s = ((p - x) * dy - (q - y) * dx) / det; if (t < 1e-7 || t > 1 || s < 0 || s > 1 || best && (last ? t <= best.t : t >= best.t)) continue; best = { t, nx, ny, m }; }
    } return best;
  }
  const BACK$1 = 74; // how far back a shot is taken that was born inside a crystal, because whoever fired it was against it
  // A step of something that flies. Null when it meets no crystal; otherwise where it ends, where it goes from there (`ux`, `uy`), and each place where it was sent back.
  function bounce(w, x, y, dx, dy) {
    const L = w.lane; if (!L?.mirrors) return null; let hit = facet(L, x, y, dx, dy); const hits = [], far = hypot$g(dx, dy); if (!far) return null;
    if (!hit) { if (!inMirror(L, x, y)) return null; const u = dx / far, v = dy / far; hit = facet(L, x - u * BACK$1, y - v * BACK$1, u * BACK$1, v * BACK$1, true); if (!hit) return null; x -= u * BACK$1 * (1 - hit.t); y -= v * BACK$1 * (1 - hit.t); hit = { ...hit, t: 0 }; }
    for (let i = 0; i < data.MIRROR.most && hit; i++) { x += dx * hit.t; y += dy * hit.t; hits.push({ m: hit.m, x, y }); const d = 2 * (dx * hit.nx + dy * hit.ny), k = 1 - hit.t; dx = (dx - d * hit.nx) * k; dy = (dy - d * hit.ny) * k; const l = hypot$g(dx, dy) || 1; x += dx / l * .05 + hit.nx * .03; y += dy / l * .05 + hit.ny * .03; if (l < 1e-6) break; hit = facet(L, x, y, dx, dy); }
    const l = hypot$g(dx, dy) || 1; return { x: x + dx, y: y + dy, ux: dx / l, uy: dy / l, hits };
  }
  // The way of a ray of light: a list of points, from where it is born. `len`: how far it goes; after each crystal, at least MIRROR.tail more. The ground stops it, unless it goes `through`.
  function lightPath(w, x, y, a, len, through = false) {
    const L = w.lane, path = [[x, y]], hits = []; let u = cos$f(a), v = sin$j(a), rest = len; const free = most => { if (through) return most; let d = 4; while (d < most && !solidAt(w, x + u * d, y + v * d)) d += 8; return min$f(d, most); };
    if (inMirror(L, x, y)) { const o = bounce(w, x, y, u * 1e-3, v * 1e-3); if (o) { ({ x, y } = o); u = o.ux; v = o.uy; path[0] = [x, y]; path.push([x, y]); hits.push(...o.hits); rest = max$e(rest, data.MIRROR.tail); } }
    for (let i = 0; i <= data.MIRROR.most; i++) {
      const f = i < data.MIRROR.most ? facet(L, x, y, u * rest, v * rest) : null, most = f ? f.t * rest : rest, d = free(f ? max$e(0, most - .5) : most); if (!f || d < most - 8.5) { path.push([x + u * d, y + v * d]); break; }
      x += u * most; y += v * most; path.push([x, y]); hits.push({ m: f.m, x, y }); const k = 2 * (u * f.nx + v * f.ny); u -= k * f.nx; v -= k * f.ny; x += u * .05 + f.nx * .03; y += v * .05 + f.ny * .03; rest = max$e(rest - most, data.MIRROR.tail);
    } return { path, hits };
  }
  // How far it is from a point to a stretch of a ray.
  const offRay = ([x0, y0], [x1, y1], x, y) => { const u = x1 - x0, v = y1 - y0, k = max$e(0, min$f(1, ((x - x0) * u + (y - y0) * v) / (u * u + v * v || 1))); return hypot$g(x0 + u * k - x, y0 + v * k - y); };

  // Where each thing of data/mounts.js goes, when a side stage is built: on ground that is even enough, with room for it, or floating. What it does then is in lane-mounts.js. No drawing here.
  const K$4 = data.STRIP.k, { sin: sin$i, cos: cos$e, min: min$e, max: max$d, abs: abs$f, hypot: hypot$f } = Math, clamp$4 = (v, a, b) => max$d(a, min$e(b, v));
  // The edge of the ground at a point, and the narrowest that the way is near it.
  const edge$1 = (w, x, side) => { const L = w.lane, l = L.line[side > 0 ? 1 : 0], far = l[clamp$4(Math.floor((x - L.x0) / 5), 0, l.length - 1)]; return side > 0 ? L.top + data.LANE.half * 2 * TILE - far : L.top + far; };
  function limits(w, x, wide) { let a = -1e9, b = 1e9; for (let u = -wide * K$4; u <= wide * K$4; u += 5) { a = max$d(a, edge$1(w, x + u, -1)); b = min$e(b, edge$1(w, x + u, 1)); } return [a, b]; }
  // How the ground is under a foot: where it stands, how it is turned and how uneven it is.
  function footing(w, x, side, half) {
    // What is narrow, like an icicle or a thorn, does not hold a foot: it goes over it.
    const m = Math.ceil(half * K$4 / 5), raw = Array.from({ length: m * 2 + 13 }, (_, i) => edge$1(w, x + (i - m - 6) * 5, side) * side), near = (l, i, f) => f(...l.slice(max$d(0, i - 3), i + 4)), deep = raw.map((_, i) => near(raw, i, max$d)), line = deep.map((_, i) => near(deep, i, min$e)).slice(6, -6), n = line.length, us = line.map((_, i) => (i - m) * 5), mid = line.reduce((a, b) => a + b) / n, slope = clamp$4(us.reduce((q, u, i) => q + u * line[i], 0) / us.reduce((q, u) => q + u * u, 0), -0.3, .3), off = line.map((v, i) => v - mid - slope * us[i]);
    const l = w.lane.thin[side > 0 ? 1 : 0], thin = us.filter(u => l[Math.floor((x + u - w.lane.x0) / 5)]).length; return { y: (mid + max$d(...off) * .7) * side, tilt: Math.atan(slope), rough: max$d(...off) - min$e(...off) + abs$f(slope) * 50 + thin * 9 };
  }
  // The best place near `x` for something that stands on the floor (side 1), on the ceiling (-1) or on both (0), with at least `least` pixels of way. Null when there is none.
  function spot$1(w, x, side, half, room, least, look = 150) {
    let best = null; const sides = side ? [side] : [-1, 1]; for (let d = 0; d <= look; d += 8) for (const q of d ? [x + d, x - d] : [x]) {
      const feet = sides.map(s => footing(w, q, s, half)); if (feet.some((f, i) => f.rough > 34 || abs$f(f.y - edge$1(w, q, sides[i])) > 24)) continue; // nor where a crest would hide its foot
      const [a, b] = limits(w, q, room), gap = (b - a) / K$4; if (gap < least) continue; const cost = feet.reduce((n, f) => n + f.rough * 1.8, 0) + d * .2 + max$d(0, 465 - gap) * .12; if (!best || cost < best.cost) best = { cost, x: q, feet, up: a, down: b, gap };
    } return best;
  }
  function mountRig(w, kind, x, side, phase, i) {
    const m = data.MOUNT[kind], A = data.MOUNT.archive, cold = ['rod', 'cell', 'grip'].includes(kind), plant = kind === 'snap' || kind === 'thorn'; if (kind === 'orbit') { const [a, b] = limits(w, x, m.room), gap = (b - a) / K$4, r = min$e(m.r[0], gap * m.r[1]); return gap < 330 ? null : { kind, x, y: (a + b) / 2, side: 1, tilt: 0, d: min$e(1, gap / 468), r, wide: m.wide * min$e(1, gap / 468), tall: gap / 2 - r - m.edge, phase, i }; }
    const s = spot$1(w, x, side, m.foot, m.room || A.room, plant ? 330 : 300); if (!s) return null; const { gap, up, down } = s, { y, tilt } = s.feet[0], o = { kind, x: s.x, y, side, tilt, phase, i }, cap = (side > 0 ? y - up : down - y) / K$4;
    if (plant) { const P = data.MOUNT.plant; o.long = min$e(P.reach[0], cap * P.reach[1], cap - P.reach[2]); o.d = min$e(P.size[0], o.long * P.size[1]); return o.long < P.least ? null : o; }
    if (cold) { o.long = min$e(A.most, gap - min$e(A.free[1], gap * A.free[0]), gap * A.part); o.d = min$e(1, gap / A.whole, o.long / A.tall); return o.long < m.least ? null : o; }
    o.long = min$e(m.most, cap - min$e(gap * m.free[0], m.free[1]), m.part ? gap * m.part[0] + m.part[1] : 1e9); o.d = min$e(1, gap / m.whole, max$d(m.small[0], o.long / m.small[1])); return o.long < m.least ? null : o;
  }
  function mountPress(w, x, clap, phase) {
    const m = clap ? data.MOUNT.clap : data.MOUNT.mill, s = spot$1(w, x, 0, m.foot, m.room, m.least); if (!s) return null; const gap = min$e(m.gap[0], s.gap * m.gap[1]), d = min$e(1, s.gap / 468), [a, b] = s.feet; return { x: s.x, y: (a.y + b.y) / 2, up: a.y, down: b.y, phase, half: m.half * d * K$4, gap: gap * K$4, swing: clap ? m.slide * d * K$4 : max$d(0, min$e(m.swing[0], gap * m.swing[1], gap - m.swing[2])) * K$4, clap, mount: { d, feet: s.feet } };
  }
  function mountBeam(w, x, more) { const m = data.MOUNT.beam, s = spot$1(w, x, 0, m.foot, m.room, 300); if (!s) return null; const d = min$e(1, s.gap / m.whole), [a, b] = s.feet, lip = m.lip * d * K$4; return { x: s.x, y0: a.y + lip, y1: b.y - lip, ...more, mount: { d, feet: s.feet, lens: min$e(m.lens[0] * d, s.gap * m.lens[1]) } }; }
  function mountComb(w, x, art, phase) {
    const m = data.MOUNT.comb, piece = art === '11' ? 'espina' : 'mandibula', P = data.SHAPES[`${art}/${piece}`], [a, b] = limits(w, x, 216), gap = (b - a) / K$4, g0 = min$e(1, gap / 440), free = min$e(gap * m.free[0], m.free[1]) * K$4, out = []; if (gap < 330) return null;
    for (let j = 0; j < 3; j++) for (const side of [-1, 1]) { const at = x + ((j - 1) * m.gap + m.off * side) * g0 * K$4, s = footing(w, at, side, 34); if (s.rough > 60) return null; const edge_ = (a + b) / 2 + side * free / 2, far = min$e(m.most, (s.y - edge_) * side / K$4), d = min$e(g0, max$d(.32, far / 190)), high = (far - m.lip * d) * K$4; if (far < 90) return null; const lean = (j + (side > 0 ? 1 : 0)) % 2 ? -1 : 1; out.push({ art: `${art}/${piece}`, piece, x: at, y: s.y - side * m.lip * d * K$4, side, high, wide: high * P.w / P.h, lean, phase: phase + j * m.lag + (side > 0 ? .5 : 0), foot: { y: s.y, tilt: s.tilt, d } }); }
    return out;
  }
  // A piece of the hull that floats near the floor or the ceiling.
  function mountWreck(w, x, side, i, art) { const m = data.MOUNT.wreck, piece = i % 2 ? 'fragmento' : 'esquirla', P = data.SHAPES[`${art}/${piece}`], [a, b] = limits(w, x, 175), gap = (b - a) / K$4; if (gap < 400) return null; const wide = min$e(m.most, gap * m.share * P.w / P.h, P.w) * K$4, high = wide * P.h / P.w, far = min$e(m.edge[0], gap * m.edge[1]) * K$4; return { art: piece, x, y: side > 0 ? b - far - high / 2 : a + far + high / 2, wide, high, flip: i % 4 > 1, bits: shapeOf(`${art}/${piece}`), float: true }; }
  // ── The walls ── Blocks of several tiles that fall whole (lane.js, chip).
  function block(w, tiles, hp, more) { const o = { ...more, tiles, hp, most: hp }; for (const i of tiles) w.tileOf.set(i, o); w.blocks.push(o); return o; }
  const raise$1 = (w, o) => { for (const i of o.tiles) { w.tiles[i] = CRACKED; w.hp.set(i, o.hp); } o.up = true; };
  function wallOf$1(w, x, i, r) {
    const m = data.MOUNT.block, n = m.tiles, cols = i % 2 ? 3 : 2, first = Math.floor(x / TILE) - Math.floor(cols * n / 2), y0 = MID - data.LANE.half; w.growths.push(x); for (let j = 0; j * n < data.LANE.half * 2; j++) for (let c = 0; c < cols; c++) {
      if (cols > 2 && c === 2 * (i >> 1 & 1) && r() < m.gaps) continue; const tiles = []; let free = 0; for (let a = 0; a < n; a++) for (let b = 0; b < n && j * n + b < data.LANE.half * 2; b++) { const tx = first + c * n + a, ty = y0 + j * n + b; tiles.push(ty * MAP_W + tx); if (!solidAt(w, (tx + .5) * TILE, (ty + .5) * TILE)) free++; } if (!free) continue;
      const k = j * cols + c; raise$1(w, block(w, tiles, data.GROWTH.hp * m.hold, { x: (first + (c + .5) * n) * TILE, y: (y0 + (j + .5) * n) * TILE, size: n * TILE, k, col: c, seed: r() * 100, look: 'block' }));
    }
  }
  // A bramble: from the floor to the ceiling, one stretch on another, with the branches that the author grew for his (data/brambles.js). It is not there until it is seen.
  function vineOf(w, x, i, r) {
    const m = data.MOUNT.vine, s = spot$1(w, x, 1, m.foot, 90, 300, 60); if (!s) return null; const foot = s.feet[0], up = edge$1(w, s.x, -1), tall = (foot.y - up) / K$4; let n = 3; while (n < 6 && tall / (n + .1) > m.steps[n]) n++; const d = tall / (n + .1), base = foot.y - .215 * d * K$4, out = { x: s.x, y: foot.y, tilt: foot.tilt, base, d, n, from: null, blocks: [], i, first: 0 };
    let prev = [s.x, base]; const wave = r() * 6.28, bend = 1.1 + .77 * r(), hp = data.GROWTH.hp * m.hold; for (let k = 0; k < n; k++) {
      const last = k === n - 1, end = [s.x + sin$i(bend * k + wave) * m.sway * d * K$4 * (last ? .5 : 1), base - d * (k + 1) * K$4], gap = prev[1] - end[1], a = Math.atan2(end[0] - prev[0], gap), pic = last ? 'garfio' : (k + i) % 2 ? 'zarza1' : 'zarza0', high = hypot$f(end[0] - prev[0], gap) / K$4 * (last ? m.tip : m.over), flip = r() < .5 ? -1 : 1, [cx, cy] = { zarza0: [.493, .46], zarza1: [.49, .45], garfio: [.59, .437] }[pic], mid = [(prev[0] + end[0]) / 2, (prev[1] + end[1]) / 2], q = flip * (cx - .5) * high * K$4, z = (cy - .5) * high * K$4, sap = [mid[0] + q * cos$e(a) - z * sin$i(a), mid[1] + q * sin$i(a) + z * cos$e(a)];
      const tiles = []; for (let ty = Math.floor(end[1] / TILE); ty < Math.floor(prev[1] / TILE) || !k && ty * TILE < foot.y; ty++) { if (last && !tiles.length) while (ty * TILE > up - 8) ty--; const f = clamp$4((prev[1] - (ty + .5) * TILE) / gap, 0, 1), c = Math.floor((prev[0] + (end[0] - prev[0]) * f) / TILE + .5) - 1; for (let e = 0; e < 2; e++) tiles.push(ty * MAP_W + c + e); }
      const o = { ...{ look: 'vine', wall: out, k, pic, from: prev, end, a, high, flip, x: mid[0], y: mid[1], sap, size: d * K$4, branches: [] }, tiles, hp, most: hp }; for (const t of tiles) w.tileOf.set(t, o); w.blocks.push(o); out.blocks.push(o); prev = end;
      const all = data.BRAMBLES[last ? 'tip' : 'stem'], set = all[Math.floor(r() * all.length)], turn = r() < .5 ? -1 : 1, kept = []; for (const [at, parent, bx, by, ang, long, f, t0, t1] of set) { if (parent >= 0 && kept[parent] == null) { kept.push(null); continue; } const x0 = sap[0] + bx * turn * d * K$4, y0 = sap[1] + by * d * K$4, A = ang * turn, L = long * d * K$4, x1 = x0 + sin$i(A) * L, y1 = y0 - cos$e(A) * L; if ([.5, 1].some(u => solidAt(w, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - 3) || solidAt(w, x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + 3))) { kept.push(null); continue; } kept.push(o.branches.length); o.branches.push({ pic: 'rama' + at, up: parent < 0 ? -1 : kept[parent], x: x0, y: y0, x1, y1, a: A, long: long * d, flip: f * turn, t0: k + t0, t1: k + t1 }); }
    }
    return out;
  }

  // The way of the Slipstream, after the last region of the map: the author's modules of floor and ceiling, all of the same place.
  // What is solid follows the drawing (data/lane-masks.js). No drawing here.
  const read = {}, span$2 = () => ({ X0: LANE_X * TILE, CY: MID * TILE, HALF: data.LANE.half * TILE }); // world.js and this file need each other: nothing of it is used while loading
  const unpack$2 = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
  const masksOf = art => read[art] ||= { top: data.MASKS[art].top.map(unpack$2), bottom: data.MASKS[art].bottom.map(unpack$2) };
  // Which place comes each time: all of them before one repeats, in an order that depends on the run.
  const themeFor = (seed, nth) => data.THEMES[shuffle(data.THEMES.map((_, i) => i), rng(seed * 31 + 5))[nth % data.THEMES.length]];
  const drifts$1 = kinds => kinds.filter(k => data.STAGES[k]?.lane).length;
  // How far a module comes out, at each of its 40 columns.
  const HIGH = 42, WIDE$1 = 40, bit = (m, u, v) => m[(v * WIDE$1 + u) >> 3] >> (7 - ((v * WIDE$1 + u) & 7)) & 1;
  const reach$2 = (art, side, n) => read[art + side + n] ||= Array.from({ length: WIDE$1 }, (_, u) => { const m = masksOf(art)[side][n]; let far = 0; for (let v = 0; v < HIGH; v++) if (bit(m, u, v)) far = Math.max(far, side === 'top' ? v + 1 : HIGH - v); return far * data.MODULE.cell; });
  function buildLane(w, region, seed = 1) {
    const { X0, CY, HALF } = span$2();
    const theme = w.theme ? [...data.THEMES, data.DEEP].find(t => t.id === w.theme) : themeFor(seed, drifts$1(w.kinds.slice(0, region))), art = theme.art, r = rng(seed * 977 + region * 13 + 1), city = theme.open ? avenue(seed + region * 7) : null, whole = theme.flesh ? gullet$1(theme, seed + region * 7) : theme.zenith ? zenith(seed + region * 7) : theme.glass ? glass(theme, seed + region * 7) : theme.strip ? strip(art, seed + region * 7, Math.ceil(data.LANE.length * TILE / data.stepOf(art) / data.STRIP.k / data.STRIP.wall)) : null, first = city?.gate || 0, cols = [], pick = n => Math.floor(r() * n); let has = { ...data.MACHINES, ...theme.has };
    // Floor and ceiling go each on its own, and the room between them is always enough. The first ones and the hall of the boss are low.
    const total = Math.ceil(data.LANE.length * TILE / data.MODULE.step), hall = Math.floor((data.LANE.stop * TILE - 480) / data.MODULE.wide), last = Math.floor((data.LANE.stop * TILE - 480) / data.MODULE.step), room = (a, b) => { const p = reach$2(art, 'top', a), q = reach$2(art, 'bottom', b); return 2 * HALF - Math.max(...p.map((v, i) => v + Math.max(...q.slice(Math.max(0, i - 4), i + 5)))); };
    const low = side => whole ? [] : [...Array(12).keys()].filter(n => Math.max(...reach$2(art, side, n)) <= data.MODULE.quiet * data.MODULE.cell / 5), calm = [low('top'), low('bottom')];
    for (let i = 0; i < total; i++) { if (i < first || whole) { cols.push({ top: -1, bottom: -1 }); continue; } const quiet = i < first + 5 || i >= last, old = cols.slice(-3); let c; for (let k = 0; k < 60; k++) { c = quiet ? { top: calm[0][pick(calm[0].length)], bottom: calm[1][pick(calm[1].length)] } : { top: pick(12), bottom: pick(12) }; if ((quiet && !city || !old.some(o => o.top === c.top || o.bottom === c.bottom)) && room(c.top, c.bottom) >= data.MODULE.room) break; } cols.push(c); }
    if (city) cols[first].bottom = -1; // the stairs go down over it
    w.lane = { theme, x0: X0, cols, ...whole ? { tops: [], bottoms: [], line: whole.line, rows: whole.rows, parts: whole.parts, thin: whole.thin, tight: whole.tight, items: whole.items, deep: whole.deep, hung: whole.hung, heart: whole.heart, zones: whole.zones, open: whole.open } : { tops: masksOf(art).top, bottoms: masksOf(art).bottom }, wide: total, high: HALF * 2 / 5, seed: seed + region * 7, top: CY - HALF, isles: (whole?.isles || []).map(o => ({ ...o, x: o.x + X0, y: o.y + CY - HALF })), city, street: city?.street }; if (whole?.mirrors) setMirrors(w.lane, whole.mirrors, X0, CY - HALF);
    for (let y = 0; y < MAP_H; y++) for (let x = 0; x < data.LANE.length; x++) { const i = y * MAP_W + LANE_X + x; w.tiles[i] = Math.abs(y + .5 - MID) > data.LANE.half ? SOLID : EMPTY; w.back[i] = 0; w.hp.delete(i); }
    Object.assign(w, { columns: [], tongues: [], jaws: [], growths: [], machines: [], presses: [], gates: [], cores: [], heat: [], claws: [], magnets: [], jets: [], wheels: [], bales: new Map(), currents: null, blocks: [], tileOf: new Map(), vines: [], mounts: [], trains: whole && has.trains ? layTrains(whole, has.trains, X0, CY - HALF, seed + region * 7) : [] }); const mix = ([a, b]) => a + (b - a) * r(), [before, after] = data.LANE.mid.keep, used = data.LANE.mid.from.map(at => [X0 + at * TILE + (after - before) / 2, (before + after) / 2]), fights = data.LANE.mid.from.length; for (const o of w.lane.isles) used.push([o.x, o.wide / 2 + 40]); let from = X0 + 620, to = X0 + hall * data.MODULE.wide - 200, open = false;
    // `n` places along the way, none of them on another, where there is room between the floor and the ceiling. What looks for its own spot nearby gives it back, or false.
    const put = (n, wide, make, least = 230) => { for (let i = 0; i < n; i++) for (let k = 0; k < 120; k++) { const x = from + (k < 15 ? (i + .1 + r() * .8) / n : r()) * (to - from), up = ground$1(w, x, -1), down = ground$1(w, x, 1); if (down - up < least || used.some(([q, d]) => Math.abs(q - x) < d + wide)) continue; const o = make(x, up, down, i); if (o === false) continue; used.push([o?.x ?? x, wide]); break; } };
    // The icicles that shut the way go first: there, the ceiling and the floor are a pair of modules between which one fits. Where they are a drawing, they go in its narrow stretches (`tight`), or wherever it is narrow enough.
    const skin = data.ICICLE.skins[w.lane.theme.art]; w.icicles = []; for (let i = 0, n = has.icicles ? data.ICICLE.walls[skin] : 0; i < n; i++) { if (whole) { const neck = whole.tight[i]; for (let k = 0; k < 160; k++) { const o = hangIce(w, k < 60 && neck ? X0 + neck + (r() - .5) * 200 : from + r() * (to - from), 1, (i + k + seed) % 3, true); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 100)) continue; used.push([o.x, 100]); w.icicles.push({ ...o, shut: true }); w.machines.push({ role: 'icicle', ...o, up: o.y, down: o.y, flip: 1, near: 0, stay: true, shut: true }); break; } continue; }
      const c = Math.floor((from + (i + .25 + r() * .5) * (to - from) / n - X0) / data.MODULE.step), was = cols[c], x = X0 + (c + .5) * data.MODULE.step; let o = null; for (let k = 0; k < 60 && !o; k++) { const q = { top: pick(12), bottom: pick(12) }; if (room(q.top, q.bottom) < data.MODULE.room) continue; cols[c] = q; o = hangIce(w, x, 1, (i + k + seed) % 3, true); }
      if (!o) { cols[c] = was; continue; } used.push([o.x, 100]); w.icicles.push({ ...o, shut: true }); w.machines.push({ role: 'icicle', ...o, up: o.y, down: o.y, flip: 1, near: 0, stay: true, shut: true }); }
    // The mouths, over three pairs of modules on which every tooth has its place.
    w.teeth = []; const bite = (row, x, i) => { used.push([x, 270]); for (const o of row) { o.trap = (i + seed) % 2 === 0; o.mouth = i; w.teeth.push(o); w.machines.push({ role: 'tooth', ...o, x0: o.x, up: null, down: null }); } };
    // Where the way is one drawing, each mouth looks for a stretch on which all of them have their place, from the middle of its part of the way; a shorter one, where there is none.
    if (whole) for (let i = 0, part = (to - from) / Math.max(1, has.teeth); i < has.teeth; i++) { const x0 = whole.mouths ? X0 + (whole.mouths[i] ?? whole.mouths.at(-1)) : from + (i + .3 + r() * .4) * part; seek: for (const n of [data.TOOTH.n, ...data.TOOTH.few]) for (let d = 0; d <= to - from; d += 16) { const x = [x0 + d, x0 - d].find(x => x > from + 250 && x < to - 250 && !used.some(([q, n], k) => Math.abs(q - x) < n + (k < fights ? 225 : 270)) && mouth$2(w, x, i, n)); if (x == null) continue; bite(mouth$2(w, x, i, n), x, i); break seek; } }
    else for (let i = 0; i < has.teeth; i++) { const c = Math.floor((from + (i + .3 + r() * .4) * (to - from) / has.teeth - X0) / data.MODULE.step), was = cols.slice(c, c + 3); let row = null; for (let k = 0; k < 400 && !row; k++) { for (let q = 0; q < 3; q++) do cols[c + q] = { top: pick(12), bottom: pick(12) }; while (room(cols[c + q].top, cols[c + q].bottom) < data.MODULE.room); row = mouth$2(w, X0 + (c + 1.5) * data.MODULE.step, i); }
      if (!row) { cols.splice(c, 3, ...was); continue; } bite(row, X0 + (c + 1.5) * data.MODULE.step, i); }
    // The way in the open air comes first, and then what is under a roof.
    w.stalks = []; for (const leg of city ? [[{ ...data.MACHINES, ...theme.open }, X0 + 620, X0 + first * data.MODULE.step - 420, true], [has, X0 + (first + 1) * data.MODULE.step + 60, to, false]] : [[has, from, to, false]]) { [has, from, to, open] = leg;
    if (open) put(has.isles, 150, (x, up, down, i) => monument(w, art, x, up, down, data.MONUMENT.pieces[(i + seed) % data.MONUMENT.pieces.length], mix(data.MONUMENT.wide), r() < .5));
    else put(has.isles, 150, (x, up, down, i) => { const piece = 'prop' + (i + pick(2)) % 3, art3 = `${art}/${piece}`, S = data.SHAPES[art3], wide = Math.min(105 + r() * 21, S.w * data.MODULE.scale), high = wide * S.h / S.w, flip = r() < .5, at = rooted(w, art3, x, 1, wide, high, flip, 90); if (at.y - high - up < 150) return; w.lane.isles.push({ art: piece, x: at.x, y: at.y - high / 2, wide, high, flip, bits: shapeOf(art3) }); }, 260);
    // Blocks of 2 × 2 tiles, from the floor to the ceiling.
    if (theme.bales) put(has.walls, 120, x => bales(w, x)); else put(has.walls, 120, x => { const thick = Math.round(mix(data.GROWTH.thick)), bx = Math.floor(x / TILE / 2) * 2; w.growths.push(x); for (let y = MID - data.LANE.half; y < MID + data.LANE.half; y += 2) for (let q = 0; q < thick; q++) { const tx = bx + (q + (Math.sin(y * .5 + seed) > .3 ? 1 : 0)) * 2; if ([0, 1, 2, 3].some(k => !solidAt(w, (tx + (k & 1) + .5) * TILE, (y + (k >> 1) + .5) * TILE))) for (let k = 0; k < 4; k++) { const at = (y + (k >> 1)) * MAP_W + tx + (k & 1); w.tiles[at] = CRACKED; w.hp.set(at, data.GROWTH.hp); } } });
    put(theme.tusk.length ? has.jaws : 0, 190, (x, up, down, n) => { for (let i = 0; i < data.JAWS.rows; i++) for (const side of [-1, 1]) { const at = x + (i - (data.JAWS.rows - 1) / 2) * data.JAWS.gap + side * 14, a = ground$1(w, at, -1), b = ground$1(w, at, 1); if (b - a > 200) w.jaws.push(tusk(w, theme, at, side, a, b, { phase: n * .3 + i * .16 + (side > 0 ? 0 : .5) }, i)); } });
    for (let i = 0, step = (to - from) / Math.max(1, has.stalks); i < has.stalks; i++) for (let k = 0, size = data.STALK.turn[(i + seed) % data.STALK.turn.length]; k < 40; k++) { const o = plant$1(w, from + (k > 11 ? r() * has.stalks : i + .1 + r() * .8) * step, (i + (k > 11 ? 1 : 0)) % 2 ? -1 : 1, size, (i >> 1) % 2 === 1 && k < 18); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 60)) continue; used.push([o.x, 60]); w.stalks.push(o); w.machines.push({ role: 'stalk', ...o, up: o.y, down: o.y, phase: r() * 5 }); break; }
    const bag = []; for (let i = 0, step = (to - from) / Math.max(1, has.icicles), fate; i < has.icicles; i++) { if (!bag.length) bag.push(...data.ICICLE.fates); fate = bag.splice(pick(bag.length), 1)[0]; for (let k = 0; k < 24; k++) { const o = hangIce(w, from + (i + .1 + r() * .8) * step, data.ICICLE.share[(i + (k >> 3)) % data.ICICLE.share.length], (i + seed) % 3); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 45)) continue; used.push([o.x, 45]); w.icicles.push(o); w.machines.push({ role: 'icicle', ...o, up: o.y, down: o.y, flip: r() < .5 ? -1 : 1, near: mix(data.ICICLE.near), fate, stay: fate === 'stay' }); break; } }
    put(has.claws, 165, (x, up, down, i) => { const o = mountClaw(w, x, i % 2 ? 1 : -1, r() * 6); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 120)) return false; w.claws.push(o); return o; }, 270);
    put(has.magnets, 100, x => { const o = mountMagnet(w, x, r() * 6); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 70)) return false; w.magnets.push(o); return o; }, 270);
    // The nozzles of the forge light up one after another; the saws of the ice stand on the floor.
    put(has.jets, 85, (x, up, down, i) => { const o = mountJet(w, x, (i + (i >> 2)) % 2 ? -1 : 1, i * data.JET.lag); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 45)) return false; w.jets.push(o); return o; });
    put(has.wheels, 95, (x, up, down, i) => { const o = mountSaw(w, x, i); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 45)) return false; w.wheels.push(o); return o; });
    // Those of the last four stages of the author. The walls go first: the rest keeps off them.
    const clear = (o, wide) => !o || used.some(([q, d]) => Math.abs(q - o.x) < d + wide); put(has.blocks, 110, (x, up, down, i) => wallOf$1(w, x, i, r)); put(has.vines, 120, (x, up, down, i) => { const o = vineOf(w, x, i, r); if (!o) return false; w.vines.push(o); w.growths.push(o.x); return o; });
    put(has.wrecks, 105, (x, up, down, i) => { const o = mountWreck(w, x, i % 2 ? -1 : 1, i, art); if (!o) return false; w.lane.isles.push(o); return o; });
    for (const [n, kind, wide] of [[has.arms, 'arm', 100], [has.morays, 'moray', 100], [has.grips, 'grip', 85], [has.snaps, 'snap', 85], [has.thorns, 'thorn', 85], [has.rams, art === '10' ? 'cell' : 'ram', 75], [has.rods, 'rod', 80], [has.stars, 'star', 80], [has.orbits, 'orbit', 85]]) put(n, wide, (x, up, down, i) => { const o = mountRig(w, kind, x, (i + (i >> 2) + seed) % 2 ? -1 : 1, r() * 6, i); if (clear(o, wide - 25)) return false; w.mounts.push(o); w.machines.push({ role: kind, x: o.x, y: o.y, mount: o }); return o; });
    for (const [n, clap] of [[has.mills, false], [has.claps, true]]) put(n, 85, (x, up, down, i) => { const o = mountPress(w, x, clap, i * 1.7 + r() * 3); if (clear(o, 60) || (clap && o.down - o.up < 260)) return false; w.presses.push(o); return o; });
    put(has.combs, 135, (x, up, down, i) => { const all = mountComb(w, x, art, i * .3); if (!all) return false; w.jaws.push(...all); });
    if (w.mounts.length) { put(has.beams, 65, (x, y0, y1, i) => { const o = mountBeam(w, x, { region, phase: (seed * .37 + i * .29) % 1 }); if (clear(o, 45)) return false; w.traps.push(o); return o; }); has = { ...has, beams: 0 }; }
    put(has.presses, 90, (x, up, down, i) => w.presses.push({ x, y: (up + down) / 2, up, down, phase: i * 1.7 + r() * 3 }));
    put(has.beams, 60, (x, y0, y1, i) => { if (theme.zenith && (hollow(w, x, -1) || hollow(w, x, 1))) return false; w.traps.push({ x, y0, y1, region, phase: (seed * .37 + i * .29) % 1 }); return { x }; });
    put(has.columns, 170, (x, up, down, n) => { const way = r() < .5 ? 1 : -1; for (let i = -1; i <= 1; i++) { const q = x + i * data.COLUMN.gap, side = !open && (i + n) % 2 ? -1 : 1, a = surface(w, q, -1), b = surface(w, q, 1); if (b - a < 190) continue; w.columns.push({ x: q, side, y: side > 0 ? b : a, high: Math.min((b - a) * mix(data.COLUMN.share), b - a - data.COLUMN.free), phase: (n * .37 + (i * way + 1) * .3) % 1 }); } });
    put(has.tongues, 150, (x, up, down, i) => { const side = i % 2 ? -1 : 1; w.tongues.push({ x, side, span: mix(data.TONGUE.span), high: (down - up) * mix(data.TONGUE.high), y: (side > 0 ? down : up) + side * 8, dir: r() < .65 ? -1 : 1, phase: r() }); });
    put(has.saws, 90, (x, up, down) => w.machines.push({ role: 'saw', x, up, down, phase: r() * 6 }));
    put(has.pistons, 80, (x, up, down, i) => w.machines.push({ role: 'piston', x, up, down, side: !open && i % 2 ? -1 : 1, phase: r() * 4 }));
    put(has.serpents, 140, (x, up, down, i) => w.machines.push({ role: 'serpent', x, up, down, side: open || i % 2 ? 1 : -1, phase: r() * 5 }));
    put(has.gates, 70, (x, up, down) => w.gates.push({ x, y: (up + down) / 2 }), 200); put(has.cores, 34, (x, up, down) => w.cores.push({ x, y: up + (down - up) * (.3 + r() * .4) }), 150);
    }
    // The edges that burn: only where the ground is not steep.
    if (has.heat) { const flat = []; for (let i = 4; i < hall - 2; i++) for (const side of [-1, 1]) { const line = Array.from({ length: 21 }, (_, k) => ground$1(w, X0 + i * data.MODULE.wide + k * 10 - (k === 20 ? 1 : 0), side)); if (Math.max(...line) - Math.min(...line) < 75) flat.push([i, side]); } while (flat.length && w.heat.length < has.heat) w.heat.push(...flat.splice(pick(flat.length), 1)); }
    w.posts = w.machines.filter(m => m.role === 'saw' || m.role === 'piston' || m.role === 'tooth').map(m => m.x).concat(w.jets.map(o => o.x), w.wheels.map(o => o.x), w.mounts.map(o => o.x), w.vines.map(o => o.x), w.presses.filter(o => o.mount).map(o => o.x), w.jaws.filter(o => o.foot).map(o => o.x)); w.machines.sort((a, b) => a.x - b.x); w.machines.filter(m => m.role === 'stalk').forEach((m, i) => { const all = data.STALK.habits[theme.art]; m.habit = all[(i + (i >> 1)) % all.length]; }); if (!theme.deep) lull(w, rng(seed * 3301 + region * 7 + 5)); w.decor[region] = []; w.version++;
  }
  // Whether there is no ceiling round a place, only the sky: nothing can hang from it.
  const openAt = (w, x) => !!w.lane.open?.(x - w.lane.x0);
  // A piece of the temple that stands on the avenue: only where the ground is even under the whole of its base, and as high as the room over it allows.
  function monument(w, art, x, up, down, n, wide, flip) {
    const piece = 'prop' + n, name = `${art}/${piece}`, S = data.SHAPES[name], high = Math.min(wide * S.h / S.w, down - up - data.MONUMENT.free); wide = high * S.w / S.h; if ([-1, -0.5, .5, 1].some(q => Math.abs(ground$1(w, x + q * (wide / 2 + 14), 1) - down) > 4)) return false;
    w.lane.isles.push({ art: piece, x, y: down + 7 - high / 2, wide, high, flip, bits: shapeOf(name) });
  }
  // A wall of bales of scrap, one on another from the floor to the ceiling. Each one takes two blocks, that fall together: `w.bales` says which is its first one.
  function bales(w, x) { const bx = Math.floor(x / TILE / 2) * 2; w.growths.push(x); for (let y = MID - data.LANE.half; y < MID + data.LANE.half; y += 2) { const from = bx, all = [bx, bx + 2]; if (all.every(tx => [0, 1, 2, 3].every(k => solidAt(w, (tx + (k & 1) + .5) * TILE, (y + (k >> 1) + .5) * TILE)))) continue; for (const tx of all) { const at = y * MAP_W + tx; for (let k = 0; k < 4; k++) { const i = at + (k >> 1) * MAP_W + (k & 1); w.tiles[i] = CRACKED; w.hp.set(i, data.GROWTH.hp * 1.5); } w.bales.set(at, y * MAP_W + from); } } }
  // Where the avenue is at a point of the way, or null under a roof.
  const streetAt = (w, x) => { const L = w.lane, y = L.city && L.street[Math.floor((x - LANE_X * TILE) / 5)]; return y ? L.top + y : null; };
  // Which tentacles do nothing: only among the loose ones. Where there are several together, all of them act. Its dice are its own, so that nothing else moves.
  function lull(w, r) {
    const W = data.SNARE.wake, all = w.machines.filter(m => m.role === 'stalk'), groups = []; for (const m of all) { const last = groups.at(-1)?.at(-1); if (last && m.x - last.x < W.near) groups.at(-1).push(m); else groups.push([m]); }
    const loose = groups.filter(q => q.length < W.many).flat(), bag = shuffle(loose.map((_, i) => i < Math.round(loose.length * W.share)), r); loose.forEach((m, i) => { m.calm = !bag[i]; });
  }
  // The surface of the floor (side 1) or of the ceiling (-1) at a point, whatever floats between them.
  function ground$1(w, x, side) { const { CY, HALF } = span$2(); let y = CY + side * (HALF - 3); while (Math.abs(y - CY) < HALF && solidAt(w, x, y)) { y -= side * 4; if (y * side < CY * side) break; } return y; }
  // The same where there are crystals, without them: what goes along the sand, or stands on it.
  const sand = (w, x, side) => { const L = w.lane, out = L.line[side > 0 ? 1 : 0][Math.floor((x - L.x0) / 5)] || 0; return side > 0 ? L.top + L.high * 5 - out : L.top + out; };
  // What comes out of the floor or of the ceiling: a drawing of the place, as high as `share` of the way.
  const WIDEST = 165; // so that there is always a way round it. And no piece is drawn larger than it is.
  const tusk = (w, theme, x, side, up, down, more, n = 0, share = data.JAWS.high) => { const piece = theme.tusk[n % theme.tusk.length], art = `${theme.art}/${piece}`, S = data.SHAPES[art], high = Math.min((down - up) * share, WIDEST * S.h / S.w, S.h * data.MODULE.scale), wide = high * S.w / S.h, lean = n % 2 ? 1 : -1; return { art, piece, side, high, wide, lean, ...rooted(w, art, x, side, wide, high, lean < 0), ...more }; };
  // How the lower end of a drawing is cut: for each of its 48 columns that reach down there, how far from its base it ends, in parts of its height.
  const cutOf = art => read['c' + art] ||= (() => { const b = shapeOf(art), out = []; for (let u = 0; u < 48; u++) for (let v = 47; v > 47 - 48 * .22; v--) if (b[v * 6 + (u >> 3)] >> (7 - (u & 7)) & 1) { out.push([(u + .5) / 48 - .5, (47 - v) / 48]); break; } return out; })();
  // Where a piece has its foot, near `x`: inside the floor (side 1) or the ceiling, along its whole width, so that its cut is never seen. The place where it has to sink least.
  const BURIED = 7;
  function rooted(w, art, x, side, wide, high, flip, most = 36) {
    const cut = cutOf(art), foot = x => { let y = -Infinity; for (const [u, up] of cut) y = Math.max(y, ground$1(w, x + (flip ? -u : u) * wide, side) * side + up * high + BURIED); return y; }; let best = null;
    for (let d = 0; d <= most; d += 12) for (const q of d ? [x + d, x - d] : [x]) { const y = foot(q), sunk = y - surface(w, q, side) * side + d * .15; if (!best || sunk < best.sunk) best = { sunk, x: q, y: y * side }; } return { x: best.x, y: best.y, sunk: best.sunk };
  }
  const shapeOf = art => read['s' + art] ||= unpack$2(data.SHAPES[art].bits);
  // What is seen of the floor or of the ceiling from the open: over an arch, its top, and not what is under it.
  function surface(w, x, side) { const { CY, HALF } = span$2(); let y = CY; while (Math.abs(y - CY) < HALF - 3 && !solidAt(w, x, y)) y += side * 4; return y; }
  // Where something stands, near `x`: the flattest top, be it ground, an arch or a loose rock, with thick ground under the whole of its base (`half`: half its width), so that it neither floats, sinks nor hangs over an edge.
  // `y`: its middle. `tilt`: how the ground is turned there, up to STEEP, for its base to follow it. Never on a wall of blocks.
  const STEEP = .35; const UNDER = [6, 18, 30];
  function seat$2(w, x, side, back = 220, on = 220, half = 32) {
    const us = Array.from({ length: 13 }, (_, i) => (i - 6) / 6 * half * 1.15); let best = null; for (let d = 0; d <= Math.max(back, on); d += 10) for (const q of d ? [x + d, x - d] : [x]) {
      if (q > x + on || q < x - back) continue; const line = us.map(u => surface(w, q + u, side) * side), mid = line.reduce((a, b) => a + b) / 13, fit = us.reduce((n, u, i) => n + u * line[i], 0) / us.reduce((n, u) => n + u * u, 0), slope = clampTo(fit, Math.tan(STEEP)), off = line.map((v, i) => v - mid - slope * us[i]), low = mid + Math.max(...off), high = Math.min(...line);
      let bare = 0; for (const u of us) for (const v of UNDER) if (!solidAt(w, q + u, (low + slope * u + v) * side) || w.lane?.thin && hollow(w, q + u, side)) bare++;
      const deep = Math.max(...off) - Math.min(...off), rough = deep + Math.max(0, deep - 20) * 2 + bare / 39 * 260 + Math.abs(slope) * 30 + d * .04 + (high < (MID * TILE) * side + 50 ? 999 : 0) + (w.stalks?.some(o => o.side === side && Math.abs(o.x - q) < 330 * o.k + half) || side < 0 && w.icicles?.some(o => Math.abs(o.x - q) < 100 * o.k + half) || w.posts?.some(o => Math.abs(o - q) < half + 24) || w.claws?.some(o => o.side === side && Math.abs(o.x - q) < half + 46) || side < 0 && w.magnets?.some(o => Math.abs(o.x - q) < half + 50) ? 60 : 0) + (w.guests?.some(o => o.side === side && Math.abs(o.x - q) < half + 45) ? 60 : 0) + (w.lane?.mirrors?.some(m => q > m.x0 - half && q < m.x1 + half) ? 400 : 0); if (!best || rough < best.rough) best = { rough, x: q, y: low * side, tilt: Math.atan(slope) }; } return best;
  }
  const hollow = (w, x, side) => !!w.lane?.thin?.[side > 0 ? 1 : 0][Math.floor((x - w.lane.x0) / 5)]; // where a stage that is one drawing has nothing behind its edge
  const clampTo = (v, m) => Math.max(-m, Math.min(m, v));
  // An icicle (lane-ice.js) near `x`. It comes out from behind the rock, that hides its upper end (ICICLE.bury), and its tip is as far down as `share` of the room says. `out`: where it begins to be seen. Null when there is no place.
  // With `shut`, it comes down to the ground, where it is narrow, and closes the way.
  function hangIce(w, x, share, shape, shut) {
    let best = null; const skin = data.ICICLE.skins[w.lane.theme.art], long = data.HANG[skin]['body' + shape].long, [least, top] = shut ? [data.ICICLE.k[0], data.ICICLE.wide] : data.ICICLE.k, seen = 1 - data.ICICLE.bury; for (let d = 0; d <= (shut ? 60 : 200); d += 10) for (const q of d ? [x + d, x - d] : [x]) {
      if (w.lane.isles.some(o => Math.abs(o.x - q) < o.wide / 2 + 20)) continue; const floor = Math.min(...(shut ? [-6, 0, 6] : [-24, -12, 0, 12, 24]).map(u => surface(w, q + u, 1))), room = floor - surface(w, q, -1); let k = Math.min(top, Math.max(least, (shut ? room - data.ICICLE.shut : room * share) / long / seen));
      let us, line, out; const rock = () => { us = Array.from({ length: 13 }, (_, i) => (i - 6) / 6 * 80 * k); line = us.map(u => surface(w, q + u, -1)); out = Math.min(...line); }; rock(); if (shut) { k = (floor - out - data.ICICLE.shut) / long / seen; rock(); } if (w.lane.thin && us.filter(u => hollow(w, q + u, -1)).length > 1) continue; if (k < least || k > top || !shut && out + long * k * seen > floor - data.ICICLE.free) continue;
      const y = out - long * k * data.ICICLE.bury; let bare = 0, all = 0; for (const [i, u] of us.entries()) for (let v = y; v < line[i] - 4; v += 5) { all++; if (!solidAt(w, q + u, v)) bare++; } if (bare > all * data.ICICLE.holes) continue; const cost = bare / Math.max(1, all) * 200 + (Math.max(...line) - out) * .3 + d * (shut ? .02 : .06); if (!best || cost < best.cost) best = { cost, x: q, y, out, k, shape, skin };
    } return best;
  }
  // A tooth (lane-teeth.js) near `x`: `out`, where it comes out of the ground; `high`, how far it comes. There is thick ground under all of it, down to the edge of the screen, so that it hides its lower end, also when it goes down. Null when there is no place.
  function socket$1(w, q, side, half) {
    const { CY, HALF } = span$2(), us = Array.from({ length: 9 }, (_, i) => (i - 4) / 4 * half), line = us.map(u => surface(w, q + u, side) * side), out = Math.min(...line), edge = CY * side + HALF; if (Math.max(...line) - out > 46 || w.lane.isles.some(o => Math.abs(o.x - q) < o.wide / 2 + 40)) return null;
    let bare = 0, all = 0; for (const [i, u] of us.entries()) for (let v = line[i] + 6; v < edge; v += 6) { all++; if (!solidAt(w, q + u, v * side)) bare++; } return bare > all * data.TOOTH.holes ? null : { out: line[4] * side, deep: edge - Math.max(...line), low: Math.max(...line) - line[4] };
  }
  // The lowest ground under the base of a tooth, from side to side, and the edge of the screen, or where there is a hole in the ground.
  function foot(w, q, side, B) { const { CY, HALF } = span$2(), [a, b] = B.rows.at(-1), half = Math.max(Math.abs(a), Math.abs(b)) * data.TOOTH.k + 3; let low = -1e9; for (let u = -half; u <= half; u += 4) low = Math.max(low, surface(w, q + u, side) * side); const holes = w.lane.deep?.[side > 0 ? 1 : 0]; let bare = 0; if (holes) for (let u = -half; u <= half; u += 4) bare = Math.max(bare, holes[Math.floor((q + u - w.lane.x0) / 5)] || 0); return { low, edge: CY * side + HALF, bare }; }
  // As long as the room asks for, or up to TOOTH.spare units less, where it would have to be drawn larger than it is. Its lower end is under the lowest ground of its whole base, or its cut would be seen beside a mound.
  const grow$1 = (w, q, side, high, shape, s) => {
    const B = data.TEETH['tooth' + shape], { low, edge, bare } = foot(w, q, side, B); if (edge - low <= 6) return null; // where the ground has holes, down to the edge of the screen: it is seen through them, but not where it ends
    for (const deep of bare ? [Math.min(edge - bare - low - 2, 26), edge - low + 2] : [Math.min(edge - low - 2, 26)]) { const bury = low - s.out * side + deep, most = Math.min(high, B.long * data.TOOTH.k - bury), k = (most + bury) / B.long; if (deep > 4 && high - most <= data.TOOTH.spare && k >= .16) return { x: q, y: s.out, side, out: s.out, high: most, k, shape, flip: 1 }; } return null;
  };
  // The teeth of a mouth, around `x`: where there is one above there is none below, and the other way round. Null unless all of them have their place.
  function mouth$2(w, x, first, n = data.TOOTH.n) {
    const out = []; for (let i = 0; i < n; i++) { const side = (i + first) % 2 ? -1 : 1, at = x + (i - (n - 1) / 2) * data.TOOTH.step; let o = null; for (const d of [0, 8, -8]) { const s = socket$1(w, at + d, side, 20); if (!s) continue; const high = Math.min(...[-20, 0, 20, 40].map(u => Math.abs(surface(w, at + d + u, -side) - s.out))) - data.TOOTH.gap; for (const shape of i % 3 === first % 3 ? [1, 0] : [0]) if (high > 120 && (o = grow$1(w, at + d, side, high, shape, s)) && (Math.abs(surface(w, at + d, -side) - s.out) - o.high < data.TOOTH.wide || (o = null))) break; if (o) break; } if (!o) return null; out.push(o); } return out;
  }
  // Two that follow each other do not touch, neither at their feet nor at their tips.
  // A tooth or a root that a boss makes come out (lane-bosses.js), near `x`: as far as `share` of the room, always with its base behind the ground.
  function fang(w, skin, x, side, share, n) {
    if (skin === 'root') { const s = seat$2(w, x, side, 25, 25, data.ROOT.half * .5), tilt = clampTo(s.tilt, data.ROOT.tilt * .4), high = Math.abs(surface(w, s.x, -side) - s.y) * share + data.ROOT.sunk; return { fang: true, x: s.x, x0: s.x, side, out: s.y + side * data.ROOT.sunk, high, k: Math.min(data.ROOT.k[1], high / data.ROOTS.root4.tall), skin, shape: 0, tilt, flip: n % 2 ? -1 : 1 }; }
    const whole = q => { const out = surface(w, q, side); for (let v = 8; v < 50; v += 6) if (!solidAt(w, q, out + v * side)) return null; return { out, deep: 40, low: 20 }; };
    let s = null, q = x; for (const look of [q => socket$1(w, q, side, 20), whole]) for (let d = 0; d <= 90 && !s; d += 10) for (const e of d ? [d, -d] : [0]) if ((s = look(x + e))) { q = x + e; break; } s ||= { out: surface(w, x, side), deep: 40, low: 20 };
    const shape = n % 3 === 1 ? 1 : 0, long = data.TEETH['tooth' + shape].long, { low, edge } = foot(w, q, side, data.TEETH['tooth' + shape]), bury = Math.max(Math.min(s.deep - 6, s.low + 26), low - s.out * side + Math.min(edge - low - 2, 20)), high = Math.min(Math.abs(surface(w, q, -side) - s.out) * share, long * data.TOOTH.k - bury); return { fang: true, x: q, x0: q, side, out: s.out, high, k: (high + bury) / long, shape, flip: 1 };
  }
  // The connector of the honeycomb stage (lane-stalks.js), near `x`. As the author asked, its root goes either on the very edge of the screen, below or above, where the ground is lowest,
  // or, with `lean`, on a slope and turned like it (`tilt`), on thick ground. The largest size that fits, from the one that was asked, with as many links as the room allows. Null when there is no place.
  function plant$1(w, x, side, size, lean = false) {
    const S = data.STALK, P = data.STALK_PIECES, STEP = Math.hypot(P.link.to[0] - P.link.at[0], P.link.to[1] - P.link.at[1]), TIP = Math.hypot(...S.body.spike.at(-1).slice(0, 2)), { CY, HALF } = span$2(), edge = CY * side + HALF, deep = x => surface(w, x, side) * side;
    for (let q = size; q >= 0; q--) {
      const [k, most, least] = S.sizes[q], us = Array.from({ length: 21 }, (_, i) => (i - 10) * (lean ? 35 : 20) * k); let best = null;
      for (let d = 0; d <= 200; d += 10) for (const at of d ? [x + d, x - d] : [x]) {
        if (w.lane.isles.some(o => Math.abs(o.x - at) < o.wide / 2 + 280 * k)) continue;
        const line = us.map(u => deep(at + u)); let cost, tilt = 0, from = at, y;
        if (lean) {
          const mid = line.reduce((a, b) => a + b) / 21, slope = us.reduce((n, u, i) => n + u * line[i], 0) / us.reduce((n, u) => n + u * u, 0), off = line.map((v, i) => v - mid - slope * us[i]), low = mid + Math.max(...off), rough = Math.max(...off) - Math.min(...off); tilt = Math.atan(-slope); if (rough > S.flat * k || Math.abs(tilt) > S.steep) continue;
          let bare = 0; for (const u of us) for (const v of S.under) if (hollow(w, at + u, side) || !solidAt(w, at + u, (low + slope * u + v) * side)) bare++; if ((bare /= 21 * S.under.length) > S.hollow) continue;
          const h = (S.sole - P.base.at[1]) * k; cost = rough + bare * 120; from = at - h * Math.sin(tilt); y = low - h * Math.cos(tilt);
        } else { cost = edge - Math.min(...line); y = edge - (P.base.h - P.base.at[1]) * k; if (Math.min(...line) < y - S.bury) continue; }
        if (best && cost + d * .1 >= best.cost) continue; let far = -1e9; for (let u = -190; u <= 60; u += 10) far = Math.max(far, surface(w, from + u, -side) * side);
        const links = Math.min(most, Math.floor(((y - far - S.free) / k - TIP) / STEP)); if (links >= least) best = { cost: cost + d * .1, x: from, y: y * side, links, tilt };
      }
      if (best) return { k, most: best.links, x: best.x, y: best.y, side, tilt: best.tilt, lean };
    }
    return null;
  }

  // Plans the secret rooms of a region in the solid ground over and under its arena, and puts the wall that breaks. Nothing is dug until it is broken (rules/secrets.js).
  const LEFT$1 = 171; const RIGHT$1 = 234, THICK$1 = 3, clamp$3 = (v, a, b) => Math.max(a, Math.min(b, v)), roll = r => { let n = r(); for (const [id, p] of Object.entries(data.SECRET.holds)) if ((n -= p) <= 0) return id; return 'chest'; };
  // `w.secrets`: { region, side, holds, rooms: [{ x, y, w, h, plug, tiles, open }], lair }. Tiles as indices of the map.
  function hide(w, region, home, r) {
    const X0 = region * REGION_W, at = (x, y) => y * MAP_W + X0 + x, free = (x, y) => w.tiles[at(x, y)] === EMPTY, rock = (x, y) => w.tiles[at(x, y)] === SOLID, built = home.built, phase = r() * 6, wave = u => built ? 0 : Math.sin(u * .33 + phase) * .9 + Math.sin(u * .81 + phase * 2) * .6;
    const dice = rng(w.seed * 7411 + region * 13 + 3), veil = [dice(), dice()]; // of their own, so that nothing else of the map moves
    // What the region always hides goes first, on either side; `sure` is its name.
    const dig = (n, sure) => {
      const side = n ? 1 : -1, luck = r(), [top, low] = side < 0 ? [3, 46] : [113, 156]; let holds = roll(r); if (holds === 'boss' && region < data.SECRET.boss) holds = 'chest'; if (sure) holds = sure; else if (w.want ? w.want !== holds && !(holds = w.want) : luck > data.SECRET.sides[n]) return false;
      const lair = holds === 'boss', edge = lair ? 11 : 9, rows = Array.from({ length: low - top + 1 - edge * 2 }, (_, i) => top + edge + i); for (let i = rows.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [rows[i], rows[j]] = [rows[j], rows[i]]; }
      // The way in: a wall of the last column of cells with nothing but rock behind it. Returns where that wall starts in each row, or null.
      const wall = c => { const from = []; for (let k = -3; k <= 3; k++) { let x = LEFT$1; while (x > 140 && rock(x, c + k)) x--; if (!free(x, c + k) || x < 146 || x > 165) return null; from.push(x + 1); } if (Math.max(...from) - Math.min(...from) > 5) return null; for (let k = -edge; k <= edge; k++) for (let x = Math.max(...from) + 2; x <= LEFT$1 + 2; x++) if (Math.abs(k) < 6 || x > 165) if (!rock(x, c + k)) return null; return from; };
      let c, from = null; for (c of rows) if ((from = wall(c))) break; if (!from) return false;
      const rooms = [], blob = (cx, cy, W, H, power) => { const set = new Set(); for (let y = Math.max(top, Math.floor(cy - H / 2)); y <= Math.min(low, cy + H / 2); y++) for (let x = Math.max(LEFT$1, Math.floor(cx - W / 2)); x <= Math.min(RIGHT$1, cx + W / 2); x++) { const u = Math.abs(x - cx) / (W / 2), v = Math.abs(y - cy) / (H / 2); if (built ? u <= 1 && v <= 1 && u * W + v * H < (W + H) - 6 : u ** power + (Math.abs(y - cy) + 1 + wave(x)) ** power / (H / 2) ** power < 1 && u + wave(y) / W * 2 < .97) set.add(at(x, y)); } return set; };
      const room = (cx, cy, W, H, plug, way, power = 4) => { const tiles = blob(cx, cy, W, H, power); for (const i of way) tiles.add(i); rooms.push({ x: cx, y: cy, w: W, h: H, plug, tiles, open: false }); return rooms.at(-1); };
      const plug = [], way = []; from.forEach((s, k) => { for (let x = s; x <= LEFT$1 + 8; x++) (x < s + THICK$1 ? plug : way).push(at(x, c + k - 3)); });
      if (lair) {
        for (let x = 166; x <= LEFT$1 + 7; x++) { const h = Math.min(8, 4 + (x - 166)); for (let y = c - h; y < c + h; y++) if (!plug.includes(at(x, y))) way.push(at(x, y)); }
        const gate = []; for (let x = LEFT$1; x < LEFT$1 + 2; x++) for (let y = c - 8; y < c + 8; y++) gate.push(at(x, y)); const q = room((LEFT$1 + 3 + RIGHT$1) / 2, (top + low) / 2, RIGHT$1 - LEFT$1 - 2, low - top + 1, plug, way, 7); for (const i of [...q.tiles]) { const x = i % MAP_W - X0; if (x < LEFT$1 + 3 && !way.includes(i)) q.tiles.delete(i); }
        w.secrets.push({ region, side, holds, rooms, gate: { id: `lair${region}${side}`, kind: 'lair', cell: -1, region, lair: region + (side < 0 ? .25 : .75), x: (X0 + LEFT$1 + 1) * TILE, y: c * TILE, long: 16 * TILE, flat: true, way: [1, 0], tiles: gate, open: true, u: 1 } }); }
      else {
        const a = room(LEFT$1 + 12 + r() * 2, c, 23 + r() * 3, 16 + r() * 2, plug, way);
        if (!sure && r() < data.SECRET.rooms[0]) {
          // To the side, and from there over or under the first one. The first tiles of the way out of a room are the wall that breaks.
          const past = (q, list) => { const a = [], b = []; for (const line of list) { let n = 0; for (const i of line) if (!q.tiles.has(i)) (n++ < 2 ? a : b).push(i); } return [a, b]; }, line = (n, f) => Array.from({ length: n }, (_, i) => f(i));
          const by = clamp$3(Math.round(c + (r() - .5) * 8), top + 9, low - 9), bx = 218, y = Math.round((c + by) / 2), b = room(bx, by, 24, 16 + r() * 2, ...past(a, line(6, k => line(bx - Math.round(a.x), i => at(Math.round(a.x) + i, y + k - 3)))));
          const cy = by - top > low - by ? by - 24 : by + 24; if (r() < data.SECRET.rooms[1] && cy >= top + 8 && cy <= low - 8) { const cx = 208, x = 213, d = Math.sign(cy - by); room(cx, cy, 30, 15, ...past(b, line(6, k => line(24, i => at(x + k - 3, by + i * d))))); }
        }
        w.secrets.push({ region, side, holds, rooms });
      }
      for (const i of rooms[0].plug) { w.tiles[i] = CRACKED; w.back[i] = 1; w.hp.set(i, 45); } if (veil[n] < data.SECRET.blind) blind(w, rooms[0].plug); return true;
    };
    const first = dice() < .5 ? 0 : 1, done = home.hides ? [first, 1 - first].find(n => dig(n, home.hides)) : null; for (const n of [0, 1]) if (n !== done) dig(n);
  }
  // A wall that breaks and does not show it: it is drawn as the ground around it (draw/view.js), until the first blow brings out the cracks of all of it. `w.blind`: which wall each of its tiles belongs to.
  function blind(w, plug) { for (const i of plug) w.blind.set(i, plug); }
  function reveal(w, i) { const plug = w.blind.get(i); if (!plug) return false; for (const k of plug) { w.blind.delete(k); w.changed.push(k); } w.version++; return true; }

  // The long throat (data/throat.js): how it is dug, and the bite that follows the ship along it. Its teeth are those of the map (lane-teeth.js), placed by snares-map.js.
  const soft = u => { const k = Math.max(0, Math.min(1, u)); return k * k * (3 - 2 * k); };
  // The middle of the way, and half of its height, in tiles from the start of the region.
  const middle = x => MID + data.THROAT.sway.reduce((y, [a, k]) => y + a * Math.sin((x - data.THROAT.from) * k), 0) * soft((x - data.THROAT.from) / data.THROAT.calm) * soft((data.THROAT.to - x) / data.THROAT.calm);
  const half = x => data.THROAT.half + (data.THROAT.wide - data.THROAT.half) * Math.max(soft((data.THROAT.from - 4 - x) / 7), soft((x - data.THROAT.to - 3) / 7));
  function bore(w, region) { const X0 = region * REGION_W, end = data.THROAT.to + data.THROAT.out + 9; for (let x = 4; x < end; x++) { const m = middle(x), h = half(x) - Math.max(0, x - end + 5, 9 - x) ** 1.5; for (let y = Math.round(m - h); y < m + h; y++) if (w.tiles[y * MAP_W + X0 + x] === SOLID) w.tiles[y * MAP_W + X0 + x] = EMPTY; } }
  const wayOut$1 = leg => ({ x: (leg * REGION_W + data.THROAT.to + data.THROAT.out) * TILE, y: MID * TILE });
  // `front`: up to where the teeth have shut; null until the ship is in. `lead`: how far ahead of it they already tremble. `speed`: that of the ship, and `pace`, that of the clock of the teeth.
  function chase$2(g, dt, tunnel, speed, pace) {
    const B = g.snares, p = g.player, from = (g.here * REGION_W + data.THROAT.from) * TILE; if (!tunnel) { B.front = null; return; } const v = speed * data.THROAT.share; B.lead = v / pace;
    if (B.front == null) { if (p.x < from) return; B.front = from - data.THROAT.lead; } B.front = Math.max(B.front, Math.min(p.x, B.front + v * dt));
  }

  // Where the obstacles of the Slipstream stand in a normal map: on real floors and ceilings, away from the doors, the turrets and the prizes. They have dice of their own, so that nothing else of the map moves.
  // A mouth that begins shut is never the only way: the map must have another one between its two sides. The others open again by themselves. Numbers in data/snares.js.
  const STEP$2 = Math.hypot(data.STALK_PIECES.link.to[0] - data.STALK_PIECES.link.at[0], data.STALK_PIECES.link.to[1] - data.STALK_PIECES.link.at[1]), TIP$1 = Math.hypot(...data.STALK.body.spike.at(-1).slice(0, 2));
  function setSnares(w, region, home) {
    w.snares = w.snares.filter(s => s.region !== region); const has = data.SNARES[home.id]; if (!has) return;
    const r = rng(w.seed * 48271 + 17 + region * 31), X0 = region * REGION_W, at = (x, y) => x < 0 || y < 0 || x >= MAP_W || y >= MAP_H ? SOLID : w.tiles[y * MAP_W + x], x0 = home.room ? ROOM.x0 + 14 : 26, x1 = home.room ? ROOM.x1 - 12 : ARENA - 14, used = [], look = has.look, out = w.snares;
    const marks = w.marks.filter(m => m.region === region && !['credit', 'mine'].includes(m.kind)), doors = w.doors.filter(d => d.region === region), beams = w.traps.filter(t => t.region === region);
    const free = (x, y, half, tall, pad = data.SNARE.clear * TILE) => !used.some(u => Math.abs(u[0] - x) < u[2] + half && Math.abs(u[1] - y) < u[3] + tall) && !marks.some(m => Math.abs(m.x - x) < half + pad && Math.abs(m.y - y) < tall + 24) && !doors.some(d => Math.abs(d.x - x) < half + 5 * TILE && Math.abs(d.y - y) < tall + 5 * TILE) && !beams.some(t => Math.abs(t.x - x) < half + 24 && t.y0 < y + tall && t.y1 > y - tall);
    // The floor (1) or the ceiling (-1) seen from a point in the open, and whether there is ground behind it.
    const surface = (x, y, side) => { const tx = Math.floor(x / TILE); let ty = Math.floor(y / TILE); if (at(tx, ty)) return null; while (!at(tx, ty)) ty += side; for (let i = 0; i < 2; i++) if (at(tx, ty + i * side) !== SOLID) return null; return (side > 0 ? ty : ty + 1) * TILE; };
    // The ground under something `half` wide: how even it is. `y`: where all of it is on the ground.
    const foot = (x, y, side, half, most) => { const list = []; for (let u = -half; u <= half + .1; u += half / 4) { const v = surface(x + u, y, side); if (v == null) return null; list.push(v * side); } const high = Math.min(...list), low = Math.max(...list); return low - high > most ? null : { y: low * side, top: high * side, mid: list[4] * side }; };
    // A point in the open, with its floor, its ceiling and the room between them.
    const spot = () => { for (let i = 0; i < 40; i++) { const x = (X0 + x0 + r() * (x1 - x0)) * TILE, y = (4 + r() * (MAP_H - 8)) * TILE; if (at(Math.floor(x / TILE), Math.floor(y / TILE))) continue; const a = surface(x, y, -1), b = surface(x, y, 1); if (a == null || b == null) continue; return { x, y: (a + b) / 2, a, b, room: b - a }; } return null; };
    const put = (n, make, tries = 260) => { let made = 0; for (let i = 0; i < n * tries && made < n; i++) { const s = spot(); if (s && make(s, made)) made++; } return made; };
    const claim = (x, y, half, tall) => used.push([x, y, half, tall]), add = o => out.push({ region, look, flip: 1, flash: 0, t: 0, seed: r() * 6.28, clip: data.SNARE.clip, ...o, x0: o.x, y0: o.y });
    // Whether the ship can go from one side of a mouth to the other without going through it. Doors and walls that break do not count.
    const round = (from, to, y) => { const a = Math.floor(from / TILE), b = Math.floor(to / TILE), k = Math.floor(y / TILE), seen = new Set(), start = [a - 1, k], goal = (b + 1) * 1000 + k, list = [start]; if (at(...start) || at(b + 1, k)) return false; const shut = new Set(); for (let x = a; x <= b; x++) { for (let q = k; at(x, q) === EMPTY; q--) shut.add(x * 1000 + q); for (let q = k; at(x, q) === EMPTY; q++) shut.add(x * 1000 + q); }
      seen.add(start[0] * 1000 + k); while (list.length) { const [x, q] = list.pop(); for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = (x + u) * 1000 + q + v; if (seen.has(n) || shut.has(n) || at(x + u, q + v) !== EMPTY || x + u < X0) continue; if (n === goal) return true; seen.add(n); list.push([x + u, q + v]); } } return false; };
    const wood = data.ROWS[look] === 'root', step = wood ? data.SNARE.mouth.root : data.SNARE.mouth.tooth, body = wood ? data.ROOTS.root4.tall : data.TEETH.tooth0.long, count = data.SNARE.mouth.n[wood ? 1 : 0], half = (count - 1) / 2 * step;
    // A tooth, or a root, near a point, as long as the way is high there. Null where the ground is not good for it.
    const fang = (at, y, side, i, shape) => {
      let x, f = null; for (const d of [0, 10, -10, 18, -18]) { x = at + d; if ((f = foot(x, y, side, wood ? 30 : 16, 50))) break; } if (!f) return null; const room = Math.min(...[-24, 0, 24].map(u => { const v = surface(x + u, y, -side); return v == null ? 0 : Math.abs(v - f.mid); })); if (room < data.SNARE.mouth.room[0] || room > data.SNARE.mouth.room[1]) return null;
      let high = room - data.TOOTH.gap + (wood ? data.ROOT.sunk : 0); const long = wood ? body : data.TEETH['tooth' + shape].long, bury = wood ? 0 : Math.abs(f.y - f.mid) + 24, over = (high + bury) / long - (wood ? data.ROOT.k[1] : data.TOOTH.k); if (over > 0) high -= over * long + 1; const k = (high + bury) / long; if (k < (wood ? .28 : .13) || room - high > 110) return null;
      return { role: 'tooth', x, y: f.mid, side, out: wood ? f.y + side * data.ROOT.sunk : f.mid, skin: wood ? 'root' : null, shape, tilt: 0, high, k, hp: data.FLIERS.tooth.hp, maxHp: data.FLIERS.tooth.hp, flip: wood && (i >> 1) % 2 ? -1 : 1, edge: f.y };
    };
    if (has.row) for (let i = 0, x = (X0 + data.THROAT.from) * TILE; x < (X0 + data.THROAT.to) * TILE; i++, x += step) { const o = fang(x, middle(x / TILE - X0) * TILE, i % 2 ? -1 : 1, i, i % 3 ? 0 : 1); if (o) add({ ...o, mouth: 0, trap: true, firm: true }); }
    let shut = 0; put(has.teeth || 0, (s, n) => {
      if (s.room < data.SNARE.mouth.room[0] || s.room > data.SNARE.mouth.room[1] || !free(s.x, s.y, half + 24, s.room / 2 - 20, 0)) return false; const row = [];
      for (let i = 0; i < count; i++) {
        const o = fang(s.x - half + i * step, s.y, (i + n) % 2 ? -1 : 1, i, !wood && i % 3 === n % 3 ? 1 : 0); if (!o) return false; row.push(o);
      }
      const other = round(s.x - half - 40, s.x + half + 40, s.y); row.forEach(o => add({ ...o, mouth: n, trap: !(other && (n % 2 || !shut)), way: other })); if (other && (n % 2 || !shut)) shut++; claim(s.x, s.y, half + 60, s.room / 2 + 10); return true;
    }, 700);
    put(has.stalks || 0, (s, n) => {
      if (s.room < data.SNARE.stalkRoom) return false; const side = r() < .6 ? 1 : -1;
      for (let q = data.STALK.turn[n % data.STALK.turn.length]; q >= 0; q--) { const [k, most, least] = data.STALK.sizes[q], f = foot(s.x, s.y, side, 250 * k, TILE); if (!f || !free(s.x, f.y - side * 90, 250 * k, 110)) continue; const y = f.y - side * (data.STALK.sole - data.STALK_PIECES.base.at[1]) * k, links = Math.min(most, Math.floor(((s.room - data.STALK.free) / k - TIP$1) / STEP$2)); if (links < least) continue; const all = data.STALK.habits[look]; add({ role: 'stalk', x: s.x, y, side, k, most: links, tilt: 0, habit: all[(n + (n >> 1)) % all.length], face: 1, hp: 1, maxHp: 1 }); claim(s.x, f.y - side * 90, 120, 120); return true; } return false;
    });
    const bag = []; put(has.icicles || 0, (s, n) => {
      if (s.room < data.SNARE.iceRoom) return false; const skin = data.ICICLE.skins[look], shape = n % 3, long = data.HANG[skin]['body' + shape].long, k = Math.min(data.ICICLE.k[1], Math.max(data.ICICLE.k[0], s.room * (.3 + r() * .3) / long)), f = foot(s.x, s.y, -1, 74 * k, TILE); if (!f || !free(s.x, f.y + 60, 60, 80) || long * k > s.room - data.ICICLE.free) return false; if (!bag.length) bag.push(...shuffle([...data.ICICLE.fates], r)); const fate = bag.pop(), hp = data.FLIERS.icicle.hp;
      add({ role: 'icicle', x: s.x, y: f.y - long * k * data.ICICLE.bury, out: f.mid, k, shape, skin, hp, maxHp: hp, near: data.ICICLE.near[0] + r() * (data.ICICLE.near[1] - data.ICICLE.near[0]), fate, stay: fate === 'stay', flip: r() < .5 ? -1 : 1 }); claim(s.x, f.y + 60, 50, 70); return true;
    });
    put(has.columns || 0, (s, n) => {
      if (s.room < data.SNARE.columnRoom || !free(s.x, s.y, data.COLUMN.gap + 20, s.room / 2 - 20, 10)) return false; const way = r() < .5 ? 1 : -1, all = []; for (let i = -1; i <= 1; i++) { const x = s.x + i * data.COLUMN.gap, a = surface(x, s.y, -1), b = surface(x, s.y, 1), side = (i + n) % 2 ? -1 : 1; if (a == null || b == null || b - a < data.SNARE.columnRoom || b - a > 460) return false; all.push({ role: 'column', x, y: side > 0 ? b : a, side, high: Math.min((b - a) * (data.COLUMN.share[0] + r() * (data.COLUMN.share[1] - data.COLUMN.share[0])), b - a - data.COLUMN.free), turn: n * .37 + (i * way + 1) * .3, phase: (n * .37 + (i * way + 1) * .3) % 1, spot: n }); }
      all.forEach(add); claim(s.x, s.y, data.COLUMN.gap + 60, s.room / 2 + 10); return true;
    });
    // Nothing is drawn where they stand.
    if (w.decor[region]) w.decor[region] = w.decor[region].filter(d => !d.side || !out.some(o => o.region === region && Math.abs(o.x - d.x) < (o.role === 'stalk' ? 90 : 56) && o.side !== -d.side && Math.abs((o.edge ?? o.out ?? o.y) - d.y) < 60));
  }

  // The way through a region: halls and small chambers joined by corridors and shafts, in a grid of COLS × ROWS cells.
  // A tree joins them all, so there is a single way to each dead end, and a few more links make loops. Some dead ends are
  // shut by a door. What opens it is never behind another door, so nobody can be left without a way. No drawing here.
  const COLS = 4, ROWS = 5, CELL_W = 41, CELL_H = 31;
  const cellAt = (c, r) => r * COLS + c, START$1 = cellAt(0, 2), LAST$1 = cellAt(COLS - 1, 2);
  const mix$3 = (list, r) => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
  const near$5 = i => { const c = i % COLS, l = Math.floor(i / COLS), out = []; if (c) out.push(i - 1); if (c < COLS - 1) out.push(i + 1); if (l) out.push(i - COLS); if (l < ROWS - 1) out.push(i + COLS); return out; };
  const far$1 = (a, b) => Math.abs(a % COLS - b % COLS) * 1.3 + Math.abs(Math.floor(a / COLS) - Math.floor(b / COLS));
  // Grows from the start: mostly on from the last cell, sometimes from an older one, which makes a fork.
  function tree$1(r) {
    const links = [], held = new Set([START$1]), open = [START$1]; while (open.length) { const k = r() < .62 ? open.length - 1 : Math.floor(r() * open.length), a = open[k], free = near$5(a).filter(n => !held.has(n)); if (!free.length) { open.splice(k, 1); continue; } const b = free[Math.floor(r() * free.length)]; held.add(b); open.push(b); links.push([a, b]); }
    return links;
  }
  // { links: [a, b, kind], use: what each cell holds, doors: [{ kind, cell, from, key }] }. Kind of link: way, wide, cracked.
  function layout(r) {
    let links, ends; for (let i = 0; i < 60; i++) { links = tree$1(r); const n = Array(COLS * ROWS).fill(0); for (const [a, b] of links) { n[a]++; n[b]++; } ends = n.flatMap((q, k) => q === 1 && k !== START$1 && k !== LAST$1 ? [k] : []); if (ends.length >= 4 && ends.length <= 7) break; }
    mix$3(ends, r); const doors = ['pass', 'console', 'guard'].slice(0, Math.min(3, ends.length)).map((kind, i) => ({ kind, cell: ends[i], from: links.find(l => l[1] === ends[i])[0] })), shut = new Set(doors.map(d => d.cell)), use = Array(COLS * ROWS).fill(null), joined = new Set(links.map(([a, b]) => a * 99 + b));
    links = links.map(([a, b]) => [a, b, !shut.has(b) && r() < .4 ? 'wide' : 'way']); use[START$1] = 'start'; use[LAST$1] = 'dock';
    // Loops: some are open, and some have a wall that has to be broken.
    const more = mix$3(use.flatMap((_, a) => near$5(a).filter(b => b > a && !shut.has(a) && !shut.has(b) && !joined.has(a * 99 + b) && !joined.has(b * 99 + a)).map(b => [a, b])), r).slice(0, 5); more.forEach(([a, b], i) => links.push([a, b, i % 2 ? 'cracked' : 'way']));
    for (const d of doors) use[d.cell] = { pass: 'second', console: 'relic', guard: 'chest' }[d.kind];
    // Three places for each of the two missions, far from each other.
    const spread = (name, n, seen) => { const taken = [...seen]; for (let i = 0; i < n; i++) { const free = mix$3(use.flatMap((u, k) => u ? [] : [k]), r), best = free.reduce((a, b) => { const f = k => Math.min(2.6, ...taken.map(t => far$1(t, k))) + r() * .8; return f(b) > f(a) ? b : a; }); use[best] = name; taken.push(best); } };
    spread('beacon', 3, [START$1]); spread('second', 3 - (doors.length ? 1 : 0), doors.length ? [doors[0].cell] : []);
    const free = mix$3(use.flatMap((u, k) => u ? [] : [k]), r); free.sort((a, b) => far$1(b, doors[0]?.cell ?? START$1) - far$1(a, doors[0]?.cell ?? START$1)); if (doors.length) { use[free[0]] = 'pass'; free.shift(); } mix$3(free, r);
    for (const kind of [doors.length < 3 && 'chest', doors.length < 2 && 'relic', 'log', 'hulk']) if (kind && free.length) use[free.shift()] = kind; free.forEach((k, i) => { use[k] = i % 3 === 2 ? 'node' : 'build'; }); return { links, use, doors };
  }

  // The map: a row of closed regions, one for each leg of the run, and portals between them. A region is built when its
  // portal is taken: `w.kinds[leg]` says which one of STAGES it is. Each one is dug in solid ground: halls, corridors and
  // shafts (rules/layout.js) with the arena of its boss at the end, behind a gate. No drawing here.
  // A region is REGION_W × MAP_H tiles. Its arena goes from ARENA to END, HALL tiles over and under the middle.
  const LEGS = 24, TILE = 16, REGION_W = 240, MAP_W = REGION_W * (LEGS + 4), MAP_H = 160, MID = MAP_H / 2, ARENA = 168, END = REGION_W - 4, HALL = 29;
  // Where the way of the Slipstream starts, in tiles: after the last region.
  const LANE_X = REGION_W * LEGS;
  const EMPTY = 0, SOLID = 1, CRACKED = 2, PANEL = 3, GATE = 4;
  const WORLD_H = MAP_H * TILE;
  // Inside a region, away from its walls.
  const within$1 = (at, x, y, m = 40, leg = Math.floor(at)) => x > leg * REGION_W * TILE + m && x < (leg * REGION_W + END) * TILE - m && y > m && y < WORLD_H - m;
  // The hall of a boss. A secret one has a number of its own: that of its region and a quarter, over the arena, or three quarters, under it (rules/secrets.js).
  const arena = r => r % 1 ? { x0: (Math.floor(r) * REGION_W + 173) * TILE, x1: (Math.floor(r) * REGION_W + 235) * TILE, y0: (r % 1 < .5 ? 3 : 113) * TILE, y1: (r % 1 < .5 ? 47 : 157) * TILE } : ({ x0: (r * REGION_W + ARENA) * TILE, x1: (r * REGION_W + END) * TILE, y0: (MID - HALL) * TILE, y1: (MID + HALL) * TILE });

  // '#' wall, 'C' wall that breaks, 'P' panel that breaks, '.' inside, 'W' window, 'T' turret, '$' secret (a chest, a relic, a diary or a ship adrift), 'B' beacon, '*' credits.
  const STATION = [
    ['  ############  ', ' #WWWW....WWWW# ', '##............##', '......*..*......', '......*..*......', '##............##', ' #WW...TT...WW# ', '  ############  '],
    ['PPPPP      PPPPP', 'PPPPP      PPPPP', 'PPPPP######PPPPP', '     #WWWW#     ', '     #WWWW#     ', 'PPPPP######PPPPP', 'PPPPP      PPPPP', 'PPPPP      PPPPP'],
    ['####################', '#WW....#..WW..#...W#', '#......#......#....#', '.......C..**..C.....', '.......C..**..C.....', '#......#......#....#', '#WW.T..#..WW..#..T.#', '####################'],
    ['      ####      ', '      #WW#      ', '  #####..#####  ', '  #WW......WW#  ', '  .....TT.....  ', '  ............  ', '  #WW......WW#  ', '  #####..#####  ', '      #WW#      ', '      ####      '],
    ['#######      #######', '#WWWWW#PPPPPP#WWWWW#', '#.....#      #.....#', '#..*..#      #..*..#', '#.....#      #.....#', '###.###      ###.###', '  #.#          #.#  ', '  ...    TT    ...  ', '  #.#   ####   #.#  '],
    ['PPPPPPPP', 'PPPPPPPP', '  ##    ', '  ##    ', '  ######', '  ##    ', '  ##    ', 'PPPPPPPP', 'PPPPPPPP'],
  ];
  const WRECK = [
    ['        ########    ', '   ######WW..WW####  ', ' ###..............##', '##....#.......#.....', '......#..***..#.....', '##....#.......#.....', ' ###..........T...##', '   #####  ########  '],
    ['####            ', '##W###       ## ', '##...####  ###W#', ' ##......####.##', '  #.............', '  ##..T.........', '   ####..**..###', '      #######   '],
    ['  ##########        ', '###WWWWWWWW###      ', '#............######  ', '#....**....C......## ', '#....**....C.......##', '#............######  ', '###..T...T.###       ', '  ###....###        '],
    ['   ####   ####   ', '   #WW#   #WW#   ', '####..#####..####', '.................', '.......***.......', '####..#####..####', '   #WW#   #WW#   ', '   ####   ####   '],
  ];
  const BEACON$1 = ['#####    #####', '#WWW......WWW#', '#............#', '              ', '      B       ', '              ', '#............#', '#WWW......WWW#', '#####    #####'];
  const VAULT = ['################', '#WWWW#....#WWWW#', '#....#....#....#', '#....C.$..C....#', 'C....C....C....C', 'C....#....#....C', '#WWWW#.TT.#WWWW#', '################'];
  const NICHE = ['  ########## ', ' ##WWWWWWWW##', ' #..........#', ' C....$.....#', ' C..........#', ' ##..WWWW..##', '  ########## '];

  // Materials: 0 steel, 1 rock, 2 rusty wreck, 3 Veil crystal, 4 living flesh, 5 ice, 6 lava rock, 7 moss, 8 marble, 9 hive, 10 data, 11 reef.
  const sharp$1 = stuff => stuff === 3 || stuff === 5;
  const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const shuffle = (list, r) => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
  // Rocks and Veil crystal are grown, not drawn: a rough blob with a tunnel or a closed cave.
  function blob(r, stuff, hidden) {
    const w = 12 + Math.floor(r() * 7), h = 7 + Math.floor(r() * 4), rows = [], phase = r() * 6, cx = (w - 1) / 2, cy = (h - 1) / 2, tunnel = !hidden && r() < .55, bend = r() * 3;
    for (let y = 0; y < h; y++) { let row = ''; for (let x = 0; x < w; x++) { const u = (x - cx) / (w / 2), v = (y - cy) / (h / 2), a = Math.atan2(v, u), d = sharp$1(stuff) ? Math.abs(u) * .8 + Math.abs(v) * .75 : Math.hypot(u, v), edge = .92 + Math.sin(a * 3 + phase) * .1 + Math.sin(a * 5 + phase * 2) * .07; let c = d < edge ? '#' : ' '; if (c === '#' && tunnel && Math.abs(y - cy - Math.sin(x * .5 + bend) * 1.2) < 1.3) c = '.'; if (hidden && Math.abs(x - cx) < 3 && Math.abs(y - cy) < 1.6) c = '.'; row += c; } rows.push(row); }
    if (hidden) { const y = Math.round(cy), side = r() < .5; let row = [...rows[y]], next = [...rows[Math.min(h - 1, y + 1)]]; for (const line of [row, next]) for (let x = side ? 0 : Math.floor(cx); x <= (side ? Math.ceil(cx) : w - 1); x++) if (line[x] === '#') line[x] = 'C'; row[Math.round(cx)] = '$'; rows[y] = row.join(''); if (y + 1 < h) rows[y + 1] = next.join(''); }
    else if (tunnel && r() < .7) { const y = Math.round(cy + Math.sin(cx * .5 + bend) * 1.2), row = [...rows[y]], x = Math.round(cx); row[x] = row[x - 1] = '*'; rows[y] = row.join(''); } return rows;
  }
  // Scenery that does not block the way: [drawing, width, height] in tiles, by material. It stands on floors or hangs from ceilings.
  // A region only has the scenery of its own material, also on the structures that are made of another one: that keeps each place in one style (data/style.js).
  const FLOOR = { 0: [['coil', 3, 4], ['tube', 3, 4], ['boiler', 4, 4], ['cube', 2, 2], ['crateface', 2, 2], ['spiral', 4, 5], ['crane2', 5, 5], ['vessel', 5, 4]], 1: [['rubble', 2, 2], ['rubble', 2, 2]], 2: [['rubble', 2, 2], ['cube', 2, 2]], 3: [['spikes', 3, 3], ['gemfloor', 3, 2], ['bluecube', 2, 2], ['arch', 3, 4], ['pedestal', 2, 3], ['pedestal2', 3, 3], ['glasspillar', 2, 4], ['glasspillar2', 2, 4], ['amethyst', 2, 2], ['monolith', 5, 6], ['gemarch', 6, 5]], 4: [['geyser', 3, 4], ['clutch', 5, 4]], 5: [['spikes', 3, 3], ['glasspillar', 2, 4]], 6: [['boiler', 4, 4]], 7: [], 8: [], 9: [], 10: [['coil', 3, 4], ['tube', 3, 4]], 11: [] };
  const CEILING = { 0: [['column', 3, 5], ['column2', 3, 5]], 1: [], 2: [], 3: [['icicles', 3, 3], ['gemceil', 3, 2], ['gemceil', 3, 2]], 4: [['glands', 4, 2], ['glands', 4, 2], ['drip', 5, 5]], 5: [['icicles', 3, 3], ['icicles', 3, 3]], 6: [], 7: [], 8: [], 9: [], 10: [['column2', 3, 5]], 11: [] };
  // The four large pieces of each place (art/entornos), by material: as they are, small, and hanging from the ceiling.
  const ART = ['01', '02', '12', '04', '03', '05', '06', '07', '08', '09', '10', '11'];
  ART.forEach((n, m) => { for (let i = 1; i < 5; i++) { FLOOR[m].push([`p${n}_${i}`, 5, 5], [`p${n}_${i}`, 5, 5], [`p${n}_${i}s`, 3, 3]); if (m !== 8) CEILING[m].push([`p${n}_${i}h`, 4, 5]); } });
  const sizeOf = kind => { for (const list of [...Object.values(FLOOR), ...Object.values(CEILING)]) for (const q of list) if (q[0] === kind) return q; return null; };
  // Large pieces that float behind everything, with the room they need. Each region says which ones it has (`large`).
  const LARGE = { dishrock: [8, 7], drillrock: [9, 8], gemmine: [8, 7], ruinisle: [8, 8] };
  // Also places what does matter there: turrets on floors and ceilings, mines, and things that explode.
  function dress(w, region, r) {
    const decor = [], marks = [], traps = [], home = data.STAGES[w.kinds[region]], X0 = region * REGION_W, used = new Uint8Array(REGION_W * MAP_H), own = (x, y) => y * REGION_W + x - X0, at = (x, y) => x < 0 || y < 0 || x >= MAP_W || y >= MAP_H ? SOLID : w.tiles[y * MAP_W + x], pick = list => list[Math.floor(r() * list.length)], open = (x0, y0, W, H) => { for (let y = y0; y < y0 + H; y++) for (let x = x0; x < x0 + W; x++) if (x < X0 || x >= X0 + REGION_W || at(x, y) || used[own(x, y)]) return false; return true; }, take = (x0, y0, W, H) => { for (let y = y0; y < y0 + H; y++) for (let x = x0; x < x0 + W; x++) used[own(x, y)] = 1; }, whole = (x0, y, W) => { for (let x = x0; x < x0 + W; x++) if (at(x, y) !== SOLID) return false; return true; };
    // A place for something W × H tiles on a floor (side 1) or under a ceiling (side -1). Rough ground may rise one step under what is wide.
    const spot = (side, sizeOf) => { for (let i = 0; i < 130; i++) { const x = X0 + 22 + Math.floor(r() * (END - 26)); let y = 2 + Math.floor(r() * (MAP_H - 4)); while (y > 0 && y < MAP_H - 1 && !at(x, y)) y += side; if (at(x, y) !== SOLID || at(x, y - side)) continue; const s = sizeOf(w.mat[y * MAP_W + x]); if (!s) continue; const [kind, W, H] = s, top = side > 0 ? y - H : y + 1, step = W > 4 && w.mat[y * MAP_W + x] ? 1 : 0; if (!whole(x, y, W) || !open(x, side > 0 ? top : top + step, W, H - step)) continue; take(x, top, W, H); return { kind, x: (x + W / 2) * TILE, y: (side > 0 ? y : y + 1) * TILE, side, region, phase: r() }; } return null; };
    const add = (n, side, kind, W, H) => { for (let i = 0; i < n; i++) { const o = spot(side, () => [kind, W, H]); if (o) marks.push(o); } };
    if (!home.room) { add(13, 1, 'floorgun', 3, 3); add(12, -1, 'ceilgun', 3, 3); add(16, 1, 'barrel', 1, 2); if (home.alive) add(4, 1, 'nest', 3, 3); for (let i = 0; i < 40; i++) { const x = X0 + 30 + Math.floor(r() * 170), y = 4 + Math.floor(r() * (MAP_H - 8)); if (open(x - 1, y - 1, 3, 3)) { take(x - 1, y - 1, 3, 3); marks.push({ kind: 'mine', x: (x + .5) * TILE, y: (y + .5) * TILE, region }); } } }
    // Scenery has dice of its own (`r` from here to `dice`): adding a drawing does not move what matters.
    const dice = r; r = rng(w.seed * 31337 + 5 + region * 13); if (home.large) for (let i = 0, n = 0; i < 400 && n < 9; i++) { const kind = pick(home.large), [W, H] = LARGE[kind], x = X0 + 14 + Math.floor(r() * (END - 24)), y = 4 + Math.floor(r() * (MAP_H - 8 - H)); if (!open(x, y, W, H)) continue; n++; take(x, y, W, H); decor.push({ kind, x: (x + W / 2) * TILE, y: (y + H / 2) * TILE, side: 0, region, phase: r(), far: true }); }
    for (let i = 0; i < 92; i++) { const o = spot(1, () => pick(FLOOR[home.stuff])); if (o) decor.push(o); } if (CEILING[home.stuff].length) for (let i = 0; i < 70; i++) { const o = spot(-1, () => pick(CEILING[home.stuff])); if (o) decor.push(o); }
    if (home.float.length) for (let i = 0; i < 130; i++) { const x = X0 + 4 + r() * (REGION_W - 10), y = 4 + r() * (MAP_H - 8); if (open(Math.floor(x) - 2, Math.floor(y) - 1, 5, 3)) decor.push({ kind: pick(home.float), x: x * TILE, y: y * TILE, side: 0, region, phase: r() }); } r = dice;
    // Beams that go on and off: from a floor to the ceiling right above it, a few in each region.
    if (!home.room) for (let i = 0, n = 0; i < 700 && n < 9; i++) { const x = X0 + 34 + Math.floor(r() * 126); let y = 3 + Math.floor(r() * (MAP_H - 6)); if (at(x, y)) continue; let a = y, b = y; while (!at(x, a - 1)) a--; while (!at(x, b + 1)) b++; const h = b - a + 1; if (h < 5 || h > 17 || at(x, a - 1) !== SOLID || at(x, b + 1) !== SOLID || [...w.traps, ...traps].some(t => Math.abs(t.x / TILE - x) < 9 && t.y0 < (b + 9) * TILE && t.y1 > (a - 9) * TILE) || w.doors.some(d => d.region === region && Math.hypot(d.x / TILE - x, d.y / TILE - y) < 14)) continue; n++; traps.push({ x: (x + .5) * TILE, y0: a * TILE, y1: (b + 1) * TILE, region, phase: r() }); }
    if (home.heart) decor.push({ kind: 'heart', x: (X0 + (ARENA + END) / 2) * TILE, y: MID * TILE, side: 0, region, phase: 0 });
    w.marks.push(...marks); w.traps.push(...traps); const gate = w.doors.find(d => d.region === region && d.kind === 'arena');
    w.decor[region] = gate ? decor.filter(d => !d.side || Math.abs(d.x - gate.x) > 90 || Math.abs(d.y - gate.y) > gate.long / 2 + 12) : decor; // nothing stands where the gates of the arena shut
  }
  // Digs the halls, the corridors and the shafts of a region, and shuts its doors. Returns the middle of each cell, in tiles.
  // In steel everything has straight edges and cut corners; rock, flesh and crystal are rough.
  function dig(w, region, home, r, plan, set) {
    const { tiles, back, mat, traps } = w, X0 = region * REGION_W, phase = r() * 6, built = home.built, wave = (u, p) => built ? 0 : Math.sin(u * .33 + p) * 1.1 + Math.sin(u * .81 + p * 2.3) * .7 + (sharp$1(home.stuff) ? Math.abs((u * .21 + p) % 2 - 1) * 1.6 - .8 : 0);
    const clear = (x, y, inner) => { if (x < 2 || x >= END || y < 2 || y >= MAP_H - 2) return; const i = y * MAP_W + X0 + x; if (inner && tiles[i] === SOLID) back[i] = 1; tiles[i] = EMPTY; }, off = () => Math.round(r() * 5 - 2.5), mids = plan.use.map((u, i) => [Math.round(2 + (i % COLS + .5) * CELL_W) + (u === 'start' || u === 'dock' ? 0 : off()), MID + (Math.floor(i / COLS) - 2) * CELL_H + (u === 'start' || u === 'dock' ? 0 : off())]);
    // A chamber: `W` × `H` round a point. The larger, the straighter its walls.
    const hall = (cx, cy, W, H, inner, power = 4) => { const p = r() * 6; for (let y = Math.floor(cy - H / 2); y <= cy + H / 2; y++) for (let x = Math.floor(cx - W / 2); x <= cx + W / 2; x++) { const u = Math.abs(x - cx), v = Math.abs(y - cy), step = built ? Math.floor(Math.sin(Math.floor(x / 6) * 2.4 + p) * 1.6 + 1) : 0; if (built ? u <= W / 2 && v <= H / 2 - Math.max(0, step) && u / W + v / H < .88 : (u / (W / 2)) ** power + ((v + 1 + wave(x, p)) / (H / 2)) ** power < 1 && u + wave(y, p + 1) < W / 2 - .5) clear(x, y, inner); } };
    plan.use.forEach((use, i) => { const small = use === 'node' || use === 'pass', [x, y] = mids[i]; hall(x, y, small ? 21 : use === 'start' ? 38 : 30 + r() * 6, small ? 17 : 21 + r() * 5, small, small ? 2.6 : 4); });
    const x1 = ARENA, x2 = END - 1; hall((x1 + x2) / 2, MID - .5, x2 - x1 + 2, HALL * 2, false, 7);
    // Links: from the middle of one cell to that of the next. `at`: the two tiles where a door or a wall that breaks goes.
    const doors = [], link = (a, b, kind) => {
      const [ax, ay] = mids[a], [bx, by] = mids[b], flat = b - a === 1 || a - b === 1, from = flat ? Math.min(ax, bx) : Math.min(ay, by), to = flat ? Math.max(ax, bx) : Math.max(ay, by), first = (flat ? ax < bx : ay < by) ? [ax, ay] : [bx, by], last = first[0] === ax && first[1] === ay ? [bx, by] : [ax, ay], base = u => { const k = u * u * (3 - 2 * u), n = flat ? 1 : 0; return first[n] + (last[n] - first[n]) * k; }, wide = (kind === 'wide' ? 9.5 : kind === 'cracked' ? 4 : 5.5 + r() * 1.5) + (flat ? 0 : 1), bend = r() * 6, amp = built || kind === 'wide' ? 0 : 2.2, shut = flat ? 2 + Math.max(a % COLS, b % COLS) * CELL_W : MID + Math.round((Math.max(Math.floor(a / COLS), Math.floor(b / COLS)) - 2.5) * CELL_H), span = {};
      for (let q = from; q <= to; q++) { const mouth = Math.max(0, Math.sin((q - from) / (to - from) * Math.PI)), c = base((q - from) / (to - from)) + Math.sin((q - from) * .24 + bend) * amp * mouth, lo = Math.round(c - wide + wave(q, phase) * .6), hi = Math.round(c + wide + wave(q, phase + 2) * .6); if (q >= shut - 1 && q <= shut) span[q] = [lo, hi]; for (let k = lo; k <= hi; k++) flat ? clear(q, k, true) : clear(k, q, true); }
      const lo = Math.min(...Object.values(span).map(s => s[0])), hi = Math.max(...Object.values(span).map(s => s[1])), fill = v => { const list = []; for (let q = shut - 1; q <= shut; q++) for (let k = lo; k <= hi; k++) { const x = X0 + (flat ? q : k), y = flat ? k : q; if (tiles[y * MAP_W + x] === EMPTY || v === GATE) { set(x, y, v); back[y * MAP_W + x] = 1; list.push(y * MAP_W + x); } } return list; };
      return { flat, shut, lo, hi, fill, at: { x: (X0 + (flat ? shut : (lo + hi + 1) / 2)) * TILE, y: (flat ? (lo + hi + 1) / 2 : shut) * TILE, long: (hi - lo + 1) * TILE } };
    };
    for (const [a, b, kind] of plan.links) { const l = link(a, b, kind), d = plan.doors.find(q => q.cell === b && q.from === a), way = l.flat ? [Math.sign(mids[b][0] - mids[a][0]), 0] : [0, Math.sign(mids[b][1] - mids[a][1])]; if (kind === 'cracked') l.fill(CRACKED); if (d) doors.push([l, d.kind, b, way]); else if (kind === 'way' && l.flat && r() < .3) traps.push({ x: (X0 + l.shut + .5) * TILE, y0: l.lo * TILE, y1: (l.hi + 1) * TILE, region, phase: r() }); }
    // The gate of the arena: it opens when the missions of the region are done.
    { const y0 = MID - 8, y1 = MID + 7; for (let x = mids[COLS * 2 + COLS - 1][0]; x < ARENA + 5; x++) for (let y = y0; y <= y1; y++) clear(x, y, true); doors.push([{ flat: true, at: { x: (X0 + ARENA - 1) * TILE, y: MID * TILE, long: 16 * TILE }, fill: v => { const list = []; for (let x = ARENA - 2; x < ARENA; x++) for (let y = y0; y <= y1; y++) { const i = y * MAP_W + X0 + x; set(X0 + x, y, v); list.push(i); } return list; } }, 'arena', -1, [1, 0]]); }
    for (const [l, kind, cell, way] of doors) w.doors.push({ id: w.doors.length + region * 10, kind, cell, region, ...l.at, flat: l.flat, way, front: { x: l.at.x - way[0] * 52, y: l.at.y - way[1] * 52 }, tiles: l.fill(GATE), open: false, u: 0 });
    return mids;
  }
  // An empty map: everything is solid until a region is built.
  function createWorld(seed = 7, kinds = [0], from = 0, theme = null) {
    const w = { seed, theme, lane: null, columns: [], tongues: [], jaws: [], growths: [], claws: [], magnets: [], jets: [], wheels: [], kinds: [], tiles: new Uint8Array(MAP_W * MAP_H).fill(SOLID), back: new Uint8Array(MAP_W * MAP_H), mat: new Uint8Array(MAP_W * MAP_H), hp: new Map(), blind: new Map(), marks: [], decor: [], traps: [], snares: [], doors: [], secrets: [], want: null, version: 0, changed: [] };
    kinds.forEach((kind, leg) => { w.kinds[leg] = kind; if (leg >= from) buildRegion(w, leg, kind); }); return w;
  }
  function buildRegion(w, region, kind) {
    const home = data.STAGES[kind], stuff = home.stuff, natural = !home.built, r = rng(w.seed * 7919 + 3 + region * 6151), { tiles, back, mat, hp, marks, traps } = w, x0 = region * REGION_W; w.kinds[region] = kind;
    const set = (x, y, v) => { tiles[y * MAP_W + x] = v; if (v === CRACKED) hp.set(y * MAP_W + x, 45); if (v === PANEL) hp.set(y * MAP_W + x, 22); };
    const stamp = (rows, x0, y0, extra, made) => rows.forEach((row, y) => [...row].forEach((c, x) => {
      const i = (y0 + y) * MAP_W + x0 + x, px = (x0 + x + .5) * TILE, py = (y0 + y + .5) * TILE; if (c === ' ') return; mat[i] = made; if (c === '#') set(x0 + x, y0 + y, SOLID); else if (c === 'C') { set(x0 + x, y0 + y, CRACKED); back[i] = 1; } else if (c === 'P') set(x0 + x, y0 + y, PANEL); else if (c !== 'B' || rows !== BEACON$1) back[i] = c === 'W' ? 2 : 1;
      if (c === 'T') marks.push({ kind: 'turret', x: px, y: py, region }); if (c === '*') marks.push({ kind: 'credit', x: px, y: py, region }); if (c === 'B') marks.push({ kind: 'beacon', x: px, y: py, region, turn: extra === 'second' ? 1 : 0 }); if (c === '$') marks.push({ kind: extra, x: px, y: py, region, secret: true });
    }));
    for (let y = 0; y < MAP_H; y++) for (let x = x0; x < x0 + REGION_W; x++) { mat[y * MAP_W + x] = x < x0 + 2 || x >= x0 + END ? home.wall ?? stuff : stuff; tiles[y * MAP_W + x] = SOLID; }
    if (home.lane) { for (let y = 0; y < MAP_H; y++) tiles.fill(SOLID, y * MAP_W + x0, y * MAP_W + x0 + REGION_W); buildLane(w, region, w.seed); return; }
    if (home.room) { if (home.tunnel) bore(w, region); else chamber(w, region, home, r, set, stamp); dress(w, region, rng(w.seed * 104729 + 11 + region * 7)); setSnares(w, region, home); w.version++; return; }
    const plan = layout(r), mids = dig(w, region, home, r, plan, set), bag = shuffle([0, 1, 2, 3, 4, 5], r), put = (kind, x, y, more) => { if (kind !== 'credit' || !tiles[Math.floor(y + .5) * MAP_W + x0 + Math.floor(x + .5)]) marks.push({ kind, x: (x0 + x + .5) * TILE, y: (y + .5) * TILE, region, ...more }); }; let n = 0;
    plan.use.forEach((use, cell) => {
      const [cx, cy] = mids[cell], door = plan.doors.find(d => d.cell === cell), inside = door && w.doors.find(d => d.region === region && d.cell === cell).id; let art, steel = false, rusty = false;
      if (use === 'pass') { put('pass', cx, cy); return; } if (use === 'node') { for (let i = -1; i < 2; i++) put('credit', cx + i * 2, cy); return; } if (use === 'start' || use === 'dock') return;
      // Behind a door the prize is in sight, among credits.
      if (door && use !== 'second') { put(use, cx, cy, { secret: true, door: inside }); for (let i = 0; i < 10; i++) put('credit', cx + Math.cos(i * .628) * 6, cy + Math.sin(i * .628) * 4); return; }
      if (use === 'beacon' || use === 'second') art = BEACON$1; else if (use === 'chest') art = natural ? blob(r, stuff, true) : VAULT; else if (use !== 'build') art = natural ? blob(r, stuff, true) : NICHE; else if (natural) if (r() < (home.wrecks || 0)) { art = WRECK[n++ % WRECK.length]; rusty = true; } else if (home.passages && r() < .4) art = data.PASSAGES[Math.floor(r() * data.PASSAGES.length)]; else if (!home.alive && r() < .22) { art = STATION[bag[n++ % 6]]; steel = true; } else art = blob(r, stuff); else if (r() < (home.wrecks || 0)) { art = WRECK[n++ % WRECK.length]; rusty = true; } else art = STATION[bag[n++ % 6] % STATION.length];
      if (r() < .5 && (!natural || rusty) && art !== BEACON$1) art = art.map(row => [...row].reverse().join('')); const w2 = Math.max(...art.map(a => a.length)); art = art.map(a => a.padEnd(w2));
      stamp(art, x0 + Math.round(cx - w2 / 2), Math.round(cy - art.length / 2), use, art === BEACON$1 || steel ? 0 : rusty ? 2 : stuff);
    });
    // What opens a door stands in the cell before it, where there is room: its console, or the guard.
    for (const d of w.doors) if (d.region === region && ['console', 'guard'].includes(d.kind)) {
      const big = d.kind === 'guard', from = big ? [d.x / TILE - x0 - d.way[0] * 13, d.y / TILE - d.way[1] * 10] : mids[plan.doors.find(q => q.cell === d.cell).from], free = (x, y) => { for (let a = big ? -4 : -2; a < (big ? 5 : 3); a++) for (let b = -2; b < 3; b++) if (tiles[(y + b) * MAP_W + x0 + x + a]) return false; return true; }; let best = null;
      for (let i = 0; i < 300; i++) { const a = i * 2.4, q = (big ? 0 : 3) + i * .055, x = Math.round(from[0] + Math.cos(a) * q), y = Math.round(from[1] + Math.sin(a) * q * .8); if (free(x, y) && Math.hypot(x + x0 - d.x / TILE, y - d.y / TILE) > 7) { best = [x, y]; if (big || r() < .12) break; } } put(d.kind, ...(best || mids[plan.doors.find(q => q.cell === d.cell).from]), { door: d.id });
    }
    dress(w, region, rng(w.seed * 104729 + 11 + region * 7)); hide(w, region, home, rng(w.seed * 60013 + 29 + region * 17)); setSnares(w, region, home); w.version++;
  }
  // A secret room: a closed chamber with a prize in the middle and the portals at its end.
  const ROOM = { x0: 8, x1: 92, y0: MID - 14, y1: MID + 14 };
  function chamber(w, region, home, r, set, stamp) {
    const x0 = region * REGION_W; for (let y = 2; y < MAP_H - 2; y++) for (let x = 2; x < END; x++) if (!(x < ROOM.x0 - 4 || x >= ROOM.x1 || y < ROOM.y0 + Math.round(Math.sin(x * .21) * 1.4) || y >= ROOM.y1 + Math.round(Math.sin(x * .17 + 2) * 1.4))) set(x0 + x, y, EMPTY);
    const cx = x0 + 44, cy = MID; stamp(['  ############  ', '  WWWW....WWWW  ', ' .............. ', ' .............. ', ' .............. ', ' .............. ', '  WWWW....WWWW  ', '  ############  '], cx - 8, cy - 4, '', home.built ? 0 : home.stuff);
    home.room.forEach(([kind, dx, dy, who]) => w.marks.push({ kind, who, x: (cx + dx + .5) * TILE, y: (cy + dy) * TILE, region, prize: true }));
  }
  // Fills a region that is left behind: nobody comes back to it.
  function wipe(w, region) { const x0 = region * REGION_W; for (let y = 0; y < MAP_H; y++) w.tiles.fill(SOLID, y * MAP_W + x0, y * MAP_W + x0 + REGION_W); for (const q of [w.hp, w.blind]) for (const key of q.keys()) if (Math.floor(key % MAP_W / REGION_W) === region) q.delete(key); w.decor[region] = []; w.marks = w.marks.filter(m => m.region !== region); w.traps = w.traps.filter(t => t.region !== region); w.doors = w.doors.filter(d => d.region !== region); w.secrets = w.secrets.filter(s => s.region !== region); w.snares = w.snares.filter(s => s.region !== region); w.changed.length = 0; w.version++; }
  const tile = (w, tx, ty) => tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H ? SOLID : w.tiles[ty * MAP_W + tx];
  // In the side-scrolling stage what is solid has the shape of the drawing: small cells of CELL units instead of tiles (rules/lane-map.js).
  const LANE_AT = LANE_X * TILE, rough$1 = (w, x, y) => {
    const L = w.lane, u = Math.floor((x - LANE_AT) / CELL), v = Math.floor((y - L.top) / CELL), n = Math.floor((x - LANE_AT) / data.MODULE.step); if (v < 0 || v >= L.high || n >= L.wide) return true;
    if (w.tiles[Math.floor(y / TILE) * MAP_W + Math.floor(x / TILE)] === CRACKED) return true; for (const o of L.isles) if (Math.abs(x - o.x) < o.wide / 2 && Math.abs(y - o.y) < o.high / 2) { const a = Math.floor(((o.flip ? o.x - x : x - o.x) / o.wide + .5) * 48), b = Math.floor(((y - o.y) / o.high + .5) * 48); if (o.bits[b * 6 + (a >> 3)] >> (7 - (a & 7)) & 1) return true; }
    if (L.mirrors && inMirror(L, x, y)) return true; // the crystals of the desert (rules/mirrors.js)
    if (L.hung && inHung(L, x, y)) return true; // what hangs and sways in the flesh (rules/gullet.js)
    if (L.street && y - L.top >= L.street[u]) return true; // the avenue (rules/avenue.js)
    if (L.line) return y - L.top < L.line[0][u] || L.high * CELL - y + L.top < L.line[1][u]; // the stages that are one drawing (rules/strip.js)
    // `low`, whole: the height of the way is no exact number of cells.
    const deep = Math.floor((y - L.top) / data.MODULE.cell), low = Math.floor((y - L.top - L.high * CELL) / data.MODULE.cell + 42), m = deep < 42 ? L.tops[L.cols[n].top] : low >= 0 ? L.bottoms[L.cols[n].bottom] : null; if (!m) return false; const i = (deep < 42 ? deep : Math.min(41, low)) * 40 + Math.floor((x - LANE_AT) / data.MODULE.cell) % 40; return m[i >> 3] >> (7 - (i & 7)) & 1;
  };
  const CELL = 5;
  // `inside`: the line of the place where the ship is, when it is not the map (rules/belly.js).
  const solidAt = (w, x, y) => w.inside ? w.inside(x, y) : x >= LANE_AT && w.lane ? !!rough$1(w, x, y) : tile(w, Math.floor(x / TILE), Math.floor(y / TILE)) !== EMPTY;
  const boxHits = (w, x, y, hw, hh) => { if (w.inside) { for (const u of [-hw, 0, hw]) for (const v of [-hh, 0, hh]) if (w.inside(x + u, y + v)) return true; return false; } if (x >= LANE_AT && w.lane) { for (let v = -hh; ; v = Math.min(hh, v + CELL)) { for (let u = -hw; ; u = Math.min(hw, u + CELL)) { if (rough$1(w, x + u, y + v)) return true; if (u >= hw) break; } if (v >= hh) return false; } } for (let ty = Math.floor((y - hh) / TILE); ty <= Math.floor((y + hh) / TILE); ty++) for (let tx = Math.floor((x - hw) / TILE); tx <= Math.floor((x + hw) / TILE); tx++) if (tile(w, tx, ty)) return true; return false; };
  // Moves a box and slides along walls. Returns which sides touched.
  function slide(w, o, dx, dy, hw, hh) { let hit = 0; if (dx) { if (!boxHits(w, o.x + dx, o.y, hw, hh)) o.x += dx; else hit |= 1; } if (dy) { if (!boxHits(w, o.x, o.y + dy, hw, hh)) o.y += dy; else hit |= 2; } return hit; }
  function sight(w, x0, y0, x1, y1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 7); for (let i = 1; i < n; i++) if (solidAt(w, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false; return true; }
  function rayLength(w, x, y, dir, max) { for (let d = 0; d < max; d += 4) if (solidAt(w, x + dir * d, y)) return d; return max; }
  // Opens a door: its tiles are gone at once, and the drawing slides after them.
  function lock(w, d) { d.open = false; for (const i of d.tiles) { w.tiles[i] = GATE; w.changed.push(i); } w.version++; }
  function unlock(w, d) { if (d.open) return; d.open = true; for (const i of d.tiles) { w.tiles[i] = EMPTY; w.changed.push(i); } w.version++; }
  function clearTile(w, i) { w.tiles[i] = EMPTY; w.hp.delete(i); w.version++; w.changed.push(i); }
  // Steps to reach a tile from every tile near it: enemies use it to go round walls.
  function flow(w, tx, ty, rx = 34, ry = 26, out) {
    const x0 = Math.max(0, tx - rx), y0 = Math.max(0, ty - ry), W = Math.min(MAP_W, tx + rx + 1) - x0, H = Math.min(MAP_H, ty + ry + 1) - y0, dist = out?.dist?.length === W * H ? out.dist : new Int16Array(W * H), queue = []; dist.fill(-1); const s = (ty - y0) * W + tx - x0; dist[s] = 0; queue.push(s);
    for (let q = 0; q < queue.length; q++) { const i = queue[q], x = i % W, y = (i - x) / W, d = dist[i] + 1; if (x && dist[i - 1] < 0 && !w.tiles[(y0 + y) * MAP_W + x0 + x - 1]) { dist[i - 1] = d; queue.push(i - 1); } if (x < W - 1 && dist[i + 1] < 0 && !w.tiles[(y0 + y) * MAP_W + x0 + x + 1]) { dist[i + 1] = d; queue.push(i + 1); } if (y && dist[i - W] < 0 && !w.tiles[(y0 + y - 1) * MAP_W + x0 + x]) { dist[i - W] = d; queue.push(i - W); } if (y < H - 1 && dist[i + W] < 0 && !w.tiles[(y0 + y + 1) * MAP_W + x0 + x]) { dist[i + W] = d; queue.push(i + W); } }
    return { x0, y0, W, H, dist, room: queue.length / dist.length }; // `room`: how much of it is open
  }
  // Whether that map gets to a point: with it, nothing takes the ship behind a shut door or a wall.
  const arrives = (f, x, y) => { const a = Math.floor(x / TILE) - f.x0, b = Math.floor(y / TILE) - f.y0; return a >= 0 && b >= 0 && a < f.W && b < f.H && f.dist[b * f.W + a] >= 0; };
  function downhill(f, x, y) { // Direction of the next step, or null.
    const tx = Math.floor(x / TILE) - f.x0, ty = Math.floor(y / TILE) - f.y0, at = (a, b) => a < 0 || b < 0 || a >= f.W || b >= f.H ? -1 : f.dist[b * f.W + a]; let best = at(tx, ty), go = null; if (best <= 0) return null;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const d = at(tx + a, ty + b); if (d >= 0 && d < best) { best = d; go = [tx + a, ty + b]; } } if (!go) return null; const dx = (go[0] + f.x0 + .5) * TILE - x, dy = (go[1] + f.y0 + .5) * TILE - y, l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l];
  }

  // The arrows at the edge of the screen: they help whoever is lost, without leading by the hand.
  // `lost`: seconds without completing anything of what has to be done before the way is shown. `beyond`: how far past the edge a treasure is noticed.
  // In the story mode what comes next is always one place, and its way is shown from the beginning. `ahead`: how many steps of it, and `again`: seconds before it is looked for again when the walls have changed.
  const GUIDE$1 = { lost: 300, beyond: [420, 260], ahead: 20, again: 1.5 };
  const TREASURE = new Set(['chest', 'relic', 'jewel', 'scale', 'hulk']);
  // How much of the region is done. Only going up counts: a pod that falls is no progress.
  const done = g => g.bossOf[g.here] * 1e4 + g.round[g.here] * 1e3 + g.beacons[g.here] * 100 + (g.cargo || 0) * 10 + (g.load ? 1 : 0);
  function stepGuide(g) { const w = g.way ||= { here: -1, done: 0, since: 0 }, now = done(g); if (g.here !== w.here || now > w.done) w.since = g.time; w.here = g.here; w.done = now; }
  const lost = g => !!g.way && (!!g.tale || g.time - g.way.since >= GUIDE$1.lost);
  // The nearest treasure that is just outside the picture, or null.
  function treasure(g, inSight = () => false) {
    const p = g.player, [w, h] = GUIDE$1.beyond; let best = null, far = Infinity;
    for (const o of g.items) { if (!TREASURE.has(o.kind) && !o.pod || o.gone || o.shown != null || inSight(o)) continue; const x = Math.abs(o.x - p.x), y = Math.abs(o.y - p.y), d = Math.hypot(x, y); if (x < g.view.w + w && y < g.view.h + h && d < far && (o.region ?? g.here) === g.here) { best = o; far = d; } }
    return best;
  }
  // The way to a place by where the ship can go: a point of it a little farther on, and how long it is. `n`: which one it is, when there are two.
  function route(g, o, n = 0) {
    const p = g.player, w = g.world, tx = Math.floor(o.x / TILE), ty = Math.floor(o.y / TILE), all = g.roads ||= [], R = all[n] ||= {}, key = tx + ',' + ty, straight = { x: o.x, y: o.y, far: Math.hypot(o.x - p.x, o.y - p.y) };
    if (R.key !== key || R.version !== w.version && !(g.time < R.next)) { const moved = R.key && R.key !== key && g.time < R.next; if (!moved) { R.key = key; R.version = w.version; R.next = g.time + GUIDE$1.again; R.map = flow(w, tx, ty, REGION_W, MAP_H, R.map); } }
    if (!arrives(R.map, p.x, p.y)) return straight; const f = R.map, at = (a, b) => a < 0 || b < 0 || a >= f.W || b >= f.H ? -1 : f.dist[b * f.W + a]; let x = Math.floor(p.x / TILE) - f.x0, y = Math.floor(p.y / TILE) - f.y0; const left = at(x, y); if (left <= GUIDE$1.ahead) return straight;
    for (let i = 0, d = left; i < GUIDE$1.ahead; i++, d--) { const go = [[1, 0], [0, 1], [-1, 0], [0, -1]].find(([a, b]) => at(x + a, y + b) === d - 1); if (!go) break; x += go[0]; y += go[1]; } return { x: (x + f.x0 + .5) * TILE, y: (y + f.y0 + .5) * TILE, far: Math.max(straight.far, left * TILE) };
  }

  // The clock of a fight against a boss, and of what stands on the way of the ship. It runs at the pace of the ship: whoever has a slow one gets longer warnings, slower charges and slower shots, all in the same measure, so that every blow can be dodged with any ship. Only what the boss does: the ship, its weapons and its shields keep their own time.
  // `v`: speed of the ship. `full`: the speed from which nothing is held back.
  const tempo = (v, full, least = data.FAIR.least) => Math.max(least, Math.min(1, v / full));

  // The end of a boss. It does not vanish: its body stays for a while, falling and blowing up, and one great explosion takes it away.
  // A boss in pieces comes apart: each piece comes loose in its turn, and falls slowly, turning, until it lies on the floor. One made of a single drawing sinks whole and leans over.
  // It hurts nobody and stops nothing: what the boss leaves and its portals are there from the first moment. Drawn in draw/wreck-show.js.
  //   `g.wreck`: `f`, the boss as it died; `t`; `still`, one that only stops (the last one of the story): it stays where it was, whole and without a light; `parts`: middle (`x`, `y`), turn (`a`, `va`), speed, half of its height (`low`), seconds until it comes loose (`wait`), `down` once it lies on the floor. The pieces of a rig bring their drawing (`key`, `k`, `face`...).
  const { sin: sin$h, cos: cos$d, min: min$d, max: max$c, abs: abs$e, floor: floor$3 } = Math;
  // Chance of its own: a corpse does not change the luck of the run.
  const luck$1 = n => { const v = sin$h(n * 127.1 + 11.7) * 43758.5453; return v - floor$3(v); };
  // One of the pieces: the larger, the more often, so that the fire is where most of the body is.
  const most = (all, u) => { let left = u * all.reduce((s, q) => s + q.wide * q.low, 0); return all.find(q => (left -= q.wide * q.low) <= 0) || all[0]; };
  function fall(g, f) {
    const parts = [], P = data.RIG[f.kind]?.pieces; if (P) for (const s of f.shapes || []) {
      const q = P[s.key]; if (!q || !(s.alpha > .1)) continue; const flip = s.free ? s.face > 0 : f.dir > 0, a = flip && !s.free ? -s.a : s.a, u = (q.w / 2 - q.at[0]) * s.k * (flip ? -1 : 1), v = (q.h / 2 - q.at[1]) * s.k, n = parts.length, x = (s.free ? s.x : f.x - f.dir * s.x) + u * cos$d(a) - v * sin$h(a), y = (s.free ? s.y : f.y + s.y) + u * sin$h(a) + v * cos$d(a); if (y > arena(f.region).y1) continue; // under the floor already
      parts.push({ key: s.key, k: s.k, dim: s.dim, face: flip ? 1 : -1, alpha: s.alpha, x, y, a, wide: q.w * s.k, low: min$d(q.w, q.h) * s.k * .42, vx: (x - f.x) * data.WRECK.apart + (luck$1(n) - .5) * 14, vy: 0, va: (luck$1(n + 40) < .5 ? -1 : 1) * (data.WRECK.turn[0] + (data.WRECK.turn[1] - data.WRECK.turn[0]) * luck$1(n + 80)), wait: data.WRECK.loose * luck$1(n + 120) });
    }
    if (!parts.length) { const [w, h] = f.own?.size || f.size || data.DOME.size[f.kind] || [data.FOES[f.kind].r * 4, data.FOES[f.kind].r * 2]; parts.push({ whole: true, x: f.x + (f.mid?.[0] || 0), y: f.y + (f.mid?.[1] || 0), a: f.tilt || 0, wide: w * .8, low: h * .36, vx: 0, vy: 0, va: -(f.dir || 1) * data.WRECK.lean / 8, wait: .6 }); }
    g.wreck = { f, t: 0, n: 0, next: .15, still: !!f.hushes, parts, lane: !!g.lane, region: g.here };
  }
  function stepWreck(g, dt) {
    const w = g.wreck; if (!w) return; if (Math.floor(w.region) !== g.here || w.lane !== !!g.lane) { g.wreck = null; return; } w.t += dt; if (w.still) return; const floorY = x => w.lane ? ground$1(g.world, x, 1) : arena(w.region).y1;
    for (const q of w.parts) {
      if ((q.wait -= dt) > 0) { q.jolt = (luck$1(floor$3(w.t * 30) + q.x) - .5) * 3; continue; } q.jolt = 0; if (q.down) continue; q.v ??= max$c(data.WRECK.v, (floorY(q.x) - q.y) / 5); q.vy = min$d(q.v, q.vy + data.WRECK.g * dt); /* what starts very high falls faster: all of it has to arrive */ q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.va * dt; if (q.whole && abs$e(q.a) > data.WRECK.lean) q.va = 0;
      if (q.y + q.low >= floorY(q.x)) { q.y = min$d(q.y, max$c(floorY(q.x) - q.low, q.y - q.vy * dt)); q.down = true; emit(g, 'boom', { x: q.x, y: q.y + q.low * .6, r: 20, kind: 'wreck' }); }
    }
    // More and more often, and larger and larger, all over what is left of it.
    if ((w.next -= dt) <= 0) { const n = ++w.n, q = most(w.parts, luck$1(n)), u = min$d(1, w.t / data.WRECK.life); w.next = (data.WRECK.every[0] + (data.WRECK.every[1] - data.WRECK.every[0]) * u ** .5) * (.8 + .4 * luck$1(n + 7)); emit(g, 'boom', { x: q.x + (luck$1(n + 3) - .5) * q.wide * .8, y: q.y + (luck$1(n + 5) - .5) * q.low * 1.8, r: (data.WRECK.size[0] + (data.WRECK.size[1] - data.WRECK.size[0]) * u * u) * (.8 + .4 * luck$1(n + 9)), kind: 'wreck' }); }
    if (w.t < data.WRECK.life) return;
    const x = w.parts.reduce((s, q) => s + q.x, 0) / w.parts.length, y = w.parts.reduce((s, q) => s + q.y, 0) / w.parts.length; emit(g, 'boom', { x, y, r: 46, kind: 'wreck' }); emit(g, 'perish', { x, y, kind: w.f.kind, at: w.parts.map(q => [q.x, q.y, q.wide, q.low]) }); g.wreck = null;
  }

  // The icicles of the ice stage and the spines of the lava stage. They come out from behind the ceiling at different heights; when the ship comes near some tremble, with small rubble, and then come loose and fall; others only tremble, and others do nothing. Some shut the way.
  // Shots crack them in three steps, and then they come apart: each piece falls on its own, turning, and breaks against the ground.
  const bodyOf = f => data.HANG[f.skin]['body' + f.shape];
  const cracksOf = f => Math.max(data.ICICLE.cracks.filter(v => f.hp / f.max <= v).length, f.s === 'shake' ? 1 : f.s === 'fall' ? 2 : 0);
  const bitsOf = ({ shape, skin }) => Object.keys(data.HANG[skin]).filter(k => k.startsWith(`bit${shape}_`));
  // The piece that something of this size touches.
  const bitAt = (f, x, y, w = 0, h = 0) => f.bits.find(b => !b.gone && ((x - b.x) / (data.HANG[f.skin][b.id].w * f.k * .42 + w)) ** 2 + ((y - b.y) / (data.HANG[f.skin][b.id].h * f.k * .45 + h)) ** 2 < 1);
  // Whether it touches something of this size: strip by strip, as its drawing.
  function touchesIce(f, x, y, w = 0, h = 0) {
    if (f.s === 'bare') return false; if (f.s === 'apart') return !!bitAt(f, x, y, w, h); const B = bodyOf(f), n = B.rows.length, one = B.long * f.k / n, v = y - f.y0 - f.drop;
    for (let i = Math.max(0, Math.floor((v - h) / one)); i <= Math.min(n - 1, Math.floor((v + h) / one)); i++) { const [a, b] = B.rows[i], u = (x - f.x0) * f.flip; if (u + w > a * f.k && u - w < b * f.k) return true; } return false;
  }
  function moveIce(g, f, dt) {
    f.s ||= 'hang'; f.drop ||= 0; f.max ||= f.hp; const long = bodyOf(f).long * f.k, p = g.player;
    if (f.s === 'hang' && !f.stay && f.x0 < right(g) - 10 && f.x0 - p.x < f.near && f.x0 > p.x - (f.free ? f.near : 30) && (!f.free || p.y > f.out && sight(g.world, f.x0, f.out + long + 8, p.x, p.y))) { f.s = 'shake'; f.wind = 0; emit(g, 'icecrack', { skin: f.skin, x: f.x0, y: f.out, k: f.k }); }
    else if (f.s === 'shake' && (f.wind += dt) >= data.ICICLE.warn) { if (f.fate === 'scare') { f.s = 'hang'; f.stay = true; } else { f.s = 'fall'; f.v = 0; emit(g, 'loose', { skin: f.skin, x: f.x0, y: f.out, k: f.k }); } }
    else if (f.s === 'fall') { f.v = Math.min(data.ICICLE.top, f.v + data.ICICLE.g * dt); f.drop += f.v * dt; if (solidAt(g.world, f.x0 + (bodyOf(f).rows.at(-1)[0] + 6) * f.k * f.flip, f.y0 + f.drop + long - 5) && f.drop + f.y0 + long > f.out + 20) comeApart(g, f, f.v * .35); }
    else if (f.s === 'apart') {
      for (const b of f.bits) { if (b.gone || (b.wait -= dt) > 0) continue; b.v = Math.min(data.ICICLE.top, b.v + data.ICICLE.g * dt); b.y += b.v * dt; b.x += b.vx * dt; b.a += b.w * dt; const foot = b.y + data.HANG[f.skin][b.id].h * f.k * .4; if (foot > f.out + 16 && solidAt(g.world, b.x, foot)) crumble$1(g, f, b); }
      if (f.bits.every(b => b.gone)) f.s = 'bare';
    }
    f.x = f.x0; f.y = f.y0 + f.drop + long * .45; if (f.x0 < left(g) - 120) f.gone = true;
  }
  // The pieces, where they were in the whole one.
  function comeApart(g, f, v = 0) {
    const ids = bitsOf(f), spin = () => (g.rng() - .5) * 2.4; f.bits = ids.map((id, i) => ({ id, x: f.x0 + data.HANG[f.skin][id].off[0] * f.k * f.flip, y: f.y0 + f.drop + data.HANG[f.skin][id].off[1] * f.k, v, vx: (i % 2 ? 1 : -1) * (6 + g.rng() * 16), a: 0, w: spin(), wait: (ids.length - 1 - i) * data.ICICLE.lag }));
    f.s = 'apart'; f.hp = 1; emit(g, 'shatter', { skin: f.skin, x: f.x0, y: f.y0 + f.drop, k: f.k, long: bodyOf(f).long * f.k, all: true });
  }
  function crumble$1(g, f, b) { b.gone = true; emit(g, 'shatter', { skin: f.skin, x: b.x, y: b.y - data.HANG[f.skin][b.id].h * f.k * .4, k: f.k, long: data.HANG[f.skin][b.id].h * f.k * .8 }); }
  function hitIce(g, f, dmg, q) {
    if (!f.s || f.s === 'bare') return false; f.flash = .08; if (f.s === 'apart') { const b = bitAt(f, q.x, q.y, q.r + 2, q.r + 2); if (b) crumble$1(g, f, b); return !!b; }
    const was = cracksOf(f); f.hp -= dmg; if (f.hp <= 0) comeApart(g, f, f.v || 0); else if (cracksOf(f) > was) emit(g, 'icecrack', { skin: f.skin, x: f.x0, y: q?.y ?? f.y, k: f.k, hit: true }); return true;
  }

  // The teeth of the flesh stage, and the roots of the forest one: mouths of several, one from the floor and the next from the ceiling. A closed one is opened by shooting its teeth, that go down for a while, tremble and shut at once; an open one shuts, tooth by tooth, on the ship that goes through. They never break. Those of the long throat (`firm`, throat.js) shut one after another behind the ship and do not open again, whatever hits them. Numbers in data/teeth.js.
  // The numbers of its kind, and its picture now: a root has one for each moment.
  const kind = f => f.skin ? data.ROOT : data.TOOTH;
  const poseOf$3 = f => { const n = data.ROOT.poses.length - 1; if (f.s === 'up') return n + Math.min(data.ROOT.vines, Math.floor((f.old ?? 9) * data.ROOT.fps)); let i = 0; while (i < n && data.ROOTS['root' + i].tall / data.ROOTS['root' + n].tall < (f.up ?? 1) - .02) i++; return i; };
  const toothOf = f => f.skin ? data.ROOTS['root' + poseOf$3(f)] : data.TEETH['tooth' + f.shape];
  // Where its tip is now.
  const tipOf$1 = f => f.out - f.side * (f.skin ? toothOf(f).tall * f.k * Math.cos(f.tilt) : f.high * (f.up ?? 1));
  function touchesTooth(f, x, y, w = 0, h = 0) {
    const B = toothOf(f), n = B.rows.length, one = (B.tall ?? B.long) * f.k / n; let v = (y - tipOf$1(f)) * f.side, side = x - f.x0; if (f.skin) { const c = Math.cos(f.tilt), s = Math.sin(f.tilt), d = (y - f.out) * f.side; v = d * c - side * s + B.tall * f.k; side = side * c + d * s; }
    for (let i = Math.max(0, Math.floor((v - h) / one)); i <= Math.min(n - 1, Math.floor((v + h) / one)); i++) { const [a, b] = B.rows[i], u = side * f.flip; if (u + w > a * f.k && u - w < b * f.k) return true; } return false;
  }
  function moveTooth(g, f, dt) {
    f.s ||= f.trap ? 'open' : 'up'; f.up ??= f.trap ? kind(f).rest : 1; const p = g.player, { left: down, rest } = kind(f); f.old = f.s === 'up' ? (f.old ?? 9) + dt / (f.pace || 1) : 0; f.wind = (f.wind || 0) + dt; const say = type => emit(g, type, { x: f.x0, y: f.out, side: f.side, k: f.k, skin: f.skin });
    if (f.s === 'open') { if (f.firm ? f.x0 < (g.snares.front ?? -1e9) + g.snares.lead : !f.calm && f.x0 - p.x < data.TOOTH.near && f.x0 - p.x > -45 && !(g.lane?.down > 0) && (!f.free || (f.out - p.y) * f.side > -10 && (f.out - p.y) * f.side < f.high + 50)) { f.s = 'warn'; f.wind = data.TOOTH.warn - data.TOOTH.trap; f.from = rest; say('toothwarn'); } }
    // In a normal map, a mouth that shut opens again when the ship is away, so that it can always come back.
    else if (f.free && f.trap && f.s === 'up' && !f.firm) { if (f.old - 9 > data.SNARE.reopen || f.old < 9 && f.old > data.SNARE.reopen) if (Math.hypot(f.x0 - p.x, f.y - p.y) > data.SNARE.away) { f.s = 'sink'; f.wind = 0; f.back = true; } }
    else if (f.s === 'sink') { f.up = 1 - (1 - down) * Math.min(1, f.wind / data.TOOTH.sink) ** .7; if (f.wind >= data.TOOTH.sink) { f.s = f.back ? 'open' : 'low'; f.wind = 0; f.from = down; if (f.back) { f.up = rest; f.back = false; } } }
    else if (f.s === 'low' && f.wind >= data.TOOTH.low) { f.s = 'warn'; f.wind = 0; say('toothwarn'); }
    else if (f.s === 'warn' && f.wind >= data.TOOTH.warn && !(f.firm && f.x0 > g.snares.front)) { f.s = 'snap'; f.wind = 0; }
    else if (f.s === 'snap') { f.up = f.from + (1 - f.from) * Math.min(1, f.wind / data.TOOTH.snap); if (f.wind >= data.TOOTH.snap) { f.s = 'up'; f.up = 1; f.hp = f.maxHp; emit(g, 'toothsnap', { x: f.x0, y: tipOf$1(f), side: f.side, k: f.k, skin: f.skin }); } }
    f.x = f.x0; f.y = tipOf$1(f) + f.side * f.high * f.up * .4; if (f.x0 < left(g) - 120) f.gone = true;
  }
  // A blow. Down, it feels nothing: it does not stay there for ever.
  function hitTooth(g, f, dmg) {
    if (f.s !== 'up' || f.x0 > right(g) + 6) return false; if (f.firm) return true; f.flash = .08; f.hp -= dmg; if (f.hp <= 0) { f.s = 'sink'; f.wind = 0; emit(g, 'toothdown', { x: f.x0, y: f.out, side: f.side, k: f.k, skin: f.skin }); } return true;
  }

  // The columns of energy of the temple: they come out of the floor and of the ceiling, and nothing breaks them. Numbers in data/teeth.js.
  // How it is now: null when there is nothing; `warn` from 0 to 1 while only its foot shines; and then the part of its height that is out and how thick it is.
  // In a normal map the three of a place light up together or not at all, each time round (`turn`: when each one goes, of its place `spot`).
  const lit = (g, v, t) => { let n = Math.imul(g.seed + v.spot * 977 + Math.floor(t / data.COLUMN.period + v.turn) * 7919, 2654435761); n = Math.imul(n ^ n >>> 15, 2246822519); return ((n ^ n >>> 13) >>> 0) / 4294967296 < data.SNARE.wake.share; };
  function columnAt(g, v) {
    if (v.spot != null && !g.lane && !lit(g, v, g.snares.t)) return null;
    let t = ((g.lane?.t ?? g.snares.t) + v.phase * data.COLUMN.period) % data.COLUMN.period; if (t < data.COLUMN.warn) return { warn: t / data.COLUMN.warn, out: 0, thick: 0 }; if ((t -= data.COLUMN.warn) < data.COLUMN.rise) return { out: t / data.COLUMN.rise, thick: 1 }; if ((t -= data.COLUMN.rise) < data.COLUMN.hold) return { out: 1, thick: 1 }; if ((t -= data.COLUMN.hold) < data.COLUMN.fall) return { out: 1, thick: 1 - t / data.COLUMN.fall }; return null;
  }
  const scorches = (g, v, x, y, w = 0, h = 0) => { const s = columnAt(g, v); return !!s && s.thick > .35 && Math.abs(x - v.x) < data.COLUMN.half * s.thick + w && (v.y - y) * v.side < v.high * s.out + h; };
  function stepColumns(g) {
    const p = g.player; for (const v of g.world.columns) { if (v.x > right(g) + 40 || v.x < p.x - 700) continue; const s = columnAt(g, v), now = !s ? 0 : s.thick ? 2 : 1; if (now !== v.was && v.x < right(g)) { if (now === 1) emit(g, 'columnwarn', { x: v.x, y: v.y }); if (now === 2) emit(g, 'column', { x: v.x, y: v.y, side: v.side }); } v.was = now; if (scorches(g, v, p.x, p.y, 12, 4)) strikeShip(g, data.LANE.hit.normal, 'column'); }
  }

  // The hook and the magnet of the scrapyard (data/strip.js). Nothing breaks them. No drawing here.
  // The hook waits, turned to the ship; it opens and aims, does not turn any more, and is shot from the floor or the ceiling. If it catches the ship, the blow does nothing, but it winds its chain back and takes the ship to crash against the wall.
  // Who pushes the other way holds on, dragged little by little, and in a while it lets go.
  const HEAD = data.CLAW.head * data.CLAW.k, PALM = data.CLAW.palm * data.CLAW.k, BASE = data.CLAW.base * data.CLAW.k;
  // A point at `d` units from its axis, along the chain. At rest it hangs from the ceiling, or stands on the floor.
  const along = (o, d) => [o.x + Math.sin(o.a) * d, o.y - o.side * Math.cos(o.a) * d];
  const jaw = o => along(o, BASE + o.len + PALM); // where it holds the ship
  const resting = o => data.CLAW.rest[o.side > 0 ? 1 : 0] * data.CLAW.link * data.CLAW.k;
  // The angle, from its rest, to look at a point.
  const facing = (o, x, y) => clamp(Math.atan2(x - o.x, Math.max(1, (o.y - y) * o.side)), -0.95, data.CLAW.turn);
  const put$3 = (o, s) => { o.s = s; o.t = 0; }, drop$2 = (g, o, slip) => { if (g.lane.caught === o) g.lane.caught = null; put$3(o, 'reel'); o.ready = slip ? data.CLAW.spare + 1 : data.CLAW.wait; g.lane.spare = data.CLAW.spare; };
  function stepClaw(g, o, dt, real) {
    const L = g.lane, p = g.player, near = o.x < right(g) + 20 && o.x > left(g) - 60; o.t += dt; if (!near && o.s === 'rest') return; const calm = Math.sin(L.t * 1.7 + o.phase) * (o.side < 0 ? .09 : .04), free = !(L.down > 0) && !L.done && !(L.ward > 0) && !(L.spare > 0) && !(p.inv > 0);
    if (o.s === 'rest') { o.a += (calm - o.a) * Math.min(1, dt * 5); o.open += (.2 - o.open) * Math.min(1, dt * 4); o.ready -= dt; const d = o.x - p.x; if (o.ready <= 0 && !L.caught && !(L.down > 0) && !L.done && d > data.CLAW.near[0] && d < data.CLAW.near[1]) { put$3(o, 'aim'); emit(g, 'clawaim', { x: o.x, y: o.y, side: o.side }); } return; }
    if (o.s === 'aim') { // it leads the ship only by what the screen moves: who moves, leaves its line
      o.open += (1 - o.open) * Math.min(1, dt * 7); const d = Math.hypot(p.x - o.x, p.y - o.y); if (o.t < data.CLAW.aim - data.CLAW.lock) o.a += clamp(facing(o, p.x + L.scroll * (data.CLAW.lock + d / data.CLAW.v), p.y) - o.a, -4.4 * dt, 4.4 * dt); if (o.t >= data.CLAW.aim) { put$3(o, 'fly'); emit(g, 'clawshot', { x: o.x, y: o.y, side: o.side }); } return; }
    if (o.s === 'fly') {
      o.len += data.CLAW.v * dt; const [x, y] = jaw(o), [u, v] = along(o, BASE + o.len + HEAD); if (free && !L.caught && Math.abs(x - p.x) < data.CLAW.r[0] && Math.abs(y - p.y) < data.CLAW.r[1]) { put$3(o, 'hold'); o.strain = 0; o.age = 0; L.caught = o; emit(g, 'clawgrab', { x, y }); return; }
      if (o.len > data.CLAW.reach || solidAt(g.world, u, v)) { if (o.len <= data.CLAW.reach) emit(g, 'clawmiss', { x: u, y: v }); drop$2(g, o); L.spare = 0; } return; }
    if (o.s === 'hold') { // where it is, the ship says (`dragged`)
      if (L.caught !== o || L.down > 0 || L.done) { drop$2(g, o); return; } o.age += real; const dx = p.x - o.x, dy = (o.y - p.y) * o.side, d = Math.hypot(dx, dy); o.a = Math.atan2(dx, dy); o.len = d - BASE - PALM; o.open += (.08 + .5 * o.strain - o.open) * Math.min(1, dt * 12); if (o.strain >= 1) { drop$2(g, o, true); emit(g, 'clawslip', { x: p.x, y: p.y }); } else if (o.len > data.CLAW.reach + 90) drop$2(g, o, true); return; }
    // It winds its chain back.
    o.open += (.45 - o.open) * Math.min(1, dt * 5); o.len += clamp(resting(o) - o.len, -230 * dt, data.CLAW.back * dt); if (Math.abs(o.len - resting(o)) < 1) put$3(o, 'rest');
  }
  // What the hook does to who it holds, for the direction (x, y) in which the ship pushes: how much of its speed is left, and how fast it is dragged.
  function dragged(g, x, y, dt) {
    const o = g.lane.caught; if (!o) return null; const p = g.player, dx = o.x - p.x, dy = o.y + o.side * 14 - p.y, d = Math.hypot(dx, dy) || 1, away = clamp(-(x * dx + y * dy) / d, 0, 1), eff = away > .3 ? away : 0; o.effort = eff; o.strain = Math.max(0, o.strain + (eff ? eff / data.CLAW.free : -0.45) * dt); const v = Math.min(data.CLAW.most, data.CLAW.pull + data.CLAW.more * o.age) * (1 - eff) + data.CLAW.grip * eff; return { slow: data.CLAW.slow, x: dx / d * v, y: dy / d * v };
  }
  // The ship has hit the ground: whatever held it has done its work.
  const crashed = g => { const o = g.lane.caught; if (o) { drop$2(g, o); emit(g, 'clawslam', { x: g.player.x, y: g.player.y, side: o.side }); } };
  // How far down the magnet is, from 0 to 1.
  const ease$6 = u => .5 - .5 * Math.cos(Math.PI * u);
  const lowered = (g, o) => { const q = (g.lane.t + o.phase) % data.MAGNET.cycle; return q < data.MAGNET.down[0] ? 0 : q < data.MAGNET.down[1] ? ease$6((q - data.MAGNET.down[0]) / (data.MAGNET.down[1] - data.MAGNET.down[0])) : q < data.MAGNET.up[0] ? 1 : q < data.MAGNET.up[1] ? ease$6((data.MAGNET.up[1] - q) / (data.MAGNET.up[1] - data.MAGNET.up[0])) : 0; };
  const magnetAt = (g, o) => o.y + lowered(g, o) * o.low; // the upper edge of its drum
  const touching = (g, o, x, y, w, h) => { const top = magnetAt(g, o), d = Math.abs(x - o.x); if (d > data.MAGNET.half + w) return false; if (d < data.MAGNET.cable + w && y > o.y - 30 && y < top + 10) return true; const v = (y - top) / data.MAGNET.high; return v > -h / data.MAGNET.high && v < 1 + h / data.MAGNET.high && d < w + data.MAGNET.half * (v < .3 ? .55 + 1.5 * Math.max(0, v) : v > .75 ? 1 - (v - .75) * 1.5 : 1); };
  const magnetic = (g, x, y, w = 0, h = 0) => g.world.magnets.some(o => touching(g, o, x, y, w, h));
  // Whether something small hits the iron of a hook.
  const clawed = (g, x, y) => g.world.claws.some(o => { if (o.s === 'hold' || Math.abs(o.x - x) > 460) return false; const [u, v] = along(o, BASE + o.len + 32); return Math.abs(u - x) < 17 && Math.abs(v - y) < 22; });
  function stepClaws(g, dt, real) {
    const L = g.lane, p = g.player; L.spare = Math.max(0, (L.spare || 0) - real); if (L.caught && !g.world.claws.includes(L.caught)) L.caught = null; for (const o of g.world.claws) stepClaw(g, o, dt, real); for (const o of g.world.magnets) { const q = (L.t + o.phase) % data.MAGNET.cycle - data.MAGNET.down[0]; if (q >= 0 && q < dt && Math.abs(o.x - L.x) < g.view.w) emit(g, 'magnetdown', { x: o.x, y: o.y }); } if (magnetic(g, p.x, p.y, 14, 5)) strikeShip(g, data.LANE.hit.normal, 'magnet');
  }

  // The nozzles of the forge, that throw a flame from the floor or the ceiling, and the saws of the ice, that turn on their support, half in the ground (data/strip.js). Nothing breaks them. No drawing here.
  const K$3 = data.STRIP.k, C = data.JET.cycle, smooth$1 = z => { const v = clamp(z, 0, 1); return v * v * (3 - 2 * v); };
  // How it is now, as in the viewer: `out`, the part of its flame; `hot`, how much its mouth shines; `warn`, from 0 to 1 while its pilot flame grows.
  function jetAt(g, o) {
    let q = (g.lane.t + o.phase) % data.JET.period; if (q < C.wait) return { out: 0, hot: 0, warn: 0 }; q -= C.wait; if (q < C.warn) { const v = q / C.warn; return { out: 0, hot: (.22 + .78 * v) * (.64 - .36 * Math.cos(v * 6 * Math.PI)), warn: v }; } q -= C.warn; if (q < C.light) return { out: smooth$1(q / C.light), hot: 1, warn: 0 }; q -= C.light; if (q < C.burn) return { out: 1, hot: .87 + .11 * Math.cos(23 * q), warn: 0 }; q -= C.burn;
    if (q < C.out) { const h = 1 - smooth$1(q / C.out); return { out: h, hot: .23 + .77 * h, warn: 0, going: true }; } return { out: 0, hot: Math.max(0, .23 * (1 - (q - C.out) / C.cool)), warn: 0 };
  }
  function burns$1(g, o, x, y, w = 0, h = 0) { const s = jetAt(g, o); if (s.out < .12) return false; const far = o.long * s.out, d = (o.y - y) * o.side; return d > -h && d < far + h && Math.abs(x - o.x) < (data.JET.half[0] + data.JET.half[1] * o.long / K$3) * K$3 * (d > far * .8 ? .5 : 1) + w; }
  const sawn = (g, x, y, w = 0, h = 0) => g.world.wheels.some(o => Math.abs(o.x - x) < 90 && Math.max(0, Math.abs(x - o.x) - w) ** 2 + Math.max(0, Math.abs(y - o.y) - h) ** 2 < (o.r * data.SAW.hurt) ** 2);
  function stepJets(g) {
    const p = g.player; for (const o of g.world.jets) { if (o.x > right(g) + 40 || o.x < p.x - 700) continue; const s = jetAt(g, o), now = s.warn ? 1 : s.out && !s.going ? 2 : 0; if (now !== o.was && o.x < right(g)) { if (now === 1) emit(g, 'jetwarn', { x: o.x, y: o.y }); if (now === 2) emit(g, 'jet', { x: o.x, y: o.y, side: o.side }); } o.was = now; if (burns$1(g, o, p.x, p.y, 12, 4)) strikeShip(g, data.LANE.hit.normal, 'jet'); }
    if (g.world.wheels.length && sawn(g, p.x, p.y, 13, 5)) strikeShip(g, data.LANE.hit.normal, 'saw');
  }

  // The drops of honey that the tentacles of the honeycomb stage spit: they take no life, they leave the ship covered in honey, slow for a while. Numbers in data/stalks.js (`spit`).
  const Q$1 = data.STALK.spit;
  function spit$1(g, x, y) { const p = g.player, a = Math.atan2(p.y - y, p.x - x); ((g.lane || g.snares).drops ||= []).push({ x, y, vx: Math.cos(a) * Q$1.v, vy: Math.sin(a) * Q$1.v, r: Q$1.r, t: 0 }); emit(g, 'spit', { x, y }); }
  function stepDrops(g, dt) {
    const L = g.lane || g.snares, p = g.player; if (!L.drops?.length) return;
    for (const o of L.drops) { o.t += dt; if (o.hit) { if (o.hit === 'ship') { o.x = p.x; o.y = p.y; } if (o.t > .45) o.gone = true; continue; } o.x += o.vx * dt; o.y += o.vy * dt; if (o.t > 5 || o.x < left(g) - 30 || o.x > right(g) + 60) { o.gone = true; continue; } const on = !(L.down > 0) && Math.hypot(o.x - p.x, (o.y - p.y) * 1.3) < o.r + 9; if (!on && !solidAt(g.world, o.x, o.y)) continue; o.hit = on ? 'ship' : 'ground'; o.t = 0; if (on) p.mire = p.mired = Math.max(p.mire || 0, Q$1.secs); emit(g, 'splash', { x: o.x, y: o.y, hit: on }); }
    if (L.drops.some(o => o.gone)) L.drops = L.drops.filter(o => !o.gone);
  }

  // The connector of the honeycomb stage: a tentacle rooted on the floor or on the ceiling that looks for the ship. Each blow takes one of its links, and they grow back one by one.
  // `tilt`: how its root is turned, like its ground. All of it is worked out in its own frame: `x` towards where the ship comes from, `y` away from its ground, both in units from its first joint. Numbers in data/stalks.js.
  const LINK = [data.STALK_PIECES.link.to[0] - data.STALK_PIECES.link.at[0], data.STALK_PIECES.link.to[1] - data.STALK_PIECES.link.at[1]], STEP$1 = Math.hypot(...LINK), TIP = Math.hypot(...data.STALK.body.spike.at(-1).slice(0, 2));
  // Its joints, from the root to the spike: where each piece begins and how it is turned.
  function joints(f) {
    let x = 0, y = 0, a = f.tilt || 0; const out = []; for (let i = 0; i <= f.links; i++) { a += f.bend[i]; out.push([x, y, a]); if (i === f.links) break; const l = f.k * (i === f.links - 1 ? f.fresh : 1), c = Math.cos(a), s = Math.sin(a); x += (LINK[0] * c - LINK[1] * s) * l; y += (LINK[0] * s + LINK[1] * c) * l; } return out;
  }
  // What can be touched of it, in the world: x, y, radius and whether a blow there takes a link.
  function limbs(f) {
    if (f.limbs) return f.limbs; const out = [], way = f.face || 1, put = (list, x, y, a, soft) => { const c = Math.cos(a), s = Math.sin(a); for (const [u, v, r] of list) out.push([f.x0 - (x + (u * c - v * s) * f.k) * way, f.y0 + (y + (u * s + v * c) * f.k) * f.side, r * f.k, soft]); };
    put(data.STALK.body.root, 0, 0, f.tilt || 0, false); joints(f).forEach(([x, y, a], i) => put(i === f.links ? data.STALK.body.spike : data.STALK.body.link, x, y, a, true)); return f.limbs = out;
  }
  const grazes = (f, x, y, w = 0, h = 0) => limbs(f).some(([u, v, r]) => ((u - x) / (r + w)) ** 2 + ((v - y) / (r + h)) ** 2 < 1);
  const rangeOf = (f, i) => i === f.links ? data.STALK.bend.spike : i ? data.STALK.bend.link : data.STALK.bend.root;
  const poseOf$2 = (f, i, P = data.STALK.pose) => i === f.links ? P.spike : i ? P.link ?? (i <= f.links / 2 ? P.low : P.high) : P.root;
  const tipOf = f => { const [x, y, a] = joints(f).at(-1), t = data.STALK.body.spike.at(-1); return [x + (t[0] * Math.cos(a) - t[1] * Math.sin(a)) * f.k, y + (t[0] * Math.sin(a) + t[1] * Math.cos(a)) * f.k]; };
  function moveStalk(g, f, dt) {
    if (!f.bend) { f.habit ||= data.STALK.habits[g.lane?.theme.art]?.[0] || 'chase'; f.links = f.habit === 'sting' ? f.most : Math.min(data.STALK.least, f.most); f.young = f.links < f.most; f.fresh = 1; f.bend = Array.from({ length: f.links + 1 }, (_, i) => poseOf$2(f, i)); f.lack = f.sore = f.wind = 0; f.load = 0; f.s = 'rest'; }
    f.sore = Math.max(0, f.sore - dt / (f.pace || 1)); f.fresh = Math.min(1, f.fresh + dt / data.STALK.out);
    // In a normal map the ship comes from either side: once past it, it turns round. And it only knows of a ship that it sees.
    if (f.free) { const d = f.x0 - g.player.x; if (d * f.face < -34 && f.s === 'rest') { f.face *= -1; f.bend = f.bend.map((b, i) => clamp(-b, ...rangeOf(f, i))); f.limbs = null; } if ((f.peek = (f.peek ?? 0) - dt) <= 0) { f.peek = .2; f.sees = sight(g.world, f.x0, f.y0 - f.side * 40, g.player.x, g.player.y); } }
    const face = f.face || 1, p = g.player, tx = (f.x0 - p.x) * face, ty = (p.y - f.y0) * f.side, away = Math.hypot(tx, ty), whole = (f.most * STEP$1 + TIP) * f.k, seen = f.x0 < right(g) + 40 && !(g.lane?.down > 0) && (f.free ? f.sees : tx > -120), near = seen && away < whole + data.STALK.far;
    // One that is `calm` this time grows and sways, but lets the ship be.
    // The first time it only grows when the ship is near. What is cut off comes back always.
    if (f.links < f.most && (!f.young || near) && (f.lack += dt) >= (f.young ? data.STALK.sprout : data.STALK.grow)) { f.lack = 0; const a = f.bend.pop(), [lo, hi] = f.links ? data.STALK.bend.link : data.STALK.bend.root, q = clamp(a * .5, lo, hi); f.bend.push(q, clamp(a - q, ...data.STALK.bend.spike)); f.links++; f.fresh = 0; if (f.links === f.most) f.young = false; }
    const was = f.hunt, say = type => emit(g, type, { x: f.x0, y: f.y0, side: f.side }); let v = data.STALK.v[f.habit], goal = null, pose = data.STALK.pose; f.hunt = false;
    if (f.habit === 'sting') {
      const Q = data.STALK.sting; f.wind += dt; if (f.s === 'rest' && !f.calm && f.wind >= Q.rest && f.links && f.x0 < right(g) - 10 && seen && away < (f.links * STEP$1 + TIP) * f.k + Q.near) { f.s = 'coil'; f.wind = 0; f.mark = null; say('stalk'); }
      if (f.s === 'coil') { pose = Q.pose; v = Q.back; if (f.wind >= Q.coil - Q.lock) f.mark ||= [tx, ty]; if (f.wind >= Q.coil) { f.s = 'dash'; f.wind = 0; say('sting'); } } else if (f.s === 'dash') { goal = f.mark; v = Q.v; f.hunt = true; if (f.wind >= Q.dash) { f.s = 'stay'; f.wind = 0; } } else if (f.s === 'stay') { goal = f.mark; v = 0; f.hunt = true; if (f.wind >= Q.stay) { f.s = 'rest'; f.wind = 0; } }
    } else if (near && !f.calm) { f.hunt = true; goal = [tx, ty]; if (!was && f.x0 < right(g)) say('stalk'); }
    const all = joints(f), tip = tipOf(f), rate = v * dt / all.reduce((n, [x, y]) => n + Math.hypot(tip[0] - x, tip[1] - y), 0) * (goal || pose !== data.STALK.pose ? 1 : .6);
    // Its spike does not go into the ground: when it gets there, it opens up.
    const buried = solidAt(g.world, f.x0 - tip[0] * face, f.y0 + tip[1] * f.side) && Math.hypot(...tip) > TIP * f.k * .5, close = goal && Math.hypot(goal[0] - tip[0], goal[1] - tip[1]) < 6;
    all.forEach(([x, y], i) => { const sway = pose === data.STALK.pose ? Math.sin(f.t * data.STALK.sway[1] + f.seed - i * .7) * data.STALK.sway[0] : 0; let d = buried && f.s !== 'dash' ? -0.2 - f.bend[i] : goal ? close ? 0 : Math.atan2(goal[1] - y, goal[0] - x) - Math.atan2(tip[1] - y, tip[0] - x) : poseOf$2(f, i, pose) + sway - f.bend[i]; d = Math.atan2(Math.sin(d), Math.cos(d)); f.bend[i] = clamp(f.bend[i] + clamp(d, -rate, rate), ...rangeOf(f, i)); });
    if (f.habit === 'spit') { const Q = data.STALK.spit; if (seen && !f.calm && away < Q.far && f.x0 < right(g) && tx > 0) { f.wind += dt; f.load = clamp((f.wind - Q.every + Q.load) / Q.load, 0, 1); if (f.wind >= Q.every) { f.wind = f.load = 0; const [x, y] = tipOf(f); spit$1(g, f.x0 - x * face, f.y0 + y * f.side); } } else { f.wind = Math.min(f.wind, Q.every - Q.load); f.load = 0; } }
    f.limbs = null; const m = limbs(f).at(-4); f.x = m[0]; f.y = m[1]; if (f.x0 < left(g) - 330) f.gone = true;
  }
  // A blow. It takes the last link, whatever its strength; the root feels nothing, and the spike stays. False when it does nothing.
  function sever(g, f, q) {
    if (!f.bend || q !== f && q.r != null && !limbs(f).some(([x, y, r, soft]) => soft && Math.hypot(q.x - x, q.y - y) < r + q.r + 12)) return false; if (f.sore > 0) return true; f.flash = .1; if (!f.links) return false;
    const [x, y, a] = joints(f)[f.links - 1], at = [x + LINK[0] * .5 * f.k - LINK[1] * Math.sin(a) * .5 * f.k, y + LINK[1] * Math.cos(a) * .5 * f.k]; const spike = f.bend.pop(), last = f.bend.pop(); f.bend.push(clamp(last + spike, ...data.STALK.bend.spike)); f.links--; f.fresh = 1; f.sore = data.STALK.wait; f.lack = 0; f.young = false; f.limbs = null;
    emit(g, 'severed', { x: f.x0 - at[0] * (f.face || 1), y: f.y0 + at[1] * f.side, k: f.k }); return true;
  }

  // What stands on the ground and moves in the last four side stages of the author (data/mounts.js): how it is at a moment and what it touches. Where each one goes is in mounting.js. No drawing here: draw/strip-rigs.js.
  // Each one is measured from its foot, in pixels of the viewer: `u` across and `v` away from the ground.
  const K$2 = data.STRIP.k, { sin: sin$g, cos: cos$c, min: min$c, max: max$b, abs: abs$d, PI: PI$a } = Math, TAU$8 = PI$a * 2, smooth = z => { const v = clamp(z, 0, 1); return v * v * (3 - 2 * v); }, mod$1 = (v, n) => (v % n + n) % n;
  // ── How each one is ── `warn`: from 0 to 1 while it is about to come out. `head`: what can be broken; `spots`: the rest of what hurts, both as [u, v, radius]. `out`: how far out it is.
  const ramp$2 = (t, [a, b, c, d]) => smooth((t - a) / (b - a)) * (1 - smooth((t - c) / (d - c)));
  function clockOf(t) { const A = data.MOUNT.archive, q = mod$1(t, A.period); return { t: q, charge: ramp$2(q, A.charge), extend: ramp$2(q, A.extend), trap: ramp$2(q, A.trap), power: ramp$2(q, A.power) }; }
  // Of the plants: how far out, how much it shines and how open its jaws are.
  function bloom(t) {
    const [wait, warn, jump, bite, hold, back] = data.MOUNT.plant.steps; let q = mod$1(t, data.MOUNT.plant.period); if (q < wait) return { ext: 0, hot: .055, open: .12 + .04 * sin$g(q * TAU$8 / wait) }; q -= wait; if (q < warn) { const v = q / warn; return { ext: .09 * smooth(v), hot: .12 + .6 * v + .12 * sin$g(v * PI$a * 5), open: .12 + .66 * smooth(v), warn: v }; } q -= warn;
    if (q < jump) { const v = smooth(q / jump); return { ext: .09 + .91 * v, hot: .72 + .23 * q / jump, open: .78 - .09 * v }; } q -= jump; if (q < bite) { const v = smooth(q / bite); return { ext: 1, hot: .95 - .6 * v, open: .69 * (1 - v) }; } q -= bite; if (q < hold) return { ext: 1 - .04 * smooth(q / hold), hot: .35 - .27 * q / hold, open: 0 }; q -= hold;
    if (q < back) { const v = smooth(q / back); return { ext: .96 * (1 - v), hot: .08 - .025 * v, open: .12 * v }; } return { ext: 0, hot: .055, open: .12 };
  }
  const beads = (u, v0, v1, r) => { const out = []; for (let v = v0; v < v1; v += r * 1.5) out.push([u, v, r]); return out; };
  function poseOf$1(o, time) {
    const m = data.MOUNT[o.kind], d = o.d, t = mod$1(time, m.period || 1e9);
    if (o.kind === 'orbit') { const a = TAU$8 * t / m.period; return { head: [cos$c(a) * o.wide, -sin$g(a) * o.tall, o.r * .9], spots: [], out: 1, turn: a * 2 }; }
    if (o.kind === 'arm' || o.kind === 'moray') {
      const h = m.head * d, base = m.from * d, neck = o.long - m.tip * h - base, power = ramp$2(t, [m.out[0], m.out[0] + m.out[1], m.out[2], m.out[2] + m.out[3]]), reach = (neck + h) * power - h, pt = q => { const v = clamp(q / neck, 0, 1); return d * v * (m.sway[0] * sin$g(5.2 * v - 2.15 * t + .6) + m.sway[1] * sin$g(2.4 * v - 2.15 * t)); }, tilt = q => Math.atan2(pt(q + 3) - pt(q - 3), 6), links = [];
      for (let j = 14; j >= 0; j--) { const q = reach - j * neck / 14; if (q > -45) links.push([pt(q), base + q, m.link * d, tilt(q), j]); } const top = pt(reach); return { warn: t < m.out[0] ? t / m.out[0] : 0, out: power, links, nose: [top, base + reach, tilt(reach - .01), h], head: power > .02 ? [top + sin$g(tilt(reach)) * h * .38, base + reach + h * .38, h * .4] : null, spots: links.filter(q => q[1] > base).map(([u, v, w]) => [u, v, w * .36]) };
    }
    if (o.kind === 'star') { const disk = min$c(d * m.disk, o.long * .78), far = o.long - disk * .49 - 18 * d; return { out: 1, disk, far, turn: TAU$8 * t / m.period, head: [0, far, disk * .43], spots: beads(0, 10 * d, far - disk * .4, 17 * d) }; }
    if (o.kind === 'ram') { const u = (t - m.warn) / (m.period - m.warn), p = clamp(min$c(u * 7, (1 - u) * 2.1), 0, 1), out = m.rest * d + (o.long - m.rest * d) * p, h = m.head * d; return { warn: t < m.warn ? t / m.warn : 0, out: p, far: out, head: [0, out - h * .42, h * .46, m.wide * d], stem: [m.wide * d * .62, 0, out - h * .8], spots: [] }; }
    if (o.kind === 'snap' || o.kind === 'thorn') {
      const q = bloom(time), long = o.long - m.neck * d, rest = d * m.rest, len = rest + (long - rest) * q.ext, a = time * TAU$8 / data.MOUNT.plant.period, sway = .126 * d * sin$g(a * 2 + o.i) * (.8 - .6 * q.ext), arc = .133 * d * cos$c(a * 3) * q.ext, n = max$b(4, Math.ceil(long / (d * .225))), at = u => [sway * u + arc * sin$g(u * TAU$8), len * u]; const links = []; for (let j = n; j >= 0; j--) { const u = j / n; links.push([...at(u), d * (.419 - .073 * u), Math.atan2(sway + arc * TAU$8 * cos$c(u * TAU$8), len)]); }
      const lean = sway / d * .69; return { warn: q.warn || 0, out: q.ext, hot: q.hot, open: q.open, links, nose: [sway, len, lean], turn: 4 * a + o.i + .67 * q.ext, head: o.kind === 'thorn' ? [sway, len, d * .66] : [sway + sin$g(lean) * d * .4, len + d * .4, d * (.3 + .16 * q.open)], spots: links.filter(l => l[1] > d * .3).map(([u, v, w]) => [u, v, w * .3]) };
    }
    const q = clockOf(time), warn = q.t < 2.26 ? q.charge : 0; if (o.kind === 'rod') { const r = m.saw * d, ext = m.rest * d + (o.long - r - m.rest * d) * (.07 + .93 * q.extend); return { ...q, warn, out: q.extend, far: ext, turn: TAU$8 * (q.t / data.MOUNT.archive.period * 3 + .17 * (1 - cos$c(q.t / data.MOUNT.archive.period * TAU$8))), head: [0, ext, r * .9], stem: [17 * d, 0, ext - r * .8], spots: [] }; }
    if (o.kind === 'cell') { const ext = m.rest * d + (o.long - m.rest * d) * q.extend, h = m.head * d; return { ...q, warn, out: q.extend, far: ext, head: [0, ext - h * .46, h * .46, m.wide * d], stem: [20 * d, 0, ext - h * .9], spots: [] }; }
    const h = m.head * d, ext = m.rest * d + (o.long - h * .93 - m.rest * d) * q.extend; return { ...q, warn, out: q.extend, far: ext, bend: -0.21 - .25 * q.extend + .61 * q.trap, head: [0, ext + h * .42, h * .44, m.apart * d * 1.35], stem: [20 * d, 0, ext], spots: [] };
  }
  // The point of the world of one of its points.
  const worldOf = (o, u, v) => [o.x + u * K$2, o.y - o.side * v * K$2];
  // What it is of it that something of this size touches: 'head', 'body' or nothing.
  function meetsRig(f, x, y, w = 0, h = 0) {
    const o = f.mount, p = f.pose; if (!p) return null; const u = (x - o.x) / K$2, v = (o.y - y) * o.side / K$2; w /= K$2; h /= K$2; const near = ([a, b, r, wide = r]) => (max$b(0, abs$d(u - a) - w) / wide) ** 2 + (max$b(0, abs$d(v - b) - h) / r) ** 2 < 1;
    if (p.head && near(p.head)) return 'head'; if (p.stem && p.stem[2] > p.stem[1] && abs$d(u) < p.stem[0] + w && v > -h && v < p.stem[2] + h || p.spots.some(near)) return 'body'; return null;
  }
  const RIG = {
    think(g, f) { const o = f.mount, was = f.pose, p = f.pose = poseOf$1(o, f.t + o.phase), at = p.head || [0, 0]; [f.x, f.y] = worldOf(o, at[0], at[1]); if (!was || o.x > right(g) || o.x < left(g)) return; if (!was.warn && p.warn) emit(g, 'rigwarn', { look: o.kind }); if (o.kind === 'grip' && p.trap > .5 && was.trap <= .5 || was.open > .3 && p.open < .3 && p.out > .9) emit(g, 'clamp', { look: o.kind, x: f.x, y: f.y }); },
    bumps: (f, p) => !!meetsRig(f, p.x, p.y, 13, 5),
  };
  // When its head falls, the rest falls apart with it; the foot stays.
  const undone = (g, f) => emit(g, 'rigfall', { at: [...f.pose.spots, ...f.pose.stem ? [.15, .4, .65, .9].map(q => [0, f.pose.stem[2] * q, 20]) : []].filter((q, i) => i % 2 === 0).map(([u, v]) => worldOf(f.mount, u, v)) });
  // ── The walls ── Blocks of several tiles that fall whole (lane.js, chip).
  const cut = (o, fall) => { for (;;) { const q = o.branches.find(b => !b.cut && (fall(b) || b.up >= 0 && o.branches[b.up].cut)); if (!q) return; q.cut = true; } };
  // A block falls, with all its branches, and with those of its neighbours that hang over the way that it leaves.
  function topple(g, o) { g.world; o.hp = 0; o.gone = g.lane.t; o.up = false; if (o.look === 'vine') { cut(o, () => true); for (const q of o.wall.blocks) if (!q.gone) cut(q, b => abs$d((b.y + b.y1) / 2 - o.y) < o.size / 2 + 4 && abs$d(b.x1 - o.x) < 140 || abs$d(b.y1 - o.y) < data.MOUNT.vine.fall); } emit(g, 'blockfall', { x: o.x, y: o.y, size: o.size, look: o.look, block: o }); }
  const grown$1 = (g, v) => v.from == null ? 0 : (g.lane.t - v.from) / data.MOUNT.vine.each;
  function stepVines(g) {
    const w = g.world, p = g.player; for (const v of w.vines) {
      if (v.x > right(g) + 200 || v.x < left(g) - 300) continue; if (v.from == null) { if (v.x < right(g) - 24) { v.from = g.lane.t; emit(g, 'sprout', { x: v.x, y: v.y }); } continue; } const age = grown$1(g, v);
      for (const o of v.blocks) { if (o.gone) continue; if (!o.up && age > o.k + .8 && !(abs$d(o.x - p.x) < 44 && abs$d(o.y - p.y) < o.size / 2 + 12)) raise$1(w, o); for (const b of o.branches) { if (b.cut || age < b.t1 || abs$d(b.x - p.x) > 130) continue; const dx = b.x1 - b.x, dy = b.y1 - b.y, u = clamp(((p.x - b.x) * dx + (p.y - b.y) * dy) / (dx * dx + dy * dy || 1), 0, 1), r = b.long * K$2 * data.MOUNT.vine.branch; if (max$b(0, abs$d(b.x + dx * u - p.x) - 11) ** 2 + max$b(0, abs$d(b.y + dy * u - p.y) - 4) ** 2 < r * r) strikeShip(g, data.LANE.hit.normal, 'vine'); } }
    }
  }
  // The two edges of what a press leaves free at this moment.
  function pressEdges(g, o) {
    const t = g.lane.t; if (!o.clap) { const y = o.y + sin$g(t * 1.25 + o.phase) * (o.swing ?? 34), gap = o.gap ?? 66; return [y - gap, y + gap]; } const m = data.MOUNT.clap, q = clockOf(t + o.phase), d = o.mount.d, rest = m.rest * d * K$2, slide = o.swing * sin$g(q.t * TAU$8 / data.MOUNT.archive.period), far = (o.down - o.up) / 2 - o.gap; return [o.up + rest + (far - rest) * q.extend - (o.swing - slide) * q.extend, o.down - rest - (far - rest) * q.extend + (o.swing + slide) * q.extend];
  }

  // The sea of Hydros Prime: the currents, that change the speed of the ship at random; the bubble of time, that goes after it and holds it; and what falls from the ceiling. Its numbers are in data/leviathan.js and its drawing in draw/sea-show.js.
  //   `L.rush`: what the currents make of the speed of the ship; `L.stasis`: the bubble in which it is caught; `L.numb`: seconds that a bite still weighs on it; `L.sea`: the currents that cross the hall of the boss; `L.fall`: the rubble; `L.quake`: how much everything trembles.
  const { sin: sin$f, cos: cos$b, abs: abs$c, hypot: hypot$e, exp: exp$2, PI: PI$9 } = Math, B = data.LEVIATHAN.bubble, hash$1 = n => { const v = sin$f(n * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); }, mix$2 = ([a, b], u) => a + (b - a) * u;
  // The currents of the way: spread from end to end, and none in the hall. By turns: one half way between the floor and the ceiling, one with an opening and one that leaves free the other side.
  function currentsOf(w, seed, n = w.lane.theme.has.currents || 0) {
    const from = X0 + 760, to = X0 + data.LANE.stop * TILE - 900; return Array.from({ length: n }, (_, i) => { const r = k => hash$1(seed * 7.3 + i * 13 + k), x = from + (i + .2 + r(1) * .6) / n * (to - from), up = ground$1(w, x, -1), down = ground$1(w, x, 1); const high = i % 3 === 2 ? Math.abs((i % 2) - mix$2(data.CURRENT.side, r(2))) : .3 + .4 * r(2), long = mix$2(data.CURRENT.long, r(3)); return { id: i + 1, x, y: up + (down - up) * high, long, gap: i % 3 === 1 ? x + (r(7) < .5 ? -1 : 1) * long * .24 : null, amp: mix$2(data.CURRENT.amp, r(4)), lean: (r(5) - .5) * 2 * data.CURRENT.lean, seed: r(6) * 6.28 }; });
  }
  // How high the middle of a current is there (the author's own curve), or null out of it.
  function depthOf(o, x, t) { const u = (x - o.x) / o.long + .5; if (u < 0 || u > 1 || o.gap != null && abs$c(x - o.gap) < data.CURRENT.gap[0]) return null; const a = t * .65 + o.seed, r = 2 * PI$9 * (u - .109) + o.seed; return o.y + o.lean * (x - o.x) + o.amp * (sin$f(r) + .17 * sin$f(r * 2.7 + .3 + sin$f(a)) + .1 * cos$b(5 * r + a * 2) + .3 * sin$f(2 * a + .19)); }
  const flows = g => [...g.world.currents ||= currentsOf(g.world, g.world.lane.seed), ...g.lane.sea || []];
  // What is left of the speed of the ship, and of its hands: 1 when nothing holds it.
  const drag$1 = L => L.stasis ? B.crawl : (L.rush || 1) * (L.numb > 0 ? data.LEVIATHAN.bite.slow : 1), slowed = L => L.stasis ? B.crawl : 1;
  function calm(L) { L.stasis = L.flow = null; L.numb = 0; L.rush = 1; if (L.done) { L.quake = 0; if (L.sea) L.sea.length = L.fall.length = 0; } }
  // One more current through the hall: it comes in through the floor or the ceiling and leaves by the other side. All of them have an opening, never far from that of the one before, so that there is always a way through.
  function current(g) { const L = g.lane, n = L.waves = (L.waves || 0) + 1, way = n % 2 ? -1 : 1, [a, b] = data.CURRENT.open, to = L.gate = clamp((L.gate ?? mix$2(data.CURRENT.open, .5)) + (hash$1(n + 17) < .5 ? -1 : 1) * data.CURRENT.step * (.45 + .55 * hash$1(n + 21)), a, b); if (to === a || to === b) L.gate = to === a ? a + data.CURRENT.step * .6 : b - data.CURRENT.step * .6; (L.sea ||= []).push({ gap: L.x + L.gate, id: 'h' + n, x: L.x + (hash$1(n) - .5) * 90, y: CY - way * (HALF$1 + 70), long: g.view.w * 2.5, amp: mix$2(data.CURRENT.amp, hash$1(n + 5)), lean: (hash$1(n + 9) - .5) * 2 * data.CURRENT.lean * 3, seed: hash$1(n + 3) * 6.28, v: way * data.CURRENT.v }); }
  function rubble(g, x) { const L = g.lane, F = data.LEVIATHAN.rubble; x = clamp(x ?? L.x + (g.rng() * 1.7 - .95) * g.view.w, left(g) + 30, right(g) - 30); (L.fall ||= []).push({ id: Math.floor(g.rng() * 5), x, y: ground$1(g.world, x, -1), r: mix$2(F.r, g.rng()), v: 0, a: g.rng() * 6.28, va: (g.rng() - .5) * 6, flip: g.rng() < .5, wait: F.wait * (.8 + g.rng() * .6) }); }
  function stepSea(g, dt) {
    const L = g.lane, p = g.player, k = 1 - exp$2(-9 * dt); L.sea ||= []; L.fall ||= []; L.numb = Math.max(0, (L.numb || 0) - dt);
    for (const o of L.sea) { o.y += o.v * dt; if (abs$c(o.y - CY) > HALF$1 + 90) o.gone = true; } if (L.sea.some(o => o.gone)) L.sea = L.sea.filter(o => !o.gone);
    // Crossing one: its speed is another all of a sudden, much more or much less.
    const on = !(L.down > 0) && flows(g).find(o => { const y = depthOf(o, p.x, L.t); return y != null && abs$c(y - p.y) < data.CURRENT.band; }) || null;
    if (on && (L.flow !== on.id || (L.swirl -= dt) <= 0)) { const all = data.CURRENT.rush.filter(v => v !== L.want); L.want = all[Math.floor(g.rng() * all.length)]; L.flow = on.id; L.swirl = data.CURRENT.again; emit(g, 'current', { x: p.x, y: p.y, fast: L.want > 1 }); } else if (!on) L.flow = null;
    L.rush = (L.rush || 1) + ((on ? L.want : 1) - (L.rush || 1)) * k; if (abs$c(L.rush - 1) < .01) L.rush = 1;
    const h = L.stasis; if (h) {
      h.t += dt; if (L.down > 0) L.stasis = null; else {
        // Time stands still inside: what the ship fired crawls too, and the rubble breaks on it.
        for (const q of g.shots) if (q.id === 'lane' && hypot$e(q.x - h.x, q.y - h.y) < B.r + 14) { q.x -= q.vx * dt * (1 - B.crawl); q.y -= q.vy * dt * (1 - B.crawl); if (q.t != null) q.t -= dt * (1 - B.crawl); }
        if (h.t >= B.secs) { L.stasis = null; emit(g, 'pop', { x: h.x, y: h.y, r: B.r }); }
      }
    }
    for (const o of L.fall) {
      if ((o.wait -= dt) > 0) continue; o.v += data.LEVIATHAN.rubble.g * dt; o.y += o.v * dt; o.a += o.va * dt; const shell = L.stasis && hypot$e(o.x - L.stasis.x, o.y - L.stasis.y) < o.r + B.r, hit = !shell && !(L.down > 0) && hypot$e(o.x - p.x, o.y - p.y) < o.r + 7;
      if (hit) strikeShip(g, data.LANE.hit.normal, 'rock'); if (shell || hit || o.y + o.r * .5 > ground$1(g.world, o.x, 1)) { o.gone = true; emit(g, 'blockfall', { x: o.x, y: o.y, size: o.r * 2, look: 'rock' }); }
    } if (L.fall.some(o => o.gone)) L.fall = L.fall.filter(o => !o.gone);
  }
  // ── The bubble of time ── It goes after the ship, very slowly, and only breaks after several blows.
  const bubble = (g, x, y, v) => { const f = add(g, 'bubble', x, y, { v, vx: -120, vy: 0 }); f.hp = f.maxHp = B.hits; emit(g, 'timebubble', { x, y }); return f; };
  const caughtBy = (f, q) => hypot$e(f.x - q.x, f.y - q.y) < B.r + q.r;
  function prick(g, f, q) { f.hp -= q.kind === 'charge' || q === f ? 4 : 1; f.flash = .1; f.hitAt = q.y != null ? Math.atan2(q.y - f.y, q.x - f.x) : 0; if (f.hp <= 0) { f.gone = true; emit(g, 'pop', { x: f.x, y: f.y, r: B.r }); } return true; }
  const BUBBLE = {
    think(g, f, dt) {
      const L = g.lane, p = g.player, a = Math.atan2(p.y - f.y, p.x - f.x), k = 1 - exp$2(-1.6 * dt); f.vx += (cos$b(a) * f.v - f.vx) * k; f.vy += (sin$f(a) * f.v - f.vy) * k; f.x += f.vx * dt; f.y += f.vy * dt; f.y = clamp(f.y, ground$1(g.world, f.x, -1) + B.r * .8, ground$1(g.world, f.x, 1) - B.r * .8);
      if (f.t > B.life) { f.gone = true; emit(g, 'pop', { x: f.x, y: f.y, r: B.r }); return; }
      if (!(L.down > 0) && !L.stasis && !L.done && hypot$e(p.x - f.x, p.y - f.y) < B.r * .72) { f.gone = true; L.stasis = { t: 0, x: p.x, y: p.y }; p.vx = p.vy = p.kx = p.ky = 0; emit(g, 'stasis', { x: p.x, y: p.y }); }
    },
    bumps: () => false,
  };

  // What the crystals of the desert (mirrors.js) do to all that flies there: shots that turn back, rays that go on from crystal to crystal, and torpedoes, that blow up against them.
  // Everybody asks for it here: lane.js, lane-shots.js and lane-arsenal.js for the ship; lane-machines.js, midboss.js and lane-reliquary.js for the others; tools.js and powers.js for the powers of the ship. `echo`: that a crystal has sent it back, and then it hurts anybody.
  const { hypot: hypot$d, max: max$a } = Math;
  // The crystal lights up, and rings. `quiet`: a ray, that is there all the time.
  function ringing(g, hits, quiet) { const t = g.lane.t; for (const { m, x, y } of hits) { const was = m.lit; m.lit = t; m.at = [x, y]; if (!quiet || t - was > .3 || t < was) emit(g, 'glint', { x, y, of: m.n }); } }
  // Moves a shot, of the ship or of anybody, with what the screen moves. True when a crystal has sent it back.
  function sent(g, q, dt, drift, pace = 1) {
    const dx = q.vx * dt * pace + drift, dy = q.vy * dt * pace, o = dt > 0 && pace > 0 && g.world.lane?.mirrors ? bounce(g.world, q.x, q.y, dx, dy) : null; if (!o) { q.x += dx; q.y += dy; return false; }
    const v = hypot$d(dx, dy) / dt / pace, slip = drift / dt / pace; q.x = o.x; q.y = o.y; q.vx = o.ux * v - slip; q.vy = o.uy * v; q.echo = true; q.hit?.clear?.(); if (q.way === 'seek' || q.way === 'zig') q.way = null; if (q.a != null) q.a = Math.atan2(q.vy, q.vx); ringing(g, o.hits); return true;
  }
  // Whether one that came back touches the ship, and hurts it: a round less than a charge or a ray.
  function stings(g, q, why = 'glass') { const p = g.player, r = Math.min(q.r || 4, 18); return !!q.echo && Math.abs(q.x - p.x) < r + 8 && Math.abs(q.y - p.y) < r + 3 && strikeShip(g, q.wide || q.big ? data.LANE.hit.normal : data.LANE.hit.minor, why); }
  // One of an enemy that a crystal has sent back, against the others. True when it is spent.
  function strays(g, b) { if (!b.echo) return false; for (const f of g.foes) { if (f.gone || !touches(g, f, b)) continue; emit(g, wound(g, f, burns(g) * (b.big ? 1.6 : 1), b) ? 'spark' : 'block', { x: b.x, y: b.y }); return true; } return false; }
  const mirrored = g => !!g.lane && !!g.world.lane?.mirrors;
  // What a ray burns once a crystal has sent it back: everybody in its way, and the ship as well. `from`: which stretch of `path` is the first one that counts. `dmg`: to the others; `share`, `why`: to the ship, when it can hurt it.
  function sear(g, path, { w = 5, dmg = 0, share = 0, why = 'glass', from = 1 }) {
    const p = g.player; for (let i = from; i < path.length - 1; i++) {
      const A = path[i], B = path[i + 1], far = hypot$d(B[0] - A[0], B[1] - A[1]); if (far < 1) continue; const ux = (B[0] - A[0]) / far, uy = (B[1] - A[1]) / far; if (share && offRay(A, B, p.x, p.y) < w + 8) strikeShip(g, share, why);
      if (dmg) for (const f of [...g.foes]) { if (f.gone || f !== g.lane.boss && offRay(A, B, f.x, f.y) > data.FOES[f.kind].r + w + 130) continue; for (let d = 2; d < far; d += 7) { const q = { x: A[0] + ux * d, y: A[1] + uy * d, r: w, vx: ux * 500, vy: uy * 500, echo: true }; if (q.x > right(g) + 20 || q.x < left(g) - 20) break; if (!touches(g, f, q)) continue; emit(g, wound(g, f, dmg, q) ? 'spark' : 'block', { x: q.x, y: q.y }); break; } }
    }
  }
  // What a shot or a ray of the enemies does to the others.
  const burns = (g, base = data.MIRROR.foe) => base * g.lane.hard * toughness(g);
  // A ray of somebody, every moment that it is lit: its way and what it burns past the first crystal. `o.beat`: the clock of its burns. `o.hot`: whether it burns already, or only aims. Gives the way back, to draw it.
  function shine(g, o, dt, x, y, a, len, { hot = true, w = 5, dmg = burns(g, data.MIRROR.ray), share = data.LANE.hit.strong, why, through } = {}) {
    const { path, hits } = lightPath(g.world, x, y, a, len, through); if (!hits.length) return path; if (hot) { ringing(g, hits, true); o.sear = (o.sear || 0) - dt; const now = o.sear <= 0; if (now) o.sear = data.MIRROR.beat; sear(g, path, { w, dmg: now ? dmg : 0, share, why }); } return path;
  }
  // A torpedo against a crystal: its own blast, and another one that the crystal gives back, brighter, that only is seen.
  function shattered(g, q, m) { m.lit = g.lane.t; m.at = [q.x, q.y]; emit(g, 'dazzle', { x: q.x, y: q.y, r: max$a(data.MIRROR.bright, (q.area || 0) * .8), of: m.n }); }

  // The machines of the Slipstream, all made of the pieces of each place: cannons that aim, saws, pistons, serpents and presses.
  // `think`: what it does. `bumps`: whether it touches the ship. Their numbers are in data/lane.js; how they look, in draw/lane-show.js.
  const X0$1 = LANE_X * TILE, A = data.AIMER, near$4 = (x, y, p, r) => Math.abs(x - p.x) < r + 13 && Math.abs(y - p.y) < r + 5;
  const rigOf = g => data.RIGS[g.lane.theme.art];
  // Puts a cannon on the floor (side 1) or on the ceiling, near `x`.
  function place$2(g, role, x, side, more = {}, reach = []) {
    const [w, , px] = rigOf(g).base, s = seat$2(g.world, x, side, reach[0], reach[1], Math.max(px, w - px) * A.scale), up = height(rigOf(g), A.scale);
    return add(g, role, s.x + Math.sin(s.tilt) * up, s.y - side * Math.cos(s.tilt) * up, { ...fresh(side), tilt: s.tilt, ...more }); }
  const span$1 = (f, k) => { const u = (f.t + f.phase) % k.period; return u < k.warn ? [u / k.warn, 0] : [null, (u - k.warn) / (k.period - k.warn)]; };
  const MACHINE = {
    // It turns after the ship, draws its line, stops turning, and fires.
    aimer: {
      think(g, f, dt) { const p = g.player, armed = f.x < right(g) - 6 && f.x > left(g) + 6 && Math.hypot(p.x - f.x, p.y - f.y) < A.reach && (p.y - f.y) * f.side < 34; if (aimAt(g, f, dt, A, rigOf(g), p, armed, ['warn', 'ray'])) strikeShip(g, data.LANE.hit.strong, 'aimer'); f.trace = null; if (f.ray && g.world.lane.mirrors) { const [x, y] = f.ray, way = shine(g, f, dt, x, y, f.a, A.reach, { hot: f.hot, w: A.r, why: 'aimer' }); f.ray[2] = Math.hypot(way[1][0] - x, way[1][1] - y); if (way.length > 2) f.trace = way; } },
      bumps: (f, p) => near$4(f.x, f.y + f.side * 7, p, 10),
    },
    saw: { think(g, f) { const m = (f.up + f.down) / 2, d = Math.max(20, (f.down - f.up) / 2 - 38), a = f.t * 1.5 + f.phase; f.x = f.x0 + Math.cos(a) * 34; f.y = m + Math.sin(a) * d; }, bumps: (f, p) => near$4(f.x, f.y, p, 27) },
    // Thrown by a boss: it crosses the hall.
    disc: { think(g, f, dt) { f.x -= 150 * dt; f.y = f.y0 + Math.sin(f.t * 1.9 + f.phase) * f.wide; if (f.x < left(g) - 60) f.gone = true; }, bumps: (f, p) => near$4(f.x, f.y, p, 26) },
    // It shines in the ground, comes out at once and goes back slowly. Its stem hurts too.
    piston: {
      think(g, f) { const [warn, u] = span$1(f, data.PISTON), was = f.warn; f.warn = warn; if (was == null && warn != null && f.x < right(g)) emit(g, 'warn'); f.out = warn != null ? 0 : clamp(Math.min(u * 7, (1 - u) * 2.1), 0, 1); f.root = f.side > 0 ? f.down : f.up; f.y = f.root + f.side * 34 - f.side * f.out * ((f.down - f.up) * data.PISTON.high + 34); },
      bumps: (f, p) => f.out > .05 && (near$4(f.x, f.y, p, 26) || Math.abs(p.x - f.x) < data.PISTON.stem + 13 && (p.y - f.y) * f.side > 0),
    },
    // A chain that comes out of the ground and looks for the ship. Only its head can be hurt.
    serpent: {
      think(g, f, dt) {
        const [warn, u] = span$1(f, data.SERPENT), was = f.warn; f.warn = warn; if (was == null && warn != null && f.x0 < right(g)) emit(g, 'ember', { x: f.x0, y: f.side > 0 ? f.down : f.up, side: f.side }); const grow = f.out = warn != null ? 0 : clamp(Math.min(u * 3.4, (1 - u) * 4), 0, 1), S = data.SERPENT, root = f.side > 0 ? f.down : f.up, n = S.parts, long = Math.min(S.long, (f.down - f.up) * .86); f.aim = (f.aim || 0) + (clamp((g.player.x - f.x0) / 260, -1, 1) - (f.aim || 0)) * Math.min(1, dt * 1.4);
        f.body = []; for (let i = 0; i <= Math.round(n * grow); i++) { const a = i / n; f.body.push([f.x0 + f.aim * 120 * a * a + Math.sin(f.t * 2.4 - a * 5) * S.sway * a, root + f.side * 12 - f.side * (long * a + Math.cos(f.t * 2.9 + a * 6) * 14 * a)]); } [f.x, f.y] = f.body.at(-1); if (!grow) f.y += f.side * 30;
      },
      bumps: (f, p) => f.out > .05 && f.body.some(([x, y], i) => near$4(x, y, p, i === f.body.length - 1 ? 21 : 12)),
    },
    rig: RIG,
    // The connector of the honeycomb stage (lane-stalks.js).
    icicle: { think: moveIce, bumps: (f, p) => touchesIce(f, p.x, p.y, 13, 5) },
    tooth: { think: moveTooth, bumps: (f, p) => !!f.s && touchesTooth(f, p.x, p.y, 12, 4) },
    bubble: BUBBLE,
    stalk: { think: moveStalk, bumps: (f, p) => grazes(f, p.x, p.y, 13, 5) },
  };
  const pressAt = (g, o) => o.y + Math.sin(g.lane.t * 1.25 + o.phase) * data.PRESS.swing;
  const pressed = (g, x, y, w = 0, h = 0) => g.world.presses.some(o => { if (Math.abs(o.x - x) >= (o.half || data.PRESS.half) + w) return false; const [a, b] = pressEdges(g, o); return y - h < a || y + h > b; });
  // How high the fire of an edge is, at a point.
  const flame = (x, t) => 15 + 6 * Math.sin(x * .088 + t * 4) + 4 * Math.cos(x * .226 - t * 8) + 4 * Math.sin(x * .458 + t * 11);
  const burning = (g, x, y) => g.world.heat.some(([i, side]) => i === Math.floor((x - X0$1) / data.MODULE.wide) && (ground$1(g.world, x, side) - y) * side < flame(x, g.lane.t) + 5);
  function stepThings(g, dt = 0, pace = 1) {
    const L = g.lane, p = g.player, w = g.world; while (w.machines.length && w.machines[0].x < right(g) + (w.machines[0].role === 'stalk' ? 260 : 90)) { const m = w.machines.shift(); add(g, m.role, m.x, m.up == null ? m.y : (m.up + m.down) / 2, { ...m, x0: m.x, ...(data.FLIERS[m.role].shaped ? { y0: m.y } : {}) }); } for (const o of w.cores) if (!o.out && o.x < right(g) + 40) { o.out = true; g.items.push({ x: o.x, y: o.y, kind: 'core', value: 1, t: 0, lane: true, still: true }); }
    stepColumns(g); if (w.vines.length) stepVines(g); if (w.jets.length || w.wheels.length) stepJets(g); if (w.claws.length || w.magnets.length) stepClaws(g, dt * pace, dt); if (pressed(g, p.x, p.y, 15, 7)) strikeShip(g, data.LANE.hit.normal, 'press'); if (w.heat.length && burning(g, p.x, p.y)) strikeShip(g, data.LANE.hit.minor, 'heat');
    for (const o of w.gates) if (!o.used && Math.hypot(o.x - p.x, o.y - p.y) < 40) { o.used = true; L.ward = 3.5; p.inv = Math.max(p.inv, 3.5); L.charge = 1; g.credits += 10; emit(g, 'jump', { x: o.x, y: o.y }); }
  }

  // The shield of a boss that cannot be hurt now: a dome of energy between it and the ship. It turns to face the ship, and shots break on it.
  // The dome is a piece of a sphere, seen from the side. Its light is in draw/ward-show.js.
  const toShip = (g, f) => Math.atan2(g.player.y - f.y, g.player.x - f.x);
  // { x, y, r, a }: middle and radius of the sphere, and where the dome looks. Just large enough to cover the boss from that side.
  function domeOf(f) {
    const [w, h] = data.DOME.size[f.kind], a = f.facing ?? 0, c = Math.cos(a), s = Math.sin(a), u = Math.cos(a - (f.head || 0)), v = Math.sin(a - (f.head || 0)), far = Math.hypot(w / 2 * u, h / 2 * v) * data.DOME.near + data.DOME.gap, tall = Math.hypot(w / 2 * v, h / 2 * u), r = (tall + data.DOME.gap) / Math.sin(data.DOME.half);
    return { x: f.x + c * (far - r), y: f.y + s * (far - r), r, a };
  }
  function turnDome(g, f, dt) { f.facing = f.facing == null ? toShip(g, f) : turnTo(f.facing, toShip(g, f), data.DOME.turn * dt); }
  // Whether a shot breaks on the dome in this step. What flies towards a piece that holds the shield up goes through: that is how it falls.
  function breaks(g, f, q, dt) {
    const o = domeOf(f), x = q.x - o.x, y = q.y - o.y, now = Math.hypot(x, y); if (now > o.r + (q.r || 0) || Math.hypot(x - q.vx * dt, y - q.vy * dt) < o.r - 4) return false;
    if (Math.abs(Math.atan2(Math.sin(Math.atan2(y, x) - o.a), Math.cos(Math.atan2(y, x) - o.a))) > data.DOME.half) return false; if (q.target?.of === f.id) return false;
    const v = Math.hypot(q.vx, q.vy) || 1, ux = q.vx / v, uy = q.vy / v; return !g.foes.some(p => { if (p.of !== f.id || p.gone) return false; const dx = p.x - q.x, dy = p.y - q.y; return dx * ux + dy * uy > 0 && Math.abs(dx * uy - dy * ux) < data.FOES[p.kind].r + 34; });
  }

  // The Hive Queen, boss of the Amber Combs. Her whole body can be hurt, but only while none of her bees is alive.
  // By turns: she charges rays in her eyes and lets go of them; then her honeycombs open and a wave of small bees comes out.
  // While one of them lives a dome covers her, and she beats the ceiling until it rains honey. Its light is in draw/queen-show.js. Her bees are of four kinds, each with its own ways (QUEEN.breeds).
  const Q = data.QUEEN, ease$5 = u => u * u * (3 - 2 * u), mix$1 = (a, b, u) => a + (b - a) * u;
  // From a point of her picture to the world. She looks to the left, and her picture to the right.
  const spot = (f, [x, y]) => ({ x: f.x - (x - Q.pic[0] / 2) * Q.k, y: f.y + (y - Q.pic[1] / 2) * Q.k });
  const inside$5 = (f, x, y, more = 0) => ((x - f.x) / (Q.size[0] * .42 + more)) ** 2 + ((y - f.y - 6) / (Q.size[1] * .36 + more)) ** 2 < 1;
  const bees = g => g.foes.filter(o => o.role === 'bee' && !o.gone).length;
  const swarm = (g, f) => { Object.assign(f, { s: 'hive', t0: 0, left: Q.bees + f.phase * 2, next: .8, hit: true, eye: null, lasers: null, due: false, warded: true }); emit(g, 'trial', { kind: f.kind }); };
  function createQueen({ bleed }) {
    return {
      make: f => Object.assign(f, { own: { size: Q.size }, s: 'open', t0: 0, eye: null, rain: [], bits: [], drips: [], rocks: [], turn: 0, dash: null, lane: null, wait: 1.6, warded: true, facing: Math.PI, tip: Q.size[0] / 2 }),
      // Shielded, shots break on the dome; what flies past it, towards a bee, goes on.
      meets(g, f, q) { if (f.warded) { const o = domeOf(f), x = q.x - o.x, y = q.y - o.y, d = Math.hypot(x, y); if (Math.abs(Math.atan2(Math.sin(Math.atan2(y, x) - o.a), Math.cos(Math.atan2(y, x) - o.a))) < data.DOME.half && d < o.r + q.r * .5 && d > o.r - 30) return true; } return inside$5(f, q.x, q.y, q.r * .5); },
      wound(g, f, dmg, q) { if (f.warded) { if (q.x != null) f.struck = { x: q.x, y: q.y }; return false; } const was = f.phase; bleed(g, f, dmg, q, [.66, .33]); if (f.phase !== was && !f.gone) { if (f.dash) f.due = true; else swarm(g, f); } return true; },
      think(g, f, dt) {
        const L = g.lane, p = g.player, home = L.x + g.view.w * Q.hold; if (f.dash) { honey(g, f, dt); charge(g, f, dt, home); return; } f.dir = -1; f.t0 += dt; f.wait -= dt; f.seat = f.seat ?? f.x; f.seat = f.seat > home ? Math.max(home, f.seat - 150 * dt) : home; f.x = f.seat; const here = f.seat <= home, roof = ground$1(g.world, f.x, -1);
        f.core = !f.warded; honey(g, f, dt); if (!here) return; if (!f.begun) { f.begun = true; swarm(g, f); return; } // She arrives covered: first, her bees.
        if (f.s === 'hive') {
          // She sinks, gathers strength and shoots up like a missile. When she hits the ceiling the hall shakes, and only then its honey and some rubble come down.
          const u = f.t0 % Q.beat / Q.beat, top = Math.max(CY - HALF$1, roof) + Q.size[1] * .42, low = Math.max(top + 150, CY + 20), y = u < .5 ? mix$1(top, low, ease$5(clamp((u - .1) / .4, 0, 1))) : u < .66 ? low + 16 * ease$5((u - .5) / .16) + 2.5 * Math.sin(f.t * 70) : u < .71 ? mix$1(low + 16, top, ((u - .66) / .05) ** 1.6) : top; f.y += clamp(y - f.y, -2600 * dt, 420 * dt); f.shoot = u > .66 && u < .73;
          if (u < .5) f.hit = f.sprung = false; else if (u > .66 && !f.sprung) { f.sprung = true; if (!f.hit) emit(g, 'lash'); } if (u > .71 && !f.hit && f.y - top < 6) { f.hit = true; emit(g, 'slam', { x: f.x, y: f.y - Q.size[1] * .42 }); shed(g, f); for (let i = 0; i < Q.rubble.n; i++) rock(g, f, i ? null : g.player.x); }
          if (f.left > 0 && (f.next -= dt) <= 0) { const o = spot(f, Q.combs[f.left % Q.combs.length]); f.next = .2; f.left--; hatch(g, BREEDS[f.left % 4], o, { vx: -60 - g.rng() * 120, vy: (g.rng() - .5) * 260 }); emit(g, 'burst', { x: o.x, y: o.y, r: 12, look: 'orange', egg: true }); }
          f.plates = Q.combs.map((c, i) => ({ ...spot(f, c), u: f.left > 0 ? .5 + .5 * Math.sin(f.t * 9 + i) : 0 })); turnDome(g, f, dt);
          if (f.left <= 0 && !bees(g)) { Object.assign(f, { s: 'open', t0: 0, warded: false, wait: 1.2, plates: null, shoot: false }); if (f.phase > 1) f.turn = 3; emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y }); } return;
        }
        f.y += clamp(clamp(p.y, CY - HALF$1 + 100, CY + HALF$1 - 100) + Math.sin(f.t * 1.1) * 16 - f.y, -(f.eye == null ? 62 : 14) * dt, (f.eye == null ? 62 : 14) * dt);
        if (f.eye != null) { rays(g, f, dt); return; }
        if (f.t0 > Q.open) { swarm(g, f); return; } if (f.wait > 0) return; const n = f.turn++ % 4;
        if (n === 0 || n === 2) { f.eye = 0; f.lit = false; emit(g, 'warn'); } else if (n === 3 && f.phase > 1) { f.dash = { s: 'wind', n: -1, t: 0, dir: -1, y: row$1(p) }; emit(g, 'warn'); }
        else { const o = spot(f, Q.gun), a = Math.atan2(p.y - o.y, p.x - o.x); for (let i = -2; i < 3; i++) fire$1(g, o.x, o.y, a + i * .2, 165, 4); f.wait = 1.3; }
      },
      bumps: (f, p) => inside$5(f, p.x, p.y, 6),
    };
  }
  // Her charge. She leaves the screen by the left, and then crosses the whole of it at full speed: from the left, from the right, from the left and from the right again. The row she is going to take lights up first.
  // In her last phase the ceiling falls to pieces meanwhile.
  const row$1 = p => clamp(p.y, CY - HALF$1 + 66, CY + HALF$1 - 66);
  function charge(g, f, dt, home) {
    const C = Q.charge, L = g.lane, p = g.player, d = f.dash, out = g.view.w + Q.size[0] * .6; d.t += dt; f.lane = null; const next = (s, o) => Object.assign(d, { s, t: 0, ...o });
    if (f.phase > 2 && d.s !== 'back' && (f.fall = (f.fall ?? .3) - dt) <= 0) { f.fall = Q.rubble.every; rock(g, f, g.rng() < .4 ? p.x + (g.rng() - .5) * 120 : null); }
    if (d.s === 'wind') { const u = Math.min(1, d.t / C.wind); f.dir = -1; f.y += clamp(d.y - f.y, -260 * dt, 260 * dt); f.x = home + 46 * ease$5(u); f.lane = { y: d.y, from: 1, u, near: f.x - 190 }; if (u >= 1) { emit(g, 'swoop'); next('fly'); } }
    else if (d.s === 'warn') { f.x = L.x + d.from * out; f.y = d.y; f.dir = -d.from; f.lane = { y: d.y, from: d.from, u: Math.min(1, d.t / C.warn) }; if (d.t > C.warn) { emit(g, 'swoop'); if (f.phase > 2) emit(g, 'slam', { x: L.x + (g.rng() - .5) * g.view.w, y: CY - HALF$1 + 10 }); next('fly'); } }
    else if (d.s === 'fly') { f.x += f.dir * C.v * dt; f.y = d.y; if ((f.x - L.x) * f.dir > out) { const n = d.n + 1; if (n < C.from.length) { next('warn', { n, from: C.from[n], y: row$1(p) }); emit(g, 'warn'); } else { f.x = L.x + out; f.y = CY; next('back'); } } }
    else { const u = Math.min(1, d.t / C.back); f.dir = -1; f.x = mix$1(L.x + out, home, 1 - (1 - u) ** 2); if (u >= 1) { f.seat = home; f.dash = f.lane = null; f.wait = .9; if (f.due) swarm(g, f); } }
  }
  // A piece of the ceiling. Its dust falls first.
  function rock(g, f, x) { const R = Q.rubble, L = g.lane; x = clamp(x ?? L.x + (g.rng() * 1.7 - .95) * g.view.w, L.x - g.view.w + 30, L.x + g.view.w - 30); f.rocks.push({ id: g.rng() < .6 ? 'panal' : 'arco', x, y: ground$1(g.world, x, -1), r: mix$1(R.r[0], R.r[1], g.rng()), v: 0, a: g.rng() * 6.28, va: (g.rng() - .5) * 7, wait: R.wait * (.8 + g.rng() * .7) }); }
  // Two rays, one from each eye. They look for the ship, stop looking, and burn. From her second phase on they open like scissors.
  function rays(g, f, dt) {
    const p = g.player, R = Q.laser, eyes = Q.eyes.map(e => spot(f, e)); f.eye += dt; if (f.eye < R.lock) { const want = Math.atan2(p.y - eyes[0].y, Math.min(-60, p.x - eyes[0].x)), d = Math.atan2(Math.sin(want - (f.a ?? want)), Math.cos(want - (f.a ?? want))); f.a = f.eye < .1 || f.a == null ? want : f.a + clamp(d, -1.6 * dt, 1.6 * dt); }
    const on = f.eye > R.load, v = on ? (f.eye - R.load) / R.burn : 0; if (on && !f.lit) { f.lit = true; emit(g, 'ray'); } f.lasers = eyes.map((e, i) => ({ ...e, a: f.a + (i ? 1 : -1) * (f.phase > 1 ? R.wide * v : 0), on, u: Math.min(1, f.eye / R.load), lock: f.eye > R.lock, len: R.len }));
    if (on) for (const q of f.lasers) { const dx = p.x - q.x, dy = p.y - q.y, l = dx * Math.cos(q.a) + dy * Math.sin(q.a); if (l > 0 && l < q.len && Math.abs(dy * Math.cos(q.a) - dx * Math.sin(q.a)) < R.half + 7) strikeShip(g, data.LANE.hit.strong, 'eyes'); } if (f.eye > R.load + R.burn) { f.eye = f.lasers = null; f.wait = R.rest; }
  }
  // The honey, as in the author's kit «Lluvia de miel»: each blow brings six drops of six kinds out of the ceiling, and pieces of honeycomb that only fall.
  // A drop swells, stretches and comes loose. Its bulb takes no life: it leaves the ship covered in honey, very slow for a while. A second one starts the time again, it does not slow it more.
  const KINDS$2 = ['ambar', 'espiral', 'gema', 'doble', 'hilo', 'esfera'], BITS = ['panal', 'arco', 'astilla', 'cera'], hash = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
  function shed(g, f) {
    const H = Q.honey, L = g.lane, p = g.player, from = L.x - g.view.w * .9, to = f.x - Q.size[0] * .42, lanes = H.lanes.map(u => from + (to - from) * u), turn = f.blow = (f.blow || 0) + 1, here = clamp(p.x, from, to); let near = 0; lanes.forEach((x, i) => { if (Math.abs(x - here) < Math.abs(lanes[near] - here)) near = i; }); lanes[near] = here;
    lanes.forEach((x, i) => { const k = (i + turn) % 6; f.rain.push({ id: KINDS$2[k], x, y: ground$1(g.world, x, -1), r: H.r[k], v: 30, t: 0, wait: H.wait[i], delay: H.wait[i] }); });
    for (let i = 0; i < 24; i++) { const u = n => hash(turn * 97 + i * 7 + n) - .5, x = i < 8 ? f.x + u(1) * 230 : lanes[i % 6] + u(1) * 70; f.bits.push({ id: BITS[i % 4], x, y: ground$1(g.world, x, -1), vx: u(2) * 170, vy: u(3) * 80, a: u(4) * 6.28, va: u(5) * 12, size: 7 + (u(6) + .5) * 13, t: -(u(7) + .5) * .22 }); }
  }
  function honey(g, f, dt) {
    const H = Q.honey, p = g.player, go = g.lane.scroll * dt; for (const list of [f.rain, f.bits, f.drips]) for (const o of list) o.x += go;
    for (const o of f.bits) { if ((o.t += dt) < 0) continue; o.vy += H.g * 1.2 * dt; o.x += o.vx * dt; o.y += o.vy * dt; o.a += o.va * dt; if (o.t > 2.6 || o.y > ground$1(g.world, o.x, 1) + o.size * .4) o.gone = true; }
    for (const o of f.rocks) {
      o.x += go; if ((o.wait -= dt) > 0) continue; o.v += Q.rubble.g * dt; o.y += o.v * dt; o.a += o.va * dt; const hit = Math.hypot(o.x - p.x, o.y - p.y) < o.r + 7 && !(g.lane.down > 0);
      if (hit) strikeShip(g, data.LANE.hit.normal, 'rock'); if (hit || o.y + o.r * .6 > ground$1(g.world, o.x, 1)) { o.gone = true; emit(g, 'crumble', { x: o.x, y: o.y }); }
    }
    for (const o of f.drips) { o.t += dt; if (o.vx != null) { o.vy += H.g * dt; o.x += o.vx * dt; o.y += o.vy * dt; } if (o.t > o.life) o.gone = true; }
    for (const o of f.rain) {
      if ((o.wait -= dt) > 0) { o.y = ground$1(g.world, o.x, -1); continue; } if (!o.t) o.y += o.r * 1.9; o.t += dt; o.v += H.g * dt; o.y += o.v * dt; const low = ground$1(g.world, o.x, 1), hit = Math.hypot(o.x - p.x, o.y - p.y) < o.r + 9 && !(g.lane.down > 0); if (!hit && o.y + o.r < low) continue;
      o.gone = true; if (hit) { p.mire = H.secs; p.mired = H.secs; } f.drips.push({ id: hit ? 'impacto' : 'suelo', x: hit ? p.x : o.x, y: hit ? p.y : low, t: 0, life: hit ? .39 : .57, k: o.r / 71 }); for (let j = 0; j < 4; j++) f.drips.push({ id: 'perlas', x: o.x, y: o.y, t: 0, life: .39, k: .12 + j * .012, vx: (j - 1.5) * 90, vy: -120 + Math.sin(j * 4) * 66 }); emit(g, 'splash', { x: o.x, y: o.y, hit });
    }
    for (const k of ['rain', 'bits', 'drips', 'rocks']) if (f[k].some(o => o.gone)) f[k] = f[k].filter(o => !o.gone);
  }
  const BREEDS = Object.keys(Q.breeds), hatch = (g, breed, o, more) => { const f = add(g, 'bee', o.x, o.y, { breed, ...more }); f.hp = f.maxHp *= Q.breeds[breed].hp; };
  // The forager lets go of the honey it was carrying.
  function spill(g, f) { const b = g.lane.boss; if (f.breed === 'recolectora' && b?.rain) b.rain.push({ id: 'hilo', x: f.x, y: f.y, r: 12, v: -40, t: .01, wait: 0, delay: 1 }); }
  // A bee: it goes after the ship, and never leaves.
  function bee(g, f, dt, s) {
    s = Q.breeds[f.breed] || s; const p = g.player; if (s.dash) { f.rush = (f.rush ?? s.every) - dt; if (f.rush < 0) { if (f.rush + dt >= 0) { const a = Math.atan2(p.y - f.y, p.x - f.x); f.vx = Math.cos(a) * s.dash; f.vy = Math.sin(a) * s.dash; } if (f.rush < -0.7) f.rush = s.every; } else if (f.rush < .55) { f.vx *= .86; f.vy *= .86; f.dir = p.x > f.x ? 1 : -1; } if (f.rush < .55) return move(g, f, dt); }
    const k = Math.atan2(p.y + 14 * Math.sin(f.t * 2 + f.seed) - f.y, p.x + 14 * Math.cos(f.t * 1.7 + f.seed) - f.x), v = f.t < .5 ? 0 : s.v, q = Math.min(1, dt * (s.turn || 2.4)); if (v) { f.vx += (Math.cos(k) * v - f.vx) * q; f.vy += (Math.sin(k) * v - f.vy) * q; } f.dir = f.vx > 0 ? 1 : -1; move(g, f, dt);
  }
  function move(g, f, dt) {
    f.x = clamp(f.x + f.vx * dt, g.lane.x - g.view.w * .95, g.lane.x + g.view.w * .95); f.y = clamp(f.y + f.vy * dt, ground$1(g.world, f.x, -1) + 12, ground$1(g.world, f.x, 1) - 12);
  }

  // The Ouroboros: a ring that turns, with a single gap. The gap is its mouth: it opens, turns with the ring, and then the serpent bites its tail.
  // Its sun is in the middle, and only from there can it be hurt. The ring stops everything that comes from outside, and arcs of light turn with it inside, so the ship has to go round with the gap. Whoever is inside when it bites loses half of its hull.
  const { PI: PI$8, sin: sin$e, cos: cos$a, atan2: atan2$5, hypot: hypot$c, abs: abs$b, min: min$b, max: max$9} = Math, wrap$1 = a => atan2$5(sin$e(a), cos$a(a));
  const eyeOf$1 = f => [f.x + data.RING.core[0], f.y + data.RING.core[1]];
  // Where the gap looks. At rest, to the left.
  const gapOf = f => wrap$1(PI$8 + (f.spin || 0));
  const createRing = ({ bleed, strike }) => {
    const shut = (f, again) => { f.gate = 'shut'; f.left = again; f.in = false; f.arc = 0; f.open = 0; f.did = false; };
    // Out by its gap, to the left if there is a wall.
    const out = (g, f) => { const p = g.player, [x, y] = eyeOf$1(f); p.x = x - data.RING.outer - 44; p.y = y; for (let d = 0; d < HALF$1; d += 4) { const q = [y - d, y + d].find(v => abs$b(v - CY) < HALF$1 && !boxHits(g.world, p.x, v, 19, 8)); if (q != null) { p.y = q; break; } } p.kx = -300; p.ky = 0; };
    return {
      spot: eyeOf$1, make: f => { Object.assign(f, { own: data.RING, sunk: 1, pose: 0, spin: 0, way: 1, tip: 0, wall: [] }); shut(f, data.RING.shut); },
      meets(g, f, q) { if (f.sunk > .5) return false; const [x, y] = eyeOf$1(f), d = hypot$c(q.x - x, q.y - y), r = q.r || 4; if (d < data.RING.orb + r) return true; return !f.in && d < data.RING.outer + r && d > data.RING.inner && !(f.pose > .6 && abs$b(wrap$1(atan2$5(q.y - y, q.x - x) - gapOf(f))) < data.RING.gap); },
      wound(g, f, dmg, q) { if (!f.in || f.sunk > .1) return false; const was = f.phase; bleed(g, f, dmg * data.RING.hurt, q, [.66, .33]); if (f.phase !== was && !f.gone) { out(g, f); g.player.inv = max$9(g.player.inv, 1); shut(f, data.RING.shut + .8); } return true; },
      think(g, f, dt) {
        const L = g.lane, p = g.player, n = f.phase - 1; f.dir = -1; f.sunk = max$9(0, f.sunk - dt / 1.6); f.x = L.x + g.view.w * data.RING.hold + f.sunk * f.sunk * (g.view.w * .5 + data.RING.size[0]); f.y += (CY + sin$e(f.t * .9) * 7 - f.y) * min$b(1, dt * 2); const [x, y] = eyeOf$1(f);
        f.pose += ((f.gate === 'open' ? f.left < data.RING.warn ? .8 + .12 * sin$e(f.t * 55) : 1 : 0) - f.pose) * min$b(1, dt * (f.gate === 'open' ? 6 : 24)); if (f.sunk > 0) return;
        if (f.gate === 'shut') {
          // It winds up: it turns fast to where it opens, and throws its saws.
          const goal = f.from ??= (f.way *= -1) * -data.RING.start; f.spin += clamp(wrap$1(goal - f.spin), -2.4 * dt, 2.4 * dt); f.left -= dt; if (!f.did && f.left < data.RING.shut - .5) { f.did = true; const k = f.beat++ % 3; if (k === 1) strike(g, f); else for (let i = 0; i < 2 + (n > 1); i++) add(g, 'disc', x - data.RING.outer - 20, CY + [-82, 82, 0][i] * f.way, { wide: 60, phase: i * 2 }); emit(g, k === 1 ? 'warn' : 'slash'); }
          if (f.left <= 0) { f.gate = 'open'; f.left = data.RING.open[n]; f.from = null; f.wait = 1.4; emit(g, 'gap', { x: x + cos$a(gapOf(f)) * data.RING.outer, y: y + sin$e(gapOf(f)) * data.RING.outer }); }
        } else {
          f.spin = wrap$1(f.spin + f.way * data.RING.turn[n] * dt); const was = f.left; f.left -= dt; if (was > data.RING.warn && f.left <= data.RING.warn) emit(g, 'warn');
          if (f.left <= 0) { const got = f.in; shut(f, data.RING.shut); emit(g, 'snap', { x: x + cos$a(gapOf(f)) * data.RING.outer, y: y + sin$e(gapOf(f)) * data.RING.outer }); if (got && !(L.down > 0)) { L.guard = 0; L.back = max$9(L.back || 0, data.LANE.mend); p.inv = 0; strikeShip(g, data.LANE.hit.strong, 'ring'); if (!(L.down > 0)) out(g, f); } return; }
          // Out of the ring, its sun fires. Inside, its arcs load and turn with the gap.
          if (!f.in && (f.wait -= dt) <= 0) { f.wait = 1.9 - n * .3; const a = to$1(g, f); for (const q of n ? [-0.2, 0, .2] : [-0.12, .12]) fire$1(g, x, y, a + q, 150, 4); }
        }
        f.arc = f.in ? min$b(1, (f.arc || 0) + dt / data.RING.load) : 0; f.open = f.in ? 1 : 0; if (L.down > 0) { f.in = false; return; }
        // The ring is a wall, except at its gap.
        let dx = p.x - x, dy = p.y - y, d = hypot$c(dx, dy) || 1, a = atan2$5(dy, dx); const turn = gapOf(f), off = wrap$1(a - turn), free = f.gate === 'open' && abs$b(off) < data.RING.gap; f.in = d < (f.in ? data.RING.mid + 8 : data.RING.mid - 8) && f.gate === 'open';
        const lay = (r, q = a) => { p.x = x + cos$a(q) * r; p.y = y + sin$e(q) * r; };
        if (d < data.RING.orb + 13) lay(data.RING.orb + 13); else if (d < data.RING.outer + 12 && d > data.RING.inner - 15 && !free) { if (f.in) lay(data.RING.inner - 15); else { strikeShip(g, data.LANE.hit.normal, 'ring'); if (!(L.down > 0)) { lay(data.RING.outer + 13); p.kx = cos$a(a) * 170; p.ky = sin$e(a) * 170; } } }
        if (!f.in) return; p.dir = p.x > x ? -1 : 1;
        if (f.arc >= 1) { a = atan2$5(p.y - y, p.x - x); for (const q of data.RING.arcs) if (abs$b(wrap$1(a - turn - q)) < data.RING.thick && strikeShip(g, data.LANE.hit.minor, 'arc')) break; }
        // Its sun draws in everything the ship fires.
        for (const q of g.shots) { if (q.gone) continue; const u = x - q.x, v = y - q.y, l = hypot$c(u, v) || 1, V = hypot$c(q.vx || 0, q.vy || 0) || 300; if (!q.drawn) { q.drawn = true; const e = hypot$c(x - p.x, y - p.y) || 1; q.x = p.x + (x - p.x) / e * 16; q.y = p.y + (y - p.y) / e * 16; q.vx = (x - p.x) / e * V; q.vy = (y - p.y) / e * V; } else if (l < data.RING.orb * .6) q.gone = true; else if (l < data.RING.outer) { q.vx = u / l * V; q.vy = v / l * V; } if (q.a != null) q.a = atan2$5(q.vy, q.vx); }
      },
      bumps: () => false,
    };
  };

  // How the body of the Leviathan is at each moment, from the author's own code (articulacion.js of his package): a chain of ten pieces from the throat to the tail, the head and the jaw on one hinge, and two arms. The rules and the drawing use the same one.
  //   `f.m`: `a`, its slow clock, in radians; `strike`, `pull`, `wave`, `charge`, `gape`, `aim`: from 0 to 1, how much it lunges, draws back, breathes, shines, opens its mouth and lifts its head to breathe along the hall; `swim`: how stretched it is: from 0, coiled up, to 1, as long as a snake, with its body waving behind its head. Whenever it goes forward, its arms are pressed against its body.
  // The hinge of the jaw is always at f.x, f.y; everything else hangs from there. Places come in units of the world and `a` in radians.
  const { sin: sin$d, cos: cos$9, hypot: hypot$b, atan2: atan2$4 } = Math, off$1 = a => atan2$4(sin$d(a), cos$9(a));
  const mood = () => ({ a: 0, strike: 0, pull: 0, wave: 0, charge: 0, gape: .34, aim: 0, swim: 0 });
  // Which way each piece goes to the next one, in the sheet.
  const WAY$1 = data.LEVIATHAN_RIG.body.map(([, x, y], i) => { const n = data.LEVIATHAN_RIG.body[i + 1]; return n ? atan2$4(n[2] - y, n[1] - x) : .4; });
  const from$1 = (p, u, v) => ({ x: p.x + p.s * (u * cos$9(p.a) - v * sin$d(p.a)), y: p.y + p.s * (u * sin$d(p.a) + v * cos$9(p.a)) });
  function chain(list, p, s, angle) { const out = []; list.forEach(([id, x, y], i) => { if (i) p = from$1(out[i - 1], x - list[i - 1][1], y - list[i - 1][2]); out.push({ id, x: p.x, y: p.y, s, a: angle(i, out) }); }); return out; }
  // Swimming: the wave that runs along it, from its head to its tail.
  const curl = (f, i) => (.13 + .03 * i) * sin$d(f.t * 2.7 - i * .74), FOLD = [[-0.62, -2.5, -1.8], [-2, -3, -2.6]];
  function poseOf(f) {
    const { a, strike, pull, wave, gape, swim, aim } = f.m, still = 1 - swim;
    const body = chain(data.LEVIATHAN_RIG.body, { x: 0, y: 0 }, 1, i => {
      const l = i / 9, d = 2 * a - i * .57, bend = (.052 + .094 * l * l) * sin$d(d) + (.019 + .023 * l) * cos$9(a - i * .78) + (1 - l) * (.088 * strike - .072 * pull + .084 * wave);
      return bend * still + swim * off$1(curl(f, i) + (i > 8 ? .62 : 0) - WAY$1[i]);
    });
    const pin = (n, i, key) => { const [x, y] = data.LEVIATHAN_RIG.local[key]; return from$1(body[i], x - data.LEVIATHAN_RIG.body[i][1], y - data.LEVIATHAN_RIG.body[i][2]); }, S = body[2].a, tuck = Math.max(swim, .9 * strike), fold = (j, i, a) => a * (1 - tuck) + tuck * (S + WAY$1[2] + FOLD[j][i] + .05 * sin$d(f.t * 2.7 - 1.6 - i * .5));
    const near = chain(data.LEVIATHAN_RIG.near, pin(0, 2, 'near'), data.LEVIATHAN_RIG.local.near[2], i => fold(0, i, [S + .056 * sin$d(2 * a - .46) + .24 * strike, S + .134 * sin$d(2 * a - 1.11) + .53 * strike - .17 * pull, S + .162 * sin$d(2 * a - 1.74) + .35 * strike + .07 * pull][i]));
    const far = chain(data.LEVIATHAN_RIG.far, pin(0, 2, 'far'), data.LEVIATHAN_RIG.local.far[2], i => fold(1, i, [S - .07 + .09 * sin$d(2 * a - 1.28) + .18 * strike, S - .19 + .14 * sin$d(2 * a - .78) + .23 * strike, S - .13 + .18 * sin$d(2 * a - .46) + .11 * strike][i]));
    const o = pin(0, 0, 'head'), tilt = still * (-0.156 + .03 * sin$d(a * 2 + .9) + .14 * pull + .025 * wave - .035 * strike + data.LEVIATHAN.lift * aim) + body[0].a * still + swim * curl(f, -1), skull = tilt + data.LEVIATHAN_RIG.opening[0] * gape, jaw = tilt + data.LEVIATHAN_RIG.rest + data.LEVIATHAN_RIG.opening[1] * gape, Z = data.LEVIATHAN.z;
    const set = p => ({ ...p, x: f.x + (p.x - o.x) * Z, y: f.y + (p.y - o.y) * Z, s: p.s * Z }), k = data.LEVIATHAN_RIG.local.head[2] * Z, at = (u, v, w) => ({ x: f.x + k * (u * cos$9(w) - v * sin$d(w)), y: f.y + k * (u * sin$d(w) + v * cos$9(w)) });
    // Which way the mouth looks: from its root to the middle of what there is between its two lips.
    const lip = at(-255, 48, skull), chin = at(-228, 104, jaw), root = at(-14, 34, (skull + jaw) / 2), way = [(lip.x + chin.x) / 2 - root.x, (lip.y + chin.y) / 2 - root.y], deep = hypot$b(...way);
    return { jet: { ...root, dx: way[0] / deep, dy: way[1] / deep, deep, half: hypot$b(lip.x - chin.x, lip.y - chin.y) / 2 }, body: body.map(set), near: near.map(set), far: far.map(set), k, skull, jaw, at, eye: at(data.LEVIATHAN_RIG.eye[0] - data.LEVIATHAN_RIG.skull[0], data.LEVIATHAN_RIG.eye[1] - data.LEVIATHAN_RIG.skull[1], skull), bite: at(-273, 65, skull), throat: at(-150, 60, (skull + jaw) / 2), mouth: at(-239, 91, (skull + jaw) / 2) };
  }
  // How thick it is round each joint of its body, in units, and what its skull and its crest take: across and down from the hinge, and radius.
  const THICK = [56, 70, 82, 78, 70, 62, 46, 32, 20, 26], CREST = [[42, -60, 46], [104, -34, 52], [150, -92, 34]], FACE = [[-96, -8, 24], [-52, -22, 38], [0, -20, 42], [-60, 38, 26]];
  const rounds = (P, list) => list.map(([x, y, r]) => { const q = P.at(x / P.k, y / P.k, P.skull); return { ...q, r }; });
  // Its body, as circles: each joint and the middle of what goes to the next one.
  const trunk = P => P.body.flatMap((n, i) => { const m = P.body[i + 1]; return m ? [{ x: n.x, y: n.y, r: THICK[i] }, { x: (n.x + m.x) / 2, y: (n.y + m.y) / 2, r: (THICK[i] + THICK[i + 1]) / 2 }] : [{ x: n.x, y: n.y, r: THICK[i] }]; });
  // Stretched, its pieces do not reach one another: under them go more of the same ones, each at a joint, so much further along its body and at that size. The two that curl its tail give way to them.
  const LINKS = [[6, 8, -30, .62], [5, 8, -60, .6], [6, 7, -40, .86], [5, 7, -60, .86], [5, 7, -130, .9], [5, 6, -50, .95], [5, 5, -105, 1.04], [3, 3, -75, 1.03], [2, 1, 150, 1]];
  const CURLED = i => i === 7 || i === 8;
  const links = P => LINKS.map(([j, i, on, k]) => { const n = P.body[i], m = P.body[i + 1], t = atan2$4(m.y - n.y, m.x - n.x); return { id: data.LEVIATHAN_RIG.body[j][0], x: n.x + cos$9(t) * on * n.s, y: n.y + sin$d(t) * on * n.s, s: n.s * k, a: t - WAY$1[j] }; });
  const within = (list, x, y, r = 0) => list.some(q => hypot$b(q.x - x, q.y - y) < q.r + r);

  // The Leviathan, boss of Hydros Prime. Three phases, as its author asked:
  //   1. It tries to bite the ship; whoever it bites goes slowly for a while. Now and then it lets go a bubble of time, that goes after the ship.
  //   2. It crosses the screen to the left, and its shadow goes back to the right, very far behind. Meanwhile everything trembles, currents cross the hall and the ceiling falls to pieces.
  //   3. The rubble, the currents and the Leviathan, that now and then lets out a huge breath: only inside a bubble of time does the ship come through: no shield stops it.
  // Only its eye can be hurt, and the inside of its mouth while it is open, twice as much; while it crosses, all of its body. The sea is in lane-sea.js, its body in leviathan-pose.js and its numbers in data/leviathan.js.
  const { sin: sin$c, hypot: hypot$a, abs: abs$a, min: min$a, max: max$8 } = Math, ease$4 = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, ramp$1 = (t, a, b) => ease$4((t - a) / (b - a)), pulse = (t, a, b, c, d) => ramp$1(t, a, b) * (1 - ramp$1(t, c, d));
  const J$1 = data.LEVIATHAN.bite, W$2 = data.LEVIATHAN.breath, S$2 = data.LEVIATHAN.pass, at$4 = (q, x, y, r) => hypot$a(q.x - x, q.y - y) < r, body = f => f.pose ||= poseOf(f), OUT$1 = J$1.open + J$1.out, SHUT = OUT$1 + J$1.hold, BACK = SHUT + J$1.back;
  // The breath goes by the clock of the bubble that saves from it, whatever the speed of the ship.
  const clock$1 = g => data.LANE.pace.boss * (g.tempo || 1);
  const next$2 = (f, s) => Object.assign(f, { s, t0: 0, did: 0 });
  function createLeviathan({ bleed }) {
    return {
      spot: f => { const e = body(f).eye; return [e.x, e.y]; },
      make: f => Object.assign(f, { m: mood(), s: 'come', t0: 0, did: 0, turn: 0, was: 1, row: CY, tip: 130, mid: data.LEVIATHAN.mid, size: data.LEVIATHAN.size, y: CY - 10 }),
      // The eye, and the open mouth. Its scales stop the rest. While it crosses, everything counts.
      meets(g, f, q) {
        if (f.s === 'far' || f.s === 'warn') return false; const P = body(f), r = q.r * .5; if (f.s === 'cross') return within(rounds(P, [...FACE, ...CREST]), q.x, q.y, r) || within(trunk(P), q.x, q.y, r);
        return at$4(P.eye, q.x, q.y, data.LEVIATHAN.eye + r) || f.m.gape > data.LEVIATHAN.gape && at$4(f, q.x, q.y, data.LEVIATHAN.hinge + r) || within(rounds(P, CREST), q.x, q.y, r) || within(trunk(P).slice(2), q.x, q.y, r);
      },
      wound(g, f, dmg, q) {
        const P = body(f), r = (q.r || 0) * .5, x = q.x ?? P.eye.x, y = q.y ?? P.eye.y, cross = f.s === 'cross', deep = !cross && f.m.gape > data.LEVIATHAN.gape && at$4(f, x, y, data.LEVIATHAN.hinge + r); if (f.s === 'far' || f.s === 'warn' || f.s === 'leave' || !cross && !deep && !at$4(P.eye, x, y, data.LEVIATHAN.eye + r)) return false; f.lit = deep ? 'mouth' : cross ? 'body' : 'eye'; return bleed(g, f, dmg * (deep ? data.LEVIATHAN.deep : 1), q, data.LEVIATHAN.share);
      },
      think(g, f, dt) {
        const L = g.lane, p = g.player, m = f.m, home = L.x + data.LEVIATHAN.hold, last = f.phase > 2; f.pose = null; f.t0 += f.s === 'breath' ? dt / clock$1(g) : dt; m.a += dt * .6545; L.quake = 0; f.dir = -1; f.tip = 130;
        if (f.was !== f.phase && f.s !== 'cross') { f.was = f.phase; if (f.phase === 2) { next$2(f, 'leave'); emit(g, 'roar', { x: f.x, y: f.y }); } }
        if (f.phase > 1) storm$1(g, f, dt); const t = f.t0, idle = .34 + .048 * sin$c(m.a * 3); let x = home + data.LEVIATHAN.sway * sin$c(m.a - .36); m.swim += ((f.s === 'cross' || f.s === 'leave' ? 1 : 0) - m.swim) * min$a(1, dt * 3); if (f.s !== 'breath') m.charge = max$8(0, m.charge - dt * 1.4), m.aim = max$8(0, m.aim - dt * 1.4), m.wave = 0; m.strike = m.pull = 0; m.gape += (idle - m.gape) * min$a(1, dt * 5);
        // It looks for the row of the ship, with its mouth in front of it.
        const seek = v => { f.row = clamp(f.row + clamp(clamp(p.y - 14, CY - data.LEVIATHAN.range, CY + data.LEVIATHAN.range) - f.row, -v * dt, v * dt), CY - data.LEVIATHAN.range, CY + data.LEVIATHAN.range); };
        if (f.s === 'come') { const u = min$a(1, t / S$2.back); x = home + (1 - (1 - u) ** 2 - 1) * -(g.view.w + 260); if (u >= 1) { next$2(f, 'rest'); f.wait = .6; } }
        else if (f.s === 'rest') { seek(data.LEVIATHAN.follow); if ((f.wait -= dt) <= 0) { const all = data.LEVIATHAN.turns[last ? 2 : 0]; next$2(f, all[f.turn++ % all.length]); if (f.s === 'bite') emit(g, 'growl', { x: f.x, y: f.y }); } }
        else if (f.s === 'bite') {
          if (t < J$1.lock) seek(data.LEVIATHAN.follow * 1.5); m.strike = ramp$1(t, J$1.open, OUT$1) * (1 - ramp$1(t, SHUT, BACK)); m.pull = .5 * pulse(t, .1, J$1.open * .9, J$1.open, J$1.open + .3); m.gape = .34 + .58 * pulse(t, .1, J$1.open, OUT$1 - .06, OUT$1 + .1) - .3 * pulse(t, OUT$1, OUT$1 + .12, SHUT, BACK); x += data.LEVIATHAN.sway * .4 * m.pull - J$1.reach * m.strike;
          if (!(f.did & 1) && t > J$1.open) { f.did |= 1; emit(g, 'lunge', { x: f.x, y: f.y }); } if (!(f.did & 2) && t > OUT$1) { f.did |= 2; emit(g, 'jaws', { x: f.x - 70, y: f.y + 14 }); } if (t > BACK) { next$2(f, 'rest'); f.wait = data.LEVIATHAN.rest[last ? 1 : 0]; }
        } else if (f.s === 'bubble') { seek(data.LEVIATHAN.follow * .6); m.gape = .34 + .4 * pulse(t, .1, data.LEVIATHAN.bubble.load, data.LEVIATHAN.bubble.load + .2, data.LEVIATHAN.bubble.load + .8); m.pull = .4 * pulse(t, 0, data.LEVIATHAN.bubble.load, data.LEVIATHAN.bubble.load, data.LEVIATHAN.bubble.load + .4); f.blow = t < data.LEVIATHAN.bubble.load ? t / data.LEVIATHAN.bubble.load : 0; if (!f.did && t > data.LEVIATHAN.bubble.load) { f.did = 1; spit(g, f); } if (t > data.LEVIATHAN.bubble.load + 1) { next$2(f, 'rest'); f.wait = data.LEVIATHAN.rest[0]; } }
        else if (f.s === 'breath') {
          // First the bubble; then the light goes up from its throat to its horns, and then everything burns.
          if (t < W$2.load) seek(data.LEVIATHAN.follow * .5); f.blow = t < W$2.bubble ? t / W$2.bubble : 0; if (!f.did && t > W$2.bubble) { f.did = 1; f.burnt = false; spit(g, f); } if (f.did === 1 && t > W$2.load) { f.did = 2; emit(g, 'seacharge', { x: f.x, y: f.y }); } if (f.did === 2 && t > W$2.fire) { f.did = 3; emit(g, 'seabreath', { x: f.x, y: f.y }); }
          m.charge = pulse(t, W$2.load, W$2.fire - .2, W$2.end, W$2.rest); m.wave = pulse(t, W$2.fire, W$2.fire + .22, W$2.end - .25, W$2.end); m.pull = pulse(t, W$2.load, W$2.fire - .3, W$2.fire - .1, W$2.fire + .25); m.gape = max$8(m.gape, .34 + .4 * pulse(t, .1, W$2.bubble, W$2.bubble + .2, W$2.bubble + .8), .34 + 1.5 * pulse(t, W$2.load + .8, W$2.fire - .1, W$2.end - .1, W$2.rest)); m.aim = pulse(t, W$2.load + .2, W$2.fire - .3, W$2.end, W$2.rest); x += 52 * m.pull + 21 * m.wave;
          if (m.wave > .1) { L.quake = data.LEVIATHAN.quake.breath * m.wave; L.fall.forEach(o => { o.gone = true; }); for (const o of g.foes) if (o.role === 'bubble') o.hp = 0, o.gone = true; if (m.wave > .4 && !f.burnt && !L.stasis && !(L.down > 0) && !(p.inv > 0)) { f.burnt = true; L.guard = 0; strikeShip(g, 1, 'breath'); } } if (t > W$2.rest) { next$2(f, 'rest'); f.wait = data.LEVIATHAN.rest[1]; }
        } else if (f.s === 'leave') { const u = min$a(1, t / S$2.leave); x = f.x; f.x0 ??= f.x; x = f.x0 + (g.view.w + 420) * u * u; m.gape = .34 + .5 * pulse(t, 0, .3, .8, 1.3); if (u >= 1) { f.x0 = null; warn(g, f); } }
        else if (f.s === 'warn') { x = L.x + g.view.w + 240; m.swim = 1; f.lane = { y: f.row, u: min$a(1, t / S$2.warn) }; if (t > S$2.warn) { f.lane = null; next$2(f, 'cross'); emit(g, 'roar', { x: L.x + g.view.w, y: f.row }); } }
        else if (f.s === 'cross') { x = f.x - S$2.v * dt; L.quake = data.LEVIATHAN.quake.pass; m.gape = .55 + .3 * sin$c(t * 2.6); if (x < L.x - g.view.w - S$2.long) { if (f.phase > 2) { f.was = 3; f.row = CY; next$2(f, 'come'); f.turn = 0; x = home + g.view.w + 260; m.swim = 0; } else { next$2(f, 'far'); f.far = 0; } } }
        else if (f.s === 'far') { x = L.x - g.view.w - S$2.long; f.far = min$a(1, t / S$2.far); if (f.phase > 2 && f.far > .5) { f.far = null; f.was = 3; f.row = CY; next$2(f, 'come'); f.turn = 0; } else if (f.far >= 1) { f.far = null; warn(g, f); } }
        if (f.s !== 'far') f.far = null; f.x = x; f.y = f.row + 11 * sin$c(m.a * 2) * (1 - m.swim) + 7 * m.strike - 13 * m.wave; f.away = f.s === 'far' || f.s === 'warn';
        // Between its jaws.
        if (f.s === 'bite' && !(f.did & 4) && t > J$1.open + .12 && t < SHUT) { const b = body(f).bite; if (p.x > b.x - 40 && p.x < f.x + 40 && abs$a(p.y - b.y + 8) < J$1.half && strikeShip(g, data.LANE.hit.strong, 'bite')) { f.did |= 4; if (!(L.down > 0)) { L.numb = J$1.secs; if (!L.stasis) p.kx = -190; } emit(g, 'bitten', { x: p.x, y: p.y }); } }
      },
      bumps(f, p) { if (f.away || f.s === 'leave') return false; const P = body(f); return within(rounds(P, FACE), p.x, p.y, 3) || within(rounds(P, CREST), p.x, p.y, -6) || within(trunk(P), p.x, p.y, -8); },
    };
  }
  const spit = (g, f) => { const o = body(f).mouth; bubble(g, o.x - 10, o.y, data.LEVIATHAN.bubble.v[f.phase > 2 ? 1 : 0]); };
  // The row that it is going to take: the one nearer to the ship.
  function warn(g, f) { next$2(f, 'warn'); f.row = S$2.rows.map(y => CY + y).sort((a, b) => abs$a(a - g.player.y) - abs$a(b - g.player.y))[0]; emit(g, 'warn'); }
  // What happens all over the hall from its second phase on.
  function storm$1(g, f, dt) {
    const L = g.lane, last = f.phase > 2 ? 1 : 0; L.quake = last ? data.LEVIATHAN.quake.last : data.LEVIATHAN.quake.far; if (f.m.wave > 0) return;
    if ((f.flow = (f.flow ?? 0) - dt) <= 0) { current(g); f.flow = data.CURRENT.every[last] + (g.lane.waves % data.CURRENT.lull[0] ? 0 : data.CURRENT.lull[1]); } if ((f.rock = (f.rock ?? .5) - dt) <= 0) { f.rock = data.LEVIATHAN.rubble.every[last]; rubble(g, g.rng() < .35 ? g.player.x + (g.rng() - .5) * 130 : null); }
  }

  // Systole, before the heart of The Gullet: as in the viewer of its author (garganta.js, `guardian`), and nothing else. Its head goes round with the beat of the heart, follows the ship a little and turns towards it; its mouth opens and shuts at the same pace,
  // and each bite throws a fan of blood. Only the long crystal of its brow can be hurt, and it is always there. With each phase the heart beats faster, and all of it with the heart.
  // `clock`: that of the heart, in the seconds of the viewer. Its numbers are in data/gullet.js (KEEPER); its pieces, those of the Systole of the map (rig-frames.js), at their own size.
  const { sin: sin$b, cos: cos$8, atan2: atan2$3, hypot: hypot$9, max: max$7, min: min$9, floor: floor$2, PI: PI$7 } = Math, R = data.RIG.sistole, SIZE$1 = R.mouth.scale, U = data.FLESH.hall, ease$3 = u => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }, S$1 = R.pieces.skull, J = R.pieces.jaw;
  const turned = (f, a, x, y) => [f.x + x * cos$8(a) - y * sin$b(a), f.y + x * sin$b(a) + y * cos$8(a)], oval = (x, y, [cx, cy], a, rx, ry) => { const dx = x - cx, dy = y - cy; return ((dx * cos$8(a) + dy * sin$b(a)) / rx) ** 2 + ((dy * cos$8(a) - dx * sin$b(a)) / ry) ** 2; };
  const opening$1 = c => ease$3((sin$b(2.625 * c - 1.6) + .5) / 1.4);
  // Where all of it is: the neck, in units, and its pieces, for draw/rig-show.js.
  function poseSystole(g, f) {
    const L = g.world.lane, x0 = L.x0 + L.heart.x, p = g.player, sx = (p.x - x0) / U, sy = (p.y - L.top) / U, c = f.clock, cycle = 5.25 * c / 4, a = f.in, px = data.KEEPER.at[0] + 48 * cos$8(cycle + .26) + 385 * (1 - a) - 26 * pulse$1(c), py = data.KEEPER.at[1] + 65 * sin$b(cycle - .35) + f.lean;
    const tilt = clamp(atan2$3(py - sy, max$7(400, px - sx)) * .36, -0.17, .17) + .038 * sin$b(cycle * 2 - .6), open = opening$1(c), M = R.mouth, jaw = tilt + M.closed[1] + (M.open[1] - M.closed[1]) * open, skull = tilt + M.closed[0] + (M.open[0] - M.closed[0]) * open;
    f.x = x0 + px * U; f.y = L.top + py * U; f.open = open; f.turn = skull; f.chin = jaw; f.shapes = [];
    for (const way of [-1, 1]) { const to = data.KEEPER.hold[way < 0 ? 0 : 1]; let bx = px, by = py; for (let j = 1; j <= data.KEEPER.links; j++) { const u = j / data.KEEPER.links, x = px + (to[0] - px) * u + sin$b(PI$7 * u) * (25 * sin$b(cycle * 2 + way - 1.3) - 30), y = py + (to[1] - py) * u; f.shapes.push({ key: 'upper', free: true, face: -1, x: x0 + bx * U, y: L.top + by * U, a: atan2$3(y - by, x - bx) - PI$7, k: hypot$9(x - bx, y - by) * U / 195, alpha: a }); bx = x; by = y; } }
    for (const [key, turn, n] of [['jaw', jaw, 1], ['skull', skull, 0]]) f.shapes.push({ key, free: true, face: -1, x: f.x, y: f.y, a: turn, k: data.KEEPER.k * M.scale[n], alpha: a });
  }
  const crystal = f => turned(f, f.turn, (S$1.crystal[0] - S$1.at[0]) * data.KEEPER.k, (S$1.crystal[1] - S$1.at[1]) * data.KEEPER.k);
  const maw$1 = f => turned(f, (f.turn + f.chin) / 2, -118, 14);
  // Its crystal, from in front; and the bone of its skull and its jaw, that stop everything else.
  const onCrystal$1 = (f, q) => { const [x, y] = crystal(f), r = (q.r || 0) * .5 + 4, a = f.turn + S$1.axis; return [0, 10, 20].some(u => oval(q.x + u, q.y, [x, y], a, S$1.crystalRadii[0] * data.KEEPER.k + r, S$1.crystalRadii[1] * data.KEEPER.k + r) < 1); };
  const MASKS = Object.fromEntries(Object.entries(data.GULLET.arena.guard).map(([k, s]) => [k, Uint8Array.from(atob(s), c => c.charCodeAt(0))]));
  const on$2 = (f, key, P, a, k, x, y) => { const dx = x - f.x, dy = y - f.y, u = floor$2(((dx * cos$8(a) + dy * sin$b(a)) / k + P.at[0]) / P.w * 48), v = floor$2(((dy * cos$8(a) - dx * sin$b(a)) / k + P.at[1]) / P.h * 48); return u >= 0 && v >= 0 && u < 48 && v < 48 && !!(MASKS[key][v * 6 + (u >> 3)] & 128 >> (u & 7)); };
  const onBone = (f, x, y, r) => [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].some(([u, v]) => on$2(f, 'skull', S$1, f.turn, data.KEEPER.k * SIZE$1[0], x + u, y + v) || on$2(f, 'jaw', J, f.chin, data.KEEPER.k * SIZE$1[1], x + u, y + v));
  function createSystole({ bleed }) {
    return {
      spot: crystal, make: f => Object.assign(f, { clock: 0, in: 0, lean: 0, open: 0, turn: 0, chin: 0, size: [S$1.w * data.KEEPER.k, S$1.h * data.KEEPER.k], tip: 0, began: false }),
      meets: (g, f, q) => f.in > .6 && (onCrystal$1(f, q) || onBone(f, q.x, q.y, q.r * .4)),
      wound: (g, f, dmg, q) => f.in > .6 && onCrystal$1(f, q) && bleed(g, f, dmg, q, data.KEEPER.share),
      think(g, f, dt) {
        const L = g.world.lane, t = dt / data.KEEPER.pace; if (!f.began) { f.began = true; f.clock = L.t; } f.dir = -1; f.in = min$9(1, f.in + t / data.KEEPER.come); const was = f.clock; f.clock += t * data.KEEPER.beat[f.phase - 1]; f.lean += (clamp(((g.player.y - L.top) / U - 450) * .155, -49, 55) - f.lean) * min$9(1, t * 3); poseSystole(g, f);
        // At its widest, once in each turn of its mouth.
        const turn = c => Math.floor((2.625 * c - 1.6 - PI$7 / 2) / (2 * PI$7)); if (f.in < 1 || turn(was) === turn(f.clock)) return; const [x, y] = maw$1(f), a = atan2$3(g.player.y - y, g.player.x - x), { n, apart, v, r } = data.KEEPER.fan; for (let i = 0; i < n; i++) fire$1(g, x, y, a + (i - (n - 1) / 2) * apart, v, r); emit(g, 'blast', { x, y, r: 20, small: true });
      },
      bumps: (f, p) => f.in > .6 && onBone(f, p.x, p.y, 6),
    };
  }

  // The boss of the crystal desert (data/glass.js, RELIQUARY): a living crystal in a casket with a face on each side, as its author described it. No drawing here: that is in draw/reliquary-show.js.
  // `mode`: `face`, when one of the two looks at the ship and attacks, light or dark (`side`); `turn`, when that face has had enough and the casket shows its front; `gate`, `open` and `shut`, its lower side; and `back`, when it turns on and the other face comes round, whole again.
  // `yaw`: how far it has turned, from 0 to PI; `gate`: how open it is, from 0 to 1. `rays`, `beam`, `bombs` and `hole`: what its faces have in the air; `fury`: how near they are to firing, from 0 to 1.
  const { PI: PI$6, cos: cos$7, sin: sin$a, abs: abs$9, min: min$8, max: max$6, hypot: hypot$8, atan2: atan2$2 } = Math, K$1 = data.RELIQUARY.k, D$1 = data.RELIQUARY.light, N = data.RELIQUARY.dark, ease$2 = u => u * u * (3 - 2 * u), at$3 = (f, u, v) => [f.x + u * K$1, f.top + v * K$1];
  // Its outline: from the side, that of its picture, shut underneath; while it turns, and from the front, a box with its slot.
  const SIDE = (() => { const { w, h } = data.GLASS_MAP.pieces.coraza, all = data.GLASS_MAP.edges.coraza.map(([x, y]) => [x / w * data.RELIQUARY.size[0] - data.RELIQUARY.size[0] / 2, y / h * data.RELIQUARY.size[1]]); return all.filter((_, i) => i < 27 || i > 30); })(), inside$4 = (poly, x, y) => { let into = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if (b > y !== d > y && x < a + (y - b) / (d - b) * (c - a)) into = !into; } return into; };
  function outline(f) {
    if (!f.yaw && !f.gate) return SIDE; const w = abs$9(cos$7(f.yaw)) * data.RELIQUARY.hull[0] + abs$9(sin$a(f.yaw)) * data.RELIQUARY.hull[1], g = f.gate * data.RELIQUARY.gap, h = data.RELIQUARY.size[1], l = data.RELIQUARY.lip; return g > 1 ? [[-w, 0], [w, 0], [w, h], [g, h], [g, l], [-g, l], [-g, h], [-w, h]] : [[-w, 0], [w, 0], [w, h], [-w, h]];
  }
  const eyeOf = f => at$3(f, ...data.RELIQUARY.eye);
  const coreOf = f => at$3(f, data.RELIQUARY.core[0], data.RELIQUARY.core[1] + 4 * sin$a(f.t * 2.8));
  const onCore = (f, q) => { if (f.gate < .5) return false; const [x, y] = coreOf(f), r = q.r || 0; return ((q.x - x) / (data.RELIQUARY.core[2] * K$1 + r)) ** 2 + ((q.y - y) / (data.RELIQUARY.core[3] * K$1 + r)) ** 2 < 1; };
  const onHull$1 = (f, x, y, r) => { const poly = outline(f); return [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].some(([u, v]) => inside$4(poly, (x + u - f.x) / K$1, (y + v - f.top) / K$1)); };
  const onEyes = (f, q) => { const y = (q.y - f.top) / K$1, r = min$8(q.r || 0, 12) / K$1; return (q.x - f.x) / K$1 < -210 && y > data.RELIQUARY.eyes[1] - r && y < data.RELIQUARY.eyes[2] + r; };

  // One of its rays, now. Where a crystal sends it, it burns anybody, itself too.
  function burn(g, f, o, dt, x, y, hot, r) { const p = g.player; o.path = shine(g, o, dt, x, y, o.a, g.view.w * 2.6, { hot, w: r, why: f.kind }); if (hot && offRay(o.path[0], o.path[1], p.x, p.y) < r + 8) strikeShip(g, data.LANE.hit.strong, f.kind); }
  function eyes(g, f, dt) {
    const Y = data.RELIQUARY.ray, p = g.player, [x, y] = eyeOf(f); if ((f.next -= dt) <= 0) { f.next = Y.every[f.phase - 1]; const n = f.side ? N.rays[f.phase - 1] : 1, way = g.rng() < .5 ? 1 : -1; for (let i = 0; i < n; i++) f.rays.push({ t: 0, off: [0, way, -way][i] * N.fan }); emit(g, 'lancewarn', { x, y }); }
    f.fury = 0; for (const o of f.rays) { const was = o.t; o.t += dt; if (o.t < Y.warn - Y.lock) o.a = atan2$2(p.y - y, p.x - x) + o.off; o.warn = min$8(1, o.t / Y.warn); o.hot = o.t >= Y.warn; if (!o.hot) f.fury = max$6(f.fury, o.warn); if (was < Y.warn && o.hot && o === f.rays.find(q => q.t >= Y.warn)) emit(g, 'lash', { x, y }); o.k = o.hot ? min$8(1, (o.t - Y.warn) * 12, (Y.warn + Y.hot - o.t) * 9) : 0; burn(g, f, o, dt, x, y, o.hot, Y.r); } f.rays = f.rays.filter(o => o.t < Y.warn + Y.hot);
  }
  // ── The light ──
  function light(g, f, dt) {
    const p = g.player, x = f.x + D$1.from * K$1, y = sand(g.world, x, 1) - 2, b = f.beam ||= { s: 'comb', t: 0, seen: 0, a: D$1.arc[0] }; b.t += dt; b.x = x; b.y = y; const to = (atan2$2(p.y - y, p.x - x) + PI$6 * 2) % (PI$6 * 2);
    if (b.s === 'comb') { b.a = D$1.arc[0] + (D$1.arc[1] - D$1.arc[0]) * (.5 - .5 * cos$7(PI$6 * b.t / D$1.sweep)); b.seen = abs$9(to - b.a) < D$1.half && p.inv <= 0 ? b.seen + dt : max$6(0, b.seen - dt * 2); burn(g, f, b, dt, x, y, false, 1); if (b.seen >= D$1.found) { Object.assign(b, { s: 'aim', t: 0, a: to }); emit(g, 'charged'); emit(g, 'lancewarn', { x, y }); } }
    else if (b.s === 'aim') { burn(g, f, b, dt, x, y, false, 1); if (b.t >= D$1.aim) { Object.assign(b, { s: 'burn', t: 0 }); emit(g, 'lash', { x, y }); emit(g, 'slam', { x, y }); } }
    else if (b.s === 'burn') { b.k = min$8(1, b.t * 14, (D$1.burn - b.t) * 8); burn(g, f, b, dt, x, y, true, D$1.r); if (b.t >= D$1.burn) Object.assign(b, { s: 'rest', t: 0, path: null }); } else if (b.t > D$1.rest) f.beam = null;
    if ((f.drop -= dt) <= 0) { f.drop = D$1.bomb[f.phase - 1]; f.bombs.push({ t: 0, x: left(g) + 40 + g.rng() * (g.view.w * 2 - 80), y: g.world.lane.top + 60 + g.rng() * 400 }); }
  }
  // What it lets fall goes on falling although the face has turned away.
  function bombs(g, f, dt) { const p = g.player; for (const b of f.bombs) { b.t += dt; if (b.t < D$1.fuse) continue; b.gone = true; emit(g, 'blast', { x: b.x, y: b.y, r: D$1.blast }); if (hypot$8(p.x - b.x, p.y - b.y) < D$1.blast + 4) strikeShip(g, data.LANE.hit.normal, f.kind); } f.bombs = f.bombs.filter(b => !b.gone); }
  // ── The dark ──
  function hole(g, f, dt) {
    const p = g.player, h = f.hole; if (!h) { if ((f.void -= dt) > 0) return; let best = null; for (let i = 0; i < 8; i++) { const q = { x: left(g) + 90 + g.rng() * (g.view.w * 1.15), y: g.world.lane.top + 90 + g.rng() * 330 }, d = hypot$8(q.x - p.x, q.y - p.y); if (d > 150 && (!best || g.rng() < .4)) best = q; } if (best) { f.hole = { ...best, t: 0, k: 0 }; emit(g, 'gravity', { x: best.x, y: best.y }); } return; }
    h.t += dt; h.k = min$8(1, h.t / N.grow, (N.life - h.t) / .6); if (h.t >= N.life) { f.hole = null; f.void = N.gap; return; } const dx = h.x - p.x, dy = h.y - p.y, d = hypot$8(dx, dy) || 1; if (g.lane.down > 0) return;
    if (d < N.reach) { const v = N.pull * h.k * (1 - d / N.reach) ** .5 * min$8(1, d / 14); p.kx += dx / d * v * 7 * dt; p.ky += dy / d * v * 7 * dt; } if (h.k > .6 && d < N.r + 7) strikeShip(g, data.LANE.hit.strong, f.kind);
  }
  const PATTERN = [
    (g, x, y, a) => { for (let i = -2; i < 3; i++) fire$1(g, x, y, a + i * .17, 170, 4); },
    (g, x, y) => { for (let i = 0; i < 17; i++) if (i % 6 !== 3) fire$1(g, x, y, PI$6 / 2 + (i + .5) / 17 * PI$6, 125, 4); },
    (g, x, y, a, f) => { f.spin = { t: 0, n: 0, a: PI$6 / 2 + .25 }; },
    // A curtain that opens on its way, with a hole in it: when it gets to the ship it is a wall from top to bottom.
    (g, x, y) => { const p = g.player, T = max$6(1.4, (x - p.x) / 150), n = 12, gap = 1 + Math.floor(g.rng() * (n - 3)), top = g.world.lane.top; for (let i = 0; i < n; i++) if (i !== gap && i !== gap + 1) { const vx = (p.x - x) / T, vy = (top + 24 + i * 40 - y) / T; fire$1(g, x, y, atan2$2(vy, vx), hypot$8(vx, vy), 4); } },
  ];
  function dark(g, f, dt) {
    const [x, y] = eyeOf(f), p = g.player; if (f.spin) { const s = f.spin; s.t += dt; while (s.n < 15 && s.t > s.n * .1) { s.n++; fire$1(g, x, y, s.a += .185, 140, 4); } if (s.n >= 15) f.spin = null; }
    if ((f.wait -= dt) > 0) return; f.wait = N.shots[f.phase - 1]; PATTERN[f.beat++ % PATTERN.length](g, x, y, atan2$2(p.y - y, p.x - x), f); emit(g, 'blast', { x, y, r: 18, small: true });
  }
  const calmDown = f => { f.rays = []; f.beam = f.hole = f.spin = null; f.fury = 0; };
  const rested = f => Object.assign(f, { mode: 'face', clock: 0, yaw: 0, gate: 0, next: 2, wait: 1.4, drop: .6, void: .8 });
  function createReliquary({ bleed }) {
    const go = (f, mode) => { f.mode = mode; f.clock = 0; };
    return {
      spot: eyeOf,
      make(f) { Object.assign(rested(f), { in: 0, side: 0, beat: 0, faces: [1, 1], rays: [], bombs: [], beam: null, hole: null, spin: null, fury: 0, lit: 0, glare: 0, top: 0, size: [data.RELIQUARY.size[0] * K$1, data.RELIQUARY.size[1] * K$1], tip: 0 }); },
      meets: (g, f, q) => f.in >= 1 && (onCore(f, q) || onHull$1(f, q.x, q.y, min$8(q.r || 0, 10) * .5)),
      wound(g, f, dmg, q) {
        if (f.in < 1) return false; if (f.mode === 'face') { if (!onEyes(f, q)) return false; f.glare = .12; f.faces[f.side] -= dmg / (f.maxHp * data.RELIQUARY.face); if (f.faces[f.side] <= 0) { f.faces[f.side] = 0; calmDown(f); g.bullets.length = 0; go(f, 'turn'); emit(g, 'unseal', { x: f.x, y: f.y }); } return true; }
        if (f.mode !== 'open' || !q.echo || !(q.vy < 0) || !onCore(f, q)) return false; const was = f.phase; f.lit = .16; bleed(g, f, dmg, q, [.5]); if (!f.gone && f.phase !== was) { go(f, 'shut'); emit(g, 'seal', { x: f.x, y: f.y }); } return true;
      },
      think(g, f, dt) {
        const L = g.lane, p = g.player, was = f.in; f.dir = -1; f.in = min$8(1, f.in + dt / data.RELIQUARY.come); f.x = L.x + data.RELIQUARY.at[0] * K$1 + (1 - ease$2(f.in)) * (g.view.w + 120); f.top = g.world.lane.top + data.RELIQUARY.at[1] * K$1; f.y = f.top + data.RELIQUARY.size[1] * K$1 / 2; f.glare -= dt; f.lit -= dt; bombs(g, f, dt); if (f.in < 1) return; if (was < 1) emit(g, 'slam', { x: f.x, y: f.top + data.RELIQUARY.size[1] * K$1 }); f.clock += dt;
        if (f.mode === 'face') { if (p.inv > 1.5 && L.down > 0) return; eyes(g, f, dt); if (f.side) { hole(g, f, dt); dark(g, f, dt); } else light(g, f, dt); return; }
        if (f.mode === 'turn') { f.yaw = ease$2(min$8(1, f.clock / data.RELIQUARY.turn)) * PI$6 / 2; if (f.clock >= data.RELIQUARY.turn) { go(f, 'gate'); } }
        else if (f.mode === 'gate') { f.gate = ease$2(min$8(1, f.clock / data.RELIQUARY.gate)); if (f.clock >= data.RELIQUARY.gate) { go(f, 'open'); emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y }); } }
        else if (f.mode === 'open') { f.gate = 1; if (f.clock >= data.RELIQUARY.open) { go(f, 'shut'); emit(g, 'seal', { x: f.x, y: f.y }); } }
        else if (f.mode === 'shut') { f.gate = 1 - ease$2(min$8(1, f.clock / data.RELIQUARY.gate)); if (f.clock >= data.RELIQUARY.gate) { f.gate = 0; go(f, 'back'); } }
        else if (f.mode === 'back') { f.yaw = PI$6 / 2 * (1 + ease$2(min$8(1, f.clock / data.RELIQUARY.turn))); if (f.clock >= data.RELIQUARY.turn) { f.side = 1 - f.side; f.faces[f.side] = 1; rested(f); } }
      },
      bumps: (f, p) => f.in >= 1 && (onHull$1(f, p.x, p.y, 8) || onCore(f, { x: p.x, y: p.y, r: 8 })),
    };
  }

  // The bosses of the side-scrolling stage. Each one has a single place where it can be hurt.
  //   `make`: what it needs. `meets`: whether a shot touches it. `wound`: false when the blow does nothing. `think`: what it does. `bumps`: whether it touches the ship.
  const phaseTo = (g, f, n) => { f.phase = n; f.wait = 1.6; g.bullets.length = 0; emit(g, 'phase', { kind: f.kind, level: n, x: f.x, y: f.y }); };
  // Life goes down by thirds: a phase never runs over into the next one.
  function bleed$1(g, f, dmg, q, cuts) { const cut = f.maxHp * (cuts[f.phase - 1] ?? 0); f.hp = Math.max(cut, f.hp - dmg); f.flash = .08; if (q.kind === 'charge' && dmg > 45) emit(g, 'number', { x: f.x, y: f.y - 40, value: Math.round(dmg), crit: true }); if (f.hp <= 0) finish$1(g, f); else if (f.hp <= cut) phaseTo(g, f, f.phase + 1); return true; }
  const row = (g, f, v, dt, m = 110) => { f.y = clamp(f.y + clamp(g.player.y - f.y, -v * dt, v * dt), CY - HALF$1 + m, CY + HALF$1 - m); };
  const ray$2 = (g, f, h, warn, life, off = 0) => { g.lashes.push({ y: f.y + off, off, h, t: 0, warn, life: warn + life, x: f.x - f.tip, dir: -1, look: 'rose', by: f, tied: true }); f.sweep = warn + life; emit(g, 'warn'); };

  // ── The Harvester: four shutters in a channel, and a core that opens and shuts behind them ──
  const H$2 = data.HARVESTER, harvester = {
    spot: f => [f.x - 100, f.y],
    make: (f, hard) => Object.assign(f, { shutters: H$2.at.map(() => H$2.shutter * hard), open: 0, tip: H$2.long }),
    // The rest of its hull stops the shots.
    meets(g, f, q) { const x = q.x - f.x, y = Math.abs(q.y - f.y); if (y < H$2.channel + q.r * .4) { const at = f.shutters.length ? H$2.at[H$2.at.length - f.shutters.length] : H$2.heart - 14; return x >= at && x < at + 40; } return x > -200 * .92 && x < H$2.long && y < H$2.body * (x < -60 ? 1 : .8) && y > (x < -60 ? H$2.channel : -1); },
    wound(g, f, dmg, q) {
      const x = q.x - f.x; if (Math.abs(q.y - f.y) >= H$2.channel + q.r * .4 || f.t < 2) return false; f.flash = .08;
      if (f.shutters.length) { f.shutters[0] -= dmg; if (f.shutters[0] <= 0) { f.shutters.shift(); emit(g, 'boom', { x: f.x + x, y: f.y, r: 13, kind: 'plate' }); if (!f.shutters.length) { f.open = H$2.open; phaseTo(g, f, 2); } } return true; }
      return f.open > 0 && bleed$1(g, f, dmg, q, [1, .5]);
    },
    think(g, f, dt) {
      const L = g.lane, place = L.x + g.view.w * H$2.hold; f.dir = -1; if (f.phase > 1 && (f.open -= dt) < -2.6) f.open = H$2.open; f.core = f.phase > 1 && f.open > 0; if (f.sweep > 0) f.sweep -= dt;
      if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) { f.dash = 1; emit(g, 'lash'); } return; } if (f.dash) { f.x -= H$2.ram * f.dash * dt; if (f.x < left(g) + 210) f.dash = -0.45; if (f.dash < 0 && f.x >= place) { f.x = place; f.dash = 0; f.open = H$2.open; } return; }
      if (f.x > place) { f.x -= 150 * dt; return; } if (!(f.sweep > 0) || !f.still) row(g, f, f.sweep > 0 ? 28 : 58, dt); if ((f.wait -= dt) > 0) return; const n = f.beat++;
      if (f.phase > 2 && n % 5 === 4) { f.mark = 1; f.wait = 1.6; emit(g, 'warn'); return; }
      if (n % 4 === 3) { f.still = f.phase < 2; ray$2(g, f, 15, 1.1, f.phase > 1 ? 1.5 : .6); f.wait = f.phase > 1 ? 3 : 2.2; return; }
      if (f.phase > 1 && n % 4 === 1) { for (const q of [-1, 1]) for (let i = 0; i < 2; i++) add(g, 'wasp', f.x + 60, f.y + q * (90 + i * 26)); f.wait = 1.6; return; }
      for (const y of [-84, -52, 52, 84]) fire$1(g, f.x - 196, f.y + y, Math.PI, 260, 4); if (f.phase > 2) for (const q of [-0.5, .5]) fire$1(g, f.x - 190, f.y, to$1(g, f) + q, 150); f.wait = f.phase > 1 ? 1.05 : 1.35;
    },
    bumps: (f, p) => data.FOES.harvester.parts.some(q => Math.abs(f.x + q * f.dir - p.x) < data.FOES.harvester.r + 10) && Math.abs(f.y - p.y) < data.FOES.harvester.r + 4,
  };

  // ── The guardians: only the inside of the mouth, and only while it is open. What grows in front of them guards it ──
  const M = data.GUARDIAN, mouth$1 = f => [f.x + f.own.core[0], f.y + f.own.core[1]], hidden = f => f.sunk > .5;
  // It floats at its height, and leaves through the right edge.
  const seat$1 = (g, f, dt) => { const y = CY + (f.high ?? 0) + Math.sin(f.t * 1.1) * 9; f.y = f.sunk > .5 ? y : f.y + (y - f.y) * Math.min(1, dt * 2); };
  // In the stages with teeth or roots (data/teeth.js), it is one of them.
  const grow = (g, x, side, more, share, n) => { const row = data.ROWS[g.lane.theme.art]; if (row) { const o = { ...fang(g.world, row, x, side, share, n), ...more }; g.world.jaws.push(o); return o; } const o = tusk(g.world, g.lane.theme, x, side, ground$1(g.world, x, -1), ground$1(g.world, x, 1), more, n, share); g.world.jaws.push(o); return o; };
  // What comes out under the ship and round it, by turns from the floor and from the ceiling.
  const spiky = g => !!data.ROWS[g.lane.theme.art] || g.lane.theme.tusk.length > 0; // whether anything comes out of its ground
  const strike$1 = (g, f) => { for (let i = -1; i < 2; i++) grow(g, g.player.x + 24 + i * 165, i ? -f.side : f.side, { from: g.lane.t + Math.abs(i) * .35 }, .56, i + 1); emit(g, 'warn'); };
  // One more in front of it for each phase, that goes up and down across its mouth.
  const guard = (g, f) => { while (spiky(g) && f.wall.length < Math.min(2, f.phase)) { const n = f.wall.length; f.wall.push(grow(g, f.x - f.own.size[0] / 2 - 26 - n * 62, n ? -f.side : f.side, { phase: n * .5 }, .5, n)); } };
  const unguard = (g, f) => { g.world.jaws = g.world.jaws.filter(o => !f.wall.includes(o)); f.wall = []; };
  const OWN$1 = {
    // It breathes in, and the ship with it. Its mouth is wide open meanwhile.
    inhale(g, f) { f.open = Math.max(f.open, .4); g.lane.wind = f.busy > .3 ? 118 : 0; if (f.busy < .1 && !f.spat) { f.spat = true; g.lane.wind = 0; const [x, y] = mouth$1(f); for (let i = 0; i < 17; i++) if (i % 6 !== 3) fire$1(g, x, y, Math.PI / 2 + (i + .5) / 17 * Math.PI, 165, 4); emit(g, 'lash'); } },
    // Its light comes out turning, by the only way out it has.
    whirl(g, f, dt) { f.open = Math.max(f.open, .4); if ((f.drip = (f.drip || 0) - dt) > 0) return; f.drip = .14; const [x, y] = mouth$1(f), a = Math.PI + Math.sin(f.t * 3.1) * 1.15; fire$1(g, x, y, a, 150, 4); fire$1(g, x, y, 2 * Math.PI - a, 120, 4); },
    // Two cannons come up beside it, and stay until they fall. Under the open sky, both on the ground.
    beams(g, f) { if (f.spat) return; f.spat = true; const near = g.foes.filter(o => o.role === 'aimer' && !o.gone).length; for (const side of [1, -1].slice(near)) { const x = f.x - f.own.size[0] / 2 - 40, sky = side < 0 && openAt(g.world, x - 40), o = place$2(g, 'aimer', x - (sky ? 170 : side > 0 ? 0 : 40), sky ? 1 : side); o.hp = o.maxHp = 60 * g.lane.hard; emit(g, 'fell', { x: o.x, y: o.y }); } },
    // It spits what it has been digging out.
    rocks(g, f, dt) { f.open = Math.max(f.open, .4); if ((f.drip = (f.drip || 0) - dt) > 0) return; f.drip = .34; const [x, y] = mouth$1(f); add(g, g.rng() < .25 ? 'boulder' : 'rock', x - 30, y, { vy: (g.rng() < .5 ? -1 : 1) * (20 + g.rng() * 110) }); emit(g, 'blast', { x, y, r: 26, small: true }); },
    // Tongues of fire, one after another, over the whole hall.
    flares(g, f) { if (f.spat) return; f.spat = true; emit(g, 'warn'); const way = g.rng() < .5 ? 1 : -1; for (let i = 0; i < 2 + f.phase; i++) { const x = g.lane.x + way * (-0.75 + i * .42) * g.view.w * .8, side = i % 2 ? -f.side : f.side, up = ground$1(g.world, x, -1), down = ground$1(g.world, x, 1); g.world.tongues.push({ x, side, span: 210, high: (down - up) * .62, y: (side > 0 ? down : up) + side * 8, dir: -way, from: g.lane.t + i * .55 }); } },
  };
  const guardian = {
    spot: mouth$1,
    make: f => Object.assign(f, { own: M[f.kind], side: 1, sunk: 1, open: -0.5, busy: 0, lunge: 0, tip: -M[f.kind].core[0] + 20, wall: [] }),
    meets(g, f, q) { if (hidden(f)) return false; const [x, y] = mouth$1(f), [w, h] = f.own.size; if (Math.abs(q.y - y) < M.r + q.r * .5 && q.x < x + 8) return q.x > x - 26; return ((q.x - f.x) / (w * .4)) ** 2 + ((q.y - f.y) / (h * .43)) ** 2 < 1; },
    wound(g, f, dmg, q) { const [x, y] = mouth$1(f); if (!(f.open > 0) || f.sunk > .1 || Math.abs(q.y - y) > M.r + q.r * .5 || q.x < x - 40 || q.x > x + 34) return false; const was = f.phase; bleed$1(g, f, dmg, q, [.66, .33]); if (f.phase !== was && !f.gone) { f.open = -0.6; f.busy = f.lunge = 0; g.lane.wind = 0; f.move = true; unguard(g, f); } return true; },
    think(g, f, dt) {
      const L = g.lane, home = L.x + g.view.w * M.hold; f.dir = -1; f.seat ??= home; f.x = f.seat - f.lunge + f.sunk * f.sunk * (g.view.w * .5 + f.own.size[0]); seat$1(g, f, dt); if (f.sweep > 0) f.sweep -= dt;
      if (f.move) { f.open = Math.min(f.open, 0); if ((f.sunk += dt / M.sink) >= 1) { f.sunk = 1; f.move = false; f.side *= -1; f.turn = ((f.turn || 0) + 1) % 3; f.high = M.heights[f.turn]; f.seat = home - 10 - g.rng() * 60; f.wait = 1.4; f.pause = .5; } return; }
      if (f.sunk > 0) { if ((f.pause = (f.pause || 0) - dt) < 0) { f.sunk = Math.max(0, f.sunk - dt / (f.here ? M.sink : data.ARRIVE.time)); if (!f.sunk) { guard(g, f); } } return; }
      if (f.open > 0) { if ((f.open -= dt) <= 0) f.open = 0; } else if ((f.open -= dt) < -2.2) { f.open = M.open; f.wait = Math.min(f.wait, .6); } f.core = f.open > 0;
      if (f.busy > 0) { f.busy -= dt; OWN$1[f.own.own](g, f, dt); if (f.busy <= 0) { f.lunge = 0; L.wind = 0; } return; } if ((f.wait -= dt) > 0) return;
      const n = f.beat++ % 8, [x, y] = mouth$1(f), a = Math.atan2(g.player.y - y, g.player.x - x), quick = f.phase > 1 ? .8 : 1;
      if ((n === 1 || n === 5) && spiky(g)) { strike$1(g, f); f.wait = 2.2 * quick; } else if (n === 3) { f.busy = 2.6; f.spat = false; f.thrown = 0; emit(g, f.own.own === 'inhale' ? 'gravity' : 'warn'); f.wait = .8; }
      else if (n === 6) { for (let i = 0; i < 2 + f.phase; i++) add(g, 'dart', f.x - 60, f.y - f.side * 90 + i * 30); f.wait = 2.2; } else if (n === 7) { f.move = true; unguard(g, f); f.wait = 1.2; }
      else { if (n % 4) for (let i = -2; i < 3; i++) fire$1(g, x, y, a + i * .2, 165, 4); else for (let i = 0; i < 15; i++) if (i % 5 !== 2) fire$1(g, x, y, Math.PI / 2 + (i + .5) / 15 * Math.PI, 118, 4); if (f.phase > 2) ray$2(g, f, 11, 1, .8, f.own.core[1]); f.wait = 1.7 * quick; }
    },
    bumps: (f, p) => !hidden(f) && ((p.x - f.x) / (f.own.size[0] * .42)) ** 2 + ((p.y - f.y) / (f.own.size[1] * .45)) ** 2 < 1,
  };
  const LANE_BOSS = { harvester, gorger: guardian, mandible: createQueen({ bleed: bleed$1 }), orrery: createRing({ bleed: bleed$1, strike: strike$1 }), hydros: createLeviathan({ bleed: bleed$1 }), ventricle: createSystole({ bleed: bleed$1 }), reliquary: createReliquary({ bleed: bleed$1 }), shellback: guardian, crucible: guardian, blockade: guardian, ...Object.fromEntries(['oldshaft', 'oracle', 'observatory', 'nightbloom', 'archivist', 'turbine'].map(k => [k, guardian])) };

  // How a boss arrives. It never appears in its place: it comes in from the right, goes on until the place where it starts, and only there it wakes up.
  // Until then it does nothing, nothing hurts it, and it hurts nobody: whoever is in its way is pushed out of it.
  const wideOf = kind => data.FOES[kind].rig ? data.ARRIVE.rig : data.ARRIVE.wide;
  // From out of the screen, or from behind the last wall of its hall, whatever is nearer. `a`: its hall.
  function comeIn(g, f, a) {
    const p = g.player, wide = f.wide = wideOf(f.kind), mid = (a.x0 + a.x1) / 2, { level } = data.MODULAR[f.kind] || {}; f.dir = -1; if (level) f.y = a.y0 + (a.y1 - a.y0) * level;
    f.from = Math.min(a.x1 + wide, p.x + g.view.w + wide + data.ARRIVE.out); f.berth = data.BOSSES[f.kind]?.sleeps ? mid : f.kind === 'sistole' ? Math.max(a.x1 - data.MODULAR.sistole.home - data.ARRIVE.chain, Math.min(a.x1 - data.MODULAR.sistole.home, p.x + data.ARRIVE.ahead)) : clamp(p.x + data.ARRIVE.ahead, mid - data.ARRIVE.before, a.x1 - data.ARRIVE.wall);
    f.from = Math.max(f.from, f.berth + data.ARRIVE.least); f.x = f.from; f.enter = f.coming = Math.max(data.ARRIVE.time, (f.from - f.berth) / data.ARRIVE.v); if (data.BOSSES[f.kind]?.sleeps) f.sleeps = true;
  }
  // One step of it. True while it is still on its way.
  function arriving(g, f, dt) {
    if (!(f.enter > 0)) return false; f.enter -= dt; const u = clamp(1 - f.enter / f.coming, 0, 1); f.x = f.from + (f.berth - f.from) * (1 - (1 - u) ** 2); f.dir = -1; f.wait = Math.max(f.wait, 1); push$1(g, f.x - f.wide * data.ARRIVE.nose, dt);
    if (f.enter > 0) return true; f.enter = 0; f.x = f.berth; if (f.sleeps) f.waking = .01; emit(g, 'activate', { kind: f.kind, x: f.x, y: f.y }); return false;
  }
  // The ship cannot stay where a hull is going to be: the air in front of it takes it along. A wall stops it.
  function push$1(g, line, dt) { const p = g.player, past = p.x - line; if (past <= 0) return; const x = p.x - Math.min(past, data.ARRIVE.push * dt); if (!boxHits(g.world, x, p.y, 15, 7)) { p.x = x; p.inv = Math.max(p.inv, .1); } }
  // The same in a side-scrolling stage, where each boss has its own way of coming in (rules/lane-bosses.js): it has arrived the first time that it stops with the screen. `mid`: the middle of the screen.
  function settling(g, f, dt, mid) {
    if (f.here) return false; const at = f.x - mid, v = (f.gapped == null ? 0 : f.gapped - at) / dt; f.gapped = at; if (f.t > data.ARRIVE.lane || at < g.view.w * .9 && v < 8) { f.here = true; return false; } return true;
  }

  // The Classic mode: the side stages in a row. What the ship picks up goes on to the next one, a blow without a shield is a ship less, and everything gives points. Its numbers are in data/modes.js.
  const P = data.CLASSIC.points, themeOf$2 = (c, n) => data.THEMES.find(t => t.id === c.order[n]);
  const LAST = data.CLASSIC.order.length;
  const record = () => ({ order: [...data.CLASSIC.order], stage: 0, score: 0, chain: 1, ships: data.CLASSIC.ships, kit: null, left: 0, aside: {} });
  // `chained`: what the multiplier counts for.
  function gain(g, n, chained = false) { const c = g.classic; if (c) c.score += Math.round(n * (chained ? c.chain : 1)); }
  // What falls. While the boss is there it calls more and more: those give nothing.
  function downed(g, f) { if (g.classic && !g.lane.boss) gain(g, Math.max(P.least, Math.round(data.FLIERS[f.role].hp * P.foe / 50) * 50), true); }
  function squad(g) { const c = g.classic; if (!c || g.lane.boss) return; gain(g, P.squad, true); if (c.chain < P.chain) { c.chain++; emit(g, 'chain', { n: c.chain }); } }
  // Whether what has just fallen leaves a badge.
  const thrifty = g => { const c = g.classic; return c.stage > 0 && c.left++ % data.CLASSIC.spare > 0; };
  // A badge: a ship more, or points when there is nothing left to raise.
  function badge(g, full) { gain(g, full ? P.spare : P.badge, true); }
  function another(g) { const L = g.lane; if (L.lives >= data.CLASSIC.most) return false; L.lives++; return true; }
  function broken$1(g) { if (g.classic) g.classic.chain = 1; }
  // How much its enemies hold: they go on from where the stage before left them.
  const holds = (g, along) => { const n = g.classic.stage, [a, b] = [data.CLASSIC.tough[n], data.CLASSIC.tough[n + 1]]; return a + (b - a) * along; };
  const chief = g => data.CLASSIC.hard[g.classic.stage], swift = g => g.classic ? 1 + data.CLASSIC.shots * g.classic.stage : 1;
  // The end of a stage, and the only way on: the next one, or the end.
  function cleared(g) { const c = g.classic, L = g.lane; gain(g, P.boss + P.deeper * c.stage + P.clear * L.lives + (L.fell ? 0 : P.whole)); }
  function wayOn(g) { const t = themeOf$2(g.classic, g.classic.stage + 1); return t ? { to: data.STAGE.slipstream, name: t.name, look: data.STAGE[t.place] } : { to: 'win' }; }
  // What the ship takes with it from one stage to the next.
  // A portal with a `theme` of its own brings that stage forward: all of them are gone through once, whatever the way.
  function pack$1(g, o) { const c = g.classic, L = g.lane, at = o?.theme ? c.order.indexOf(o.theme) : -1; if (at > c.stage) c.order.splice(c.stage + 1, 0, ...c.order.splice(at, 1)); c.kit = { gun: L.gun, arms: L.arms, guard: L.guard, back: L.back, bag: L.bag }; c.ships = L.lives; c.stage++; g.world.theme = c.order[c.stage]; }
  const unpack$1 = g => ({ ...g.classic.kit, lives: g.classic.ships });
  // The name of each stage gone through, for the screens.
  const stagesOf = (c, n) => c.order.slice(0, n).map((_, i) => themeOf$2(c, i).name);

  // What the ship picks up and fires in the Slipstream: one gun, one kind of missile, and what helps it. Numbers in data/lane-arsenal.js.
  const STARTS$1 = () => ({ gun: 'focus', arms: { focus: 1 } });
  const lv$1 = (g, id) => g.lane.arms[id] || 0;
  const at$2 = ([a, b], n) => a + (b - a) * (n - 1) / (data.ARM_TOP - 1), count$4 = (s, n) => Math.round(at$2(s.n, n));
  // How many missiles leave at that level, and how many shots a spread has.
  const missilesOf = (id, n) => count$4(data.MISSILES[id], n), shotsOf = n => count$4(data.GUNS.spread, n);

  // ── Capsules ───────────────────────────────────────────────────────────────────────────────
  const nextCapsule = g => { const bag = g.classic ? data.CLASSIC.bag : data.BAG, what = bag[g.lane.bag++ % bag.length]; return { what, turn: Math.floor(g.rng() * 3) }; };
  // It goes slowly about the screen, turning, and bounces on its edges and on the walls, until its time is up.
  function roam(g, o, dt) {
    const L = g.lane, half = Math.min(HALF$1, g.view.h) - data.ROAM.edge, x0 = L.x - g.view.w + data.ROAM.edge, x1 = L.x + g.view.w - data.ROAM.edge, shut = (x, y) => solidAt(g.world, x, y - 12) || solidAt(g.world, x, y + 12);
    o.vx ??= -38; o.vy ??= data.ROAM.v[1] * (o.y > CY ? -1 : 1); if (o.t > data.ROAM.stay) o.vx = -60;
    const vx = o.vx, vy = o.vy;
    if (o.x > x1) o.vx = -Math.abs(o.vx); else if (o.x < x0 && o.t <= data.ROAM.stay) o.vx = Math.abs(o.vx); if (o.y > CY + half) o.vy = -Math.abs(o.vy); else if (o.y < CY - half) o.vy = Math.abs(o.vy);
    o.x += (L.scroll + o.vx) * dt; const y = o.y + o.vy * dt; if (!shut(o.x, y)) o.y = y; else if (!shut(o.x, o.y)) o.vy *= -1; else { o.vy = Math.abs(o.vy) * (o.y > CY ? -1 : 1); o.y += Math.sign(o.vy) * 120 * dt; }
    // Each bounce turns it the other way.
    o.spin ??= data.ROAM.spin; if (o.vx * vx < 0 || o.vy * vy < 0) o.spin *= -1; o.a = (o.a || 0) + o.spin * dt;
  }
  // What it gives now. `clock` stops while the ship is near (lane.js), so it never changes at the last moment.
  const inside$3 = o => o.set || (data.CAPSULE[o.what] ? data.CAPSULE[o.what][(Math.floor((o.clock || 0) / data.CAPSULE.turn) + o.turn) % 3] : o.what);
  // Whether it would take the place of another one, that would be lost.
  const rivals = id => id in data.GUNS ? data.GUNS : id in data.MISSILES ? data.MISSILES : null;
  const swaps = (g, id) => { const all = rivals(id); return !!all && !g.lane.arms[id] && Object.keys(all).some(k => g.lane.arms[k]); };
  function take(g, o) {
    const L = g.lane, p = g.player, id = inside$3(o), s = data.LANE_ARMS[id], heal = part => { mend(g, stats(g).hull * part); }, had = p.hull;
    let full = false; if (id === 'life') { if (g.classic) full = !another(g); else heal(data.HELP.life.part); } else if (id === 'shield') { full = L.guard >= worth(g).hits; L.guard = worth(g).hits; L.back = 0; } else {
      const top = s.top || data.ARM_TOP, kept = g.classic?.aside, was = lv$1(g, id) || kept?.[id] || 0; if (!lv$1(g, id)) for (const k in rivals(id) || {}) { if (kept && L.arms[k]) kept[k] = L.arms[k]; delete L.arms[k]; } if (id in data.GUNS) L.gun = id; full = was >= top; if (full && !g.classic) heal(data.HELP.life.part / 2); L.arms[id] = Math.min(top, was + 1); if (id in data.MISSILES) L.wait[id] ??= .2; if (id === 'barrier' && !full) L.guard++; }
    if (g.classic) badge(g, full);
    // `full`: it was already complete, and it gives something else. `idle`: that is not needed either.
    emit(g, 'piece', { id, level: lv$1(g, id), full, idle: !g.classic && (id === 'life' || full) && p.hull <= had });
  }
  // Another ship takes the place of a lost one, with less of everything. In the Classic mode it keeps it all, and so does the gun that is changed for another: it comes back as it was (`aside`).
  function lose$1(g) { const L = g.lane; if (g.classic) return; for (const id in L.arms) L.arms[id] -= Math.floor(L.arms[id] * data.LOSS); }

  // ── Guns ───────────────────────────────────────────────────────────────────────────────────
  const shot$1 = (g, x, y, vx, vy, o) => g.shots.push({ id: 'lane', kind: 'pulse', x, y, vx, vy, r: 4, pierce: 0, ...o });
  const paceOfGun = g => at$2(data.GUNS[g.lane.gun].every, lv$1(g, g.lane.gun)) * worth(g).pace;
  function volley$1(g, x, y, share, own) {
    const L = g.lane, id = L.gun, s = data.GUNS[id], n = lv$1(g, id), hit = at$2(s.dmg, n) * worth(g).damage * lucky(g) * share;
    if (id === 'spread') { const all = shotsOf(n), arc = at$2(s.arc, n); for (let i = 0; i < all; i++) { const a = (i / (all - 1) - .5) * arc; shot$1(g, x, y, Math.cos(a) * s.v, Math.sin(a) * s.v, { dmg: hit, kind: 'dot', r: at$2([2.75, 5], n), size: at$2(s.size, n) }); } return; }
    if (id === 'laser' && own) { lance$1(g, y, at$2(s.w, n), hit); L.rays.push({ n: 1, tone: s.tone, w: at$2(s.w, n), t: 0, life: .24, beat: 1e9, through: true }); emit(g, 'laser', {}); return; }
    const all = id === 'laser' ? 1 : count$4(s, n), v = data.GUNS.focus.v; for (let i = 0; i < all; i++) shot$1(g, x - Math.abs(i - (all - 1) / 2) * 9, y + (i - (all - 1) / 2) * 7, v, 0, { dmg: hit / all, gold: n > data.ARM_TOP * .6, r: at$2([2.8, 5.5], n), size: at$2(data.GUNS.focus.size, n) });
  }
  // The laser at the top: lit for as long as the ship fires, or loads.
  function steady(g, dt, on) {
    const L = g.lane, s = data.GUNS.laser; if (L.gun !== 'laser' || lv$1(g, 'laser') < data.ARM_TOP) return false; let o = L.rays.find(q => q.steady);
    if (on) { if (!o) { L.rays.push(o = { n: 1, tone: s.tone, w: s.w[1], t: 0, life: .5, beat: 1e9, through: true, steady: true }); L.beat = 0; emit(g, 'laser', {}); } o.t = Math.min(.2, o.t); if ((L.beat -= dt) <= 0) { L.beat += s.beat; lance$1(g, g.player.y, s.w[1], s.steady * worth(g).damage * lucky(g)); } }
    return true;
  }
  // Everything on that row, at once. What is broken with shots, breaks; ground does not stop it. In a boss it looks for a place that can be hurt.
  function lance$1(g, y, w, dmg) {
    const x0 = g.player.x + 26, L = g.world.lane, light = L.mirrors && lightPath(g.world, x0, y, 0, right(g) - x0, true), x1 = light ? light.path[1][0] : right(g); if (light?.hits.length) { ringing(g, light.hits, true); sear(g, light.path, { w, dmg: dmg * data.MIRROR.own, share: data.LANE.hit.normal }); } // a crystal sends it back
    for (let x = x0; x < x1; x += TILE) for (const q of [-w * .6, w * .6]) if (solidAt(g.world, x, y + q)) chip(g, x, y + q, dmg);
    for (const f of [...g.foes]) { if (f.gone) continue; const d = data.FOES[f.kind];
      if (f === g.lane.boss) { for (let x = Math.max(x0, f.x - 260); x < Math.min(x1, f.x + 160); x += 8) { const q = { x, y, r: w }; if (touches(g, f, q) && wound(g, f, dmg, q)) { emit(g, 'spark', { x, y }); break; } } continue; }
      if (data.FLIERS[f.role]?.shaped) { for (let x = x0; x < x1; x += 10) { const q = { x, y, r: w }; if (touches(g, f, q)) { emit(g, wound(g, f, dmg, q) ? 'spark' : 'block', { x, y }); break; } } continue; }
      if (f.x < x0 - d.r || f.x > x1 || Math.abs(f.y - y) > d.r + 3 + w) continue; emit(g, wound(g, f, dmg, { x: f.x, y, r: w }) ? 'spark' : 'block', { x: f.x - d.r, y }); }
  }

  // ── Missiles ───────────────────────────────────────────────────────────────────────────────
  function launch$1(g, dt, open) {
    const L = g.lane, p = g.player; for (const id in data.MISSILES) {
      const n = lv$1(g, id), s = data.MISSILES[id]; if (!n) continue; L.wait[id] = (L.wait[id] ?? 0) - dt; if (!open || L.wait[id] > 0) continue; L.wait[id] = at$2(s.every, n) * worth(g).pace; const all = missilesOf(id, n), hit = at$2(s.dmg, n) * worth(g).damage * lucky(g);
      for (let i = 0; i < all; i++) { const q = { id: 'lane', kind: 'missile', way: id, x: p.x, y: p.y, vx: 0, vy: 0, a: 0, r: 6, dmg: hit, pierce: 0, life: 6, speed: 130 };
        if (id === 'ground') { q.side = i % 2 ? -1 : 1; q.x -= Math.floor(i / 2) * 30; q.y += q.side * 8; q.speed = s.v; q.area = at$2(s.r, n); } else if (id === 'homing') { q.a = (i % 2 ? -1 : 1) * (.7 + i * .2); q.y += Math.sin(q.a) * 8; q.top = at$2(s.v, n); q.life = 3; } else { q.x += 20; q.r = 11; q.speed = s.v; q.area = at$2(s.r, n); q.from = p.x - L.x; }
        g.shots.push(q); }
      emit(g, 'missile');
    }
  }
  // Moves one. True while it goes on.
  function guideMissile(g, q, dt) {
    const L = g.lane; if ((q.life -= dt) <= 0) { if (q.area) explode$1(g, q); q.gone = true; return false; }
    if (q.way === 'ground') {
      const old = q.y, x = q.x, floor = x => (g.world.lane.mirrors ? sand(g.world, x, q.side) : ground$1(g.world, x, q.side)) - q.side * 7; if (!q.on) { q.vx = q.speed * .5; q.vy = q.side * 230; if ((q.y + q.vy * dt - floor(q.x)) * q.side >= 0) q.on = true; }
      if (q.on) { q.vx = q.speed; q.vy = 0; q.y = floor(x + q.vx * dt); } q.a = turnTo(q.a, Math.atan2(q.on ? (q.y - old) / dt : q.vy, q.vx), 9 * dt); return true; }
    if (q.way === 'atomic') { q.vx = q.speed; q.vy = 0; if (q.x - L.x - q.from > data.MISSILES.atomic.far) { explode$1(g, q); q.gone = true; return false; } return true; }
    q.speed = Math.min(q.top, q.speed + 480 * dt); if (!q.target || q.target.gone) { let most = 1e9; q.target = null; for (const f of g.foes) { const d = Math.hypot(f.x - q.x, f.y - q.y); if (!f.gone && f.links !== 0 && f.x > q.x - 40 && f.x < right(g) && d < most) { most = d; q.target = f; } } }
    const [x, y] = q.target ? q.target === L.boss && LANE_BOSS[q.target.kind].spot?.(q.target) || [q.target.x, q.target.y] : [q.x + 99, q.y]; q.a = turnTo(q.a, Math.atan2(y - q.y, x - q.x), 7 * dt); q.vx = Math.cos(q.a) * q.speed; q.vy = Math.sin(q.a) * q.speed; return true;
  }
  // A blast reaches whatever is near, spots included. The great one also puts out the shots.
  function explode$1(g, q) {
    if (q.blown) return; q.blown = true; const big = q.way === 'atomic', R = q.area; emit(g, big ? 'atom' : 'blast', { x: q.x, y: q.y, r: R }); const boss = g.lane.boss;
    for (const f of [...g.foes]) { if (f.gone) continue; if (f === boss) { const [x, y] = LANE_BOSS[f.kind].spot?.(f) || [f.x, f.y]; if (touches(g, f, q) || Math.hypot(x - q.x, y - q.y) < R + 30) wound(g, f, q.dmg * (big ? data.LANE.aboard.bare : 1), { x, y, r: 6 }); continue; }
      if (Math.hypot(f.x - q.x, f.y - q.y) < R + data.FOES[f.kind].r || data.FLIERS[f.role]?.shaped && touches(g, f, { x: q.x, y: q.y, r: R })) wound(g, f, q.dmg, { x: f.x, y: f.y, r: 6 }); }
    for (let x = q.x - R * .8; x <= q.x + R * .8; x += TILE) for (let y = clamp(q.y - R * .8, CY - HALF$1, CY + HALF$1); y <= Math.min(CY + HALF$1, q.y + R * .8); y += TILE) if (solidAt(g.world, x, y)) chip(g, x, y, q.dmg);
    if (big) for (const b of g.bullets) if (Math.hypot(b.x - q.x, b.y - q.y) < R) b.gone = true;
  }

  // The special things that open some ships (data/houses.js). A run notes them here, and the hangar adds them up (rules/hangar.js).
  // `TOTALS` are added from one run to the next. Of `BESTS`, only the best run counts.
  const TOTALS = ['elites', 'chests', 'evolved', 'fused', 'credits', 'clean', 'falls', 'regions'];
  const BESTS = { spree: g => g.streak || 0, level: g => g.level, minutes: g => Math.floor(g.time / 60) };
  const did = (g, what, n = 1) => { (g.deeds ||= {})[what] = (g.deeds[what] || 0) + n; };
  // The shield has broken, or something has reached the hull: a boss beaten in this fight is not a clean one any more.
  const scar = g => { g.scarred = g.time; };
  const clean = (g, f) => { if (f.since != null && !(g.scarred >= f.since)) did(g, 'clean'); };

  // The trains of the sky city (data/zenith.js, TRAIN): when the right edge of the screen gets to where one is, its line lights up there, and a moment later it goes over the whole screen. To meet it is to run into the ground: the shield goes, or the ship. Its drawing is in draw/zenith-show.js.
  const { abs: abs$8 } = Math, nearest$1 = (free, y) => free.map(([a, b]) => clamp(y, a, b)).reduce((p, q) => abs$8(q - y) < abs$8(p - y) ? q : p);
  // Its lines: the nearest one to the ship, or its own one. The second goes to the other side when there is no room on its own.
  function lines(o, y) {
    const [a, b] = [o.free[0][0], o.free.at(-1)[1]], first = nearest$1(o.free, o.own == null ? y : a + (b - a) * o.own); if (!o.mate) return [first]; for (const s of [o.side, -o.side]) { const y2 = nearest$1(o.free, first + s * o.by), d = abs$8(y2 - first); if (d >= data.TRAIN.apart[0] && d <= data.TRAIN.apart[1]) return [first, y2]; } return [first];
  }
  // One that was left behind, because the run began further on, does not come. Where its nose is, from the right edge of the screen; the rest comes behind.
  const nose$1 = (g, o) => right(g) + 30 - Math.max(0, o.t - data.TRAIN.warn) * data.TRAIN.v;
  function stepTrains(g, dt) {
    const L = g.lane, p = g.player, w = g.world; for (const o of w.trains) {
      if (o.gone) continue; if (o.t == null) { if (L.boss || right(g) < o.x) continue; if (right(g) > o.x + 60) { o.gone = true; continue; } o.t = 0; o.at = lines(o, p.y); emit(g, 'trainwarn', { x: right(g), y: o.at[0], two: o.at.length > 1 }); continue; }
      const was = o.t; o.t += dt; if (o.t < data.TRAIN.warn) continue; if (was < data.TRAIN.warn) emit(g, 'train', { x: right(g), y: o.at[0] }); const x = nose$1(g, o); if (x + data.TRAIN.wide < L.x - g.view.w - 60) { o.gone = true; continue; }
      const y = o.at.find(y => abs$8(y - p.y) < data.TRAIN.hull + 6), back = x + data.TRAIN.v * dt; if (y == null || p.x + 17 < x || p.x - 17 > back + data.TRAIN.wide || !smash(g, 'train')) continue; if (L.down > 0) continue; p.kx = -150 * 1.4; p.ky = (Math.sign(p.y - y) || 1) * data.WALL.side * 1.6; emit(g, 'crash', { x: p.x + 14, y: p.y, soft: true });
    }
  }

  // How the ships of the middle move: the author's own choreography (scripts/midboss.py says from which package), number by number. No drawing and no game here.
  // A turn lasts six seconds of its clock: it waits (until 1.04), it warns (2.2), it attacks (4.4), it is left open (5.64) and it goes back.
  // The author's stage has 1200 × 560; the ship flies at the right, looking to the left, and its body is 100 units wide in its own measures. `KX`, `KY`: how much of that stage there is here, across and upwards.
  const { sin: sin$9, cos: cos$6, PI: PI$5, max: max$5, min: min$7, hypot: hypot$7 } = Math, TAU$7 = 2 * PI$5, D = PI$5 / 180;
  const lim = (n, a = 0, b = 1) => max$5(a, min$7(b, n)), ramp = (x, a, b) => { x = lim((x - a) / (b - a)); return x * x * (3 - 2 * x); }, win = (x, a, b, c, d) => ramp(x, a, b) * (1 - ramp(x, c, d)), turn$2 = (x, y, r) => [x * cos$6(r) - y * sin$9(r), x * sin$9(r) + y * cos$6(r)];
  const TURN = 6, WARN = 1.04, GO = 2.2, OPEN$1 = 4.4, HOME = 885;
  // A point of the ship, in the measures of the stage. The ship keeps its shape however narrow the stage is.
  const point$1 = (b, x, y) => { const [u, v] = turn$2(x * b.scale, y * b.scale, b.rot); return [u / b.kx + b.x, v / b.ky + b.y]; };
  // `s`: its record in data/midbosses.js. Q warns, F attacks, U is open, P is the whole of the blow; W, V and B, its breath. `stack`: its pieces in the order in which they are drawn; `tips`, where its weapons end; `marks`, what else of it hurts.
  function rig(s, time, size = 1, kx = 1, ky = 1) {
    const t = (time % TURN + TURN) % TURN, n = s.n, a = TAU$7 * t / 6, Q = win(t, 1.04, 2.14, 2.22, 2.66), F = win(t, 2.05, 2.35, 3.98, 4.4), U = win(t, 4.22, 4.45, 5.48, 5.79), P = win(t, 1.04, 2.12, 3.92, 4.43), W = sin$9(2 * a + .41 * n), V = cos$6(3 * a), B = sin$9(a * 4 + n), nodes = [], tips = [], marks = [];
    let X = 910 + 28 * cos$6(a + .43 * n) + 18 * Q, Y = 279 + 42 * W, rot = .042 * V;
    const A = (j, x, y, w, r = 0, side = 1, behind = false, alpha = 1) => { const [pw, ph, u, v] = s.parts[j], part = { part: j, x, y, w, h: w * ph / pw, r: r * D, side, pivot: [u, v], behind, alpha }; nodes.push(part); return part; };
    const local = (b, u, v) => { const [x, y] = turn$2((u - b.pivot[0]) * b.w, b.side * (v - b.pivot[1]) * b.h, b.r); return [x + b.x, y + b.y]; }, pin = (b, u, v) => tips.push(local(b, u, v)), recoil = (z, gap = .38) => win(t, z, z + .08, z + .095, z + gap - .01), strike = (a, b, c, d) => win(t, a, b, c, d);
    const wings = (j, x, y, width, offset, exc, freq) => { const r = offset + exc * sin$9(a * freq) + 12 * Q; A(j, x + 5, y - 2, width * .94, r - 25 + 6 * cos$6(a * freq), 1, true, .83); return A(j, x, y, width, r); };
    const lock = win(t, .9, 1.37, 4.16, 4.58); X = X * (1 - lock) + (HOME + 32 * Q) * lock; Y = Y * (1 - lock) + 280 * lock; rot *= 1 - .88 * lock; const BOTH = [-1, 1], TWO = [1, -1];
    switch (n) {
      case 1: { const h = strike(2.2, 2.82, 3.06, 4.19); X -= 718 * h; for (const d of TWO) pin(A(1, 10, d * -8, 68, d * (-4 + 6 * B + 29 * Q - 14 * h - 9 * U), d, d === -1), .015, .52); A(2, 10, -8, 17, 360 * t + 720 * P); break; }
      case 2: { for (const d of BOTH) A(2, 7 - 42 * P, -d * (28 + 21 * P), 15, d * (90 * P + 5 * W), 1, !P); const q = A(1, 6 * (recoil(2.2) + recoil(3.12)), 0, 64, -9 * W * (1 - P) - 27 * U); pin(q, .01, .34); pin(q, .01, .69); break; }
      case 3: { const e = strike(2.19, 2.9, 3.23, 4.32), r = -9 + 9 * W + 51 * P - 89 * F * ramp(t, 2.42, 3.45); X -= 641 * e; Y += -91 * P + 180 * win(t, 2.62, 3.48, 3.58, 4.26); const [x, y] = local(A(2, -26, 9, 47, r), .14, .56); A(1, x, y, 48, 720 * t + 2520 * ramp(t, 1, 4.2)); marks.push([x, y, 21]); tips.push([x, y]); break; }
      case 4: { const h = win(t, 2.16, 2.23, 3.95, 4.21); A(1, -21 + 8 * Q, -7, 42, -5 + 6 * W, 1, true, 1 - h); A(2, 15, 2, 26, -720 * ramp(t, 2.2, 3.16) + 720 * ramp(t, 3.16, 4.16) - 360 * t / 6); tips.push([14, 2]); break; }
      case 5: { const h = strike(2.71, 3.12, 3.33, 4.19), opening = 22 + 3 * B + 33 * win(t, 1.03, 2.16, 2.85, 3.17) + 12 * U - 13 * h; X -= 661 * h; for (const d of TWO) pin(A(1, -24, -10 * d, 45, d * (opening - 15), d, d === 1), .09, .96); break; }
      case 6: { for (const d of BOTH) pin(A(1, 26, d * 8, 53, d * (12 + 12 * P + 11 * cos$6(3 * a + d * .45)), d, true), .98, .44); A(2, 6, 6, 17 + 4 * Q, 6 * B, 1, false, (1 - win(t, 2.23, 2.55, 4.64, 5.38)) * .94); break; }
      case 7: { for (const d of BOTH) pin(A(1, -6, -d * 7, 60, d * (18 - 4 * W - 36 * P + 12 * U), d, d < 0), .98, 0); A(2, -17, 0, 13 + Q * 4, 0, 1, false, .86 * (1 - P)); break; }
      case 8: { A(1, -25, 0, 55, 180 * t + 360 * ramp(t, 1.04, 4.21)); let d = a * 2 + 2.6; for (let j = 0; j < 3; j++, d += TAU$7 / 3) { const u = 32 + 9 * P; A(2, -25 + u * cos$6(d), u * sin$9(d), 12, 720 * t, 1, false, 1 - F); } break; }
      case 9: { for (const d of BOTH) pin(A(1, 10 - 16 * Q, -d * (6 + 5 * F), 53, d * (19 + 7 * V - 18 * Q + 18 * F), d), .03, .54); break; }
      case 10: { wings(1, -6, 0, 63, 4 - 13 * P, 13, 5); A(1, -9, 7, 48, -8 + 9 * V - 12 * F, -1, true); A(2, -5, 0, 14 + 4 * Q, -60 * t); Y -= 90 * P; break; }
      case 11: { const kick = 6 * (recoil(2.2) + recoil(2.62) + recoil(3.04)); pin(A(1, -12 + kick, 4, 58, -4 - 10 * P + 3 * W + kick * .8), .07, .5); X += kick; break; }
      case 12: { pin(A(1, -3, 0, 62 + 9 * P, 7 * W * (1 - P) - 24 * U), .16, .5); A(2, -54, 0, 19, a * 180 / PI$5, 1, false, 1 - win(t, 2.07, 2.29, 4.53, 5.08)); break; }
      case 13: { for (const d of BOTH) pin(A(1, 13, -d * 9, 58, d * (5 + 14 * cos$6(3 * a + d) + 22 * Q - 12 * F), d, true), .78, .06); A(2, -22, 3, 13 + 13 * Q, t * 180, 1, true, 1 - F); break; }
      case 14: { for (const d of BOTH) { A(1, -6, -d * 2, 51, d * (16 + 5 * B - 30 * P), d, true); A(1, 8, -d * 6, 39, d * (21 + 9 * W - 7 * P), d); } break; }
      case 15: { const beat = recoil(2.2, .43) + recoil(2.63, .43) + recoil(3.06, .43); Y += P * (-104 + 104 * ramp(t, 2.29, 2.58) + 104 * ramp(t, 2.72, 3.01)); wings(1, -2, 9, 59, 3 + 31 * beat - 20 * P, 9, 3); X += 5 * beat; A(2, -38, 12, 39, -6 * B, 1, true, 1 - P); break; }
      case 16: { const p = win(t, 1.16, 1.64, 4.12, 4.59); A(1, -9, 0, 57 - 20 * U, a * 360 / PI$5 + 40 * P); for (const d of BOTH) A(2, 13 + 5 * V, d * (33 + 5 * W), 15, d * 9 * B, 1, false, 1 - p); break; }
      case 17: { const u = strike(2.21, 2.56, 2.65, 3.13), v = strike(3.14, 3.5, 3.64, 4.36); X -= 664 * (u + v); Y += -95 * P + 190 * win(t, 2.68, 3.13, 3.76, 4.32); pin(A(2, -11, 15, 40, -36 + 51 * (u + v) + 10 * Q + 6 * B), .013, .97); wings(1, -4, -14, 46, -7 - 12 * P, 21, 14); break; }
      case 18: { const h = win(t, 1.7, 2.45, 4.58, 5.46); wings(1, -16, -12, 49, -2, 22, 12); A(2, 17, 1, 25 + 5 * Q, 12 * V, 1, false, 1 - h); rot += P * .10; break; }
      case 19: { for (const d of BOTH) pin(A(1, -31, d * 9, 42, -d * (14 + 6 * cos$6(3 * a) + 37 * P), d, d === -1), .1, .48); A(2, -51, 0, 19, -6 * W, 1, true, .94 * (1 - F)); break; }
      case 20: { const r = 19 * P - 38 * ramp(t, 2.27, 4.01) + 38 * ramp(t, 4.1, 4.75); for (const d of BOTH) A(1, 26, d * 16, 44, -d * (14 + 6 * B + 41 * P), 1, true); A(2, -38, 0, 21, 360 * t / 3 + 240 * P); rot += r * D * .24; break; }
      case 21: { A(1, -11, 2, 44, 19 + 9 * W - 27 * P, 1, true); A(1, -9, 5, 39, 9 + 14 * V - 10 * Q, -1); A(2, -37, 6, 16, 6 * W, 1, true, 1 - F); rot += .10 * P - .2 * F; break; }
      case 22: { for (const d of BOTH) pin(A(1, 5, d * 12, 59, -d * (18 + 5 * V + 34 * P), 1, d < 0), .14, .48); A(2, -30, 1, 15 + 9 * Q, 0, 1, false, 1 - win(t, 2.15, 2.29, 4.49, 5.39)); break; }
      case 23: { const r = recoil(2.2) + recoil(2.61) + recoil(3.02), m = A(1, 10 + 6 * r, 3, 52, -1 + 4 * V + 11 * ramp(t, 2.25, 2.66) - 22 * ramp(t, 2.7, 3.06) + 11 * ramp(t, 3.61, 4)); for (const j of [.16, .39, .61]) pin(m, .047, j); X += r * 5; break; }
      case 24: { const e = win(t, 2.53, 3.16, 3.51, 4.29); X -= 300 * e; for (const d of BOTH) pin(A(1, -8, d * 11, 46, -d * (18 + 5 * V + 36 * Q + 9 * F - 26 * e), -d, d === -1), .08, .42); A(2, 20, 3, 20, 4 * B, 1, false, 1 - P); break; }
    }
    const [bw, bh] = s.parts[0], base = { part: 0, x: 0, y: 0, w: 100, h: 100 * bh / bw, r: 0, side: 1, pivot: [.5, .5], alpha: 1 };
    return { n, t, a, x: X, y: Y, rot, scale: s.span / 100 * size, kx, ky, Q, F, U, P, W, B, V, tips, marks, stack: [...nodes.filter(p => p.behind), base, ...nodes.filter(p => !p.behind)] };
  }
  // Whether a point, in the units of the game from its middle, is on it: its hull is an oval, and `marks` are what sticks out of it.
  function onHull(s, b, u, v, r = 8, side = 1) { const [x, y] = turn$2(u * side / b.scale, v / b.scale, -b.rot), [w, h] = s.parts[0], q = r / b.scale; return (x / (42 + q)) ** 2 + (y / (39 * h / w + q)) ** 2 < 1 || b.marks.some(([a, d, R]) => hypot$7(x - a, y - d) < R + q); }

  // What each ship of the middle does in its turn, also by the author, number by number (rules/mid-pose.js). It says what there is at an instant; rules/midboss.js puts it in the game.
  // Each thing: `kind`, where it is, in the measures of the stage of 1200 × 560, and `hit`, how far it hurts, if it does. `id`: which one it is, from one instant to the next; `of`: the one it depends on. What flies stops at the walls.
  //   sprite: a piece (`j`) that flies · dot: a ball of light · beam, vine: from x, y to x2, y2 · edge: a blade of the ship itself · acid, honey, gravity, pulse: a round place · guide, target: only a warning · link, flare: only seen.
  const { sin: sin$8, cos: cos$5, PI: PI$4, abs: abs$7, atan2: atan2$1 } = Math, TAU$6 = 2 * PI$4, BOTH = [-1, 1];
  // `pose`: how the ship is at another instant of the same turn. `b.big`: how much larger the ship is than the stage; `b.floor`: where the ground is, for what bounces.
  function events(s, b, pose = t => rig(s, t, 1)) {
    const { n, t, a, x: X, P } = b, all = [], u = t - GO, active = u >= 0 && u < 2.2, warn = win(t, 1.04, 1.37, 2.13, 2.22); if (t < 1.035 || t >= OPEN$1 + .01) return all;
    const add = o => { if (o.alpha == null || o.alpha > .002) all.push({ hit: 0, ...o }); };
    const sprite = (id, j, x, y, w, r = 0, hit = .32 * w, alpha = 1, glow = .34, more) => { if (x < -w || y < -w || y > 560 + w || alpha < .005) return; add({ kind: 'sprite', id, j, x, y, w, r, hit, alpha, glow, fly: hit > 0, ...more }); };
    const orb = (id, x, y, w, r, hit, more) => sprite(id, 2, x, y, w, r, hit, 1, .34, more), star = (id, x, y, w, r, more) => orb(id, x, y, w, r, w * .34, more), beam = (x, y, x2, y2, hit = 7, alpha = 1, more) => add({ kind: 'beam', x, y, x2, y2, hit, alpha, ...more }), guide = (x, y, x2, y2, alpha = 1) => add({ kind: 'guide', x, y, x2, y2, alpha });
    const field = (x, y, r, kind = 'acid', alpha = 1, hit = r, of) => { if (r > 0) add({ kind, x, y, r, hit, alpha, of }); }, flare = (x, y, r, alpha = 1, of) => { if (r > 0) add({ kind: 'flare', x, y, r, alpha, of }); }, link = (x, y, x2, y2, w = 3, of) => add({ kind: 'link', x, y, x2, y2, w, of }), dot = (id, x, y, w) => add({ kind: 'dot', id, x, y, w, hit: w * .65, fly: true }), edge = (x, y, hit) => add({ kind: 'edge', x, y, hit });
    const muzzle = i => b.tips[i] ? point$1(b, ...b.tips[i]) : point$1(b, -46, 0), [x, y] = point$1(b, -44, 0), lane = (yy, r = 32, p = warn) => { r *= b.big || 1; for (const d of BOTH) guide(838, yy + d * r, 35, yy + d * r, p); }, tip = point$1(b, ...s.weak);
    switch (n) {
      case 1: lane(280, 43); if (active) for (const q of b.tips) edge(...point$1(b, ...q), 11); break;
      case 2: for (const d of BOTH) {
        const [ex, ey] = point$1(b, 7 - 42 * P, -d * (28 + 21 * P)); if (warn) guide(ex, ey, -10, ey - d * 41, warn); if (!active) continue; const on = win(u, 0, .07, .45, .65) + win(u, .94, 1.01, 1.48, 1.65); if (on > 0) beam(ex, ey, -10, ey - d * 41, 8 * on, on);
        for (let j = 0; j < 2; j++) { const z = (u - .43 - .43 * j) / 1.07; if (z >= 0 && z <= 1) dot(`${d}${j}`, ex - 895 * z, ey - d * (30 * z + sin$8(z * PI$4) * 59), 11); }
      } break;
      case 3: { const [xx, yy] = muzzle(0); if (warn) guide(xx, yy, 193, 165, warn); if (active) { edge(xx, yy, 22); flare(xx - 18, yy, 18, .8); } break; }
      case 4: {
        if (warn) guide(x, y, -4, 280, warn); if (!active) break; const d = win(u, 0, .71, 1.12, 2.07), [r, q] = tip, xx = x - 692 * d, yy = 280 + 13 * sin$8(PI$4 * d); link(r, q, xx, yy, 2.6, 'hook'); sprite('hook', 1, xx, yy, 58, 0, 15, win(u, 0, .07, 1.91, 2.06));
        if (u > .39) orb('mine', 160 + 690 * ramp(u, .8, 2.05), 280 + 125 * (1 - ramp(u, .35, .92)), 34, u * 3, 14); break; }
      case 5: if (warn) guide(x, y, -1, 283, warn); if (active) { if (u <= .96) orb('tooth', 835 - u * 1065, 280, 54, 0, 9); if (u < 1) guide(x, y, 118, 280, .73); if (u > .5 && u < 1.44) for (const q of b.tips) edge(...point$1(b, ...q), 12); } break;
      case 6: for (const d of BOTH) {
        const xx = 237, yy = 280 + d * 107, id = 'cyst' + d; if (warn) field(xx, yy, 33, 'target', warn, 0); if (!active) continue; if (u < .94) { const q = ramp(u, 0, .95); star(id, x + (xx - x) * q, 280 + d * (107 * q + 35 * sin$8(q * PI$4)), 34, u * 2); continue; }
        const h = win(u, .94, 1.21, 1.84, 2.18); field(xx, yy, (66 + 9 * sin$8(9 * u)) * h, 'acid', .72 * h, undefined, id); for (let i = 0; i < 6; i++) flare(xx + 52 * sin$8(i * 1.047 + u), yy + 47 * cos$5(i * 1.047 + u), 16, h * .45, id);
      } break;
      case 7: {
        const xx = 637, yy = 280, q = win(t, 1.12, 1.93, 4.07, 4.39); sprite('prism', 2, x + (xx - x) * q, yy, 47, 0, 0, q, .63); if (warn) { guide(x, y, xx, yy, warn); for (const d of BOTH) guide(xx, yy, 0, yy + d * 159, warn); }
        if (active) { const h = win(u, 0, .17, 1.51, 1.76); if (h > .015) { beam(x, y, xx, yy, 8 * h, h); for (const d of BOTH) beam(xx, yy, -10, yy + d * 159, 7 * h, h); } } break; }
      case 8: if (warn) field(...tip, 45, 'target', warn, 0); for (let j = 0; j < 2; j++) for (let i = 0; i < 11; i++) { const m = u - j * .45 - i * .019; if (m < 0 || m > 1.5) continue; const r = 35 + 621 * m, d = PI$4 + (i - 5) * .135 + (j ? -0.18 : .18) * sin$8(m * 4); star(`${j}/${i}`, tip[0] + r * cos$5(d), tip[1] + r * sin$8(d), 24, m * (j ? 6 : -6)); } break;
      case 9: for (let i = -1; i <= 1; i++) { if (warn) guide(x, y, -10, 280 + i * 161, warn); if (active) { const d = (u - .125 * abs$7(i)) / 1.51; if (d > 0 && d <= 1) orb('needle' + i, x - 927 * d, 280 + i * 174 * d, 64, -i * .18, 9); } } break;
      case 10: for (let i = 0; i < 7; i++) { if (i === 2) continue; const q = ramp(t, 1.06, 2.13), xx = 70 + 139 * i, yy = 143 + 13 * cos$5(i * 1.5); if (warn) guide(xx, yy, xx, 500, warn); const r = lim((u - .086 * (6 - i)) / 1.14); if (r < 1) sprite('flake' + i, 2, x + (xx - x) * q, yy + 520 * r * r, 32, 1.3 * a + i, u >= 0 ? 11 : 0, q); } break;
      case 11: for (let i = 0; i < 3; i++) {
        const low = b.floor ?? 445, o = pose(2.2 + i * .42), from = point$1(o, ...o.tips[0]), z = (u - .42 * i) / 1.32; if (warn && i === 0) { guide(...from, 413, low, warn); guide(413, low, 0, 271, warn); } if (z < 0 || z >= 1) continue;
        const yy = z < .5 ? from[1] + (low - from[1]) * 4 * z * z : low - 183 * (1 - (2 - 2 * z) ** 2); star('slag' + i, from[0] - 886 * z, yy, 36, i + z * 6); if (abs$7(z - .5) < .065) flare(from[0] - 886 * .5, low + 1, 60, 1 - abs$7(z - .5) * 15, 'slag' + i);
      } break;
      case 12: if (warn) lane(280, 82); if (active && u < 1.95) { const xx = 830 - 462 * u, d = 63 + 18 * sin$8(4 * u), q = 31 * sin$8(3 * u); beam(xx - q, 280 - d, xx + q, 280 + d, 6, 1, { of: 'coil', thin: true }); for (const j of BOTH) star('coil', xx + j * q, 280 + j * d, 32, u * j * 4); } break;
      case 13: {
        const cx = 259, cy = 280; if (warn) field(cx, cy, 32, 'target', warn, 0); if (!active) break; const q = ramp(u, 0, .6), size = win(u, .54, 1.23, 1.83, 2.2);
        const grow = (xx, yy, r, l, i) => { if (i < 0 || size <= .03) return; const [hx, hy] = turn$2(l * size, 0, r), a = xx + hx / b.kx, c = yy + hy / b.ky; add({ kind: 'vine', x: xx, y: yy, x2: a, y2: c, w: 4 + i * 2, hit: 4 + i * 1.5, of: 'seed' }); if (i === 0) star('tip' + r.toFixed(2), a, c, 13, r, { of: 'seed', fly: false }); else { grow(a, c, r - .46, l * .7, i - 1); grow(a, c, r + .79, l * .59, i - 1); } };
        for (const d of BOTH) grow(cx, cy, d > 0 ? 1.84 : -1.84, 61, 2); star('seed', x + (cx - x) * q, cy, 34, TAU$6 * q); break; }
      case 14: if (warn) for (const d of BOTH) guide(770, 280 + d * 136, 130, 280 - d * 96, warn); for (let j = 0; j < 2; j++) { const q = (u - j * .57) / 1.52; if (q < 0 || q > 1) continue; for (const d of BOTH) orb(`pod${j}${d}`, 839 - q * 931, 280 + d * 137 * sin$8(2 * PI$4 * q), 37, d * cos$5(2 * PI$4 * q) * -0.58, 10); } break;
      case 15: for (let i = 0; i < 3; i++) { const m = u - .43 * i, y0 = 178 + 104 * i; if (m < 0) guide(834, y0, -10, y0, win(t, 1.08 + i * .28, 1.62 + i * .28, 2.16 + i * .43, 2.21 + i * .43)); if (m >= 0 && m < 1.16) orb('spear' + i, 836 - m * 800, y0, 85, 0, 10); } break;
      case 16: { const z = win(t, 1.08, 1.85, 4.07, 4.36), xx = 523, yy = 143, yy2 = 410; if (warn) { guide(...tip, xx, yy, warn); guide(xx, yy, 0, yy2, warn); } if (active) { const h = win(u, .01, .14, 1.53, 1.91); if (h > .01) { beam(...tip, xx, yy, 8 * h, h); beam(xx, yy, 0, yy2, 9 * h, h); } } sprite('mirror', 2, x + (xx - x) * z, y + (yy - y) * z, 54, .24, 0, z); break; }
      case 17: if (warn) lane(189, 44); if (u > .39 && u < .95) lane(375, 43, .9); if (active) for (const p of b.tips) { const q = point$1(b, ...p); edge(...q, 12); flare(...q, 16); } break;
      case 18: if (u > .3 && u < 1.12) guide(x, 280, 15, 280, win(u, .3, .53, 1.05, 1.12)); if (u >= 1.12 && u < 2.2) dot('needle', x - (u - 1.12) * 863, 280, 16); for (const d of BOTH) {
        const xx = d < 0 ? 300 : 218, yy = 280 + d * 126, q = ramp(u, 0, .87), id = 'honey' + d; if (warn) field(xx, yy, 41, 'target', warn, 0); if (!active) continue; if (u < .9) { star(id, x - (x - xx) * q, 280 + d * q * 126, 39, u * d); continue; }
        const p = win(u, .85, 1.12, 1.94, 2.2); field(xx, yy, 94 * p, 'honey', p * .9, 0, id); for (let i = 0; i < 7; i++) sprite(id + i, 2, xx + 56 * sin$8(TAU$6 * i / 7) / b.kx, yy + 56 * cos$5(TAU$6 * i / 7) / b.ky, 40, i * PI$4 / 6, 0, p * .6, .34, { of: id });
      } break;
      case 19: if (warn) for (const d of BOTH) guide(x, y, 479, 280 + d * 95, warn); for (let j = 0; j < 2; j++) { const q = (u - j * .23) / 1.83; if (q > 0 && q < 1) for (const d of BOTH) orb(`larva${j}${d}`, 829 - 890 * q, 280 + d * 106 * sin$8(q * PI$4 * 3.1), 54, -d * .62 * cos$5(PI$4 * q * 3.1), 12); } break;
      case 20: { const h = win(u, 0, .18, 1.75, 2.05); if (warn) { guide(...tip, 0, 103, warn); guide(...tip, 0, 447, warn * .5); } if (h > 0) beam(...tip, 0, 103 + 344 * ramp(u, .09, 1.84), 9 * h, h); break; }
      case 21: if (warn) for (const d of BOTH) guide(x, y, 192, 280 + d * 86, warn); if (active) { const q = lim(u / 2.13); sprite('crescent', 2, x - 741 * sin$8(q * PI$4), 280 - 92 * sin$8(q * TAU$6), 61, PI$4 + .28 * cos$5(q * TAU$6) + PI$4 * ramp(q, .42, .55), 20, 1, .8); } break;
      case 22: if (warn) field(515, 280, 35, 'target', warn, 0); if (active) { const q = u / .73; if (q < 1) star('pearl', x + (515 - x) * q, 280, 47, 3 * u); else { const r = u - .73; flare(515, 280, 52, 1 - r * 2, 'pearl'); for (let i = -1; i < 2; i++) star('shard' + i, 515 - 444 * r, 280 + 124 * r * i, 24, i * r * 3, { of: 'pearl' }); } } break;
      case 23: for (let i = 0; i < 3; i++) { const e = [0, -155, 155][i], d = u - .41 * i, o = pose(2.2 + .41 * i), [xx, yy] = point$1(o, ...o.tips[i]); if (d < 0) guide(xx, yy, 0, 280 + e, win(t, 1.05 + i * .29, 1.41 + i * .29, 2.18 + .41 * i, 2.2 + .41 * i)); if (d >= 0 && d <= 1.35) { const h = d / 1.35; orb('missile' + i, xx - 961 * h, yy + (280 + e - yy) * h * 1.14, 48, -atan2$1(280 + e - yy, 843), 12); } } break;
      case 24: {
        const q = win(t, 1.13, 2.33, 3.98, 4.38), xx = x + (268 - x) * q, yy = 280 + 45 * sin$8(a * 2); if (warn) field(268, yy, 107, 'target', warn * .65, 0);
        if (active && q > .4) { link(xx, yy, x, y, 2, 'anchor'); field(xx, yy, 149 * q, 'gravity', q * .8, 0, 'anchor'); const energy = win(u, 1.2, 1.46, 1.64, 1.78); if (energy > 0) field(xx, yy, energy * 96, 'pulse', .9 * energy, undefined, 'anchor'); } if (q > .005) sprite('anchor', 2, xx, yy, q * 48, t * 3, active ? q * 16 : 0, q, .34, { fly: false }); break; }
    }
    return all;
  }

  // The evolutions of two upgrades. Their numbers are in data/modules.js; the drawing, in draw/fusion-show.js.
  // What an evolution gives now, or null. `levelOf`: of anything on board. `ready`: its two parts have reached the tenth level and it can be offered. `mates`: what each part makes, and with whom.
  const levelOf = (g, id) => id.startsWith('evo_') ? (g.evolved[id.slice(4)] === true ? data.MAX_LEVEL : g.evolved[id.slice(4)] || 0) : g.weapons[id] || g.modules[id] || g.fused[id] || 0;
  // How many times more an amplifier gives: 1 without it.
  const amp = (g, id) => 1 + data.ampGain(g.amps['amp_' + id] || 0);
  const rank = (g, id) => g.fused[id] ? data.FUSIONS[id].ranks[g.fused[id] - 1] : null;
  // An evolution uses up its two parts: they leave their places, keep their strength inside it and serve for no other (`g.spent`: what each went into).
  // The exception: a few evolutions of evolutions carry the same piece on both sides, so it may go into both.
  const partsOf$1 = id => id.startsWith('evo_') ? [id.slice(4), data.WEAPONS[id.slice(4)].needs] : data.FUSIONS[id]?.of || [], tree = id => [id, ...partsOf$1(id).flatMap(tree)], TWICE = new Set();
  for (const { of: [a, b] } of Object.values(data.FUSIONS)) for (const p of tree(a)) for (const q of tree(b)) for (const m of partsOf$1(p)) if (partsOf$1(q).includes(m)) { TWICE.add(`${m} ${p} ${q}`); TWICE.add(`${m} ${q} ${p}`); }
  const free$1 = (g, id, into) => !g.spent[id] || TWICE.has(`${id} ${g.spent[id]} ${into}`);
  const spend = (g, into) => { for (const m of partsOf$1(into)) g.spent[m] ??= into; };
  const ready$2 = (g, id) => !g.fused[id] && data.FUSIONS[id].of.every(m => levelOf(g, m) >= data.MAX_LEVEL && free$1(g, m, id));
  // The parts share the level of what they became: what it goes up, they go up too, as far as each one can.
  function raise(g, into, n) {
    for (const m of partsOf$1(into)) { const evo = m.startsWith('evo_'), id = evo ? m.slice(4) : m, [list, top] = evo ? [g.evolved, data.TOP_RANK] : g.fused[m] ? [g.fused, data.TOP_RANK] : [g.weapons[m] ? g.weapons : g.modules, data.topOf(g.ship, m)], was = levelOf(g, m), now = Math.min(top, was + n); if (!was) continue; if (now > was) list[id] = now; if (evo || g.fused[m]) raise(g, m, n); }
  }
  // What takes one of the places: neither what has evolved nor what is inside an evolution.
  const armed = g => Object.keys(g.weapons).filter(id => !g.evolved[id] && !g.spent[id]), fitted = g => Object.keys(g.modules).filter(id => !g.spent[id]);
  const mates = id => Object.keys(data.FUSIONS).filter(f => data.FUSIONS[f].of.includes(id)).map(f => [f, data.FUSIONS[f].of.find(m => m !== id)]);
  const strength$1 = g => 1 + g.level * .085;

  // Mega Reload: an area attack that hits several adds 0.1 %, up to what its rank allows.
  function several(g, n) { const r = n > 1 && rank(g, 'megareload'); if (r) g.surge = Math.min(r.most, (1 + g.surge) * 1.001 - 1); }
  // Black Matter: a critical hit leaves a burst that keeps exploding. Its own blasts do not open more.
  function openDark(g, f, more) { const r = rank(g, 'darkmatter'); if (!r || g.darks.length > (more ? 12 : 7) || !more && g.time - g.lastDark < .25) return; g.lastDark = g.time; g.darks.push({ x: f.x, y: f.y, t: 0, beat: .12, n: 0, life: r.life * amp(g, 'duration'), r: r.area * stats(g).area, dmg: r.dmg * (more || 1) }); }
  // Energy Reflector: what is kept from a hit goes from one enemy to the next. Returns the damage that is left.
  function reflect(g, loss) {
    const r = rank(g, 'reflector'); if (!r) return loss; const kept = loss * r.absorb, done = new Set(), path = [[g.player.x, g.player.y]]; let [x, y] = path[0];
    while (done.size < r.chain) { const f = closest(g, x, y, done.size ? 190 : 420, done); if (!f) break; done.add(f); ({ x, y } = f); path.push([x, y]); }
    for (const f of done) strike(g, f, kept * 12 * strength$1(g), 'reflect'); if (done.size) { g.lines.push({ path, t: 0, life: .32, gold: true }); emit(g, 'reflect', { x: g.player.x, y: g.player.y }); } const s = rank(g, 'symbiotic'); return loss - kept * (1 + (s?.part || 0));
  }
  // Dynamic Shields: how much faster they recharge for the distance flown since the last stop.
  const flight = g => { const r = rank(g, 'dynamic'); return r ? 1 + r.most * Math.min(1, g.run / data.FAR) : 1; };
  function travel(g, moved, dt) { if (moved < 26 * dt) { if ((g.stuck += dt) > .35) g.run = 0; } else { g.stuck = 0; g.run += moved; } }
  // Every crystal picked up. The pulses of those that come together become one, stronger.
  function gather$1(g) { const r = rank(g, 'lifesupport'); if (r) { g.player; const most = stats(g).hull; mend(g, most * r.heal); } if (g.fused.megamagnet) g.gulp++; }

  // Cluster Launchers: two wingmen in turn launch a missile each. What it hits makes it burst into two smaller ones, which seek
  // another enemy and burst too, as many times as its rank allows (`left`). There is a limit to how many fly at once.
  const SALVO = 2.4, MICRO = { most: 70, dmg: .5, blast: .72, fade: .85 };
  function launch(g, r) { const p = g.player; for (let i = 0; i < 2; i++) { const o = g.options[(g.salvo + i) % g.options.length] || p; g.shots.push({ id: 'cluster', kind: 'missile', x: o.x, y: o.y, a: (p.dir > 0 ? 0 : Math.PI) + (i ? 1 : -1) * .8, speed: 110, vx: 0, vy: 0, r: 4, dmg: r.dmg, blast: r.blast, life: 3.4, left: r.splits }); } g.salvo += 2; emit(g, 'missile'); }
  function split(g, q) {
    if (g.shots.reduce((n, o) => n + (o.id === 'micro'), 0) >= MICRO.most) return; const first = q.id !== 'micro', turn = g.rng() * 6.2832, near = closest(g, q.x, q.y, 60), skip = new Set(near && data.FOES[near.kind].hp < 900 ? [near] : []);
    for (let i = 0; i < 2; i++) g.shots.push({ id: 'micro', kind: 'missile', x: q.x, y: q.y, a: turn + i * 3.1416, speed: 190, vx: 0, vy: 0, r: 3, dmg: q.dmg * (first ? MICRO.dmg : MICRO.fade), blast: q.blast * (first ? MICRO.blast : 1), life: 1.1, arm: .16, left: q.left - 1, skip });
  }
  function stepFusions(g, dt) {
    const cluster = rank(g, 'cluster'); if (cluster && (g.salvoWait -= dt) <= 0) { g.salvoWait = SALVO * stats(g).cooldown; launch(g, cluster); }
    const magnet = rank(g, 'megamagnet'), p = g.player; g.gulpWait -= dt;
    if (magnet && g.gulp && g.gulpWait <= 0) { const reach = magnet.reach * stats(g).area, k = Math.min(5, g.gulp); g.gulp = 0; g.gulpWait = .12; let n = 0; for (const f of [...g.foes]) if (!f.gone && near(f, p.x, p.y, reach)) { n++; strike(g, f, magnet.dmg * k, 'pulse', true); } several(g, n); emit(g, 'pulsing', { x: p.x, y: p.y, r: reach }); }
    const fall = rank(g, 'collapse'); for (const d of g.darks) { d.t += dt; if (d.t >= d.life) { d.gone = true; if (fall) blast(g, d.x, d.y, d.r * (fall.dmg > 170 ? 1.6 : 1.1), fall.dmg, 'dark'); continue; } if (d.t < d.beat) continue; d.beat = d.t + .32; d.n++; d.last = d.t; let n = 0; for (const f of [...g.foes]) if (!f.gone && near(f, d.x, d.y, d.r)) { n++; strike(g, f, d.dmg, 'dark', true); } several(g, n); if (fall && n) { d.r0 ??= d.r; d.r = Math.min(d.r0 * (1 + fall.grow), d.r + d.r0 * fall.grow * .16); } }
    if (g.darks.some(d => d.gone)) g.darks = g.darks.filter(d => !d.gone);
  }

  // The shots that turn, wait or open on their way, of the common enemies, in the side stages and in the maps. Their numbers are in data/shots.js.
  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), turn$1 = (b, a, v = Math.hypot(b.vx, b.vy)) => { b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v; };
  // Gives a shot its way. With too many already after the ship, it goes straight.
  function ways(g, b, way) {
    if (!b || way === 'seek' && g.bullets.filter(o => o.way === 'seek' && !o.gone).length > data.SHOT.seek.most) return b; b.way = way; b.v0 = Math.hypot(b.vx, b.vy); b.r = Math.max(b.r, data.SHOT[way].r);
    if (way === 'zig') { b.side = g.bullets.length % 2 ? 1 : -1; b.beat = data.SHOT.zig.beat / 2; turn$1(b, Math.atan2(b.vy, b.vx) + b.side * data.SHOT.zig.wide); } return b;
  }
  // One step of one of them, before it moves. `at`: the ship. `dt`: with the pace of the shots already in it.
  function steer(g, b, at, dt) {
    const S = data.SHOT[b.way], a = Math.atan2(b.vy, b.vx), aim = Math.atan2(at.y - b.y, at.x - b.x);
    if (b.way === 'seek') { if (b.t < S.life) { const d = wrap(aim - a), most = S.turn * dt; turn$1(b, a + Math.max(-most, Math.min(most, d))); } }
    else if (b.way === 'zig') { if ((b.beat -= dt) <= 0) { b.beat += S.beat; turn$1(b, a - b.side * S.wide * 2); b.side *= -1; } }
    else if (b.way === 'wait') { if (b.off) return; if (b.t < S.go) { const k = Math.exp(-S.brake * dt); b.vx *= k; b.vy *= k; } else { b.off = true; turn$1(b, aim, b.v0 * S.after / S.v); } }
    else if (b.way === 'split' && b.t > S.at) { b.gone = true; emit(g, 'opened', { x: b.x, y: b.y }); const v = b.v0 * S.after / S.v; for (let i = 0; i < S.n; i++) { const q = aim + (i - (S.n - 1) / 2) * S.fan; g.bullets.push({ ...b, gone: false, way: null, r: 4, t: 0, vx: Math.cos(q) * v, vy: Math.sin(q) * v }); } }
  }
  // What goes after the ship can be shot down.
  function intercept(g) { for (const b of g.bullets) if (b.way === 'seek' && !b.gone) { const q = g.shots.find(q => !q.gone && Math.abs(q.x - b.x) < b.r + 9 + (q.wide ? q.r : 0) && Math.abs(q.y - b.y) < b.r + 7 + (q.wide ? q.r : 0)); if (q) { fizzle(g, b); if (!q.wide && !(q.pierce > 0) && !q.boom) q.gone = true; } } }
  function fizzle(g, b) { b.gone = true; if (b.way === 'seek') emit(g, 'blast', { x: b.x, y: b.y, r: 15, small: true }); }
  // The Aegis of the Veil puts out what comes into the field, not always: each shot is judged once, at its edge. Gives who judges them, or nothing without it.
  function veil(g) {
    const k = !g.lane && g.weapons.field && rank(g, 'aegis'); if (!k) return null; const p = g.player, r = weaponStats(g, 'field').radius * stats(g).area;
    return b => { if (b.seen || (b.x - p.x) ** 2 + (b.y - p.y) ** 2 > r * r) return false; b.seen = true; if (g.rng() >= k.odds) return false; emit(g, 'veiled', { x: b.x, y: b.y }); return true; };
  }

  // The ships of the middle in the game. Their dance and what they throw are the author's (mid-pose.js, mid-acts.js); here they get a place, walls, a ship to hurt and a hull.
  // The author's stage, of 1200 × 560, is laid over what is seen (`air`). In a side-scrolling stage it is the whole screen, with its height fitted between the floor and the ceiling. In a region it is laid again for each attack: the ship of the middle comes to its height, looks at it from either side, and from its warning on that attack does not follow the ship any more.
  // `f.mid`: its state. `clock`: where it is in its turn, from 0 to 6. `pose`: its pieces now. `acts`: what there is of its attack, already in the units of the game. `spent`: what has hit a wall or the ship in this turn. `lit`: its weak point has just been hit.
  const { min: min$6, max: max$4, abs: abs$6, hypot: hypot$6, sign: sign$2, cos: cos$4, sin: sin$7, exp: exp$1 } = Math, clamp$2 = (v, a, b) => max$4(a, min$6(b, v)), SETTLED = 5.8; // from then on, and until `rest`, it is only on its way
  const make = f => { const n = data.FOES[f.kind].mid; return { n, clock: SETTLED, turns: 0, spent: new Set(), acts: [], pose: rig(data.MIDS[n], SETTLED, data.MID.size), air: null, side: 1, lit: 0, heard: new Set(), judged: new Set(), quiet: 0, off: 0 }; };
  // A place of the stage in the game, and how the ship is at an instant of its turn, kept off the walls that stand round it.
  const place$1 = (A, x, y) => [A.x + A.side * (x - 600) * A.kx, A.y + (y - 280) * A.ky];
  function pose$1(m, t) { const A = m.air, b = rig(data.MIDS[m.n], t, data.MID.size, A.kx, A.ky); b.big = data.MID.size / A.ky; b.floor = A.floor; if (A.room) { b.x = clamp$2(b.x, A.least, A.most); const [a, c] = between(A.room, A.x + A.side * (b.x - 600) * A.kx); b.y = clamp$2(b.y, 280 + (a - A.y) / A.ky, 280 + (c - A.y) / A.ky); } return b; }
  // Where a point of its hull is, in its own measures.
  const spotOf$1 = (f, [x, y] = data.MIDS[f.mid.n].weak) => { const m = f.mid, b = m.pose, [u, v] = point$1({ scale: b.scale, rot: b.rot, x: 0, y: 0, kx: 1, ky: 1 }, x, y); return [f.x + m.side * u, f.y + v]; };
  // Whether something round touches its hull.
  const meetsMid = (f, x, y, r) => !!f.mid && onHull(data.MIDS[f.mid.n], f.mid.pose, x - f.x, y - f.y, r, f.mid.side);
  // How much of a blow it feels. Its weak point is open only when it has just attacked, and then it lights up when it is hit; the hull feels little.
  function felt(f, q) {
    const m = f.mid; if (!m) return 1; if (q?.echo) { m.lit = .14; return 1; } if (!(m.pose.U > .4)) return data.MID.skin; if (!q || q === f || q.r == null && q.x == null) return 1; const [x, y] = spotOf$1(f); if (abs$6(q.y - y) > data.MID.reach && hypot$6(q.x - x, q.y - y) > data.MID.reach + 8) return data.MID.skin; m.lit = .14; return data.MID.core;
  }

  // Whether something of its attack hurts a ship that is there: -1 when it does not, 0 what flies and what grows, 1 rays, blades and pulses.
  const STRONG = { beam: 1, edge: 1, pulse: 1 };
  function harm(o, x, y) { if (!(o.hit > .5)) return -1; let X = o.x, Y = o.y; if (o.x2 != null) { const u = o.x2 - X, v = o.y2 - Y, k = clamp$2(((x - X) * u + (y - Y) * v) / (u * u + v * v || 1), 0, 1); X += u * k; Y += v * k; } return ((x - X) / (o.hit + 9)) ** 2 + ((y - Y) / (o.hit + 4)) ** 2 < 1 ? STRONG[o.kind] || 0 : -1; }

  // ── Its turn ───────────────────────────────────────────────────────────────────────────────
  function act(g, f, dt, hit) {
    const m = f.mid, A = m.air, was = m.clock, w = g.world, p = g.player, s = data.MIDS[m.n]; m.clock += dt; if (m.clock >= TURN) { m.clock -= TURN; m.turns++; m.spent.clear(); m.heard.clear(); m.judged.clear(); } const t = m.clock, b = m.pose = pose$1(m, t), at = (x, y) => place$1(A, x, y); [f.x, f.y] = at(b.x, b.y); f.x += A.side * m.off; f.dir = -A.side; m.side = A.side;
    if (was < WARN && t >= WARN) emit(g, 'warn'); if (was < GO && t >= GO && s.call === 'lunge') emit(g, 'lunge', { x: f.x, y: f.y }); m.quiet -= dt; m.acts = [];
    const glass = g.lane && w.lane?.mirrors ? w.lane : null, k = min$6(A.kx, A.ky), wall = (x, y) => solidAt(w, x, y), ship = !(g.lane?.down > 0) && g.state === 'play';
    // How far a line goes before a wall.
    const cut = (x, y, u, v) => { const n = max$4(1, Math.ceil(hypot$6(u - x, v - y) / 8)); let free = wall(x, y) ? -1 : 0; for (let i = 1; i <= n; i++) { const X = x + (u - x) * i / n, Y = y + (v - y) * i / n; if (wall(X, Y)) { if (free < 0) continue; return [X, Y, glass && inMirror(glass, X, Y) ? 'glass' : true]; } free = i; } return [u, v, false]; };
    const veiled = dt > 0 && veil(g), out = (id, x, y) => { if (!veiled || m.judged.has(id)) return false; const q = { x, y }, gone = veiled(q); if (q.seen) m.judged.add(id); return gone; };
    let ray = false; if (glass && (m.sear = (m.sear || 0) - dt) <= -0.1) m.sear = 0; for (const e of events(s, b, t => pose$1(m, t))) {
      if (e.id && m.spent.has(e.id) || e.of && m.spent.has(e.of)) continue; const [x, y] = at(e.x, e.y), o = { ...e, x, y, side: A.side }; if (e.id && !m.heard.has(e.id) && t >= GO) { m.heard.add(e.id); if (m.quiet <= 0 && s.call !== 'lunge' && s.call !== 'lash') { m.quiet = .3; emit(g, s.call, { x, y }); } }
      if (e.x2 != null) { [o.x2, o.y2] = at(e.x2, e.y2); if (e.kind === 'guide' || e.kind === 'beam' && !e.thin) [o.x2, o.y2, o.wall] = cut(x, y, o.x2, o.y2); if (e.kind === 'beam' && !e.thin) ray = true; if (e.kind === 'vine' && wall((x + o.x2) / 2, (y + o.y2) / 2)) continue; o.hit *= data.MID.shot; if (o.wall === 'glass') mirror(g, f, o, e, dt); }
      else if (e.fly && e.hit > 0 && wall(x, y)) { m.spent.add(e.id); if (glass && s.call !== 'lunge' && inMirror(glass, x, y)) { back$4(g, f, x, y); continue; } emit(g, 'burst', { x, y, r: 12, look: 'bolt' }); continue; }
      else if (e.fly && e.hit > 0 && e.id && out(e.id, x, y)) { m.spent.add(e.id); continue; }
      else if (e.r != null && e.w == null) { o.r *= k; o.hit = o.hit > 0 ? o.r : 0; const d = hypot$6(p.x - x, p.y - y); if (e.kind === 'honey' && ship && dt > 0 && d < o.r + 5) { p.mire = max$4(p.mire || 0, .12); p.mired = p.mire; }
        // The author's pull: towards the anchor, the more the further it is, up to a point.
        if (e.kind === 'gravity' && ship && dt > 0 && d > 1 && d < o.r * 1.3) { const L = d / k, G = min$6(145, 2 * L) * (1 - L / (1.3 * e.r)) * data.MID.pull; p.kx += (x - p.x) / d * G * 7 * dt; p.ky += (y - p.y) / d * G * 7 * dt; } }
      else { o.w *= data.MID.shot; o.hit *= e.kind === 'edge' ? data.MID.size : data.MID.shot; }
      m.acts.push(o); if (dt > 0 && ship) { const n = harm(o, p.x, p.y); if (n >= 0) hit(n, o.fly ? 'shot:' + f.kind : f.kind); }
    }
    if (ray && !m.ray) emit(g, 'lash'); m.ray = ray;
  }
  // In the desert. A ray of it that meets a crystal goes on from there, and burns anybody, itself too; what flies comes back as one more shot.
  function mirror(g, f, o, e, dt) {
    const a = Math.atan2(o.y2 - o.y, o.x2 - o.x), { path, hits } = lightPath(g.world, o.x, o.y, a, hypot$6(o.x2 - o.x, o.y2 - o.y) + 40); if (!hits.length) return; [o.x2, o.y2] = path[1]; const hot = e.kind === 'beam' && o.hit > .5; if (hot && dt > 0) { ringing(g, hits, true); sear(g, path, { w: o.hit, dmg: f.mid.sear === 0 ? burns(g, data.MIRROR.ray) : 0, share: data.LANE.hit.strong, why: f.kind }); }
    for (let i = 1; i < path.length - 1; i++) f.mid.acts.push({ ...o, id: undefined, hit: hot ? o.hit : 0, echo: true, x: path[i][0], y: path[i][1], x2: path[i + 1][0], y2: path[i + 1][1], wall: i < path.length - 2 });
  }
  function back$4(g, f, x, y) { const d = hypot$6(x - f.x, y - f.y) || 1, u = (x - f.x) / d, v = (y - f.y) / d, V = 210; if (g.bullets.length < 60) g.bullets.push({ x: x - u * 16, y: y - v * 16, vx: u * V, vy: v * V, r: 6, look: 'ember', t: 0, from: f.kind, big: true }); }
  // Its hull as circles, for all that looks for it in a region.
  function shell(f) { const m = f.mid, b = m.pose, [w, h] = data.MIDS[m.n].parts[0], ry = 39 * h / w, far = 42 - ry * .8, out = []; for (const u of far > 4 ? [-far, 0, far] : [0]) { const [x, y] = spotOf$1(f, [u, 0]); out.push({ x, y, r: ry * b.scale }); } for (const [x, y, r] of b.marks) { const [u, v] = spotOf$1(f, [x, y]); out.push({ x: u, y: v, r: r * b.scale }); } return out; }

  // ── In a side-scrolling stage ──────────────────────────────────────────────────────────────
  // It comes in from the right and stops the current until it falls, or until it has had its turns.
  function midLane(g, f, dt, hit) {
    const L = g.lane, W = g.view.w, w = g.world, m = f.mid ||= { ...make(f), off: 330, air: { x: L.x, y: null, side: 1, kx: W / 600, ky: .85 } }, A = m.air, t = m.clock; A.x = L.x; m.lit -= dt;
    // The height of the stage is fitted between the floor and the ceiling only while it waits.
    if (t < WARN || t >= SETTLED || A.y == null) { let up = [], down = []; for (let x = L.x - W * .75; x < L.x + W * .95; x += 24) { const a = ground$1(w, x, -1), b = ground$1(w, x, 1); if (b - a < 90) continue; up.push(a); down.push(b); } up.sort((a, b) => b - a); down.sort((a, b) => a - b); const a = up[up.length >> 2], b = down[down.length >> 2]; if (up.length) { const y = (a + b) / 2, ky = clamp$2((b - a) / 440, .72, .95), k = A.y == null ? 1 : 1 - exp$1(-3 * dt); A.y = (A.y ?? y) + (y - (A.y ?? y)) * k; A.ky += (ky - A.ky) * k; A.floor = clamp$2(280 + (b - y - 14) / A.ky, 380, 470); } }
    if (m.turns >= data.MID.turns && t < WARN) m.leaves = true; if (m.leaves) { m.off += 190 * dt; act(g, f, 0, hit); m.acts = []; if (m.off > 460) f.gone = true; return; }
    // Its clock waits until it is in its place.
    if (m.off > 0) { m.off = max$4(0, m.off - (70 + m.off * 1.1) * dt); if (t < SETTLED && t >= data.MID.rest) dt = 0; } act(g, f, dt, hit);
  }

  // ── In a region ────────────────────────────────────────────────────────────────────────────
  // It looks for a place at the height of the ship, on the side where it already is, with nothing between them; then it lays its stage there and has its turn.
  function midMind(g, f, dt, v) {
    const m = f.mid ||= make(f), q = g.mark || g.player, p = g.player, w = g.world; m.lit -= dt; dt *= g.tempo < 1 ? 1 : tempo(v, data.FAIR.map); const own = dt * data.MID.pace, hit = (strong, why) => hurt(g, data.FOES[f.kind].dmg * data.RISE.blow(g.threat) * data.MID.share[strong], why);
    if (m.air) { act(g, f, own, hit); f.hull = shell(f); if (m.clock >= SETTLED || m.clock < .2) { m.air = null; m.acts = []; free(w, f); } return; }
    // It only waits here: its clock goes round to the moment before its warning.
    m.clock += own; if (m.clock >= TURN) { m.clock -= TURN; m.turns++; m.spent.clear(); m.heard.clear(); m.judged.clear(); } if (m.clock < 4 && m.clock > data.MID.rest) m.clock = data.MID.rest;
    const dx = f.x - q.x, side = m.side = sign$2(dx) || 1, goal = q.x + side * data.MID.gap, inside = solidAt(w, f.x, f.y), level = inside ? q.y : clamp$2(q.y, ...band(w, f.x, f.y)), dy = level - f.y;
    heading(g, f); if (!f.clear) chase(g, f, data.MID.v * 1.1, dt); else walk(g, f, clamp$2(goal - f.x, -1, 1) * data.MID.v * dt * (abs$6(goal - f.x) > 8 ? 1 : 0), clamp$2(dy / 12, -1, 1) * data.MID.v * dt); f.dir = -side;
    m.pose = rig(data.MIDS[m.n], m.clock, data.MID.size); f.hull = shell(f); const far = abs$6(f.x - q.x); if (m.clock !== data.MID.rest || inside || !f.clear || far < data.MID.near || far > data.MID.far || abs$6(dy) > 10 || abs$6(q.y - f.y) > data.MID.level + BODY$1 || q !== p) return;
    // The way in front of it and behind it, and the room over and under all of it, stop it as the walls would.
    const b = m.pose, kx = clamp$2(far / 610, .36, .68), ky = .8, way = (d, most) => min$6(...[-12, 0, 12].map(y => rayLength(w, f.x, f.y + y, d, most))) - 40, ahead = way(-side, 900 * kx), back = max$4(0, way(side, 300)), high = tall(w, f.x - side * min$6(max$4(0, ahead), 443 * kx), f.y, 1), l = f.x - (side > 0 ? max$4(0, ahead) : back), u = f.x + (side > 0 ? back : max$4(0, ahead));
    m.air = { side, kx, ky, x: f.x - side * (b.x - 600) * kx, y: f.y - (b.y - 280) * ky, least: b.x - max$4(0, ahead) / kx, most: b.x + back / kx, room: rooms(w, l, u, f.y), floor: clamp$2(280 + (f.y + high - 14 - (f.y - (b.y - 280) * ky)) / ky, 320, 445) };
  }
  // From where to where its middle can be, column by column, along a row that is free: `BODY` away from the floor and from the ceiling, or halfway when they are too close.
  const BODY$1 = 34, COL = 16;
  const band = (w, x, y) => { const a = y - tall(w, x, y, -1) + BODY$1, b = y + tall(w, x, y, 1) - BODY$1; return a < b ? [a, b] : [(a + b) / 2, (a + b) / 2]; };
  function rooms(w, x0, x1, y) { const raw = []; for (let x = x0; x < x1 + COL; x += COL) raw.push(band(w, x, y)); const near = i => raw.slice(max$4(0, i - 2), i + 3); return { x0, cols: raw.map((_, i) => { const a = max$4(...near(i).map(q => q[0])), b = min$6(...near(i).map(q => q[1])); return a < b ? [a, b] : [(a + b) / 2, (a + b) / 2]; }) }; }
  function between({ x0, cols }, x) { const u = clamp$2((x - x0) / COL, 0, cols.length - 1), i = min$6(cols.length - 1, u | 0), j = min$6(cols.length - 1, i + 1), k = u - i; return [0, 1].map(n => cols[i][n] + (cols[j][n] - cols[i][n]) * k); }
  const tall = (w, x, y, way, most = 190) => { for (let d = 0; d < most; d += 6) if (solidAt(w, x, y + way * d)) return d; return most; };
  // Out of the wall that its dance has left it in.
  function free(w, f) { if (!boxHits(w, f.x, f.y, 14, 12)) return; for (let r = 12; r < 260; r += 12) for (let i = 0; i < 16; i++) { const a = i * .3927, x = f.x + cos$4(a) * r, y = f.y + sin$7(a) * r; if (!boxHits(w, x, y, 14, 12)) { f.x = x; f.y = y; return; } } }

  // What the beast loses each time that its heart is hit, as the author asked: the whole screen shakes hard, and bones and lumps of flesh come loose from the ceiling. The numbers are in data/gullet.js (HEART.scraps).
  //   `L.scraps`: `kind` and `n`, which of the author's pieces it is (data/scrap-frames.js); `big`: it trembles for a while first, letting small bits go, and then it hurts, as the rocks of the Leviathan do. The small ones fall at once and harm nobody.
  const S = data.HEART.scraps, KINDS$1 = Object.keys(data.SCRAPS);
  function drop$1(g, x, big, more = {}) {
    const L = g.lane, r = big ? S.r : S.bit; if (L.scraps.length >= S.most) return null; x = clamp(x, left(g) + 24, right(g) - 24); const kind = KINDS$1[(L.dropped = (L.dropped || 0) + 1) % KINDS$1.length], size = r[0] + (r[1] - r[0]) * g.rng(), o = { kind, n: Math.floor(g.rng() * data.SCRAPS[kind].length), big, x, y: ground$1(g.world, x, -1) - size, r: size, vx: (g.rng() - .5) * 24, v: 0, a: g.rng() * 6.28, va: (g.rng() - .5) * (big ? 4 : 9), flip: g.rng() < .5, t: 0, wait: big ? S.wait * (.8 + g.rng() * .5) : g.rng() * .16, ...more }; o.sink = o.wait > 0 ? size * .9 / o.wait : 0; L.scraps.push(o); return o;
  }
  // One blow. `k`, from 0 to 1: how much of what the heart holds it has taken. The large ones go from one side of the hall to the other, never two in a row at the same place, and they keep some distance in time, so that the ship can go between them.
  function loosen(g, x, y, k) {
    const L = g.lane; L.scraps ||= []; emit(g, 'throb', { x, y, k }); for (let i = 0, n = S.bits + Math.round(S.bits * k); i < n; i++) drop$1(g, L.x + (g.rng() * 2 - 1) * g.view.w, false);
    if (L.t < (L.loosened || 0)) return; L.loosened = L.t + S.every; L.along = ((L.along ?? g.rng()) + .618) % 1; drop$1(g, L.x + ((L.along + (g.rng() - .5) * .12) * 2 - 1) * g.view.w, true);
  }
  function stepScraps(g, dt, hurts) {
    const L = g.lane, p = g.player; if (!L.scraps?.length) return;
    for (const o of [...L.scraps]) {
      o.t += dt; if ((o.wait -= dt) > 0) { o.y += o.sink * dt; continue; } o.v = Math.min(S.top, o.v + S.g * dt); o.y += o.v * dt; o.x += o.vx * dt; o.a += o.va * dt;
      const hit = o.big && hurts && !(L.down > 0) && Math.hypot(o.x - p.x, o.y - p.y) < o.r * .8 + 8; if (hit) strikeShip(g, data.LANE.hit.normal, 'scrap'); if (!hit && (o.v < 0 || o.y + o.r * .5 < ground$1(g.world, o.x, 1))) continue;
      o.gone = true; emit(g, 'scrapfall', { x: o.x, y: o.y, r: o.r, kind: o.kind, big: o.big }); if (o.big) for (const side of [-1, 1]) drop$1(g, o.x + side * 6, false, { kind: o.kind, y: o.y - 6, v: -90 - g.rng() * 90, vx: side * (30 + g.rng() * 60), wait: 0, r: S.bit[1] });
    }
    L.scraps = L.scraps.filter(o => !o.gone);
  }

  // The heart of The Gullet when its keeper has fallen, as the author asked: the way on is open, and the ship may leave and spare the beast, or shoot at its heart until it dies. Then one more portal opens, where the heart was.
  // Nothing says so, and nothing attacks any more: it goes on beating, it lights up with each hit and it beats faster the less it has left; and each hit shakes everything and makes bones and flesh fall from the ceiling (lane-scraps.js). Its numbers are in data/gullet.js (HEART).
  //   `L.heart`: its place among the foes, so that whatever the ship fires knows how to find it. `clock`: that of its beat, in the seconds of the viewer. `dying`: from 0 to 1 while it goes; `gone` after that. `g.world.lane.life`: 1 while the beast lives; everything that sways slows down with it.
  const { floor: floor$1, min: min$5, abs: abs$5, sin: sin$6 } = Math, luck = n => { const v = sin$6(n * 91.7 + 4.3) * 43758.5453; return v - floor$1(v); };
  const heartOf = L => L?.heart && !L.heart.gone ? L.heart : null;
  // Whether the ship has something to shoot at.
  const engaged = L => !!L && (!L.done || !!heartOf(L));
  // Left alone with the ship. False where there is none, or where nothing could open behind it.
  function bare(g, keeper) {
    const w = g.world.lane, o = w.heart && w.items.find(o => o.heart); if (!o || !g.classic && g.route.length >= LEGS - 3) return false; const high = tall$2(o);
    g.lane.heart = Object.assign(add(g, 'heart', w.x0 + o.x, w.top + o.y - high * .5), { hp: keeper.maxHp * data.HEART.life, maxHp: keeper.maxHp * data.HEART.life, wide: o.w, high, clock: keeper.clock || 0, pace: data.KEEPER.beat[(keeper.phase || 1) - 1], dying: 0, n: 0, next: 0, flash: 0 }); return true;
  }
  // Whether something is on it. It is as solid as the ground, and what is under its crest is the heart down to the floor that was there without it.
  const on$1 = (g, x, y) => { const w = g.world.lane, o = w.heart, c = floor$1((x - w.x0) / CELL), up = w.top + w.high * CELL - y; return abs$5(x - w.x0 - o.at) < o.wide / 2 && up <= w.line[1][c] && up >= o.under[c]; };
  const meetsHeart = (g, f, { x, y, r = 0 }) => !f.dying && [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].some(([a, b]) => on$1(g, x + a, y + b));
  function hurtHeart(g, f, dmg) { if (f.dying) return false; f.hp -= dmg; f.flash = .08; loosen(g, f.x, f.y, min$5(1, dmg / f.maxHp / data.HEART.hard)); if (f.hp <= 0) { f.hp = 0; f.dying = 1e-6; } return true; }
  const lifeOf = f => f.gone ? 0 : f.dying ? (1 - f.dying) ** 2 : 1;
  function stepHeart(g, dt) {
    const f = g.lane.heart, was = f.clock, lost = 1 - f.hp / f.maxHp; f.t += dt; f.flash -= dt; f.clock += dt * f.pace * (1 + data.HEART.rush * lost) * lifeOf(f);
    // Each beat is heard: it is the only thing left to hear there.
    const turn = c => floor$1(c * data.FLESH.pulse / 6.2832); if (turn(f.clock) !== turn(was)) emit(g, 'beat', { x: f.x, y: f.y, k: .35 + .65 * lost });
    if (!f.dying) return; f.dying = min$5(1, f.dying + dt / data.HEART.die); g.world.lane.life = lifeOf(f); const u = f.dying;
    if ((f.next -= dt) <= 0) { const n = ++f.n; f.next = data.HEART.every[0] + (data.HEART.every[1] - data.HEART.every[0]) * u ** .5; let x = f.x, y = f.y; for (let i = 0; i < 9; i++) { x = f.x + (luck(n * 9 + i) - .5) * f.wide; y = f.y + (luck(n * 9 + i + 500) - .5) * f.high; if (on$1(g, x, y)) break; } emit(g, 'boom', { x, y, r: (data.HEART.size[0] + (data.HEART.size[1] - data.HEART.size[0]) * u * u) * (.8 + .4 * luck(n + 9)), kind: 'wreck' }); }
    if (u < 1) return; f.gone = true; g.kills++; g.world.lane.life = 0; g.world.lane.line[1] = g.world.lane.heart.under; g.lane.rays.length = g.lane.queue.length = 0; g.lane.charge = 0; wake$3(g); g.shots.length = 0; const w = f.wide * .3, h = f.high * .2;
    emit(g, 'boom', { x: f.x, y: f.y, r: 46, kind: 'wreck' }); emit(g, 'perish', { x: f.x, y: f.y, kind: 'heart', at: [[f.x, f.y, w, h], [f.x - w * .8, f.y + h, w, h], [f.x + w * .8, f.y + h, w, h], [f.x, f.y + h * 1.6, w * 1.6, h * .6]] });
    if (g.tale) return; const t = data.THEMES.find(t => t.id === data.HEART.to); // at a height where the ones in front leave the way clear
    g.portals.push({ to: data.STAGE.slipstream, theme: t.id, name: t.name, look: data.STAGE[t.place], inside: true, x: f.x, y: g.portals.length > 1 ? CY + 15 : f.y, leg: g.here, t: 0 }); emit(g, 'rift', { x: f.x, y: f.y });
  }

  // More ways of flying and of firing for the common enemies of the side stages, as the author asked: they go like a snake, in a zigzag or by fits, go past the ship and fire from behind, flutter round it, throw themselves at it and leave mines behind.
  // Which of them comes each time, in MIX (data/lane.js); how each shot goes, in rules/shots.js.
  const { sin: sin$5, cos: cos$3, abs: abs$4, hypot: hypot$5, PI: PI$3 } = Math, seen$2 = (g, f) => f.x < right(g) - 10 && f.x > left(g) + 6;
  // Between the ceiling and the floor, whatever its way is: it goes round what stands there, and never through it.
  function aloft(g, f, dt, r = data.FOES[f.kind].r + 10) {
    const w = g.world, a = Math.max(ground$1(w, f.x, -1), ground$1(w, f.x - 26, -1)) + r, b = Math.min(ground$1(w, f.x, 1), ground$1(w, f.x - 26, 1)) - r; if (a > b) return; const y = clamp(f.y, a, b), most = 260 * dt; f.y += clamp(y - f.y, -most, most);
  }
  // ── What they fire ── `a`: towards where. Each one says how long until the next.
  const GUN = {
    one: (g, f, x, a) => fire$1(g, x, f.y, a), triple: (g, f, x, a) => { for (const q of [-0.26, 0, .26]) fire$1(g, x, f.y, a + q); }, burst: (g, f) => { f.left = 3; f.beat = 0; },
    ring: (g, f) => { for (let i = 0; i < 8; i++) fire$1(g, f.x, f.y, f.seed + i * PI$3 / 4, 120); },
    ...Object.fromEntries(['seek', 'zig', 'wait', 'split'].map(way => [way, (g, f, x, a) => ways(g, fire$1(g, x, f.y, way === 'wait' ? a + (f.n = -(f.n || 1)) * .5 : a, data.SHOT[way].v, data.SHOT[way].r), way)])),
  };
  function gun(g, f, dt, s) {
    const x = f.x + (g.player.x > f.x ? 12 : -12); if (f.left > 0) { if ((f.beat -= dt) <= 0) { f.beat = .13; f.left--; fire$1(g, x, f.y, to$1(g, f), 190); } return; }
    if (!s?.fire || (f.wait -= dt) > 0 || !seen$2(g, f)) return; f.wait = s.fire; GUN[s.gun || 'one'](g, f, x, to$1(g, f));
  }
  const NEW = {
    // One after another along the same curve, that is still while they go through it.
    snake(g, f, dt, s) { f.x -= s.v * dt; const u = (right(g) - f.x) / 58; f.y = f.y0 + sin$5(u) * 64 + sin$5(u * .43 + 1) * 30; aloft(g, f, 9); gun(g, f, dt, s); },
    zag(g, f, dt, s) { f.x -= s.v * dt; const u = (right(g) - f.x) / 150 + .5, k = abs$4((u % 2 + 2) % 2 - 1) * 2 - 1; f.y = f.y0 + k * 88; aloft(g, f, 9); gun(g, f, dt, s); },
    // By fits: almost still, and all at once forward.
    fits(g, f, dt, s) { const u = (f.t + f.i * .09) % 1.35; f.x -= s.v * (u < .75 ? .22 : 2.35) * dt; f.y += sin$5(f.t * 2 + f.i) * 22 * dt; aloft(g, f, dt); gun(g, f, dt, s); },
    // Past the ship at full speed; behind it, some shots, and away.
    rush(g, f, dt, s) {
      const p = g.player, back = Math.max(left(g) + 44, p.x - 185 - f.i * 26); if (f.s == null) { f.s = 0; if (abs$4(f.y - p.y) < 62) f.y = p.y + (f.i % 2 ? 1 : -1) * 74; }
      if (f.s === 0) { f.x -= s.v * dt; if (abs$4(f.y - p.y) < 34 && f.x > p.x) f.y += (f.y < p.y ? -1 : 1) * 150 * dt; aloft(g, f, dt); if (f.x <= back) { f.s = 1; f.dir = 1; f.shots = 3; f.wait = .45 + f.i * .22; } return; }
      if (f.s === 1) { f.dir = 1; f.x += clamp(back - f.x, -90 * dt, 90 * dt); f.y += clamp(p.y + (f.i - 1) * 40 - f.y, -58 * dt, 58 * dt); aloft(g, f, dt); if ((f.wait -= dt) <= 0) { f.wait = s.fire; if (f.shots-- > 0) fire$1(g, f.x + 14, f.y, to$1(g, f), 175); else f.s = 2; } return; }
      f.x += s.v * .8 * dt; f.y += (f.i % 2 ? -1 : 1) * 95 * dt; aloft(g, f, dt); if (f.x > right(g) + 50) f.gone = true;
    },
    // Round the ship, nearer and further, never still, and it leaves when it has had enough.
    flutter(g, f, dt, s) {
      const p = g.player; if (f.t > 9.5) { f.x -= s.v * dt; f.y += sin$5(f.t * 5) * 60 * dt; aloft(g, f, dt); return; } const way = f.seed > PI$3 ? 1 : -1, a = way * f.t * 1.5 + f.i * 2.1 + sin$5(f.t * 1.9 + f.seed) * .7, d = 128 + sin$5(f.t * 2.7 + f.seed * 2) * 34;
      const dx = p.x + cos$3(a) * d * 1.25 - f.x, dy = p.y + sin$5(a) * d * .85 + sin$5(f.t * 9 + f.seed) * 9 - f.y, l = hypot$5(dx, dy) || 1, v = Math.min(s.v, l * 4.5); f.x += dx / l * v * dt; f.y += dy / l * v * dt; f.dir = p.x < f.x ? -1 : 1; aloft(g, f, dt); if (f.x < right(g) - 40) gun(g, f, dt, s);
    },
    // It takes its place, trembles while its eye is on the ship, and throws itself at it. What it meets on its way ends it.
    ram(g, f, dt, s) {
      const p = g.player, x = g.lane.x + g.view.w * (.42 + .1 * (f.i % 2)); if (f.dash) { f.x += cos$3(f.a) * s.v * dt; f.y += sin$5(f.a) * s.v * dt; if (solidAt(g.world, f.x + cos$3(f.a) * 8, f.y + sin$5(f.a) * 8)) wound(g, f, 1e9, f); return; }
      if (f.x > x) f.x -= 250 * dt; else if ((f.wait2 = (f.wait2 ?? .25 + f.i * .42) - dt) <= 0) { if (!f.mark) { f.mark = .62; f.a = to$1(g, f); emit(g, 'warn'); } f.mark -= dt; if (f.mark > .16) f.a = to$1(g, f); f.x -= cos$3(f.a) * 40 * dt; if (f.mark <= 0) { f.mark = 0; f.dash = true; f.dir = cos$3(f.a) < 0 ? -1 : 1; } }
      if (!f.dash) { f.y += clamp(p.y + (f.i - 1.5) * 54 - f.y, -46 * dt, 46 * dt); aloft(g, f, dt); }
    },
    // Along the ceiling or the floor, leaving mines.
    lay(g, f, dt, s) { f.x -= s.v * dt; f.y = f.y0 + sin$5(f.t * 1.7) * 26; aloft(g, f, 9); if ((f.wait -= dt) > 0 || !seen$2(g, f)) return; f.wait = s.fire; const all = g.foes.filter(o => o.role === 'mine' && !o.gone); if (all.length < data.SHOT.mine.most) add(g, 'mine', f.x + 10, f.y, { y0: f.y }); },
    // It stays where it was left. When the ship is near it blinks and bursts; broken before, it does nothing.
    mine(g, f, dt) { const M = data.SHOT.mine, p = g.player; f.y = f.y0 + sin$5(f.t * 2.1 + f.seed) * 5; if (f.mark > 0) { if ((f.mark -= dt) > 0) return; f.gone = true; emit(g, 'boom', { x: f.x, y: f.y, r: 13, kind: f.kind }); for (let i = 0; i < M.n; i++) fire$1(g, f.x, f.y, f.seed + i * 2 * PI$3 / M.n, M.v, M.r); } else if (hypot$5(p.x - f.x, p.y - f.y) < M.near) { f.mark = M.blink; emit(g, 'warn'); } },
  };
  // Who comes in the place of each one: the nth time that a role comes in a stage, the nth of its row, and each stage begins at another point of it. So every stage has its own script, and always the same one.
  function whom$1(g, who) { const row = data.MIX[who]; if (!row) return who; const n = g.lane.turns ||= {}, i = n[who] = (n[who] ?? -1) + 1; return row[(i + Math.max(0, data.THEMES.findIndex(t => t.art === g.lane.theme.art))) % row.length]; }
  const crew$1 = (who, n) => Math.max(1, Math.round(n * (data.FLIERS[who].part || 1)));

  // What the ship fires in the Slipstream when it lets go of a charge: the parts of each one are in data/lane-shots.js.
  const chargedOf = g => data.CHARGED[g.ship];
  const CY$1 = MID * TILE, HALF$2 = data.LANE.half * TILE, mix = ([a, b], c) => a + (b - a) * c * c;
  // Lets go of a charge of `c`, from LANE.wave.least to 1. The gun on board says how strong it is.
  function release(g, c) {
    const L = g.lane, p = g.player, n = lv$1(g, L.gun), dmg = mix(data.LANE.wave.dmg, c) * at$2(data.LANE.wave.force, n) * worth(g).damage, size = at$2(data.LANE.wave.size, n); emit(g, 'rail');
    for (const k of chargedOf(g).parts) {
      if (k.heal) mend(g, stats(g).hull * k.heal * c); if (k.safe) p.inv = Math.max(p.inv, k.safe * c); if (k.mend && !L.guard) L.back = Math.max(0, L.back - k.mend * c); if (k.clear && c > .9) for (const b of g.bullets) b.gone = true;
      if (k.beam) { L.rays.push({ ...k, n: k.n || 1, t: 0, life: k.beam * (.4 + .6 * c), beat: 0, w: k.w * size, hit: dmg * k.dmg * BEAT / k.beam }); continue; } if (!k.n) continue;
      const many = k.n < 3 ? k.n : Math.max(2, Math.round(k.n * (.4 + .6 * c))); for (let i = 0; i < many; i++) L.queue.push({ wait: i * (k.beat || 0), k, i, n: many, c, size, dmg: dmg * k.dmg });
    }
  }
  const BEAT = .06, push = (g, k, o) => g.shots.push({ id: 'lane', kind: 'charge', wide: true, pierce: k.pierce ?? 99, k, look: k.look, tone: k.tone, life: k.life || 9, t: 0, full: 1, ...o });
  function send(g, { k, i, n, c, size, dmg }) {
    const p = g.player, mid = i - (n - 1) / 2, u = n > 1 ? mid / (n - 1) : 0, r = k.r * (.45 + .55 * c) * size, W = g.view.w; let x = p.x + 26, y = p.y, a = (k.tilt || 0) + (k.fan || 0) * u;
    if (k.ring) a = i / n * 6.2832; if (k.scatter) a += (g.rng() - .5) * .3; if (k.rows) y += mid * k.rows; if (k.wedge) { x -= Math.abs(mid) * k.wedge; y += mid * k.wedge; }
    if (k.from) { const top = k.from === 'roof' || k.from === 'sides' && i % 2; x = p.x + 60 + (i + .5) / n * W * 1.1; y = CY$1 + (top ? -1 : 1) * HALF$2 * .72; a = (top ? 1 : -1) * 1.35 + (k.scatter ? (g.rng() - .5) * .5 : 0); }
    push(g, k, { x, y, y0: p.y, vx: Math.cos(a) * k.v, vy: Math.sin(a) * k.v, r, dmg, side: i % 2 ? -1 : 1 });
  }
  // How each one moves. False once it is over.
  function guide$1(g, q, dt) {
    const k = q.k; q.t += dt; if (k.grow) q.r += k.grow * dt; if (q.echo) return q.t < q.life; /* a crystal has sent it back: from then on, straight */ if (k.back) q.vx -= k.back * dt; if (k.rush) q.vx = Math.min(1100, q.vx + k.rush * dt); if (k.slow) { const f = Math.exp(-k.slow * dt); q.vx *= f; q.vy *= f; }
    if (k.sway) q.vy = Math.cos(q.t * 6.5) * k.sway * q.side; if (k.meet) q.y += (q.y0 - q.y) * Math.min(1, dt * 3.2); if (k.again && (q.beat = (q.beat ?? k.again) - dt) <= 0) { q.beat = k.again; q.hit?.clear(); }
    if (k.home) { const f = prey(g, q); if (f) { const v = Math.hypot(q.vx, q.vy), a = turnTo(Math.atan2(q.vy, q.vx), Math.atan2(f.y - q.y, f.x - q.x), k.home * dt); q.vx = Math.cos(a) * v; q.vy = Math.sin(a) * v; } }
    if (k.drag) for (const f of g.foes) { if (f.gone || f === g.lane.boss || f.way === 'mid' || f.still || ['ground', 'hatch', 'aimer', 'piston', 'saw', 'serpent', 'stalk', 'icicle', 'tooth', 'rig'].includes(f.way)) continue; const dx = q.x - f.x, dy = q.y - f.y, d = Math.hypot(dx, dy) || 1; if (d < 200) { f.x += dx / d * k.drag * dt; f.y += dy / d * k.drag * dt; if (f.y0 != null) f.y0 += dy / d * k.drag * dt; } }
    return q.t < q.life;
  }
  const prey = (g, q) => { if (q.prey && !q.prey.gone && !q.hit?.has(q.prey.id)) return q.prey; let best = null, d = 1e9; for (const f of g.foes) { const e = Math.hypot(f.x - q.x, f.y - q.y); if (!f.gone && f.links !== 0 && !q.hit?.has(f.id) && f.x < g.lane.x + g.view.w && e < d) { d = e; best = f; } } return q.prey = best; };
  // What is left of one that ends.
  function burst$1(g, q) { const k = q.k?.pop; if (!k || q.popped) return; q.popped = true; emit(g, 'blast', { x: q.x, y: q.y, r: 34 }); const base = q.dmg / q.k.dmg; for (let i = 0; i < k.n; i++) { const a = k.ring ? i / k.n * 6.2832 : (i / (k.n - 1) - .5) * k.fan; push(g, k, { x: q.x, y: q.y, vx: Math.cos(a) * k.v, vy: Math.sin(a) * k.v, r: k.r * .8, dmg: base * k.dmg, side: 1, life: k.life || .9 }); } }
  // Shots that wait for their turn, and rays that stay lit. The light of a ray hurts with rounds that nobody sees.
  function stepCharged(g, dt) {
    const L = g.lane, p = g.player; for (const o of L.queue) if ((o.wait -= dt) <= 0) { o.sent = true; send(g, o); } if (L.queue.some(o => o.sent)) L.queue = L.queue.filter(o => !o.sent);
    for (const o of L.rays) { o.t += dt; if ((o.beat -= dt) > 0) continue; o.beat += BEAT; for (const y of rowsOf(o)) g.shots.push({ id: 'lane', kind: 'charge', wide: true, look: 'none', k: {}, t: 0, life: 9, x: p.x + 26, y: p.y + y, vx: 1500, vy: 0, r: o.w, dmg: o.hit, pierce: 99 }); } if (L.rays.some(o => o.t > o.life)) L.rays = L.rays.filter(o => o.t <= o.life);
  }
  const rowsOf = o => Array.from({ length: o.n }, (_, i) => (i - (o.n - 1) / 2) * (o.rows || 0) + (o.sweep ? Math.sin(o.t * 9) * o.sweep : 0));
  // The way of one of those rays where there are crystals: a list of points, past each one that it meets.
  const rayWay = (g, y, through) => { const p = g.player, x = p.x + 26; return lightPath(g.world, x, y, 0, through ? g.lane.x + g.view.w - x : reach$1(g, y), through).path; };
  const reach$1 = (g, y, through) => { if (through) return g.lane.x + g.view.w - g.player.x - 26; const p = g.player, end = g.lane.x + g.view.w; let x = p.x + 26; while (x < end && !solidAt(g.world, x, y)) x += 8; return x - p.x - 26; };

  // The Slipstream: the rules of a stage of the old school, where the ship brings its power and what its upgrades are worth.
  // Everything in the air moves with the screen; what stands on the ground stays in the world. Its numbers and its script are in data/lane.js.
  const CY = MID * TILE, HALF$1 = data.LANE.half * TILE;
  const X0 = LANE_X * TILE, KEPT$1 = ['weapons', 'evolved', 'turret', 'options', 'pearls'];
  // Out of the Slipstream, what these obstacles have around: nothing is left behind, and they wake up on the screen (rules/snares.js).
  const left = g => g.lane ? g.lane.x - g.view.w : -1e9, right = g => g.lane ? g.lane.x + g.view.w : g.player.x + g.view.w;
  const height$1 = g => Math.min(HALF$1, g.view.h) - 14;
  const progress = g => clamp((g.lane.x - X0) / TILE / data.LANE.stop, 0, 1);
  // What the hardest of its places adds (data/lane.js, DEEP); 1 in all the others.
  const deep = (g, what) => g.world.lane.theme.deep?.[what] ?? 1;
  function enterLane(g) {
    const p = g.player; g.world.lane.t = 0; g.lane = { x: X0 + g.view.w, t: 0, scroll: data.LANE.scroll, ...STARTS$1(), wait: {}, bag: 0, guard: 0, open: 0, back: 0, charge: 0, held: false, round: 0, queue: [], rays: [], was: p.hull, fire: .3, next: 0, theme: g.world.lane.theme, groups: {}, ids: 0, hard: (g.classic ? 1 : 1 + data.LANE.deeper * depth(g)) * sturdy(g) * deep(g, 'hold'), trail: [], boss: null, done: false, kept: null, downed: 0, lives: data.LANE.lives, fell: 0, down: 0 }; g.lane.guard = worth(g).hits; if (g.classic) Object.assign(g.lane, unpack$1(g));
    p.hull = stats(g).hull; p.kx = p.ky = 0; p.x = g.lane.x - g.view.w * .55; p.y = CY; p.dir = 1; p.vx = p.vy = 0; Object.assign(g, { special: null, decoy: null, pull: 0, dark: 0, past: [], allies: [] }); p.trail.length = 0;
  }
  // What the ship is worth here: damage, pace of fire, speed, the part of each blow that reaches the hull, hits of its shield and seconds until one comes back.
  function worth(g) {
    const s = stats(g), c = data.SHIPS[g.ship], A = data.LANE.aboard; return { damage: Math.min(A.top, s.damage ** A.soft), pace: Math.max(.6, Math.min(1.1, s.cooldown)), speed: clamp(s.speed / SPEED, ...A.pace), bears: Math.max(A.least, Math.min(1, Math.sqrt(c.hull / s.hull)) * (1 - A.plate * Math.max(0, s.armour - 1))),
      hits: clamp(1 + Math.floor((s.charges - 1) / A.cells + 1e-6), 1, A.most) + (g.lane?.arms.barrier || 0), mend: data.LANE.mend * clamp(s.recharge / 14, .3, 1) };
  }
  const lucky = (g, s = stats(g)) => g.rng() < s.crit ? Math.min(3, s.critical) : 1;
  // The whole arsenal goes to sleep, the main weapon too, and comes back when the stage ends in any way: here only what is picked up fires.
  function sleep(g) { const L = g.lane; if (L.kept || L.done) return; L.kept = Object.fromEntries(KEPT$1.map(k => [k, g[k]])); Object.assign(g, { weapons: {}, evolved: {}, turret: null, options: [], pearls: [], shots: [], beams: [], lines: [] }); }
  function wake$3(g) { const L = g.lane; if (!L?.kept) return; Object.assign(g, L.kept, { special: null, decoy: null, allies: [] }); L.kept = null; }

  // ── What the ship fires ────────────────────────────────────────────────────────────────────
  const wingman = (g, i) => { const t = g.lane.trail, q = t[Math.min(t.length - 1, (i + 1) * data.LANE.option.gap)] || [-30, 0]; return { x: g.lane.x + q[0], y: q[1] }; };
  function shoot$1(g, dt, ask) {
    const L = g.lane, p = g.player, mates = () => { for (const o of g.options) volley$1(g, o.x + 10, o.y, data.LANE.option.share); }; g.options = Array.from({ length: lv$1(g, 'option') }, (_, i) => wingman(g, i));
    // Each press is a burst; what is held is a charge.
    const press = ask.nova || ask.fire && !L.held; if (press) { L.round = Math.max(data.LANE.burst, Math.ceil(data.LANE.press / paceOfGun(g))); L.open = data.LANE.aboard.open; } L.open = Math.max(0, L.open - dt); L.held = !!ask.fire; L.fire = Math.max(0, L.fire - dt); const on = L.open > 0 || L.held; if (steady(g, dt, on)) { L.fire = .2; if (on && (L.beside = (L.beside || 0) - dt) <= 0) { L.beside = paceOfGun(g); mates(); } } const open = L.round > 0 && L.fire <= 0;
    if (open) { L.round--; L.fire = paceOfGun(g); volley$1(g, p.x + 24, p.y, 1, true); mates(); emit(g, 'shot'); }
    launch$1(g, dt, L.open > 0 || L.round > 0);
    if (L.held) { const was = L.charge; L.charge = Math.min(1, L.charge + dt / data.LANE.wave.fill * (1 + data.CLASSIC.coil * lv$1(g, 'coil'))); if (was < 1 && L.charge === 1) emit(g, 'charged'); } else if (L.charge > 0) { if (L.charge >= data.LANE.wave.least) release(g, L.charge); L.charge = 0; } stepCharged(g, dt);
  }
  function stepShots(g, dt) {
    const L = g.lane, drift = L.scroll * dt; for (const q of g.shots) {
      if (q.id !== 'lane') continue;
      if (q.way && !guideMissile(g, q, dt)) continue;
      if (q.kind === 'charge' && !guide$1(g, q, dt)) { q.gone = true; burst$1(g, q); continue; } if (q.kind === 'missile') { q.x += q.vx * dt + drift; q.y += q.vy * dt; } else if (sent(g, q, dt, drift) && !q.twice) { q.twice = true; q.dmg *= data.MIRROR.own; } if (stings(g, q) && !q.wide) { q.gone = true; continue; } if (q.x > right(g) + 40 || q.x < left(g) - 40 || Math.abs(q.y - CY) > HALF$1 + 40) { q.gone = true; continue; }
      const wide = q.wide ? q.r : 0; let wall = false; for (let y = -wide; y <= wide; y += TILE / 2) if (solidAt(g.world, q.x, q.y + y)) { chip(g, q.x, q.y + y, q.dmg); if (!y) wall = solidAt(g.world, q.x, q.y); } const glass = wall && g.world.lane.mirrors && inMirror(g.world.lane, q.x, q.y); if (glass && q.kind !== 'missile') wall = false; else if (glass) { shattered(g, q, glass); if (!q.area) emit(g, 'blast', { x: q.x, y: q.y, r: 24, small: true }); }
      if (wall && L.heart && meetsHeart(g, L.heart, q)) wall = false; // the heart is ground that can be hurt
      if (wall && q.k?.bounce) { q.vy *= -1; q.vx *= -0.6; q.x += q.vx * dt * 2; q.y += q.vy * dt * 2; continue; } if (wall) { q.gone = true; if (q.area) explode$1(g, q); burst$1(g, q); emit(g, 'spark', { x: q.x - 4, y: q.y, wall: true }); continue; }
      if (!wide && q.way !== 'ground' && (pressed(g, q.x, q.y) || g.world.claws.length && clawed(g, q.x, q.y) || g.world.magnets.length && magnetic(g, q.x, q.y) || g.world.wheels.length && sawn(g, q.x, q.y) || g.world.jaws.some(o => Math.abs(o.x - q.x) < 120 && pricks(g, o, q.x, q.y)))) { q.gone = true; emit(g, 'block', { x: q.x, y: q.y }); continue; }
      if (wide) for (const b of g.bullets) if (Math.abs(b.x - q.x) < wide + 14 && Math.abs(b.y - q.y) < wide + 8) b.gone = true;
      for (const f of g.foes) if (!f.gone && !q.hit?.has(f.id) && touches(g, f, q)) { if (q.area) { explode$1(g, q); q.gone = true; break; } (q.hit ||= new Set()).add(f.id); const got = wound(g, f, q.dmg, q); emit(g, got ? 'spark' : 'block', { x: q.x, y: q.y }); if (!got && !wide || q.pierce-- <= 0) { q.gone = true; burst$1(g, q); break; } }
    }
  }
  // A block has 2 × 2 tiles and falls whole.
  function chip(g, x, y, dmg) {
    const whole = g.world.tileOf?.get(Math.floor(y / TILE) * MAP_W + Math.floor(x / TILE)); if (whole) { if (!whole.up) return; whole.hp -= dmg; whole.hit = g.lane.t; if (whole.hp > 0) return; for (const n of whole.tiles) { clearTile(g.world, n); g.world.tileOf.delete(n); } topple(g, whole); return; }
    const tx = Math.floor(x / TILE) & -2, ty = Math.floor((y - CY + HALF$1) / TILE / 2) * 2 + MID - data.LANE.half, i = ty * MAP_W + tx, hp = g.world.hp.get(i); if (hp == null) return; if (hp > dmg) { g.world.hp.set(i, hp - dmg); return; } const to = g.world.bales?.get(i), all = to == null ? [i] : [to, to + 2]; for (const n of all) for (const k of [0, 1, MAP_W, MAP_W + 1]) clearTile(g.world, n + k); if (to != null) { for (const n of all) g.world.bales.delete(n); emit(g, 'bale', { x: ((to % MAP_W) + 2) * TILE, y: (Math.floor(to / MAP_W) + 1) * TILE }); return; }
    x = (tx + .5) * TILE + 8; y = (ty + .5) * TILE + 8; emit(g, 'crumble', { x: (Math.floor(x / TILE) + .5) * TILE, y: (Math.floor(y / TILE) + .5) * TILE }); }

  // ── Its enemies ────────────────────────────────────────────────────────────────────────────
  const tough = f => data.FOES[f.kind].r + 3;
  function touches(g, f, q) {
    if (f === g.lane.boss) return LANE_BOSS[f.kind].meets(g, f, q); if (f.role === 'heart') return meetsHeart(g, f, q); if (f.role === 'bubble') return caughtBy(f, q); if (f.role === 'stalk') return !!f.bend && grazes(f, q.x, q.y, q.r, q.r); if (f.role === 'icicle') return !!f.s && touchesIce(f, q.x, q.y, q.r, q.r); if (f.role === 'tooth') return f.s === 'up' && touchesTooth(f, q.x, q.y, q.r, q.r); if (f.mount) return !!meetsRig(f, q.x, q.y, q.r, q.r); if (f.way === 'mid') return meetsMid(f, q.x, q.y, q.r); const d = data.FOES[f.kind], R = tough(f) + q.r; return d.parts ? Math.abs(f.y - q.y) < R && d.parts.some(p => Math.abs(f.x + p * f.dir - q.x) < R) : (f.x - q.x) ** 2 + (f.y - q.y) ** 2 < R * R;
  }
  // A blow of the ship power. What nobody aims, such as a burst or a spark, looks for the open spot of a boss, and does less.
  function struck(g, f, amount, id) {
    const A = data.LANE.aboard, L = g.lane, q = g.blow, dmg = amount * worth(g).damage * lucky(g) * A.power; if (f !== L.boss) { wound(g, f, dmg, q || f); return; }
    if (q) { wound(g, f, dmg, q); return; } const [x, y] = LANE_BOSS[f.kind].spot?.(f) || [f.x, f.y]; wound(g, f, dmg * A.bare, { x, y: id === 'laser' ? g.player.y : y, r: 6 });
  }
  // False when the blow does nothing.
  function wound(g, f, dmg, q) {
    if (f.gone) return false; if (f === g.lane.boss) return !!f.here && LANE_BOSS[f.kind].wound(g, f, dmg, q); if (f.role === 'heart') return hurtHeart(g, f, dmg); if (f.role === 'bubble') return prick(g, f, q); if (f.role === 'stalk') return sever(g, f, q); if (f.role === 'icicle') return hitIce(g, f, dmg, q); if (f.role === 'tooth') return hitTooth(g, f, dmg); if (f.x > right(g) + 6) return false; if (f.mount && q !== f && q.r != null && meetsRig(f, q.x, q.y, q.r, q.r) !== 'head') return false; const spot = data.FLIERS[f.role].spot; if (spot && q !== f && q.r != null && !q.echo && Math.abs(q.y - f.y) > spot + q.r) return false; f.hp -= f.way === 'mid' ? dmg * felt(f, q) : dmg; f.flash = .08; if (f.hp <= 0) fell$1(g, f); return true;
  }
  function fell$1(g, f) {
    if (f.mount) undone(g, f);
    f.gone = true; g.kills++; g.lane.downed++; g.hope = Math.min(HOPE_MAX, g.hope + (f.way === 'mid' ? 22 : data.LANE.aboard.hope) * stats(g).hope); emit(g, 'boom', { x: f.x, y: f.y, r: f.way === 'mid' ? 30 : data.FOES[f.kind].r, kind: f.kind, ...(f.way === 'mid' && { foe: f }) }); downed(g, f); const s = f.squad && g.lane.groups[f.squad]; if (s) { s.down++; if (s.gives && s.down === s.n) squad(g); if (s.down === Math.ceil(s.n * data.LANE.gives) && s.gives || f.red) leave$1(g, f, 'capsule'); else if (g.rng() < .16) leave$1(g, f, 'credit'); }
    if (f.role === 'bee') spill(g, f); if (data.FLIERS[f.role]?.splits) for (const q of [-1, 0, 1]) add(g, data.FLIERS[f.role].splits, f.x, f.y + q * 12, { vy: q * 46 }); if (f.way === 'mid') { leave$1(g, f, 'capsule'); leave$1(g, { x: f.x + 26, y: f.y }, 'capsule'); leave$1(g, { x: f.x - 26, y: f.y }, 'repair'); g.bullets.length = 0; }
  }
  const leave$1 = (g, f, what) => { if (g.classic && what !== 'credit') what = thrifty(g) ? 'credit' : 'capsule'; g.items.push({ x: f.x, y: clamp(f.y, CY - HALF$1 + 60, CY + HALF$1 - 60), kind: what === 'capsule' ? 'power' : what, ...(what === 'capsule' ? nextCapsule(g) : {}), value: 1, t: 0, lane: true }); };
  // Everything holds more the further it comes out.
  const toughness = g => g.classic ? holds(g, progress(g)) : data.LANE.tough[0] + (data.LANE.tough[1] - data.LANE.tough[0]) * progress(g);
  function add(g, role, x, y, more = {}) { const s = data.FLIERS[role], who = s.as || role, kind = s.way === 'mid' ? data.midsOf(g.lane.theme.art)[s.mid] : g.lane.theme.cast[who] || s.kind || who, hp = s.hp * g.lane.hard * toughness(g) * (s.way === 'mid' ? data.LANE.bulk : 1), f = { id: ++g.ids, kind, role, x, y, y0: y, hp, maxHp: hp, t: 0, dir: -1, wait: .8 + g.rng() * (s.fire || 1), flash: 0, seed: g.rng() * 6.28, slow: 0, way: s.way, region: g.here, ...(g.lane.theme.swarm?.[who] ? { breed: g.lane.theme.swarm[who] } : {}), ...more }; g.foes.push(f); return f; }
  const STANDS = ['aimer', 'ground', 'hatch']; // what stands on the floor or hangs from the ceiling
  function enter$1(g, w) {
    const id = ++g.lane.ids, who = whom$1(g, w.who), s = data.FLIERS[who]; let x = X0 + (w.at + .5) * TILE, side = w.y; if (side < 0 && (streetAt(g.world, x) || openAt(g.world, x))) { side = 1; x += OPEN.aside; } // In the open air there is no ceiling to hang from: it stands on the street, and never on another's place. A whole squadron leaves a capsule.
    if (STANDS.includes(s.way) && streetAt(g.world, x)) for (let k = 0; k < 20 && g.foes.some(f => STANDS.includes(f.way) && Math.abs(f.x - x) < OPEN.apart); k++) x += 20;
    const all = w.n > 2 ? Math.ceil(w.n * (g.lane.thin || 1) * (1 + (g.lane.theme.deep?.more || 0))) : w.n, n = crew$1(who, all); g.lane.groups[id] = { n, down: 0, gives: all > 3 };
    for (let i = 0; i < n; i++) { const more = { squad: id, red: w.red && i === n - 1, i }; if (STANDS.includes(s.way)) g.world.guests = g.foes.filter(f => !f.gone && STANDS.includes(f.way)); if (s.way === 'aimer') { place$2(g, who, x, side, more, [40, 220]); continue; } if (s.way === 'ground' || s.way === 'hatch') { const seat = data.FOES[g.lane.theme.cast[w.who] || w.who].seat || 10; const at = seat$2(g.world, x + i * 70, side, 40, 340, seat * 1.6); more.side = side; more.tilt = at.tilt; add(g, who, at.x + Math.sin(at.tilt) * seat, at.y - side * Math.cos(at.tilt) * seat, more); } else { const y = CY + w.y * (HALF$1 - 60) + (s.way === 'drift' ? i * 90 * (w.y > 0 ? -1 : 1) : 0); add(g, who, right(g) + 30 + i * (s.way === 'hold' ? 60 : 34), y, more); } }
  }
  const fire$1 = (g, x, y, a, v = 150, r = 4) => { v *= data.LANE.pace.shot * swift(g) * deep(g, 'haste'); if (g.bullets.length >= 60) return null; const b = { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r, look: 'ember', t: 0, from: g.shooter, big: g.shooter === g.lane.boss?.kind || (data.FOES[g.shooter]?.r || 0) > 15 }; g.bullets.push(b); return b; };
  const to$1 = (g, f) => Math.atan2(g.player.y - f.y, g.player.x - f.x); const seen$1 = (g, f) => f.x < right(g) - 10 && f.x > left(g) + 10;
  const WAYS = {
    bee,
    sine(g, f, dt, s) { f.x -= s.v * dt; f.y = f.y0 + Math.sin(f.t * 2.6) * 62; aloft(g, f, 9); gun(g, f, dt, s); },
    // Comes in along its row, goes round in a half circle and leaves the way it came.
    loop(g, f, dt, s) { const turn = f.y0 > CY ? -1 : 1; if (!f.arc && f.x > g.lane.x - g.view.w * .3) { f.x -= s.v * dt; return; } if ((f.arc ||= .001) < Math.PI) { f.arc += s.v / 70 * dt; f.x -= Math.cos(f.arc) * s.v * dt; f.y += turn * Math.sin(f.arc) * s.v * dt; f.dir = Math.cos(f.arc) > 0 ? -1 : 1; return; } f.dir = 1; f.x += s.v * dt; if (f.x > right(g) + 60) f.gone = true; },
    // Reaches the row of the ship, and then goes straight.
    dive(g, f, dt, s) { const near = f.x < right(g) - 70; if (near && !f.set) { const d = g.player.y - f.y; f.y += clamp(d, -170 * dt, 170 * dt); f.x -= 34 * dt; if (Math.abs(d) < 10 || f.t > 2.2) f.set = true; } else f.x -= s.v * (f.set ? 1.35 : 1) * dt; },
    chase(g, f, dt, s) { f.x -= s.v * dt; if (f.x > g.player.x + 40) f.y += clamp(g.player.y - f.y, -62 * dt, 62 * dt); },
    // Takes its place, fires for a while and leaves.
    hold(g, f, dt, s) { const place = g.lane.x + g.view.w * .52 + f.i * 50; if (f.t > 9) { f.x -= s.v * dt; return; } if (f.x > place) f.x -= s.v * dt; else { f.y += Math.sin(f.t * 1.3 + f.seed) * 34 * dt; aloft(g, f, dt); if (s.gun) gun(g, f, dt, s); else if ((f.wait -= dt) <= 0) { f.wait = s.fire; const n = s.fan || 1; for (let i = 0; i < n; i++) fire$1(g, f.x - 18, f.y, to$1(g, f) + (i - (n - 1) / 2) * .24); } } },
    drift(g, f, dt, s) { f.x -= s.v * dt; f.y += (f.vy || Math.sin(f.seed) * 16) * dt; },
    ground(g, f, dt, s) { f.dir = Math.sign(g.player.x - f.x) || -1; if (s.gun) gun(g, f, dt, s); else if ((f.wait -= dt) <= 0 && seen$1(g, f)) { f.wait = s.fire; fire$1(g, f.x + f.dir * 10, f.y - f.side * 5, to$1(g, f), 135); } },
    hatch(g, f, dt, s) { if (f.x < g.player.x + 60 || !seen$1(g, f) || (f.wait -= dt) > 0) return; f.wait = (f.n = (f.n || 0) + 1) % 4 ? .35 : s.fire * 2.6; const o = add(g, 'blade', f.x, f.y - f.side * 18); o.hp = o.maxHp = 9; },
    // The ships of the middle (midboss.js): one stops the current until it falls or gets tired.
    mid(g, f, dt) { midLane(g, f, dt, (strong, why) => strikeShip(g, strong ? data.LANE.hit.strong : data.LANE.hit.normal, why)); },
  };
  function bringBoss(g) { const L = g.lane, kind = L.theme.boss, more = g.classic ? chief(g) : L.hard, hp = data.FOES[kind].hp * more * data.LANE.boss, f = L.boss = { id: ++g.ids, kind, x: right(g) + 190, y: CY, hp, maxHp: hp, t: 0, dir: -1, wait: 2.6, flash: 0, seed: 0, slow: 0, region: g.here, phase: 1, beat: 0 }; LANE_BOSS[kind].make(f, more * data.LANE.boss); g.foes.push(f); g.bossOf[g.here] = 1; emit(g, 'boss', { kind }); }
  // Without losing a ship: one of the lost ships of the hangar, whichever is still missing. With none left, cores.
  function spoils(g) { const all = Object.keys(data.SHIPS).filter(id => data.SHIPS[id].found != null && !g.found.includes(id)), id = all[Math.floor(g.rng() * all.length)], p = g.player; if (!id) { earn(g, data.CORES.boss, p.x, p.y); return; } g.found = [...g.found, id]; emit(g, 'found', { ship: id, x: p.x, y: p.y }); emit(g, 'unveil', { ship: id, x: p.x, y: p.y }); }
  function finish$1(g, f) {
    const L = g.lane; f.gone = true; g.kills++; for (const o of g.foes) if (!o.gone && o !== f) { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 8, kind: o.kind }); } g.bullets.length = g.lashes.length = 0; fall(g, f); emit(g, 'boom', { x: f.x, y: f.y, r: 28, kind: 'plate' }); L.done = true; if (!bare(g, f)) wake$3(g); g.player.mire = 0; g.shots.length = 0; calm(L);
    g.bossOf[g.here] = 2; emit(g, 'beaten', { kind: f.kind }); mend(g, 1e6); const D = L.theme.deep; earn(g, data.CORES.boss * 1.5 * (D?.cores || 1), f.x, f.y); if (g.classic) cleared(g); else { g.credits += D?.credits || 60; g.pending.push(...D?.prize || ['elite', 'relic']); } if (!L.fell && !g.tale) spoils(g); if (g.tale) return; const all = g.classic ? [wayOn(g)] : choices(g), W = g.world.lane, x = Math.min(L.x + g.view.w * .5, W.heart ? W.x0 + W.heart.at - W.heart.wide / 2 - 62 : 1e9); /* never inside the heart, that is solid */ all.forEach((o, i) => g.portals.push({ ...o, x, y: CY + (all.length > 1 ? i ? 118 : -88 : 0), leg: g.here, t: 0 })); /* the upper one leaves room for its name under the board */ emit(g, 'gate', { region: g.here, kind: g.route[g.here] });
  }

  // ── The ship ───────────────────────────────────────────────────────────────────────────────
  // The shield takes one blow, whatever it is, and is gone until it comes back. Then each blow takes its part of the hull, and with no hull left that ship is lost: the next one comes with half of its pieces.
  function strikeShip(g, share, why) {
    const p = g.player, L = g.lane; if (p.inv > 0 || L.down > 0 || L.done && why !== 'scrap') return false; const W = worth(g); if (L.guard > 0) { if (L.guard-- >= W.hits) L.back = W.mend; p.inv = data.LANE.pause; emit(g, 'shield', { x: p.x, y: p.y, out: !L.guard }); return true; }
    if (g.classic) share = 1; else if (share < 1) share *= W.bears * rough(g);
    p.hull -= stats(g).hull * share; if (g.safe && p.hull <= .5) p.hull = stats(g).hull; if (p.hull > .5) { p.inv = data.LANE.pause; emit(g, 'hull', { x: p.x, y: p.y, why, amount: stats(g).hull * share }); return true; }
    p.hull = 0; L.lives--; L.fell++; lose$1(g); broken$1(g); L.charge = 0; L.round = 0; L.queue.length = L.rays.length = 0; L.down = data.LANE.down; calm(L); p.inv = data.LANE.down + data.LANE.safe; p.vx = p.vy = 0; for (const b of g.bullets) b.gone = true;
    emit(g, 'boom', { x: p.x, y: p.y, r: 24, kind: 'player' }); emit(g, 'hull', { x: p.x, y: p.y, why, amount: 0 }); emit(g, 'life', { left: L.lives }); return true;
  }
  // Against the ground, a rock, a wall or what stands on them, as the author asked: the whole shield is gone, or the ship is lost if it has none. It is thrown back, so that it can leave.
  function smash(g, why = 'wall') { const p = g.player, L = g.lane; if (p.inv > 0 || L.down > 0 || L.done) return false; if (L.guard > 0) { if (L.guard >= worth(g).hits) L.back = worth(g).mend; L.guard = 1; } return strikeShip(g, 1, why); }
  function scrape(g, back, side) { const p = g.player; if (!smash(g)) return; crashed(g); if (g.lane.down > 0) return; p.kx = -back * data.WALL.back; p.ky = -side * data.WALL.side; emit(g, 'crash', { x: p.x + back * 18, y: p.y + side * 8, soft: true }); }
  // Between two ships. The next one comes in from the left, by the nearest free row; with none left, the stream lets the run go.
  function reborn(g, dt) {
    const L = g.lane, p = g.player; p.x = left(g) + 60; if ((L.down -= dt) > 0) return; L.down = 0;
    if (L.lives <= 0 && (g.classic || g.tale)) { wake$3(g); g.state = 'over'; if (g.classic) g.classic.ships = 0; emit(g, 'over'); return; }
    if (L.lives <= 0) { wake$3(g); L.done = L.lost = true; p.inv = 2; p.hull = Math.max(1, Math.min(L.was, stats(g).hull * data.LANE.thrown)); g.bossOf[g.here] = 2; emit(g, 'thrown'); cross(g, choices(g)[0]); return; }
    p.hull = stats(g).hull; if (g.classic) { L.guard = Math.max(1, L.guard); L.back ||= worth(g).mend; } for (let d = 0; d < HALF$1 * 2; d += 4) { const at = [CY - d, CY + d].find(q => Math.abs(q - CY) < HALF$1 && !boxHits(g.world, p.x, q, 22, 12)); if (at != null) { p.y = at; break; } } p.inv = data.LANE.safe; L.trail.length = 0;
  }
  // What the ship runs into breaks, if it is one of those that shots break.
  function plough(g, x, y) { let n = 0; for (const u of [-12, 0, 12]) for (const v of [-8, 0, 8]) if (g.world.tiles[Math.floor((y + v) / TILE) * MAP_W + Math.floor((x + u) / TILE)] === CRACKED) { chip(g, x + u, y + v, 1e9); n++; } return n; }
  function fly$1(g, ask, dt) {
    const L = g.lane, p = g.player, W = worth(g); let x = ask.x || 0, y = ask.y || 0; const len = Math.hypot(x, y), v = (data.LANE.speed + data.LANE.faster * lv$1(g, 'speed')) * W.speed * ((p.mire = Math.max(0, (p.mire || 0) - dt)) > 0 ? data.QUEEN.honey.slow : 1) * drag$1(L), k = 1 - Math.exp(-18 * dt); if (len > 1) { x /= len; y /= len; } p.dir = 1; p.turn = 0; const held = L.caught ? dragged(g, x, y, dt) : null, z = held ? v * held.slow : v; p.vx += (x * z - p.vx) * k; p.vy += (y * z - p.vy) * k; const fade = Math.exp(-7 * dt); p.kx *= fade; p.ky *= fade; p.inv = Math.max(0, p.inv - dt); L.ward = Math.max(0, (L.ward || 0) - dt);
    // What hangs and sways came upon the ship: it is pushed aside, and it is a crash as well.
    if (g.world.lane.hung && boxHits(g.world, p.x, p.y, 17, 6)) { const by = [3, -3, 6, -6, 10, -10, 15, -15, 21, -21, 28, -28].find(d => !boxHits(g.world, p.x + d, p.y, 17, 6)); if (by != null) { p.x += by; scrape(g, -Math.sign(by), 0); } }
    // The ground has slopes: a graze pushes the ship aside, and it is a crash, like a wall in front.
    const dx = (p.vx + p.kx + L.scroll + (L.wind || 0) * data.LANE.pace.wind + (held?.x || 0)) * dt, dy = p.vy + p.ky + (held?.y || 0), hit = slide(g.world, p, dx, dy * dt, 17, 6); if (hit & 1 && dx > 0) { const by = [2, -2, 4, -4, 6, -6, 9, -9, 12, -12].find(d => !boxHits(g.world, p.x + dx, p.y + d, 17, 6)); if (by != null) { p.x += dx; p.y += by; scrape(g, 0, -Math.sign(by)); } else if (plough(g, p.x + 20, p.y)) smash(g); else scrape(g, 1, 0); } if (hit & 2) scrape(g, 0, Math.sign(dy) || 1); p.x = Math.min(p.x, right(g) - 40); p.y = clamp(p.y, CY - height$1(g), CY + height$1(g));
    // Caught between a wall and the edge of the screen: it goes to the nearest free place.
    if (p.x < left(g) + 34) { p.x = left(g) + 34; if (boxHits(g.world, p.x, p.y, 17, 6)) { plough(g, p.x, p.y); smash(g); for (let d = 0; d < HALF$1 * 2; d += 4) { const at = [p.y - d, p.y + d].find(q => Math.abs(q - CY) < HALF$1 && !boxHits(g.world, p.x, q, 19, 8)); if (at != null) { p.y = at; p.inv = Math.max(p.inv, 1.2); break; } } } }
    if (Math.hypot(p.vx, p.vy) > 20 || !L.trail.length) { L.trail.unshift([p.x - L.x, p.y]); L.trail.length = Math.min(L.trail.length, (data.LANE.option.most + 1) * data.LANE.option.gap + 2); }
    if (L.guard < W.hits && engaged(L) && (L.back -= dt) <= 0) { L.guard++; L.back = W.mend; emit(g, 'recharge'); }
    const s = stats(g); if (s.regen && !(L.down > 0)) mend(g, Math.min(data.LANE.aboard.mend, s.regen) * dt); p.trail.unshift([p.x, p.y]); if (p.trail.length > 90) p.trail.length = 90;
  }
  // Over the avenue nothing that flies goes into the ground: it follows it.
  const OPEN = { aside: 96, over: 8, apart: 100 }, over$1 = (g, o, r) => { const y = streetAt(g.world, o.x); if (y && o.y > y - r) o.y = y - r; };
  function stepLane(g, ask, dt) {
    const L = g.lane, p = g.player; if (g.pending.length) { openShop(g); return g; } sleep(g); const pace = tempo((data.LANE.speed + data.LANE.faster * lv$1(g, 'speed')) * worth(g).speed, data.FAIR.lane), beat = g.tempo = L.boss && !L.done ? pace : 1; L.t += dt * pace; g.world.lane.t = L.heart ? g.world.lane.t + dt * pace * (g.world.lane.life ?? 1) : L.t; g.away += dt; g.doom += dt; // What stands on the way always goes at the pace of the ship; who flies, only while there is a boss. The clocks of the run wait.
    if (L.down > 0) { reborn(g, dt); if (g.lane !== L || g.state === 'over') return g; }
    if (L.done) { const on = engaged(L), up = !(L.down > 0); if (on && up && ask.power) usePower(g); if (up) fly$1(g, ask, dt); else if (g.special) g.special = g.decoy = null; if (on) { if (up) { shoot$1(g, dt, ask); stepAboard(g, dt, L.open > 0 || L.round > 0); } stepShots(g, dt); stepHeart(g, dt); } stepScraps(g, dt, on); if (g.lane !== L) return g; if (g.classic) gather(g, dt); stepPortals(g, dt); tidy(g); return g; } // with the heart of the beast in front the ship can still fire
    const mid = g.foes.some(f => f.way === 'mid' && !f.mid?.leaves), stop = X0 + data.LANE.stop * TILE, goal = L.x >= stop || L.pause ? 0 : mid ? data.LANE.scroll * data.LANE.mid.slow : data.LANE.scroll; L.scroll += (goal - L.scroll) * Math.min(1, dt * 2.4); if (L.x >= stop) L.scroll = 0; L.x += L.scroll * dt;
    for (const [i, x] of g.world.growths.entries()) if (x + 190 < right(g)) { g.world.growths.splice(i, 1); g.items.push({ x: x + 190, y: (ground$1(g.world, x + 190, -1) + ground$1(g.world, x + 190, 1)) / 2, ...(g.classic ? { kind: 'power', ...nextCapsule(g) } : { kind: 'repair' }), value: 1, t: 0, lane: true }); break; }
    while (L.next < data.SCRIPT.length && X0 + data.SCRIPT[L.next].at * TILE < right(g) + 30) { const w = data.SCRIPT[L.next++]; if (!g.still) enter$1(g, w); } if (L.x >= stop && !L.boss) bringBoss(g);
    if (!(L.down > 0)) { const own = dt * slowed(L); if (ask.power && !L.stasis) usePower(g); fly$1(g, ask, dt); shoot$1(g, own, ask); stepAboard(g, own, L.open > 0 || L.round > 0); } else if (g.special) g.special = g.decoy = null; stepShots(g, dt); const hush = frozen(g) ? 0 : 1;
    for (const f of [...g.foes]) { if (f.gone || f.role === 'heart') continue; const s = data.FLIERS[f.role], still = f.way === 'ground' || f.way === 'hatch' || s?.still; const slow = dt * (MACHINE[f.way] || f.way === 'mid' ? f.pace = pace : beat) * (f === L.boss ? data.LANE.pace.boss : f.way === 'mid' ? data.MID.pace * deep(g, 'haste') : WAYS[f.way] || NEW[f.way] ? data.LANE.pace.fly * deep(g, 'haste') : 1) * (f === L.boss ? hush || .4 : f.frozen > 0 || f.snag > 0 ? 0 : hush * (f.slow > 0 ? .5 : 1)); f.slow -= dt; f.frozen -= dt; f.snag -= dt; f.pearl = (f.pearl || 0) - dt; f.t += slow; f.flash -= dt; g.shooter = f.kind; if (!still) f.x += L.scroll * dt; if (f === L.boss) LANE_BOSS[f.kind].think(g, f, slow); else (WAYS[f.way] || NEW[f.way] || MACHINE[f.way].think)(g, f, slow, s); if (f.gone) continue; if (!still && f !== L.boss && !MACHINE[f.way] && f.way !== 'mid') over$1(g, f, data.FOES[f.kind].r + OPEN.over); if (f !== L.boss && MACHINE[f.way]) { if (f.x < left(g) - 260) f.gone = true; else if (MACHINE[f.way].bumps(f, p)) { if (f.role === 'tooth' || f.role === 'icicle') smash(g, f.kind); else strikeShip(g, data.LANE.hit.normal, f.kind); } } else if (f === L.boss) { const come = settling(g, f, dt, L.x), met = LANE_BOSS[f.kind].bumps(f, p); if (met && come) { const x = p.x - data.ARRIVE.push * dt; if (ground$1(g.world, x, -1) + 9 < p.y && ground$1(g.world, x, 1) - 9 > p.y) p.x = x; } else if (met) strikeShip(g, data.LANE.hit.strong, f.kind); } else if (f.way !== 'mid' && (f.x < left(g) - 70 || Math.abs(f.y - CY) > HALF$1 + 60)) f.gone = true; else if (f.way !== 'mid' && touchesShip(f, p) && strikeShip(g, s.hp < 40 ? data.LANE.hit.minor : data.LANE.hit.normal, f.kind)) wound(g, f, 60, { x: f.x, y: f.y, r: 0 }); else if (f.way === 'mid' && meetsMid(f, p.x, p.y, 7)) strikeShip(g, data.LANE.hit.strong, f.kind); }
    intercept(g); for (const b of g.bullets) { if (b.gone) continue; b.t += dt; if (b.way) steer(g, b, p, dt * beat * hush); sent(g, b, dt, L.scroll * dt, beat * hush); if (b.x < left(g) - 20 || b.x > right(g) + 60 || solidAt(g.world, b.x, b.y) && !(g.world.lane.mirrors && inMirror(g.world.lane, b.x, b.y))) fizzle(g, b); else if (strays(g, b)) b.gone = true; else if (Math.abs(b.x - p.x) < b.r + 8 && Math.abs(b.y - p.y) < b.r + 3 && strikeShip(g, b.big ? data.LANE.hit.normal : data.LANE.hit.minor, 'bullet:' + (b.from || ''))) b.gone = true; }
    for (const l of g.lashes) { l.t += dt * beat; if (l.tied) { l.x = l.by.x - (l.by.tip || 60); l.y = l.by.y + (l.off || 0); } else l.x += L.scroll * dt; if (l.by?.gone) { l.gone = true; continue; } if (!l.hit && l.t > l.warn) { l.hit = true; emit(g, 'lash'); } if (l.t > l.warn && p.x < l.x && Math.abs(p.y - l.y) < l.h + 4 && strikeShip(g, data.LANE.hit.strong, 'lash')) p.inv = Math.max(p.inv, 1.8); if (l.t > l.life) l.gone = true; }
    for (const t of g.world.traps) if (Math.abs(p.x - t.x) < 15 && p.y > t.y0 - 4 && p.y < t.y1 + 4 && trapState(g, t)[0] === 2) strikeShip(g, data.LANE.hit.strong, 'trap');
    for (const v of g.world.tongues) if (Math.abs(v.x - p.x) < v.span + 40 && tongue(g, v)?.path.some(([x, y]) => (x - p.x) ** 2 + ((y - p.y) * 1.3) ** 2 < (data.TONGUE.r + 8) ** 2)) strikeShip(g, data.LANE.hit.normal, 'flare');
    for (const o of g.world.jaws) if (Math.abs(o.x - p.x) < 140 && pricks(g, o, p.x, p.y, 13, 5)) smash(g, 'jaws'); stepThings(g, dt, pace); if (g.world.trains.length) stepTrains(g, dt * pace); stepDrops(g, dt); if (L.theme.sea) stepSea(g, dt); if (g.world.jaws.some(o => o.from != null && L.t - o.from > 2.6)) g.world.jaws = g.world.jaws.filter(o => o.from == null || L.t - o.from < 2.6);
    gather(g, dt); if (g.state !== 'play') wake$3(g); tidy(g); return g;
  }
  // What is there to pick up.
  function gather(g, dt) {
    const L = g.lane, p = g.player; if (L.down > 0) return; for (const o of g.items) { o.t += dt; if (!o.lane) continue; if (!o.still) { if (o.what) roam(g, o, dt); else o.x += (L.scroll * .72 - 6) * dt; over$1(g, o, 16); } const d = Math.hypot(p.x - o.x, p.y - o.y); if (o.what && d > 80) o.clock = (o.clock || 0) + dt; if (d < 70 && !(o.what && swaps(g, inside$3(o)))) { o.x += (p.x - o.x) / d * 150 * dt; o.y += (p.y - o.y) / d * 150 * dt; } if (d < 24) { o.gone = true; const had = [p.hull, L.charge]; if (o.kind === 'power') take(g, o); else if (o.kind === 'credit') { if (g.classic) gain(g, data.CLASSIC.points.credit, true); else { g.credits += 2; did(g, 'credits', 2); } } else if (o.kind === 'core') { L.charge = 1; mend(g, stats(g).hull * .12); } else mend(g, stats(g).hull * .25); emit(g, 'item', { kind: o.kind, x: o.x, y: o.y, lane: true, idle: (o.kind === 'core' || o.kind === 'repair') && p.hull <= had[0] && L.charge <= had[1] }); } else if (o.x < left(g) - 30) o.gone = true; }
  }
  const touchesShip = (f, p) => Math.abs(f.y - p.y) < data.FOES[f.kind].r + 3 && Math.abs(f.x - p.x) < data.FOES[f.kind].r + 11;
  function tidy(g) { for (const key of ['foes', 'shots', 'bullets', 'items', 'lashes', 'lines', 'beams']) if (g[key].some(o => o.gone)) g[key] = g[key].filter(o => !o.gone); }
  // A tongue of fire, now: null when there is nothing, `warn` from 0 to 1 while it only glows, and then the part of the arch that burns.
  const arch = (v, k) => { const a = Math.PI * k; return [v.x - v.dir * Math.cos(a) * v.span / 2, v.y - v.side * Math.sin(a) * v.high]; };
  function tongue(g, v) {
    const T = data.TONGUE, whole = T.warn + T.grow + T.hold + T.leave; let t = v.from != null ? g.lane.t - v.from : (g.lane.t + v.phase * T.period) % T.period - (T.period - whole); if (t < 0 || t > whole) return null; if (t < T.warn) return { warn: t / T.warn, path: [] };
    t -= T.warn; const head = Math.min(1, t / T.grow), tail = Math.max(0, (t - T.grow - T.hold) / T.leave) ** 1.3, n = Math.max(2, Math.ceil((head - tail) * 20)); return { head, tail, path: Array.from({ length: n + 1 }, (_, i) => arch(v, tail + (head - tail) * i / n)) };
  }
  // How far out a tusk is, from 0 to 1, and whether it touches something of this size.
  function biting(g, o) { if (o.from != null) { const t = g.lane.t - o.from; return t < 1 ? .1 * Math.min(1, t * 3) : .1 + .9 * Math.max(0, Math.sin(Math.min(1, (t - 1) / 1.5) * Math.PI)) ** .6; } if (o.still != null) return o.still; const u = .5 - .5 * Math.cos((g.lane.t / data.JAWS.period + o.phase) * 6.2832); return .16 + .84 * u * u * (3 - 2 * u); }
  // A tooth of a boss, as it is now: it trembles before it comes out.
  function fangNow(g, o) { const t = o.from == null ? 9 : g.lane.t - o.from; o.up = biting(g, o); o.s = t < 1 ? 'warn' : 'snap'; o.wind = Math.max(0, Math.min(1, t)) * .8; o.y = tipOf$1(o) + o.side * o.high * o.up * .4; return o; }
  function pricks(g, o, x, y, w = 0, h = 0) {
    if (o.fang) return touchesTooth(fangNow(g, o), x, y, w, h);
    const top = o.y - o.side * o.high * biting(g, o), bits = shapeOf(o.art), hit = (x, y) => { const u = Math.floor(((x - o.x) * o.lean / o.wide + .5) * 48), v = Math.floor((y - top) * o.side / o.high * 48); return u >= 0 && u < 48 && v >= 0 && v < 48 && bits[v * 6 + (u >> 3)] >> (7 - (u & 7)) & 1; };
    return !!(hit(x, y) || w && (hit(x - w, y) || hit(x + w, y) || hit(x, y - h) || hit(x, y + h)));
  }

  // The trials of the author: a run that starts where and how it is asked to, in front of a boss or with the Devourer already here.
  // Nothing of it counts for the records (rules/hangar.js, `trial`). Its screen is screens/developer.js.

  // Every boss once, in the first region that has it; those of the Slipstream, each with its stage.
  const RIVALS = [];
  data.STAGES.forEach((s, stage) => { if (!s.lane) for (const kind of [s.boss || []].flat()) if (!RIVALS.some(r => r.kind === kind)) RIVALS.push({ kind, stage, name: data.FOES[kind].boss, place: s.name }); });
  for (const t of data.THEMES) RIVALS.push({ kind: t.boss, stage: data.STAGE.slipstream, theme: t.id, side: true, name: data.FOES[t.boss].boss, place: t.name });
  RIVALS.push({ kind: 'devourer', stage: data.STAGE.belt, name: 'The Devourer', place: 'It comes at once' }, { kind: '', stage: data.STAGE.belt, name: 'No boss', place: 'The start of a region' });

  // A secret room of each kind, in front of the wall that hides it; that wall shows its cracks, but for the last one.
  for (const [holds, name, more] of [['chest', 'Secret rooms: chests'], ['ship', 'Secret rooms: a ship'], ['portal', 'Secret rooms: a portal'], ['boss', 'Secret rooms: a boss'], ['throat', 'Secret rooms: The Long Throat', { stage: data.STAGE.eater }], ['chest', 'Secret rooms: a wall that looks whole', { kind: 'secret-blind', blind: true }]]) RIVALS.push({ kind: 'secret-' + holds, holds, stage: data.STAGE.belt, name, place: 'In front of the wall', ...more });

  // The ships of the middle (data/midbosses.js), each in its side-scrolling stage or, when the plan says so (`where`), in its region.
  const MIDDLES = Object.values(data.MIDS).map(s => { const t = data.THEMES.find(t => data.midsOf(t.art).includes(s.id)), stage = data.STAGES.findIndex(q => q.elites?.includes(s.id)); return { kind: s.id, mid: s.n, theme: t.id, stage: data.STAGE.slipstream, region: stage, name: s.name, place: t.name }; }), WHERE = ['Side stage', 'Region'];

  // Every stage, from its start: the side-scrolling ones, each with its look, and the regions of the map. `kind` is only its name in a plan.
  const PHASES = [...[...data.THEMES, data.DEEP].map(t => ({ kind: 'lane-' + t.id, phase: true, face: t.boss, stage: data.STAGE.slipstream, theme: t.id, name: t.name, place: data.FOES[t.boss].boss })), ...data.STAGES.flatMap((s, stage) => s.lane ? [] : [{ kind: 'region-' + s.id, phase: true, face: [s.boss || []].flat()[0], stage, name: s.name, place: s.room ? 'Secret region' : 'Region' }])];
  // Where a side-scrolling stage begins, in parts of the way to its boss.
  const STARTS = [['The start', 0], ['A quarter in', .25], ['Halfway', .5], ['Three quarters in', .75]];

  const HUNTS = ['Off', 'Normal', '1 minute left', 'Full: it comes'], WORKS = ['Nothing', 'Yours', 'Everything'], NOTHING = () => ({ weapons: {}, modules: {}, evolved: {}, fused: {}, amps: {}, power: {} });
  const PLAN = () => ({ boss: 'bastion', where: 0, start: 0, ship: 'vanguard', depth: 0, minute: 0, level: 1, dare: 0, work: 1, hunt: 0, safe: 0, gun: 'focus', guns: 1, missile: '', missiles: 1, gear: NOTHING() });

  // Something on board, with everything that it is made of.
  function fit(g, id) {
    const evo = id.startsWith('evo_') && id.slice(4); if (levelOf(g, id) >= data.MAX_LEVEL || (evo || data.FUSIONS[id]) && levelOf(g, id)) return;
    if (evo) { fit(g, evo); fit(g, data.WEAPONS[evo].needs); g.evolved[evo] = 1; spend(g, id); } else if (data.FUSIONS[id]) { data.FUSIONS[id].of.forEach(m => fit(g, m)); g.fused[id] = 1; spend(g, id); } else (data.WEAPONS[id] ? g.weapons : g.modules)[id] = data.MAX_LEVEL;
  }
  function equip(g, gear) {
    for (const k of ['weapons', 'modules']) for (const [id, n] of Object.entries(gear[k])) g[k][id] = Math.max(n, g[k][id] || 0); Object.assign(g.amps, gear.amps); Object.assign(g.power, gear.power);
    const up = (id, n) => { fit(g, id); const was = levelOf(g, id), evo = id.startsWith('evo_'); if (n > was) { (evo ? g.evolved : g.fused)[evo ? id.slice(4) : id] = n; raise(g, id, n - was); } };
    for (const [id, n] of Object.entries(gear.evolved)) up('evo_' + id, n); for (const [id, n] of Object.entries(gear.fused)) up(id, n);
  }
  const works = (plan, perks) => [{}, perks, Object.fromEntries(Object.entries(data.PERKS).map(([id, p]) => [id, p.max]))][plan.work] || {}, rival = plan => { const r = [...RIVALS, ...MIDDLES, ...PHASES].find(r => r.kind === plan.boss) || RIVALS[0]; return r.mid && plan.where ? { ...r, theme: undefined, stage: r.region, place: data.STAGES[r.region].name } : r; }, before$1 = n => Array.from({ length: n }, (_, i) => i ? 1 + (i - 1) % 3 : 0);

  function trial(plan, { seed = 7, perks = {}, found = [] } = {}) {
    const r = rival(plan), lane = data.STAGES[r.stage].lane, g = newGame({ seed, route: [...before$1(plan.depth + (lane ? 1 : 0)), r.stage], theme: r.theme, ship: plan.ship, perks: works(plan, perks), found, dare: plan.dare || 0, known: { devourer: 1, reach: plan.depth + 1 } }), p = g.player;
    g.time = plan.minute * 60; g.head = 0; g.pending = []; g.level = plan.level; g.tier = Math.max(g.tier, data.tierOf(plan.depth + 1)); g.events.length = 0; g.safe = !!plan.safe; g.hope = HOPE_MAX; equip(g, plan.gear); g.threat = threatOf(g);
    const s = stats(g); p.hull = s.hull; p.charges = s.charges; const hunt = r.kind === 'devourer' ? 3 : plan.hunt; g.slain = !hunt; if (hunt) g.doom = [0, Math.max(g.time + data.DEVOURER.warn + 1, data.DEVOURER.at + data.DEVOURER.extra * plan.depth), g.time + data.DEVOURER.warn, g.time][hunt]; if (hunt === 3) g.woken = true;
    if (lane) {
      const L = g.lane, w = g.world, late = data.SCRIPT.findIndex(s => s.at === data.LANE.mid.from[(r.mid + 1) % 2]), x = r.mid ? X0 + data.SCRIPT[late].at * TILE - g.view.w - 60 : r.phase ? L.x + (X0 + data.LANE.stop * TILE - L.x) * (STARTS[plan.start] || STARTS[0])[1] : X0 + data.LANE.stop * TILE, edge = x + g.view.w; if (r.mid) { w.machines = w.machines.filter(m => m.x > edge); w.growths = w.growths.filter(at => at > edge); } else if (!r.phase) w.growths.length = 0; else if (plan.start) { w.machines = w.machines.filter(m => m.x > edge); w.growths = w.growths.filter(at => at > edge); }
      Object.assign(L, { x, ...(r.mid ? { next: late } : r.phase ? { next: plan.start ? data.SCRIPT.findIndex(s => X0 + s.at * TILE > edge) : 0 } : { next: data.SCRIPT.length, scroll: 0 }), guard: worth(g).hits, gun: plan.gun, arms: { [plan.gun]: plan.guns, ...(plan.missile ? { [plan.missile]: plan.missiles } : {}) } }); p.x = L.x - g.view.w * .55; p.y = CY;
    }
    else if (r.mid) near$3(g, r.kind);
    else if (r.holds) buried(g, r);
    else if (r.kind && r.kind !== 'devourer' && !r.phase) { const a = arena(g.here); g.want = r.kind; g.round[g.here] = 1; g.beacons[g.here] = BEACONS; p.x = a.x0 + 72; p.y = MID * TILE; }
    return g;
  }
  // One of them, awake, in the nearest free place in front of the ship.
  function near$3(g, kind) { const p = g.player; for (let r = 260; r > 60; r -= 20) for (let i = 0; i < 24; i++) { const a = (i % 2 ? -1 : 1) * Math.ceil(i / 2) * .26, x = p.x + Math.cos(a) * r, y = p.y + Math.sin(a) * r; if (!boxHits(g.world, x, y, 26, 26)) return spawn(g, kind, x, y); } return spawn(g, kind, p.x, p.y); }
  // Builds the region again until it has that room, and leaves the ship before its wall.
  function buried(g, { holds, blind: whole }) {
    const w = g.world, leg = g.here; for (let i = 0; i < 40; i++) { wipe(w, leg); w.seed = g.seed + i * 101; w.want = holds; buildRegion(w, leg, g.route[leg]); if (w.secrets.some(s => s.region === leg)) break; } w.want = null; g.foes.length = g.items.length = 0; settle(g, leg); arrive(g, leg);
    const s = w.secrets.find(s => s.region === leg && s.holds === holds); w.blind.clear(); if (whole) blind(w, s.rooms[0].plug); const i = s.rooms[0].plug[9]; Object.assign(g.player, { x: (i % MAP_W - 6) * TILE, y: (Math.floor(i / MAP_W) + .5) * TILE }); for (const f of g.foes) if (Math.hypot(f.x - g.player.x, f.y - g.player.y) < 260) f.gone = true;
  }
  const threatOf = g => 1 + Math.floor(clock(g) / data.THREAT);
  // The threat that a plan gives, to show it before starting.
  const threatAt = plan => threatOf({ time: plan.minute * 60, away: 0, head: 0, here: 0, dare: plan.dare || 0, depths: [plan.depth] });
  // The Devourer, now, whatever was left.
  function summon(g) { if (g.beast) return; g.slain = false; g.woken = true; g.doom = g.time; }
  // What a ship of that level could carry: it goes up one by one with the offers of the game, evolving whenever it can.
  function draft(plan, { seed = 7, perks = {} } = {}) {
    const g = newGame({ seed, route: before$1(plan.depth + 1), ship: plan.ship, perks: works(plan, perks), known: { reach: plan.depth + 1 } }), worth = o => o.kind === 'evolution' || o.kind === 'fusion' && !o.from ? 20 : o.kind === 'aid' ? -1 : o.tier * 2 + Math.min(4, (o.from || 0) / 2) + g.rng() * 3;
    for (let i = 1; i < plan.level; i++) { g.pending = ['level']; g.state = 'play'; openShop(g); if (!g.offers) continue; const best = g.offers.map(worth); buy(g, best.indexOf(Math.max(...best))); while (g.chain) buy(g, 0); }
    const own = data.SHIPS[plan.ship].evolved, gear = NOTHING(); for (const k of Object.keys(gear)) gear[k] = { ...g[k] }; if (own && gear.evolved[own] === 1) delete gear.evolved[own]; return gear;
  }

  // The secret rooms of a region, dug in the solid ground over and under its arena. They are planned with the map and stay whole rock until the
  // wall that leads to them is broken: that way nothing gives them away, neither the map, nor the view through the walls, nor an arrow.
  // Each room opens the way to the next one the same way. What is in them is in data/secrets.js.
  // Digs a room for real, with the wall to the next one and what it holds.
  function uncover(g, s, n) {
    const w = g.world, q = s.rooms[n], next = s.rooms[n + 1], X0 = s.region * REGION_W, r = rng(w.seed * 911 + s.region * 37 + s.side * 5 + n), last = !next; q.open = true;
    for (const i of q.tiles) if (w.tiles[i] === SOLID) { w.tiles[i] = EMPTY; w.back[i] = s.gate ? 0 : 1; w.changed.push(i); } if (next) for (const i of next.plug) if (w.tiles[i] === SOLID) { w.tiles[i] = CRACKED; w.back[i] = 1; w.hp.set(i, 45); w.changed.push(i); } w.version++;
    const mid = { x: (X0 + q.x + .5) * TILE, y: (q.y + .5) * TILE }, put = (kind, dx, dy, more) => g.items.push({ kind, x: mid.x + dx * TILE, y: mid.y + dy * TILE, region: s.region, t: 0, still: true, value: 5, ...more }), hoard = m => { for (let i = 0; i < 12; i++) put('credit', Math.cos(i * .5236) * m, Math.sin(i * .5236) * m * .62); };
    furnish(w, s, q, r); emit(g, 'uncover', { x: (q.plug[0] % MAP_W + .5) * TILE, y: q.plug.reduce((t, i) => t + Math.floor(i / MAP_W) + .5, 0) / q.plug.length * TILE });
    if (s.gate) { w.doors.push(s.gate); s.who = pick$1(data.LURKERS.filter(k => !data.STAGES[g.route[s.region]].boss.includes(k)), r); return; }
    if (!last) { hoard(5); put('core', 0, 0, { value: data.SECRET.cores }); return; }
    g.secretTotal++; const ship = Object.keys(data.HIDDEN).filter(id => !g.found.includes(id)), told = g.tale, rooms = told ? [] : data.STAGES.map((t, i) => i).filter(i => data.STAGES[i].room && !data.STAGES[i].tunnel && !g.route.includes(i)), way = (to, more) => g.portals.push({ to, secret: true, hid: true, ...more, ...mid, leg: s.region, t: 0 });
    // In a story a portal would lead out of it. Only one is part of it (rules/tale-seven.js), and only once.
    if (s.holds === 'throat' && told?.chapter === 7 && !told.flags.throat) way(data.STAGE.throat, { chap: 7, zone: 'L' }); else if (s.holds === 'throat' && !told) way(data.STAGE.throat); else if (s.holds === 'ship' && ship.length) put('hulk', 0, 0, { ship: pick$1(ship, r), secret: true }); else if (s.holds === 'portal' && rooms.length && g.route.length < LEGS - 3) way(pick$1(rooms, r));
    else { const list = data.SECRET.prize[s.rooms.length - 1]; list.forEach((kind, i) => put(kind, (i - (list.length - 1) / 2) * 4, 0, i ? {} : { secret: true })); hoard(6); }
  }
  const pick$1 = (list, r) => list[Math.floor(r() * list.length)];
  // Scenery of the region on the floors and the ceilings of the room, only of what the region already has.
  function furnish(w, s, q, r) {
    const kinds = [...new Set((w.decor[s.region] || []).filter(d => d.side).map(d => `${d.side} ${d.kind}`))]; if (!kinds.length) return; const taken = [], X0 = s.region * REGION_W, tile = (x, y) => w.tiles[y * MAP_W + X0 + x], many = s.gate ? 16 : 6;
    for (let i = 0, n = 0; i < 160 && n < many; i++) {
      const [sign, kind] = pick$1(kinds, r).split(' '), side = +sign, [, W, H] = sizeOf(kind) || [0, 9, 9], x = Math.round(q.x + (r() - .5) * (q.w - W - 4)), from = Math.round(q.y); if (tile(x, from) || Math.abs(x + W / 2 - LEFT$1) < 7) continue; let y = from; while (!tile(x, y)) y += side; if (taken.some(t => t.side === side && Math.abs(t.x - x) < (t.W + W) / 2 + 1)) continue;
      let fits = Math.abs(y - from) > H + 1 || s.gate; for (let k = 0; k < W && fits; k++) { fits = tile(x + k, y) === SOLID; for (let j = 1; j <= H && fits; j++) fits = !tile(x + k, y - side * j) || j === 1 && W > 4; } if (!fits) continue;
      n++; taken.push({ side, x, W }); w.decor[s.region].push({ kind, x: (X0 + x + W / 2) * TILE, y: (side > 0 ? y : y + 1) * TILE, side, region: s.region, phase: r() });
    }
  }
  function stepSecrets(g) {
    const w = g.world, p = g.player; for (const s of w.secrets) {
      if (s.region !== g.here) continue; if (s.seen !== w.version) { s.seen = w.version; s.rooms.forEach((q, n) => { if (!q.open && (!n || s.rooms[n - 1].open) && q.plug.some(i => w.tiles[i] === EMPTY)) uncover(g, s, n); }); }
      if (s.who && !s.met && !boss(g)) { const a = arena(s.gate.lair); if (p.x > a.x0 + 60 && p.x < a.x1 && p.y > a.y0 && p.y < a.y1) { s.met = true; awake(g, s.who, a, s.gate.lair); } }
    }
  }

  // Chapter Two, Dead Reckoning: the same scenes by two ways. `S.route` says which: 'belt', the miners, or 'graveyard', the buoy.
  // Three stops: those who sleep, the lamp and the deal. Then the boss, the table and an echo.
  const SLEEPERS = [63, 141], LAMP = [104, 48];
  // `lamp.need`: seconds of the ship's own fire on it, almost in a row, once everybody has said what they think. It is not an enemy: nothing aims at it.
  const WAKING = { reach: 120, time: 17, noise: 1.9 }, BEACON = { reach: 430, near: 330, far: 620, need: 3.2, r: 46 }, HUNTER = 15 * 60, LATER = 150;
  const STILL = ['commerce', 'mercy', 'scrap', 'loco', 'ark', 'bulwark', 'tempest', 'cryos', 'seraph', 'ironbore'];
  // Free water near a place that the ship can reach.
  function clear$2(g, x, y, map, w = 62, h = 30) { for (let i = 0; i < 260; i++) { const a = i * 2.4, d = i * 2.6, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d, tx = Math.floor(px / TILE) - map.x0, ty = Math.floor(py / TILE) - map.y0; if (tx > 1 && ty > 1 && tx < map.W - 1 && ty < map.H - 1 && map.dist[ty * map.W + tx] > 0 && !boxHits(g.world, px, py, w, h)) return { x: px, y: py }; } return null; }
  const two = {
    enter(g, S) {
      const A = S.route === 'belt'; S.min = S.cap = HOUR; g.want = A ? 'quebranta' : 'almirante'; const p = g.player, map = flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), REGION_W, MAP_H), spot = (x, y, w, h) => { const q = at(g, x, y); return clear$2(g, q.x, q.y, map, w, h) || q; };
      // It follows them, fifteen minutes behind: more if the dock was left at once.
      g.slain = false; g.woken = false; g.doom = g.time + HUNTER + (S.flags.dock === 'neither' ? LATER : 0);
      const nine = S.flags.dock !== 'shuttle', more = S.flags.dock !== 'repeater', hulls = [], put = (x, y, o) => { const q = clear$2(g, ...Object.values(at(g, x, y)), map); if (q && !hulls.some(h => Math.hypot(h.x - q.x, h.y - q.y) < 150)) hulls.push({ ...q, seed: hulls.length * 1.3, ...o }); };
      if (nine) put(30, 84, { ship: 'nine' }); const list = [[36, 70], [26, 100], [48, 122], [44, 96], [84, 126], [90, 88], [120, 70], [128, 100], [60, 60], [76, 104]]; (more ? list : list.slice(0, 3)).forEach(([x, y], i) => put(x, y, { ship: STILL[i % STILL.length], back: i % 3 === 1 }));
      const lamp = spot(...LAMP, 96, 62), crowd = []; for (let i = 0; i < 26 && crowd.length < 13; i++) { const a = i * 2.4, d = 120 + i * 13, x = lamp.x + Math.cos(a) * d * 1.35, y = lamp.y + Math.sin(a) * d * .8; if (!boxHits(g.world, x, y, 30, 12) && !crowd.some(q => Math.hypot(q.x - x, q.y - y) < 74)) crowd.push({ x, y, ship: STILL[(i * 7) % STILL.length], seed: i * .9, vx: Math.cos(a), vy: Math.sin(a) * .7, gone: 0 }); }
      g.places = { hulls, sleepers: { ...spot(...SLEEPERS, 60, 34), charge: 0 }, lamp: { ...lamp, hurt: 0, on: true, t: 0, crowd, voice: 0 }, launch: null };
      if (S.at === 'fly') { S.wait = 6; return; }
      S.at = 'debt'; say(g, story$1.TWO.debt, () => { S.at = 'fly'; S.wait = A ? 2.5 : 9; S.flags.said = false; keep$1(g); });
    },
    back(g, S) { const extra = S.aboard.filter(w => 'back' + w in story$1.TWO), n = (S.deaths - 1) % (3 + extra.length); say(g, { ...story$1.TWO[n < 3 ? 'back' + (n + 1) : 'back' + extra[n - 3]], again: true }); },
    step(g, S, dt) {
      const A = S.route === 'belt', { sleepers: q, lamp: L, hulls, launch } = g.places, idle$1 = idle(g), to = (o, goal) => { g.aim = { x: o.x, y: o.y, kind: 'story' }; g.goal = goal; }; g.aim = null; g.goal = ''; L.t += dt;
      if (S.at === 'fly' || S.at === 'waking') {
        if (!S.flags.said && !S.wait && idle$1) { S.flags.said = true; say(g, A ? story$1.TWO.rocks : story$1.TWO.corvane); }
        else if (S.flags.said && !S.flags.hulls && idle$1 && hulls.some(h => away$1(g, h) < 260)) { S.flags.hulls = true; say(g, story$1.TWO.hulls); }
        const d = away$1(g, q); to(q, lang.tr('Find those who sleep: follow the beacon')); if (S.at === 'fly' && d < 400 && idle$1) { S.at = 'waking'; S.flags.said = true; say(g, story$1.TWO.found); }
        // Fourteen takes its time, and the noise brings everyone.
        if (S.at === 'waking') { q.near = d < WAKING.reach; if (q.near) { q.charge = Math.min(1, q.charge + dt / WAKING.time); g.noise = WAKING.noise; } g.goal = lang.tr('Stay beside them until they wake'); g.count = { label: lang.tr('Waking them'), left: (1 - q.charge) * WAKING.time, runs: q.near }; if (q.charge >= 1 && idle$1) { q.open = true; q.near = false; stepDone(g, q.x, q.y, 1); S.at = 'awake'; say(g, story$1.TWO.awake, () => { S.at = 'day'; S.wait = 6; }); } }
      } else if (S.at === 'day' || S.at === 'crate') {
        to(L, lang.tr('Go to the great light of the frozen ships')); if (away$1(g, L) < BEACON.reach + 160) S.wait = Math.min(S.wait, .3); if (!S.wait && idle$1) { const day = S.at === 'day'; S.at = 'said'; say(g, day ? story$1.TWO.day : story$1.TWO.crate, () => { S.at = day ? 'crate' : 'lamp'; S.wait = day ? 9 : 0; }); }
      } else if (S.at === 'said') to(L, lang.tr('Go to the great light of the frozen ships')); else if (S.at === 'lamp') this.lamp(g, S, dt, L, idle$1, to);
      else if (S.at === 'awake' || S.at === 'result') g.goal = S.at === 'awake' ? lang.tr('Go to the great light of the frozen ships') : lang.tr(A ? 'A launch is coming: let it reach you' : 'Somebody is about to call: hold on');
      else if (S.at === 'deal') {
        g.goal = lang.tr(A ? 'A launch is coming: let it reach you' : 'Somebody is about to call: hold on'); if (S.wait) g.count = { label: lang.tr(A ? 'The launch' : 'Next call'), left: S.wait, runs: true }; else if (launch) to(launch, g.goal);
        if (A && !launch && S.wait < 3) { const p = g.player, [x, y] = edge(g, 'crate') || [p.x + p.dir * g.view.w, p.y]; g.places.launch = { x, y, dir: Math.sign(p.x - x) || 1, t: 0, pod: true }; }
        if (!S.wait && idle$1 && (!launch || away$1(g, launch) < 170)) { S.at = 'dealing'; say(g, story$1.TWO.deal, () => { S.at = 'arena'; g.beacons[2] = 3; emit(g, 'beacon', { x: g.player.x, y: g.player.y, count: 3, mission: 'story' }); if (g.places.launch) Object.assign(g.places.launch, { leaving: true, pod: S.flags.deal === 'silence' }); }); }
      } else if (S.at === 'arena') { g.goal = lang.tr('Go to the end of the region'); if (inside(g) && idle$1) { S.at = 'before'; say(g, story$1.TWO.before, () => { S.at = 'ready'; }); } }
      else if (S.at === 'ready') { g.goal = lang.tr('Go to the end of the region'); if (inside(g) && idle$1) { g.hold = false; S.at = 'boss'; } }
      else if (S.at === 'boss' && g.bossOf[2] === 2 && !boss(g)) { S.at = 'after'; S.wait = 1.2; if (!g.beast) g.slain = true; }
      else if (S.at === 'after' && !S.wait) { S.at = 'table'; say(g, story$1.TWO.fallen); say(g, story$1.TWO.table); say(g, story$1.TWO.echo, () => { S.at = 'ahead'; doorway(g, data.STAGE.hive, -10, { chap: 3, way: 'A', call: 'carrier' }); doorway(g, data.STAGE.hollow, 10, { chap: 3, way: 'B', call: 'cutter' }); emit(g, 'open'); }); }
      else if (S.at === 'ahead' && idle$1) { S.at = 'way'; say(g, story$1.TWO.ahead); }
      if (S.at === 'ahead' || S.at === 'way') g.goal = lang.tr('Choose a portal'); if (['after', 'ahead', 'way'].includes(S.at)) g.noise = .3;
      if (launch) sail(g, launch, dt); if (!L.on) for (const o of L.crowd) { o.gone += dt; o.x += o.vx * dt * (8 + o.gone * 2); o.y += o.vy * dt * (8 + o.gone * 2); }
    },
    // It is decided flying: the ship shoots at it, or goes past.
    lamp(g, S, dt, L, idle, to) {
      const d = away$1(g, L), p = g.player; to(L, lang.tr('Go to the great light of the frozen ships')); if (!S.flags.heardLamp) { if (d < BEACON.reach && idle) { S.flags.heardLamp = true; say(g, story$1.TWO.lamp); } return; }
      g.goal = lang.tr('Shoot the light to put it out, or fly away and leave it on'); if (L.hurt) g.count = { label: lang.tr('Keep firing'), left: BEACON.need - L.hurt, runs: L.sore > 0 };
      if (d < BEACON.near) L.met = true; L.voice += dt; if (idle && d < BEACON.far && L.voice > 11) { L.voice = 0; say(g, { chat: true, lines: [story$1.TWO.lamp.lines[0]] }); }
      const hit = !g.talk && (g.shots.some(q => Math.hypot(q.x - L.x, q.y - L.y) < BEACON.r) || g.beams.some(b => { const dir = p.dir * (b.back || 1), e = (L.x - p.x) * dir; return e > 0 && e < b.len + BEACON.r && Math.abs(L.y - p.y) < BEACON.r + b.width / 2; }));
      if (hit) for (const q of g.shots) if (Math.hypot(q.x - L.x, q.y - L.y) < BEACON.r * .7) { q.gone = true; emit(g, 'spark', { x: q.x, y: q.y }); } if (hit) L.sore = .3; L.sore = Math.max(0, (L.sore || 0) - dt); L.hurt = L.sore ? L.hurt + dt : Math.max(0, L.hurt - dt * .5);
      const broken = L.hurt >= BEACON.need, left = !broken && L.met && d > BEACON.far && idle; if (!broken && !left) return; if (broken) { L.on = false; hang(g); g.talks.length = 0; emit(g, 'boom', { x: L.x, y: L.y, r: 60, kind: 'cargo' }); emit(g, 'lampout', { x: L.x, y: L.y }); }
      // Whoever wanted it, and whoever did not.
      const k = broken ? 1 : -1, [breaks, leaves] = S.route === 'belt' ? ['kryllian', 'kryx'] : ['pilot', 'rift-spinner']; S.flags.lamp = broken ? 'broken' : 'left'; S.rel('heroine', k); S.rel('hero', -k); S.rel(breaks, k); S.rel(leaves, -k);
      stepDone(g, L.x, L.y, 2); S.at = 'result'; say(g, broken ? story$1.TWO.broken : story$1.TWO.left, () => { S.at = 'deal'; S.wait = 8; });
    },
  };
  // The launch, with a white sheet on its aerial: it comes to the ship, waits, and goes.
  function sail(g, o, dt) { const p = g.player; o.t += dt; if (o.leaving) { o.out = (o.out || 0) + dt; o.x += o.dir * -1 * (60 + o.out * 90) * dt; if (o.out > 9) g.places.launch = null; return; } const d = Math.hypot(p.x - o.x, p.y - o.y); if (d > 120) { const v = Math.min(210, 60 + d * .6), way = d > 200 && g.flow && downhill(g.flow, o.x, o.y) || [(p.x - o.x) / d, (p.y - o.y) / d]; o.x += way[0] * v * dt; o.y += way[1] * v * dt; } o.dir = Math.sign(p.x - o.x) || o.dir; }

  // The chapters of the story from the third on: each one is a list of steps, one after another, that says what happens, where, and what comes next.
  // `S.at` is the step that is going on and `S.part` how far it has got, so that whoever saves comes back to it. Two regions of the same chapter are two lists (rules/tale-three.js and those that follow).
  // A step: { id, wait: seconds before it, hour: the time of the clock it waits for, tile: how far along a side stage, at: [x, y] in tiles of the region, reach: how near, goal: S => what has to be done, in words (without it, that of the next step that has one), say: S => a scene or several,
  //   when: S => whether it happens at all, run: (g, S, dt, o) => true when it has finished, then: (g, S) => what it changes, step: which light of the hall it turns on (1, 2 or 3), calm: nobody else comes (near its place, if it has one), but the ship goes on firing at whoever was there already, mute: nobody chats, look: how its place is drawn, beside: [another place, how far from it] instead of `at`,
  //   piece: the large piece of the scenery that stands there; floor: on the ground, with nothing on it }
  const REACH = 300, CALM$1 = 700, WAKE = { reach: 120, time: 17, noise: 1.9 };
  const MARK = { reach: 430, near: 330, far: 620, need: 3.2, r: 46 };
  // Free water near a place, that the ship can reach.
  function clear$1(g, x, y, map, w = 62, h = 30) { for (let i = 0; i < 260; i++) { const a = i * 2.4, d = i * 2.6, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d, tx = Math.floor(px / TILE) - map.x0, ty = Math.floor(py / TILE) - map.y0; if (tx > 1 && ty > 1 && tx < map.W - 1 && ty < map.H - 1 && map.dist[ty * map.W + tx] > 0 && !boxHits(g.world, px, py, w, h)) return { x: px, y: py }; } return null; }
  // A floor near a place, wide enough for a large piece of the scenery, that the ship can reach. The piece stands there and what there was makes room for it: { x, y } is its middle.
  const PIECE = { wide: 5, tall: 6, half: 44 };
  function stand(g, x, y, map, kind) {
    const w = g.world, at = (a, b) => a < 0 || b < 0 || a >= MAP_W || b >= MAP_H ? 1 : w.tiles[b * MAP_W + a], tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
    const good = (a, b) => { if (b >= MAP_H - 1) return false; for (let k = 0; k < PIECE.wide; k++) { if (at(a + k, b) !== SOLID) return false; for (let j = 1; j <= PIECE.tall; j++) if (at(a + k, b - j)) return false; } const px = (a + PIECE.wide / 2) * TILE; if (g.items.some(o => o.kind === 'post' && Math.abs(o.x - px) < 74 && Math.abs(o.y - b * TILE) < 90)) return false; const mx = a + 2 - map.x0, my = b - 3 - map.y0; return mx > 0 && my > 0 && mx < map.W && my < map.H && map.dist[my * map.W + mx] > 0; };
    let best = null, least = Infinity; for (let a = tx - 34; a < tx + 34; a++) for (let b = Math.max(8, ty - 24); b < ty + 34; b++) { const d = Math.hypot(a + 2 - tx, b - 3 - ty); if (d < least && Math.floor(a / REGION_W) === g.here && good(a, b)) { least = d; best = [a, b]; } }
    if (!best) return null; const px = (best[0] + PIECE.wide / 2) * TILE, py = best[1] * TILE, near = (o, m) => Math.abs(o.x - px) < m && o.y > py - 110 && o.y < py + 30; w.decor[g.here] = w.decor[g.here].filter(d => d.far || !d.side || !near(d, 74)); if (kind) w.decor[g.here].push({ kind, x: px, y: py, side: 1, region: g.here, phase: .3, tale: true });
    for (const list of [w.marks, w.traps, w.snares]) for (let i = list.length - 1; i >= 0; i--) if (list[i].region === g.here && near({ x: list[i].x, y: list[i].y ?? list[i].out ?? list[i].y1 ?? py }, 80)) list.splice(i, 1); g.foes = g.foes.filter(f => !data.FOES[f.kind].fixed || !near(f, 80)); return { x: px, y: py - PIECE.half, base: py };
  }
  const list$1 = v => v == null ? [] : [v].flat().filter(Boolean);
  // What has to be done, always in words: what `f.goal` says is read before its turn comes as well, unless it has `own`.
  const aimed$2 = (goal, f) => Object.assign(f, { goal }), asks = (q, S, g) => q.goal ? q.goal(S, g) : q.run?.goal ? q.run.goal(S, g) : '', hallway = () => lang.tr('Go to the end of the region');
  const onward = () => lang.tr('Wait for the way out to open');
  // Whatever takes a while is counted on the glass (`g.count`): what it is, the seconds that are left, and whether they are going by.
  const count$3 = (g, label, left, runs = true) => { g.count = { label, left: Math.max(0, left), runs }; };
  // A place where nothing happens to anybody: no enemies, no traps, no shut doors and no guns, neither theirs nor ours (`peace` in the setup of a list).
  function empty(g) { const w = g.world; for (const k of ['foes', 'items', 'shards', 'bullets', 'shots', 'zones']) g[k].length = 0; for (const list of [w.marks, w.traps, w.snares]) for (let i = list.length - 1; i >= 0; i--) if (list[i].region === g.here) list.splice(i, 1); for (const d of w.doors) if (d.region === g.here && !d.lair) { unlock(w, d); d.u = 1; } g.bossOf[g.here] = 2; g.beacons[g.here] = 3; }
  // `g.still`: nobody else comes. `g.sheathed`: the weapons are put away as well, only where there is nobody to fire at (`peace`, and the dark of 14:27).
  // The steps of a chapter. `setup`: { boss, min, peace, enter(g, S, spot) }, what the place needs besides.
  function way(list_, setup = {}) {
    let steps = null; const all_ = () => steps ||= list_(), of = S => all_().find(q => q.id === S.at), first = S => all_().find(q => !q.when || q.when(S));
    const go = (g, S, q) => { S.said = false; S.part = 0; S.at = q ? q.id : 'end'; S.wait = q?.wait || 0; };
    const next = (g, S) => { let i = all_().findIndex(q => q.id === S.at) + 1; while (steps[i]?.when && !steps[i].when(S)) i++; go(g, S, steps[i]); };
    const finish = (g, S, q) => { const o = g.places[q.id], opening = q === first(S) && (S.opening || !!S.zone); q.then?.(g, S); if (q.step) stepDone(g, o?.x ?? g.player.x, o?.y ?? g.player.y, q.step); if (S.at !== q.id) return; next(g, S); if (opening) { S.opening = false; keep$1(g); } };
    return {
      get steps() { return all_(); },
      // A chapter starts at its first step; whoever comes back does it further on.
      enter(g, S) {
        S.min = S.cap = setup.min ?? HOUR; S.truce = 0; g.peace = !!setup.peace; if (g.peace) empty(g); const chief = setup.boss; g.want = typeof chief === 'function' ? chief(S) : chief; g.slain = false; g.woken = false; g.doom = g.time + lead(S) * 60;
        const p = g.player; let map; const spot = (x, y, w, h) => { const q = at(g, x, y); return clear$1(g, q.x, q.y, map ||= flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), REGION_W, MAP_H), w, h) || q; };
        const floor = q => { if (!q.piece && !q.floor || g.lane) return null; const c = at(g, ...q.at); return stand(g, c.x, c.y, map ||= flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), REGION_W, MAP_H), q.piece); };
        for (const q of all_()) if (q.at) g.places[q.id] = { ...(floor(q) || spot(...q.at, ...(q.room || [60, 34]))), look: q.look || '', charge: 0, hurt: 0, on: true, t: 0 }; for (const q of all_()) if (q.beside) { const o = g.places[q.beside[0]]; g.places[q.id] = { x: o.x + q.beside[1], y: o.y, base: o.base, look: q.look || '', charge: 0, hurt: 0, on: true, t: 0 }; } setup.enter?.(g, S, spot); if (!of(S)) go(g, S, first(S));
      },
      back(g, S) { const list = setup.back(S); say(g, { ...list[(S.deaths - 1) % list.length], again: true }); },
      busy: S => { const q = of(S); return !q || q.mute || q.id === 'boss' || S.said || S.opening; },
      step(g, S, dt) {
        const q = of(S); g.aim = null; g.goal = ''; g.adrift = false; for (const o of Object.values(g.places)) if (o && typeof o === 'object' && 't' in o) o.t += dt; setup.step?.(g, S, dt); if (!q) return; const o = g.places[q.id]; const far = q.tile != null && g.lane ? q.tile - (g.lane.x - X0) / TILE : 0; g.still = S.truce > 0 || !!q.calm && far < 30 && (!o || g.lane || away$1(g, o) < CALM$1); g.sheathed = !!setup.peace; if (setup.peace) { g.still = true; g.player.inv = Math.max(g.player.inv, .12); } const due = asks(q, S, g) ? q : all_().slice(all_().indexOf(q) + 1).find(n => (!n.when || n.when(S)) && !n.run?.own && asks(n, S, g)), spot = due && g.places[due.id]; if (due) { g.goal = asks(due, S, g); if (spot) g.aim = { x: spot.x, y: spot.y, kind: 'story' }; } else if (g.lane && !g.lane.done) g.goal = lang.tr('Survive to the end of the current');
        if (S.said) return; if (q.run) { if (q.run(g, S, dt, o)) finish(g, S, q); return; }
        if (S.wait > 0 || far > 0 || q.hour != null && S.min < q.hour || !idle(g) || o && away$1(g, o) > (q.reach || REACH)) return;
        const all = list$1(q.say?.(S)); if (!all.length) { finish(g, S, q); return; } S.said = true; all.forEach((s, i) => say(g, s, i < all.length - 1 ? null : () => finish(g, S, q)));
      },
    };
  }
  // Says something in the middle of a step, and goes to its next part when it has been heard.
  const tell = (g, S, scenes, part) => { const all = list$1(scenes); if (!all.length) { S.part = part; return; } S.said = true; all.forEach((s, i) => say(g, s, i < all.length - 1 ? null : () => { S.said = false; S.part = part; })); };

  // ── What can be done in a place ──
  // Those who sleep: found, and then it takes a while beside them, with a lot of noise.
  const find = () => lang.tr('Find those who sleep: follow the beacon');
  const wake$2 = (found, awake) => aimed$2(find, (g, S, dt, o) => {
    const d = away$1(g, o); g.goal = find(); g.aim = { x: o.x, y: o.y, kind: 'story' };
    if (!S.part) { if (d < 400 && idle(g) && !S.wait) { S.part = 1; list$1(found(S)).forEach(s => say(g, s)); } return false; } if (S.part === 2) return true;
    o.near = d < WAKE.reach; if (o.near) { o.charge = Math.min(1, o.charge + dt / WAKE.time); g.noise = WAKE.noise; } g.goal = lang.tr('Stay beside them until they wake'); count$3(g, lang.tr('Waking them'), (1 - o.charge) * WAKE.time, o.near);
    if (o.charge >= 1 && idle(g)) { o.open = true; o.near = false; tell(g, S, awake(S), 2); } return false;
  });
  // What is decided flying: the ship shoots at it, or goes past. `L.need`, seconds of its own fire on it, almost in a row, once everybody has said what they think. It is not an enemy: nothing aims at it.
  // `flag`: where it is written, as 'broken' or 'left', or as `names` says; `rel`: who wanted it broken, with a 1, and who did not, with a -1, or [what breaking it does, and what leaving it does]; `after`: what else changes; `goal` and `pick`: what has to be done on the way there, and once there.
  const weigh$1 = (S, rel, yes) => { for (const w in rel) { const r = rel[w], n = Array.isArray(r) ? r[yes ? 0 : 1] : yes ? r : -r; if (n) S.rel(w, n); } };
  const mark$1 = ({ flag, names = ['broken', 'left'], first, broken, left, rel = {}, after, goal = () => lang.tr('Follow the light'), pick = () => lang.tr('Shoot it to put it out, or fly away and leave it'), chant }) => aimed$2(goal, (g, S, dt, L) => {
    const d = away$1(g, L), p = g.player; g.goal = goal(); g.aim = { x: L.x, y: L.y, kind: 'story' }; if (S.part === 2) return true;
    if (!S.part) { if (d < MARK.reach && idle(g) && !S.wait) tell(g, S, first(S), 1); return false; }
    g.goal = pick(); if (L.hurt) count$3(g, lang.tr('Keep firing'), MARK.need - L.hurt, L.sore > 0); if (d < MARK.near) L.met = true; L.voice = (L.voice || 0) + dt; if (chant && idle(g) && d < MARK.far && L.voice > 11) { L.voice = 0; say(g, { chat: true, lines: [chant(S)] }); }
    const hit = !g.talk && (g.shots.some(q => Math.hypot(q.x - L.x, q.y - L.y) < MARK.r) || g.beams.some(b => { const dir = p.dir * (b.back || 1), e = (L.x - p.x) * dir; return e > 0 && e < b.len + MARK.r && Math.abs(L.y - p.y) < MARK.r + b.width / 2; }));
    if (hit) for (const q of g.shots) if (Math.hypot(q.x - L.x, q.y - L.y) < MARK.r * .7) { q.gone = true; emit(g, 'spark', { x: q.x, y: q.y }); } if (hit) L.sore = .3; L.sore = Math.max(0, (L.sore || 0) - dt); L.hurt = L.sore ? L.hurt + dt : Math.max(0, L.hurt - dt * .5);
    const down = L.hurt >= MARK.need, gone = !down && L.met && d > MARK.far && idle(g); if (!down && !gone) return false; if (down) { L.on = false; hang(g); g.talks.length = 0; emit(g, 'boom', { x: L.x, y: L.y, r: 60, kind: 'cargo' }); emit(g, 'lampout', { x: L.x, y: L.y }); }
    S.flags[flag] = names[down ? 0 : 1]; weigh$1(S, rel, down); after?.(g, S, down); tell(g, S, down ? broken(S) : left(S), 2); return false;
  });
  // What the ship has that is worth most: the highest evolution, or else the highest fusion, weapon or module, but never the gun it was born with. In a side stage, that of the arsenal that is asleep.
  function best(g) {
    for (const [kind, table] of [['evolved', data.EVOLUTIONS], ['fused', data.FUSIONS], ['weapons', data.WEAPONS], ['modules', data.MODULES]]) { const all = Object.entries(g[kind] || {}).filter(([id, n]) => n > 0 && table[id] && !(id in data.SHIPS[g.ship].start)).sort((a, b) => b[1] - a[1]); if (all.length) return { kind, id: all[0][0], name: table[all[0][0]].name }; } return null;
  }
  const price = (g, S) => { S.best = best({ ...g, ...g.lane?.kept })?.name || lang.tr('The best thing on board'); };
  function pay$1(g, o) { const b = best(g), p = g.player; if (b) delete g[b.kind][b.id]; emit(g, 'burn', { x: p.x, y: p.y }); if (o) emit(g, 'gift', { x: p.x, y: p.y, to: { x: o.x, y: o.y } }); }
  // What costs the best piece of the ship: staying beside it for a while is giving it, and going away is keeping it. `names`, `rel` and `after`, as in `mark`.
  const GIVE = { reach: 84, time: 4.5, far: 620 };
  const give = ({ flag, names, first, given, kept, rel = {}, after, goal = () => lang.tr('Follow the light'), pick = S => lang.tr('Stay beside the capsule to save it: it will cost you {best}. Or fly away', { best: lang.tr(S.best || '') }) }) => aimed$2(goal, (g, S, dt, o) => {
    const d = away$1(g, o); g.goal = goal(); g.aim = { x: o.x, y: o.y, kind: 'story' }; if (S.part === 2) return true; o.near = false; if (!S.part) { if (d < MARK.reach && idle(g) && !S.wait) { price(g, S); tell(g, S, first(S), 1); } return false; }
    o.asks = true; if (!idle(g)) return false; if (d < MARK.near) o.met = true; o.near = d < GIVE.reach; o.charge = o.near ? Math.min(1, o.charge + dt / GIVE.time) : Math.max(0, o.charge - dt / GIVE.time * .5); g.goal = pick(S); if (o.charge) count$3(g, lang.tr('Handing it over'), (1 - o.charge) * GIVE.time, o.near);
    const yes = o.charge >= 1; if (!yes && !(o.met && d > GIVE.far)) return false; o.asks = o.near = false; o.on = yes; o.charge = 0; if (yes) pay$1(g, o); else emit(g, 'lampout', { x: o.x, y: o.y }); S.flags[flag] = names[yes ? 0 : 1]; weigh$1(S, rel, yes); after?.(g, S, yes); tell(g, S, yes ? given(S) : kept(S), 2); return false;
  });
  // Those aboard who say something of their own when they come back, by the names of the script.
  const ALIAS = Object.fromEntries(Object.entries(story$1.WHO).map(([a, w]) => [w, a]));
  const backs = (T, S) => S.aboard.flatMap(w => T['back' + ALIAS[w]] || T['back' + w] || []);
  // The hall: once inside, a few words, and its boss.
  const hall = said => aimed$2(hallway, (g, S) => { g.goal = hallway(); if (S.part === 1) return true; if (inside(g) && idle(g)) tell(g, S, said?.(S), 1); return false; });
  const fight = aimed$2((S, g) => g.lane ? lang.tr('Survive to the end of the current') : hallway(), (g, S) => { if (S.at !== 'boss') return false; if (!g.bossOf[g.here]) g.hold = false; if (g.bossOf[g.here] !== 2 || boss(g)) return false; S.wait = 1.2; if (!g.beast) g.slain = true; return true; });
  // The hall is open before anybody goes in, because a step may need it: the three lights at once.
  const open$1 = g => { if (g.beacons[g.here] < 3) { g.beacons[g.here] = 3; emit(g, 'beacon', { x: g.player.x, y: g.player.y, count: 3, mission: 'story' }); } };
  // The way on. `doors`: S => [[region, height, { chap, way, call }]]. `said` goes over it, in flight.
  const doors = (list_, said) => aimed$2(onward, (g, S) => { g.goal = lang.tr(list_(S).length > 1 ? 'Choose a portal' : 'Enter the portal'); if (!g.portals.length) { for (const [to, y, more] of list_(S)) doorway(g, to, y, more); emit(g, 'open'); } if (!S.part && idle(g)) { S.part = 1; for (const s of list$1(said?.(S))) say(g, s); } return false; });

  // Chapter Three, A Name for It. A, the hive: Linden, Odile and the Wasp Queen. B, the crystal: Bram, Caelis and Boreal.
  const steps$3 = A => [
    { id: 'arrive', wait: .4, say: () => story$1.THREE.arrive },
    { id: 'look', wait: 5, say: () => A ? story$1.THREE.hive : story$1.THREE.hollow },
    { id: 'waking', at: A ? [62, 122] : [66, 40], look: A ? 'wax' : 'ice', piece: A ? 'p09_3' : 'p05_1', run: wake$2(() => A ? story$1.THREE.foundA : story$1.THREE.foundB, () => A ? story$1.THREE.awakeA : story$1.THREE.awakeB), step: 1 },
    { id: 'system', wait: 6, at: A ? [124, 48] : [122, 116], room: [96, 62], look: A ? 'cells' : 'voices', piece: A ? 'p09_1' : 'p04_3', step: 2, run: mark$1(A
      ? { flag: 'hive', first: () => story$1.THREE.sysA, broken: () => story$1.THREE.brokeA, left: () => story$1.THREE.leftA, rel: { valerius: 1, hero: 1, bloomstrider: -1, heroine: -1 }, goal: () => lang.tr('Follow the warmth to the heart of the hive'), pick: () => lang.tr('Shoot the heart to break it, or fly away and leave it') }
      : { flag: 'crystal', first: () => story$1.THREE.sysB, broken: () => story$1.THREE.brokeB, left: () => story$1.THREE.leftB, rel: { joric: 1, heroine: 1, celestiari: -1, hero: -1 }, goal: () => lang.tr('Follow the voices to the crystal'), pick: () => lang.tr('Shoot the crystal to break it, or fly away and leave it'), chant: () => story$1.THREE.hollow.lines[0] }) },
    { id: 'name', wait: 7, calm: true, say: () => A ? story$1.THREE.nameA : story$1.THREE.nameB },
    { id: 'truth', wait: 4, calm: true, mute: true, say: () => [story$1.THREE.truth, story$1.THREE.log], then: open$1 },
    { id: 'hall', mute: true, run: hall(() => A ? story$1.THREE.beforeA : story$1.THREE.beforeB) },
    { id: 'boss', run: fight },
    { id: 'after', mute: true, run: null, say: () => [A ? story$1.THREE.afterA : story$1.THREE.afterB, story$1.THREE.table, story$1.THREE.line] },
    { id: 'doors', run: doors(() => [[data.STAGE.storm, 0, { chap: 4, way: 'A', call: 'prosperity' }]], () => story$1.THREE.ahead) },
  ];
  const setup$3 = A => ({ boss: A ? 'vespa' : 'boreal', back: S => [story$1.THREE.back1, story$1.THREE.back2, ...S.aboard.filter(w => 'back' + w in story$1.THREE).map(w => story$1.THREE['back' + w])] });
  const three = { A: way(() => steps$3(true), setup$3(true)), B: way(() => steps$3(false), setup$3(false)) };

  // Chapter Four, Day One: the same day of the Prosperity twice, in the same region, and with a clock that runs. `S.flags.day` is which of the two.
  // At midnight the first one ends in black (`g.state` is 'dawn') and whoever draws the game asks for the next (`morrow`). What happened to the ship the first day (`S.past`) is remembered by one person on the second.
  // `pace`: minutes that go by each second, an hour every twelve, and `sooner`, how many times faster while the ship waits where it has to be. `weigh`: how long beside the Prosperity is an answer. `memo`: how near a place somebody remembers it, how far from each other they are kept, and how many of each kind.
  const DAY = { pace: 5, sooner: 5, dawn: 6 * 60, night: 24 * 60, memo: { near: 420, apart: 460, most: 5 }, plug: { reach: 74, time: 3.6, far: 560 }, near: 280, weigh: 4 };
  const WAITS = ['eleven', 'cups', 'noon', 'paid', 'page', 'gone', 'night'], LISA = [58, 96], SHIP = [152, 62], LIGHT = [96, 138], first$1 = S => S.flags.day !== 2, second = S => S.flags.day === 2, at_ = (h, m) => h * 60 + m, near_ = () => lang.tr('Go to the ship with its lights on'), home$2 = () => lang.tr('Be at the Prosperity before midnight'),
    stay = S => first$1(S) ? lang.tr('Free until midnight. Beside the Prosperity the hours go by sooner') : lang.tr('The same day again. Free until nightfall, when somebody will ask for something'),
    // What is being waited for, and at what time it comes. `place`: where those hours go by sooner.
    awaited = S => S.at === 'lisa' ? { hour: at_(9, 10), label: lang.tr('Until {h}', { h: '9:10' }) } : S.at === 'cousin' ? { hour: at_(23, 31), label: lang.tr('Midnight') } : !WAITS.includes(S.at) ? null : first$1(S) ? { hour: at_(23, 50), label: lang.tr('Midnight'), place: 'night' } : { hour: at_(18, 30), label: lang.tr('Nightfall') };
  const spotOf = (g, name) => g.places[name] || g.player, point = (g, o, goal) => { g.aim = { x: o.x, y: o.y, kind: 'story' }; g.goal = goal; };
  const steps$2 = () => [
    { id: 'storm', when: first$1, wait: .4, say: () => story$1.FOUR.storm, then: (g, S) => { S.min = DAY.dawn; } },
    { id: 'six', wait: .8, hour: DAY.dawn + 1, say: S => first$1(S) ? story$1.FOUR.d1six : story$1.FOUR.d2six },
    { id: 'lisa', hour: at_(9, 10), at: LISA, room: [84, 50], look: 'prosperity-out', goal: near_, say: S => first$1(S) ? story$1.FOUR.d1lisa : story$1.FOUR.d2lisa, step: 1 },
    { id: 'eleven', hour: at_(11, 40), goal: stay, say: S => first$1(S) ? story$1.FOUR.d1pay : story$1.FOUR.unsaid },
    { id: 'cups', when: first$1, hour: at_(13, 15), goal: stay, say: () => story$1.FOUR.d1cups },
    { id: 'noon', hour: at_(14, 26), goal: stay, say: S => first$1(S) ? story$1.FOUR.d1noon : story$1.FOUR.d2noon, then: (g, S) => { S.min = at_(14, first$1(S) ? 28 : 31); } },
    { id: 'paid', hour: at_(16, 0), goal: stay, say: S => first$1(S) ? story$1.FOUR.d1paid : story$1.FOUR.d2paid },
    { id: 'page', hour: at_(18, 30), goal: stay, say: S => first$1(S) ? story$1.FOUR.d1page : story$1.FOUR.d2page },
    { id: 'gone', when: S => first$1(S) && S.ways[2] === 'B', hour: at_(18, 50), goal: stay, say: () => story$1.FOUR.d1gone, then: (g, S) => S.leave('pilot') },
    // The petition: the big light on one side, and the Prosperity on the other. Whichever is reached first is the answer.
    { id: 'light', when: second, at: LIGHT, room: [90, 56], look: 'glow', run: Object.assign(petition, { goal: asked }) },
    { id: 'night', when: first$1, hour: at_(23, 50), at: SHIP, room: [120, 66], look: 'prosperity', goal: home$2, say: () => story$1.FOUR.d1night, then: (g, S) => { S.min = DAY.night; g.state = 'dawn'; emit(g, 'dawn'); } },
    { id: 'cousin', when: second, hour: at_(23, 31), at: SHIP, room: [120, 66], look: 'prosperity', goal: () => lang.tr('Go to the Prosperity'), say: () => story$1.FOUR.cousin },
    { id: 'plug', when: second, run: Object.assign(plug, { goal: socket }) },
    { id: 'goodbye', when: second, hour: at_(23, 50), calm: true, say: () => story$1.FOUR.goodbye, then: open$1 },
    { id: 'hall', mute: true, run: hall(() => story$1.FOUR.before) },
    { id: 'boss', run: fight },
    { id: 'over', mute: true, say: () => story$1.FOUR.over, then: (g, S) => { S.pace = 0; S.min = S.cap = HOUR; } },
    { id: 'table', mute: true, wait: 1.5, say: () => [story$1.FOUR.out, story$1.FOUR.table] },
    { id: 'doors', run: doors(() => [[data.STAGE.slipstream, 0, { chap: 4.5, way: 'A', theme: '11' }]]) },
  ];
  const asked = S => lang.tr(S.ways[2] === 'B' ? 'Take Ivo to the big light, or go to the Prosperity and leave it' : 'Take Hask to the big light, or go to the Prosperity and leave it'), socket = () => lang.tr('Stay beside the Prosperity to plug its box in, or fly away');
  function petition(g, S, dt, o) {
    if (S.part === 1) return true; const B = S.ways[2] === 'B', ship = spotOf(g, 'cousin'), near = away$1(g, o) < away$1(g, ship); point(g, near ? o : ship, asked(S)); if (!idle(g)) return false; if (g.view.w > 0) g.aim.other = near ? ship : o;
    const went = away$1(g, o) < DAY.near, by = !went && away$1(g, ship) < DAY.near, stayed = by && (S.weigh = (S.weigh ?? (near ? 0 : DAY.weigh)) - dt) <= 0; if (by && !stayed) count$3(g, lang.tr('Staying'), S.weigh); if (!went && !stayed) return false; const n = went ? 1 : -1; S.flags.petition = went ? 'went' : 'stayed'; S.rel(B ? 'pilot' : 'kryx', n * 2); S.rel('hero', n); S.rel('heroine', -n);
    if (went) { o.look = 'receipt'; S.flags.receipt = B ? 'ivo' : 'hask'; g.doom -= 300; } S.said = true; say(g, went ? story$1.FOUR.went : story$1.FOUR.stayed, () => { S.said = false; S.part = 1; }); return false;
  }
  // The box of the Prosperity: near its socket for a while, and it is plugged in. Whoever goes away has decided as well.
  function plug(g, S, dt) {
    if (S.part === 1) return true; const o = spotOf(g, 'cousin'), d = away$1(g, o), P = DAY.plug; o.socket = true; g.goal = socket(); if (o.charge) count$3(g, lang.tr('Plugging it in'), (1 - o.charge) * P.time, o.near); g.aim = { x: o.x, y: o.y, kind: 'story' }; if (!idle(g)) return false;
    o.near = d < P.reach; o.charge = o.near ? Math.min(1, (o.charge || 0) + dt / P.time) : Math.max(0, (o.charge || 0) - dt / P.time * .5); const done = o.charge >= 1; if (!done && d < P.far) return false;
    o.socket = false; o.near = false; o.lit = done; S.flags.cousin = done ? 'plugged' : 'left'; const n = done ? 1 : -1; S.rel('heroine', n); S.rel('hero', -n); S.rel('lisa-park', done ? S.flags.price === 'told' ? -3 : -2 : 1); if (done) emit(g, 'hum');
    S.said = true; say(g, done ? story$1.FOUR.plugged : story$1.FOUR.unplugged, () => { S.said = false; S.part = 1; if (done) g.pending.push('jewel'); }); return false;
  }
  // ── What the first day leaves in the second ──
  const KINDS = { hull: 'hits', crash: 'rocks', uncover: 'rooms' }, near$2 = (list, x, y, d) => list.find(q => Math.hypot(q[0] - x, q[1] - y) < d);
  function note$1(g, S) { const P = S.past ||= {}; for (const e of g.events) { if (e.noted) continue; e.noted = true; const k = KINDS[e.type]; if (!k) continue; const x = e.x ?? g.player.x, y = e.y ?? g.player.y, list = P[k] ||= []; if (list.length < DAY.memo.most && !near$2(list, x, y, DAY.memo.apart)) list.push([Math.round(x), Math.round(y)]); } }
  const SAYS = [['falls', 'fell'], ['rooms', 'room'], ['hits', 'hit'], ['rocks', 'rock']];
  function recall(g, S) {
    const P = S.past || {}, told = P.told ||= [], p = g.player; if (!idle(g) || S.said || boss(g) || !S.has('lisa-park') && S.at !== 'lisa') return;
    if (P.falls?.length && !told.includes('red') && P.falls.some(([x, y]) => Math.hypot(x - p.x, y - p.y) < 300)) { told.push('red'); say(g, story$1.FOUR.red); return; }
    for (const [k, id] of SAYS) if (!told.includes(id) && P[k] && near$2(P[k], p.x + p.dir * 160, p.y, DAY.memo.near)) { told.push(id); say(g, { ...story$1.FOUR[id], chat: true }); return; }
    if (!P.hits?.length && !P.falls?.length && !told.includes('clean') && S.min > at_(17, 0)) { told.push('clean'); say(g, { ...story$1.FOUR.clean, chat: true }); }
  }
  const setup$2 = {
    boss: 'sentinel',
    enter(g, S, spot) { if (first$1(S)) S.past = S.past || {}; else { S.min = DAY.dawn; g.places.wrecks = (S.past?.falls || []).map(([x, y], i) => ({ ...spot(x / TILE - g.here * REGION_W, y / TILE), t: i, seed: i * 1.7 })); } S.pace = DAY.pace; },
    back: S => [story$1.FOUR.back1, story$1.FOUR.back2, story$1.FOUR.back3, ...S.has('pilot') ? [story$1.FOUR.backpilot] : [], ...S.has('rift-spinner') ? [story$1.FOUR['backrift-spinner']] : []],
    step(g, S) {
      if (S.at === 'storm') { S.cap = HOUR; return; } if (S.pace) { const list = steps_.steps, i = list.findIndex(q => q.id === S.at), n = list.slice(i).find(q => q.hour != null && (!q.when || q.when(S))); S.cap = n ? n.hour : DAY.night - 1; S.min = Math.min(S.min, S.cap); }
      // With nothing left to do but wait at the place, the hours go by sooner.
      if (S.pace) { const W = awaited(S), o = g.places[S.at] || W?.place && g.places[W.place]; if (W && S.min < W.hour) count$3(g, W.label, (W.hour - S.min) / DAY.pace); if (W?.place) g.aim = { x: o.x, y: o.y, kind: 'story' }; S.pace = DAY.pace * (o && idle(g) && away$1(g, o) < 300 ? DAY.sooner : 1); }
      if (first$1(S)) note$1(g, S); else recall(g, S);
    },
  };
  const steps_ = way(steps$2, setup$2);
  const four = { A: steps_, B: steps_ };
  // The second day: the ship and all that has been said, in the region as it was at six.
  function morrow(g, how) { const S = g.tale; S.flags.day = 2; S.at = ''; S.part = 0; S.opening = false; S.said = false; S.paid = 0; const save = pack(g); save.tale.min = DAY.dawn; const next = unpack(save, how); next.saved = null; keep$1(next); return next; }

  // Between the fourth chapter and the fifth: Fumes, in the sea of Hydros Prime (rules/lane-sea.js). A side stage with a story over it.
  // `S.fuel`: what is left in the box, in showers. Each current that takes the ship costs one, and with none left it is a crash.
  // `most`: showers with the box as it was, and with what it left behind in chapter four. `bank`: where the plain of the shells is, in tiles, and where whoever is killed past it starts again.
  const FUEL = { most: [20, 40], tiles: { streams: 46, gauge: 92, bank: 566, pearl: 590, answers: 762 }, near: 74, sink: 3.4 };
  const at$1 = FUEL.tiles;
  const steps$1 = () => [
    { id: 'half', wait: .4, say: () => [story$1.HYDROS.half, story$1.HYDROS.arrive] },
    { id: 'streams', tile: at$1.streams, say: () => story$1.HYDROS.streams },
    { id: 'gauge', tile: at$1.gauge, say: () => story$1.HYDROS.gauge, then: (g, S) => { S.flags.meter = true; } },
    { id: 'swirl', run: (g, S) => { if (g.lane.x > X0 + (at$1.bank - 60) * TILE) return true; if (S.flags.swirl && !S.part && idle(g)) tell(g, S, story$1.HYDROS.swirl, 1); return S.part === 1; } },
    { id: 'bank', tile: at$1.bank, calm: true, say: () => story$1.HYDROS.bank },
    { id: 'pearl', tile: at$1.pearl, calm: true, say: () => story$1.HYDROS.pearl, then: (g, S) => { S.from = at$1.pearl; S.store = true; } },
    { id: 'answers', tile: at$1.answers, mute: true, say: () => story$1.HYDROS.answers },
    { id: 'boss', run: fight },
    { id: 'after', mute: true, wait: .8, say: () => story$1.HYDROS.after },
    { id: 'two', mute: true, say: () => story$1.HYDROS.two },
    { id: 'dropped', mute: true, run: Object.assign(choice, { goal: either, own: true }) },
    { id: 'table', mute: true, wait: 1.2, say: () => story$1.HYDROS.table },
    { id: 'doors', run: doors(() => [[data.STAGE.datavault, -6, { chap: 5, way: 'A', call: 'archive' }], [data.STAGE.garden, 7, { chap: 5, way: 'B', call: 'garden' }]], () => story$1.HYDROS.ahead) },
  ];
  // Down to the light, or out by the gate. The gate only listens: where it leads is said later.
  const either = () => lang.tr('Go down to the light, or leave by the portal');
  function choice(g, S, dt) {
    const L = g.lane, P = g.places, p = g.player; if (S.part === 2) return true;
    if (!P.light) { const x = L.x - 40; P.light = { x, y: ground$1(g.world, x, 1) - 14, look: 'beacon', t: 0, on: true }; g.portals.push({ to: data.STAGE.slipstream, x: L.x + g.view.w * .5, y: CY - 96, leg: g.here, t: 0, mute: true }); emit(g, 'open'); }
    const o = P.light, door = g.portals[0]; g.goal = either(); g.aim = { x: o.x, y: o.y, kind: 'story', other: door }; if (!idle(g)) return false;
    if (S.part === 1) { g.dark = Math.min(1, (g.dark || 0) + dt * .8); o.sink = (o.sink || 0) + dt; p.y = Math.min(p.y + 20 * dt, o.y - 16); if (o.sink < FUEL.sink) return false; o.on = false; tell(g, S, story$1.HYDROS.down, 2); return false; }
    const went = away$1(g, o) < FUEL.near, left = !went && door && Math.hypot(door.x - p.x, door.y - p.y) < FUEL.near; if (!went && !left) return false; const n = went ? 1 : -1; S.flags.beacon = went ? 'picked' : 'left'; S.rel('contact', went ? 2 : -1); S.rel('hero', n); S.rel('heroine', -n); g.portals.length = 0;
    if (went) { pay$1(g); S.part = 1; } else tell(g, S, story$1.HYDROS.up, 2); return false;
  }
  const setup$1 = {
    // Whoever is killed once the pearl is in starts again from there, with the badges that the ship had.
    enter(g, S) {
      const L = g.lane, p = g.player; S.fuel ??= FUEL.most[S.flags.cousin === 'plugged' ? 1 : 0]; if (!S.from) return;
      const x = X0 + S.from * TILE, by = x - L.x; L.x = x; p.x += by; while (L.next < data.SCRIPT.length && X0 + data.SCRIPT[L.next].at * TILE < x + g.view.w + 30) L.next++; if (S.badges) Object.assign(L, copy(S.badges));
    },
    back: () => [story$1.HYDROS.back1, story$1.HYDROS.back2, story$1.HYDROS.back3],
    step(g, S) {
      for (const e of g.events) { if (e.noted) continue; e.noted = true; if (e.type === 'boss') price(g, S); if (e.type !== 'current' || g.lane?.done) continue; S.flags.swirl = true; if (S.fuel > 0) { S.fuel--; emit(g, 'shower', { n: S.fuel, noted: true }); } else strikeShip(g, 1, 'current'); }
      if (g.lane?.done) S.fuel = 0; // the fight takes what was left
      if (S.store && idle(g)) { S.store = false; S.badges = copy({ arms: g.lane.arms, gun: g.lane.gun, guard: g.lane.guard }); keep$1(g); }
      if (S.at !== 'dropped' && g.dark) g.dark = 0;
    },
  };
  const hydros = { A: way(steps$1, setup$1) };

  // Chapter Five, The Signature. A, the archive: Vashti, Setsu, who signed and what an index gives away. B, the garden: Imani, Eventide and Sorrel. After the boss they are the same for both.
  // With the engines off the ship goes on by itself, and nothing is heard: at `under` something very large begins to go by below, at `kettle` the water boils, and `past` is how long it takes to be gone.
  const DRIFT = { under: 2.4, stop: 8.6, kettle: 8.2, above: 13.2, past: 22 };
  // What is asked when the boss is no longer there, whoever they are.
  const after$1 = A => [
    { id: 'after', mute: true, wait: .8, say: () => A ? story$1.FIVE.afterA : story$1.FIVE.afterB },
    { id: 'waiting', calm: true, mute: true, wait: 5, say: () => story$1.FIVE.waiting },
    { id: 'plan', calm: true, mute: true, wait: 4, say: () => story$1.FIVE.plan },
    { id: 'drift', calm: true, mute: true, run: Object.assign(drift, { goal: off, own: true }) },
    { id: 'mix', calm: true, mute: true, wait: 5, say: S => S.has('valerius') ? story$1.FIVE.mixA : S.has('celestiari') ? story$1.FIVE.mixB : null },
    { id: 'line', calm: true, mute: true, wait: 4, say: () => story$1.FIVE.line },
    { id: 'table', calm: true, mute: true, wait: 1.2, say: () => A ? story$1.FIVE.tableA : story$1.FIVE.tableB },
    { id: 'doors', run: doors(() => [[data.STAGE.temple, -6, { chap: 6, way: 'A', call: 'temple' }], [data.STAGE.reef, 7, { chap: 6, way: 'B', call: 'favor' }]], () => story$1.FIVE.ahead) },
  ];
  const archive = () => [
    { id: 'arrive', wait: .4, say: () => story$1.FIVE.bulb },
    { id: 'look', wait: 5, say: () => story$1.FIVE.archive },
    { id: 'cards', wait: 9, say: () => story$1.FIVE.cards },
    { id: 'waking', at: [62, 122], look: 'desk', piece: 'p10_3', run: wake$2(() => story$1.FIVE.foundA, () => story$1.FIVE.awakeA), step: 1 },
    { id: 'seat', wait: 8, calm: true, say: () => story$1.FIVE.seat },
    { id: 'record', at: [66, 40], look: 'record', piece: 'p10_1', calm: true, goal: () => lang.tr('Follow the amber light'), say: () => [story$1.FIVE.record, story$1.FIVE.under], step: 2 },
    { id: 'index', wait: 6, at: [124, 60], room: [96, 62], look: 'index', piece: 'p10_2', step: 3, run: mark$1({ flag: 'index', names: ['burned', 'whole'], first: () => story$1.FIVE.index, broken: () => story$1.FIVE.burned, left: () => story$1.FIVE.whole, rel: { contact: [2, -2], hero: 1, amaranth: [-3, 2], heroine: -1 }, goal: () => lang.tr('Follow the light to the index'), pick: () => lang.tr('Shoot the index to burn it, or fly away and leave it whole') }) },
    { id: 'hall', mute: true, run: hall(() => story$1.FIVE.beforeA) },
    { id: 'boss', run: fight },
    ...after$1(true),
  ];
  const garden = () => [
    { id: 'arrive', wait: .4, say: () => story$1.FIVE.bulb },
    { id: 'gate', wait: 6, say: () => story$1.FIVE.gate },
    { id: 'waking', at: [62, 122], look: 'bed', piece: 'p07_2', run: wake$2(() => story$1.FIVE.foundB, () => story$1.FIVE.awakeB), step: 1 },
    { id: 'form', wait: 9, say: () => story$1.FIVE.form },
    { id: 'five', at: [124, 52], room: [96, 62], look: 'five', piece: 'p07_3', calm: true, goal: () => lang.tr('Go to the clearing'), say: () => [story$1.FIVE.five, story$1.FIVE.promise], then: (g, S) => { if (S.flags.promise === 'yes') S.flags.twig = true; }, step: 3 },
    { id: 'twig', when: S => S.flags.promise === 'yes', wait: 2.5, say: () => story$1.FIVE.twig },
    { id: 'hall', mute: true, run: hall(() => story$1.FIVE.beforeB) },
    { id: 'boss', run: fight },
    ...after$1(false),
  ];
  const off = () => lang.tr('Engines off. Let it go by');
  function drift(g, S, dt) {
    const D = DRIFT, p = g.player, P = g.places, was = S.adrift || 0; if (S.part === 1) return true; g.adrift = true; if (!was) emit(g, 'burnt', { x: p.x, y: p.y, r: 40 }); const t = S.adrift = was + dt, now = k => was < k && t >= k; if (t < D.past) count$3(g, lang.tr('It goes by'), D.past - t);
    if (now(D.under)) emit(g, 'beastby'); if (t >= D.under) P.shadow ||= { x: p.x, y: p.y, u: 0, look: 'shadow', t: 0 };
    // It goes by below, stands still when the kettle is heard, listens, and leaves.
    const o = P.shadow; if (o) { const halt = t > D.stop && t < D.above + 3.4; o.pace = (o.pace ?? 1) + ((halt ? 0 : t > D.above ? 1.9 : 1) - (o.pace ?? 1)) * Math.min(1, dt * 2.4); o.u += o.pace * dt / 12; o.x = p.x; o.y = p.y; }
    if (now(D.kettle)) { emit(g, 'kettle'); say(g, story$1.FIVE.kettle); } if (now(D.above)) say(g, story$1.FIVE.above); if (t > D.past && idle(g)) { delete P.shadow; S.adrift = 0; S.part = 1; } return false;
  }
  const setup = A => ({ boss: A ? 'engine' : 'dionea', back: S => { const now = [...backs(story$1.FIVE, S), ...A && S.flags.index ? [story$1.FIVE.backcard] : []]; return now.length ? now : backs(story$1.THREE, S); } });
  const five = { A: way(archive, setup(true)), B: way(garden, setup(false)) };

  // Chapter Six, A Favor. A, the temple: Leandro, the hundred and twelve and a lamp that says that somebody is home. B, the reef: a light to follow, and a capsule that is not for whoever reads its label. C, the way out of both, with Celestia.
  const follow$1 = () => lang.tr('Follow the light');
  // The way out, that somebody hums in.
  const out$1 = said => ({ id: 'doors', run: doors(() => [[data.STAGE.slipstream, 0, { chap: 6, zone: 'C', theme: '08', call: 'curtains' }]], said) });
  // Minutes farther or nearer, now and from now on.
  const nearer = (g, S, n) => { S.flags.lead = (S.flags.lead || 0) - n; g.doom -= n * 60; };
  const temple = () => [
    { id: 'coffee', wait: .4, say: () => story$1.SIX.coffee },
    { id: 'cloak', at: [56, 118], look: 'hooks', piece: 'p08_3', calm: true, goal: follow$1, say: () => story$1.SIX.cloak },
    { id: 'waking', at: [68, 44], look: 'guest', piece: 'p08_1', run: wake$2(() => story$1.SIX.foundA, () => story$1.SIX.awakeA), step: 1 },
    { id: 'deposit', beside: ['waking', 34], look: 'guard', run: give({ flag: 'varga', names: ['paid', 'kept'], first: () => story$1.SIX.deposit, given: () => story$1.SIX.paid, kept: () => story$1.SIX.kept, rel: { solari: [1, -2], hero: 1 }, goal: () => lang.tr('Go to the capsule that is going out') }), step: 2 },
    { id: 'beam', wait: 5, at: [126, 62], room: [96, 62], look: 'house', piece: 'p08_4', run: mark$1({ flag: 'beam', names: ['off', 'on'], first: () => story$1.SIX.lamp, broken: () => story$1.SIX.beamoff, left: () => story$1.SIX.beamon, rel: { heroine: 1, hero: -1, solari: -1 }, goal: () => lang.tr('Go to the lamp of the temple'), pick: () => lang.tr('Shoot the lamp to put it out, or fly away and leave it on'), after: (g, S, off) => nearer(g, S, off ? -5 : 3) }), step: 3 },
    { id: 'hall', mute: true, run: hall(() => story$1.SIX.beforeA) },
    { id: 'boss', run: fight },
    { id: 'after', mute: true, wait: .8, say: () => story$1.SIX.afterA },
    { id: 'deposited', mute: true, wait: 1.4, say: () => story$1.SIX.deposited },
    out$1(),
  ];
  const reef = () => [
    { id: 'coffee', wait: .4, say: () => story$1.SIX.coffee },
    { id: 'follow', wait: 2.5, calm: true, say: () => story$1.SIX.follow },
    { id: 'guide', run: Object.assign(guide, { goal: after_ }) },
    { id: 'waking', at: [68, 44], look: 'tied', piece: 'p11_2', run: wake$2(() => story$1.SIX.foundB, () => story$1.SIX.hold), step: 1 },
    { id: 'kilos', wait: 7, calm: true, mute: true, say: (S, g) => story$1.SIX.kilos, then: (g, S) => { S.flags.button = true; } },
    { id: 'button', at: [126, 62], room: [96, 62], look: 'socket', piece: 'p11_1', run: Object.assign(choose$3, { goal: () => lang.tr('Go to the light on the rock') }), step: 3 },
    { id: 'hall', mute: true, run: hall(() => story$1.SIX.beforeB) },
    { id: 'boss', run: fight },
    { id: 'after', mute: true, wait: .8, say: () => story$1.SIX.afterB },
    { id: 'dinner', mute: true, wait: 1.4, say: S => S.flags.capsule === 'open' ? story$1.SIX.warm : story$1.SIX.cup },
    out$1(),
  ];
  // The light of whoever goes ahead: it waits until the ship is near, and then it goes on.
  const GUIDE = { path: [[52, 118], [60, 84], [68, 50]], near: 230, speed: 520 };
  const after_ = () => lang.tr('Go after the light');
  function guide(g, S, dt) {
    const o = g.places.guide; if (!o) return true; const to = o.path[o.leg]; g.goal = after_(); g.aim = { x: o.x, y: o.y, kind: 'story' }; const d = Math.hypot(to.x - o.x, to.y - o.y); o.on = true; o.going = d > 4; if (o.going) { const k = Math.min(1, GUIDE.speed * dt / d); o.x += (to.x - o.x) * k; o.y += (to.y - o.y) * k; return false; }
    if (away$1(g, o) > GUIDE.near) return false; if (o.leg < o.path.length - 1) { o.leg++; return false; } o.on = false; return true;
  }
  // Two ways of keeping it alive, and both of them take a while on purpose: holding down the button that is lit on the panel, or staying beside the light on the rock, that takes the best that there is on board.
  const HOLD$1 = 1.2, CALLS = [9, 26, 44];
  function choose$3(g, S, dt, o) {
    g.aim = { x: o.x, y: o.y, kind: 'story' }; if (S.part === 2) return true; if (!o.priced) { o.priced = true; price(g, S); } g.goal = lang.tr('Hold down the green button to open the capsule, or stay beside the light on the rock: it will cost you {best}', { best: lang.tr(S.best || '') }); o.asks = true; if (!idle(g)) { S.held = 0; return false; }
    S.rang = (S.rang || 0) + dt; const n = S.calls || 0; if (n < 3 && S.rang > CALLS[n]) { S.calls = n + 1; say(g, story$1.SIX['call' + (n + 1)]); return false; }
    S.held = g.pressing ? Math.min(1, (S.held || 0) + dt / HOLD$1) : Math.max(0, (S.held || 0) - dt * 2); const d = away$1(g, o); o.near = d < GIVE.reach; o.charge = o.near ? Math.min(1, o.charge + dt / GIVE.time) : Math.max(0, o.charge - dt / GIVE.time * .5); if (o.charge) count$3(g, lang.tr('Handing it over'), (1 - o.charge) * GIVE.time, o.near);
    const open = S.held >= 1, shut = o.charge >= 1; if (!open && !shut) return false; o.asks = o.near = false; o.charge = 0; o.on = shut; S.held = 0; S.flags.button = false; S.flags.capsule = open ? 'open' : 'shut'; if (shut) pay$1(g, o); else emit(g, 'pickup');
    S.rel('contact', open ? -3 : 3); S.rel('heroine', open ? 1 : -1); S.rel('hero', open ? -1 : 1); tell(g, S, open ? story$1.SIX.opened : story$1.SIX.shut, 2); if (open) { S.board('nyx'); S.rel('nyx', 1); } return false;
  }
  const back$3 = S => { const now = backs(story$1.SIX, S); return [...now, story$1.SIX.backfourteen]; };
  // The way out: a launch with curtains, what the Devourer liked best, an argument that nobody stops flying for, and a whole evening.
  const OUT = { hum: 30, curtains: 84, row: 260 };
  const way_out = () => [
    { id: 'hum', tile: OUT.hum, say: () => story$1.SIX.hum },
    { id: 'curtains', tile: OUT.curtains, calm: true, say: () => story$1.SIX.curtains, then: g => { const o = g.places.singer; if (o) o.leaving = true; } },
    { id: 'party', wait: 14, say: () => story$1.SIX.party },
    { id: 'row', tile: OUT.row, say: () => story$1.SIX.row },
    { id: 'answer', wait: .4, calm: true, say: () => story$1.SIX.answer },
    { id: 'later', say: S => ({ truth: story$1.SIX.truth, cover: story$1.SIX.cover, on: story$1.SIX.goon })[S.flags.row] },
    { id: 'boss', run: fight },
    { id: 'alone', mute: true, wait: 1.6, say: () => story$1.SIX.alone },
    { id: 'mess', mute: true, wait: 1.2, say: () => story$1.SIX.mess },
    { id: 'morning', mute: true, wait: 1.2, say: () => story$1.SIX.morning },
    { id: 'dinner', mute: true, wait: 1.6, say: () => story$1.SIX.dinner },
    { id: 'table', mute: true, wait: 1.2, say: S => S.has('celestiari') ? story$1.SIX.brother : story$1.SIX.others },
    { id: 'threshold', mute: true, wait: 1.6, say: () => story$1.SIX.threshold },
    { id: 'doors', run: doors(() => [[data.STAGE.eater, 0, { chap: 7, way: 'A', call: 'emergency' }]]) },
  ];
  const six = {
    A: way(temple, { boss: 'meridiano', back: back$3 }),
    B: way(reef, { boss: 'fosa', back: back$3, enter(g, S, spot) { const path = GUIDE.path.map(q => spot(...q)); g.places.guide = { ...path[0], path, leg: 0, look: 'guide', on: false, t: 0 }; } }),
    C: way(way_out, {
      back: back$3,
      enter(g) { g.places.singer = { x: X0 + (OUT.curtains + 14) * TILE, y: CY - 24, look: 'curtains', t: 0, on: true }; },
      // Somebody hums in her sleep, until she is woken.
      step(g, S, dt) { const o = g.places.singer; if (!o || o.leaving) { if (o) o.x += dt * 46; return; } S.lull = (S.lull || 0) - dt; if (S.lull <= 0 && o.x - g.lane.x < 1100 && !g.talk?.stop) { S.lull = 6.2; emit(g, 'lull', { x: o.x, y: o.y }); } },
    }),
  };

  // Chapter Seven, Two Chairs. There is only one way, in several regions: inside the Star-Eater, with the emergency room and the fight; Red Wake, with whoever sits in the second seat; the ship of Corvane, for whoever goes after him; the way out of the beast, and a night.
  const inner = () => [
    { id: 'room', wait: 1, at: [62, 122], room: [96, 62], look: 'sos', piece: 'p03_1', calm: true, goal: () => lang.tr('Follow the beacon'), say: () => [story$1.SEVEN.room, story$1.SEVEN.tenths], step: 1 },
    { id: 'strip', wait: 4, at: [66, 40], look: 'lull', calm: true, goal: () => lang.tr('Look for somewhere quieter'), say: () => story$1.SEVEN.strip, step: 2 },
    { id: 'yet', wait: 6, at: [124, 60], room: [96, 62], look: 'pulse', calm: true, goal: () => lang.tr('Follow the beat'), say: () => [story$1.SEVEN.yet, story$1.SEVEN.whose], step: 3 },
    { id: 'bridge', calm: true, mute: true, run: hall(() => [story$1.SEVEN.fight, story$1.SEVEN.behind]) },
    { id: 'board', calm: true, mute: true, wait: 3, say: () => story$1.SEVEN.board },
    { id: 'doors', run: doors(() => [[data.STAGE.slipstream, 0, { chap: 7, zone: 'B', theme: '12', call: 'corvane' }]]) },
  ];
  // Behind a wall that breaks: a long way with teeth, that comes back to where it was, and leaves the other one farther behind.
  const AHEAD = 5;
  const long = () => [{ id: 'doors', run: (g, S) => { g.goal = lang.tr('Enter the portal'); if (!g.portals.length) g.portals.push({ to: data.STAGE.eater, chap: 7, way: 'A', back: true, secret: true, ...wayOut$1(g.here), leg: g.here, t: 0 }); return false; } }];

  // ── Red Wake ──
  const WAKE_ = { passage: 190, receipt: 400, release: 520, truce: 17, near: 86, apart: 230, flank: 2.4 };
  const crew = S => S.has('pilot') ? 'pilot' : S.has('volkov') ? 'volkov' : '', took = v => S => S.flags.pods === v;
  const chase$1 = () => [
    { id: 'seat', wait: 1, say: () => story$1.SEVEN.seatA },
    { id: 'passage', when: S => crew(S) === 'pilot', tile: WAKE_.passage, say: () => [story$1.SEVEN.passage, story$1.SEVEN.clear], then: (g, S) => { S.truce = WAKE_.truce; if (g.places.lure) g.places.lure.on = false; } },
    { id: 'aft', when: S => !crew(S), tile: WAKE_.passage, say: () => story$1.SEVEN.aft },
    { id: 'receipt', when: S => !!S.flags.receipt, tile: WAKE_.receipt, calm: true, say: () => story$1.SEVEN.receipt },
    { id: 'release', tile: WAKE_.release, calm: true, mute: true, say: () => story$1.SEVEN.release },
    { id: 'pods', calm: true, mute: true, run: Object.assign(choose$2, { goal: whom, own: true }) },
    { id: 'boss', when: took('picked'), run: fight },
    { id: 'doors', when: took('picked'), run: doors(() => [[data.STAGE.slipstream, 0, { chap: 7, zone: 'C', theme: '03', call: 'down' }]]) },
    { id: 'hunt', when: took('chase'), run: (g, S) => { if (!g.lane.done) stop(g); return after(g, S); } },
  ];
  const after = doors(() => [[data.STAGE.graveyard, 0, { chap: 7, zone: 'R', call: 'corvane' }]]);
  // A side stage that ends before its boss: nobody else comes, and the ship has all of its own again.
  function stop(g) { const L = g.lane; L.done = true; L.held = false; for (const f of g.foes) f.gone = true; g.bullets.length = g.lashes.length = g.shots.length = 0; g.bossOf[g.here] = 2; wake$3(g); }
  // Those who are let go drift to one side, and he goes to the other. Flying to either of them is the answer.
  const whom = () => lang.tr('Fly to the lights to save them, or up to Corvane to go after him');
  function choose$2(g, S, dt) {
    const L = g.lane, P = g.places, p = g.player, o = P.flock, k = P.corvane; if (S.part === 2) return true; L.pause = true; if (!o || S.part) return false; o.x += (L.x - g.view.w * .3 - o.x) * Math.min(1, dt * .8); o.y = Math.min(CY + 120, o.y + 26 * dt); g.goal = whom(); g.aim = { x: o.x, y: o.y, kind: 'story', other: k }; if (!idle(g) || Math.hypot(o.x - k.x, o.y - k.y) < WAKE_.apart) return false;
    const picked = Math.hypot(o.x - p.x, o.y - p.y) < WAKE_.near, gone = !picked && p.x > L.x + g.view.w * .42 && p.y < CY + 60; if (!picked && !gone) return false; const n = picked ? 1 : -1; S.flags.pods = picked ? 'picked' : 'chase'; o.way = S.flags.pods; o.u = 0; k.off = true; S.rel('hero', n); S.rel('heroine', -n); if (S.has('kryx')) S.rel('kryx', picked ? 1 : -2); if (S.has('rift-spinner') && picked) S.rel('rift-spinner', 1);
    emit(g, picked ? 'gift' : 'lampout', { x: o.x, y: o.y, to: { x: p.x, y: p.y } }); S.wait = 1.4; S.said = true; say(g, picked ? story$1.SEVEN.picked : story$1.SEVEN.chased, () => { S.said = false; S.part = 2; L.pause = false; }); return false;
  }
  const wake$1 = {
    back: back$2,
    enter(g, S) { if (S.flags.lamp === 'broken') g.lane.thin = .5; g.places.corvane = { x: right(g) + 400, y: CY - 96, look: 'corvane', t: 0, on: true, u: 0 }; if (crew(S) === 'pilot') g.places.lure = { x: X0 + (WAKE_.passage + 34) * TILE, y: CY, look: 'lure', t: 0, on: true }; },
    step(g, S, dt) {
      const L = g.lane, P = g.places, k = P.corvane, here = ['receipt', 'release', 'pods'].includes(S.at) && L.x > X0 + (WAKE_.receipt - 40) * TILE && !k.off; k.u += ((here ? 1 : 0) - k.u) * Math.min(1, dt * (k.off ? .7 : 1.1)); k.x = L.x + g.view.w * (1.9 - 1.28 * k.u); k.y = CY - 96 + Math.sin(k.t * .7) * 7; if (S.truce > 0) { S.truce -= dt; count$3(g, lang.tr('They let us by'), S.truce); }
      if (S.at === 'release' && S.said && !P.flock) P.flock = { x: k.x - 60, y: CY - 40, look: 'flock', t: 0, on: true, n: 11 }; if (S.at === 'pods' && !P.flock) P.flock = { x: L.x, y: CY + 60, look: 'flock', t: 0, on: true, n: 11 }; if (P.flock?.way) { P.flock.u += dt; if (P.flock.way === 'chase') P.flock.x -= 60 * dt; }
      // Whoever has the flank says nothing: whatever gets behind the ship is not there any more.
      if (crew(S) === 'volkov' && !L.done && (S.flank = (S.flank || 0) - dt) <= 0) { const f = g.foes.find(f => !f.gone && f !== L.boss && !f.still && f.way !== 'mid' && f.hp < 200 && f.x < g.player.x - 20 && f.x > left(g) + 10 && ['sine', 'loop', 'dive', 'chase', 'drift'].includes(f.way)); if (f) { S.flank = WAKE_.flank; f.gone = true; g.kills++; emit(g, 'boom', { x: f.x, y: f.y, r: 10, kind: f.kind }); } }
    },
  };

  // ── After him ──
  const ship = () => [
    { id: 'defend', run: hall(() => story$1.SEVEN.defend) },
    { id: 'boss', run: fight },
    { id: 'tea', mute: true, wait: 1.8, say: () => story$1.SEVEN.tea },
    { id: 'doors', run: doors(() => [[data.STAGE.slipstream, 0, { chap: 7, zone: 'C', theme: '03', call: 'down' }]]) },
  ];

  // ── The way out ──
  // Thorns, from the floor and from the ceiling: `up`, how closed they are. Whoever promised finds them open; whoever refused shoots at them for a while, and the ship waits in front of them.
  const THORNS = { tile: 44, need: 5, most: 1, half: .52, open: .16, apart: 44, front: 74 };
  function plant(g, S) {
    const w = g.world, x0 = X0 + THORNS.tile * TILE, roots = [], tall = data.ROOTS.root4.tall; for (const side of [1, -1]) for (let i = 0; i < 4; i++) { const x = x0 + (i - 1.5) * THORNS.apart + (side > 0 ? 0 : 20), out = ground$1(w, x, side) + side * 14, high = Math.abs(out - CY) + 8, k = Math.min(.95, Math.max(.4, high / tall)); roots.push({ skin: true, s: 'up', old: 9, x0: x, x, y: out, out, side, k, high: tall * k, tilt: (i - 1.5) * .05 * side, flip: i % 2 ? 1 : -1, wind: 0, flash: 0 }); }
    const how = S.ways[5] === 'A' ? 'no' : S.flags.promise || 'no'; return { x: x0, y: CY, look: 'thorns', t: 0, on: true, how, up: how === 'quiet' ? THORNS.half : THORNS.most, hurt: 0, sore: 0, roots };
  }
  const thorns = () => lang.tr('Go through the thorns');
  function pass(g, S, dt) {
    const L = g.lane, p = g.player, o = g.places.briar, F = THORNS; if (!o) return true; const near = o.x - L.x < g.view.w * .55, past = L.x > o.x + g.view.w; if (past) { delete g.places.briar; return true; } if (o.how === 'yes' && near) o.up = Math.max(F.open, o.up - dt * .55);
    if (o.how === 'no') { const shut = o.hurt < F.need; L.pause = shut && near; o.sore = Math.max(0, o.sore - dt); if (shut) { g.goal = lang.tr('Shoot the thorns to clear the way'); if (near) count$3(g, lang.tr('Keep firing'), F.need - o.hurt, o.sore > 0); g.aim = { x: o.x, y: o.y, kind: 'story' }; for (const q of g.shots) if (!q.gone && Math.abs(q.x - o.x + F.front * .4) < 26) { q.gone = true; o.sore = .3; emit(g, 'spark', { x: q.x, y: q.y }); } if (o.sore) o.hurt += dt; if (o.hurt >= F.need) emit(g, 'crumble', { x: o.x, y: o.y }); p.x = Math.min(p.x, o.x - F.front); } else o.up = Math.max(F.open, o.up - dt * .8); }
    for (const r of o.roots) { r.up = o.up; r.flash = o.sore > .2 ? .1 : 0; r.y = r.out - r.side * r.high * o.up * .6; } if (!L.down && o.roots.some(r => touchesTooth(r, p.x, p.y, 15, 5))) smash(g, 'tooth'); return false;
  }
  const gullet = () => [
    { id: 'thorns', wait: .8, say: () => story$1.SEVEN.thorns },
    { id: 'pass', run: Object.assign(pass, { goal: thorns }) },
    { id: 'near', tile: data.LANE.stop - 30, mute: true, say: () => story$1.SEVEN.near },
    { id: 'boss', run: fight },
    { id: 'heart', mute: true, run: Object.assign(spare, { goal: heart, own: true }) },
    { id: 'doors', run: doors(() => [[data.STAGE.hour, 0, { chap: 7, zone: 'N', call: 'night' }]]) },
  ];
  // The heart is there, and so is the way out. Going out is sparing it.
  const heart = () => lang.tr('Leave by the way out, or kill the heart');
  function spare(g, S, dt) {
    const L = g.lane, p = g.player; if (S.part === 2) return true; if (!S.part) { if (!S.wait && idle(g)) tell(g, S, story$1.SEVEN.heart, 1); return false; } if (!L.heart && !S.flags.heart) { S.flags.heart = 'left'; }
    if (S.flags.heart) return true; if (!g.portals.length) { g.portals.push({ to: data.STAGE.hour, x: gate(g), y: CY, leg: g.here, t: 0, mute: true, name: lang.tr('The way out') }); emit(g, 'open'); }
    const o = g.portals[0], dead = L.heart.gone, out = !L.heart.dying && !dead && o.t > 1.1 && Math.hypot(o.x - p.x, o.y - p.y) < 44; g.goal = L.heart.dying ? '' : heart(); g.aim = L.heart.dying ? null : { x: o.x, y: o.y, kind: 'story', other: L.heart }; if (!dead && !out || !idle(g)) return false;
    g.portals.length = 0; S.flags.heart = dead ? 'killed' : 'left'; S.rel(dead ? 'heroine' : 'hero', 1); if (dead) nearer(g, S, -AHEAD); else { L.heart = null; wake$3(g); g.shots.length = 0; } S.said = true; say(g, dead ? story$1.SEVEN.killed : story$1.SEVEN.spared, () => { S.said = false; S.part = 2; }); return false;
  }
  const gate = g => { const W = g.world.lane; return Math.min(g.lane.x + g.view.w * .5, W.heart ? W.x0 + W.heart.at - W.heart.wide / 2 - 62 : 1e9); };
  const down$1 = {
    back: back$2,
    enter(g, S) { g.places.briar = plant(g, S); },
    // With the lamp of the temple still on, it is so near that it can be heard through the walls.
    step(g, S, dt) { if (S.flags.beam !== 'on' || g.lane.done || boss(g) || g.talk?.stop) return; S.steps = (S.steps ?? 16) - dt; if (S.steps <= 0) { S.steps = 38; emit(g, 'beastby'); } },
  };

  // ── The night ──
  const night = () => [
    { id: 'plates', wait: 1.4, mute: true, say: () => story$1.SEVEN.plates },
    { id: 'letters', wait: 3, mute: true, say: () => story$1.SEVEN.letters },
    { id: 'line', wait: 4, mute: true, say: () => story$1.SEVEN.line },
    { id: 'goodnight', wait: 4, mute: true, say: () => story$1.SEVEN.goodnight },
    { id: 'door', wait: 2, mute: true, at: [78, 80], look: 'ajar', reach: 260, goal: () => lang.tr('Go to the door'), say: () => story$1.SEVEN.door },
    { id: 'doors', run: doors(() => [[data.STAGE.maw, 0, { chap: 8, way: 'A', call: 'last' }]]) },
  ];
  function back$2(S) { const F = S.flags; return [...backs(story$1.SEVEN, S), F.fight ? story$1.SEVEN.backfourteen : story$1.SEVEN.backany]; }
  const seven = {
    A: way(inner, { boss: 'sistole', back: back$2 }),
    L: way(long, { back: back$2, enter: g => { g.bossOf[g.here] = 2; g.beacons[g.here] = 3; } }),
    B: way(chase$1, wake$1),
    R: way(ship, { boss: 'almirante', back: back$2, enter(g) { const a = arena(g.here), p = g.player; g.beacons[g.here] = 3; p.x = a.x0 - 250; p.y = (a.y0 + a.y1) / 2; } }),
    C: way(gullet, down$1),
    N: way(night, { back: back$2, peace: true, step(g, S, dt) { g.dark = S.at === 'line' || S.at === 'goodnight' ? Math.min(.55, (g.dark || 0) + dt * .5) : Math.max(0, (g.dark || 0) - dt * .4); if (['door', 'doors'].includes(S.at) && (S.murmur = (S.murmur || 0) - dt) <= 0) { S.murmur = 7.4; emit(g, 'crowd'); } } }),
  };

  // Who is near a point, without asking every enemy one by one. The map is cut into squares and each enemy is noted in those
  // that it touches, once for each step, while the weapons work. Late in a run there are hundreds of shots and hundreds of enemies.
  // It only says who may be near, in the same order as `g.foes`: whoever asks still has to look (near, in game.js).
  const SIZE = 64, HEADS = 4096, SLACK = 14, none = [], head = new Int32Array(HEADS), wide = [];
  let next$1 = new Int32Array(8192), item = new Int32Array(8192), mark = new Int32Array(1024), used = 0, turn = 0, count$2 = 0, owner$1 = null, list = null;
  const slot = (cx, cy) => (Math.imul(cx, 73856093) ^ Math.imul(cy, 19349663)) & HEADS - 1;
  function note(f, i) {
    if (f.hull) { wide.push(i); return; } const info = data.FOES[f.kind], r = (f.r ?? info.r) + SLACK, w = info.parts ? r + Math.max(...info.parts.map(Math.abs)) : r; f.noted = [f.x, f.y];
    if (w > 400) { wide.push(i); return; }
    for (let cy = Math.floor((f.y - r) / SIZE), y1 = Math.floor((f.y + r) / SIZE); cy <= y1; cy++) for (let cx = Math.floor((f.x - w) / SIZE), x1 = Math.floor((f.x + w) / SIZE); cx <= x1; cx++) {
      if (used === item.length) { const a = new Int32Array(used * 2), b = new Int32Array(used * 2); a.set(next$1); b.set(item); next$1 = a; item = b; } const h = slot(cx, cy); item[used] = i; next$1[used] = head[h]; head[h] = used++;
    }
  }
  function gatherCrowd(g) { owner$1 = g; list = g.foes; count$2 = list.length; used = wide.length = 0; head.fill(-1); if (mark.length < count$2) mark = new Int32Array(count$2 * 2); for (let i = 0; i < count$2; i++) if (!list[i].gone) note(list[i], i); }
  const partCrowd = () => { owner$1 = list = null; };
  // A weapon has pushed or pulled an enemy: beyond what the squares allow, it is noted again.
  function shifted(g, f) { if (owner$1 !== g || !f.noted || Math.abs(f.x - f.noted[0]) + Math.abs(f.y - f.noted[1]) < SLACK - 4) return; const i = list.indexOf(f); if (i >= 0 && i < count$2) note(f, i); }
  function around(x, y, r) {
    let out = none; turn++; const add = i => { if (mark[i] === turn) return; mark[i] = turn; if (out === none) out = [i]; else out.push(i); }; for (const i of wide) add(i);
    for (let cy = Math.floor((y - r) / SIZE), y1 = Math.floor((y + r) / SIZE); cy <= y1; cy++) for (let cx = Math.floor((x - r) / SIZE), x1 = Math.floor((x + r) / SIZE); cx <= x1; cx++) for (let k = head[slot(cx, cy)]; k >= 0; k = next$1[k]) add(item[k]);
    return out.length > 1 ? out.sort((a, b) => a - b) : out;
  }
  // Calls `f` with each one that may be within `r`, until it answers true. `live`: also with those born meanwhile.
  function among(g, x, y, r, f, live = false) {
    const foes = g.foes, n = foes.length; let i = 0; if (owner$1 === g && list === foes && n >= count$2 && r < 700) { i = count$2; for (const k of around(x, y, r)) if (f(foes[k])) return; }
    for (; i < (live ? foes.length : n); i++) if (f(foes[i])) return;
  }

  // What the weapons, modules and evolutions of the arsenal are made of: things that last (`g.fx`) and what may happen to an enemy.
  // `k` says what a thing is: a shot, a zone that hurts whoever is inside, a wave that opens, a beam that is only light by now...
  const gear = (g, id) => data.GEAR[id].at[g.modules[id] || 0];
  const strength = g => 1 + g.level * .085;
  const lasting = g => (1 + gear(g, 'longburn')) * amp(g, 'duration');
  const quickly = g => 1 + gear(g, 'coil');
  const small = f => { const i = data.FOES[f.kind]; return !i.fixed && !i.boss && !i.elite && !i.lone; };
  // Those that can be hurt and are not over. New ones that come while it runs wait for the next turn.
  function each(g, f) { for (let i = 0, n = g.foes.length; i < n; i++) if (!g.foes[i].gone) f(g.foes[i]); }
  const inside$2 = (g, x, y, r, f) => { let n = 0; among(g, x, y, r, o => { if (!o.gone && near(o, x, y, r)) { n++; f(o); } }); return n; };
  const clear = (g, x, y, r) => { let n = 0; for (const b of g.bullets) if (!b.gone && (b.x - x) ** 2 + (b.y - y) ** 2 < r * r) { b.gone = true; n++; } return n; };
  const put$2 = (g, k, o) => { const q = { k, t: 0, life: 1, ...o }; if (g.fx.length < 340) g.fx.push(q); return q; };

  // ── What may happen to an enemy ────────────────────────────────────────────────────────────
  const ignite = (g, f, secs, dps) => { f.burn = Math.max(f.burn || 0, secs * lasting(g)); f.heat = Math.max(f.burn > 0 ? f.heat || 0 : 0, dps); };
  const poison = (g, f, n, secs, dps) => { f.venom = Math.min(14, (f.venom || 0) + n); f.sick = Math.max(f.sick || 0, secs * lasting(g)); f.toxin = Math.max(f.toxin || 0, dps); };
  const chill = (f, secs) => { if (!data.FOES[f.kind].lone) f.slow = Math.max(f.slow, secs); };
  // Ice stops the small ones. Elites thaw sooner, and bosses are only slowed down.
  const freeze = (f, secs, brittle) => { const i = data.FOES[f.kind]; if (i.boss || i.lone) return chill(f, secs); f.frozen = Math.max(f.frozen || 0, i.elite ? secs * .4 : secs); f.brittle = brittle || f.brittle; };
  const stun = (f, secs) => { const i = data.FOES[f.kind]; if (i.boss || i.lone) chill(f, secs); else f.snag = Math.max(f.snag || 0, i.elite ? secs * .4 : secs); };
  const silence = (f, secs, bosses) => { const i = data.FOES[f.kind]; if (!i.lone && (!i.boss || bosses)) f.hush = Math.max(f.hush || 0, i.boss ? secs / 2 : secs); };
  // Moves an enemy unless a wall is in the way. Returns false when there is one.
  function shove(g, f, dx, dy) { if (!small(f)) return true; if (boxHits(g.world, f.x + dx, f.y + dy, 5, 5)) return false; f.x += dx; f.y += dy; shifted(g, f); return true; }
  function drag(g, f, x, y, v) { const dx = x - f.x, dy = y - f.y, d = Math.hypot(dx, dy) || 1, k = Math.min(d, v); return shove(g, f, dx / d * k, dy / d * k); }
  const away$4 = (g, f, x, y, v) => { const dx = f.x - x, dy = f.y - y, d = Math.hypot(dx, dy) || 1; shove(g, f, dx / d * v, dy / d * v); };

  // ── Aiming ─────────────────────────────────────────────────────────────────────────────────
  const ahead = g => g.player.dir > 0 ? 0 : Math.PI;
  const toward = (g, x, y, reach = 420, skip) => { const f = closest(g, x, y, reach, skip); return f ? Math.atan2(f.y - y, f.x - x) : ahead(g); };
  // Where most of them are: up to `n` enemies, each in a crowd of its own.
  function thick(g, n, gap = 70) {
    const all = g.foes.filter(f => !f.gone && f.kind !== 'keeper' && seen(g, f, -30)), out = [], tried = []; for (let i = 0; i < Math.min(14, all.length); i++) { const f = all[Math.floor(g.rng() * all.length)]; if (tried.some(t => t.f === f)) continue; tried.push({ f, n: all.reduce((s, o) => s + ((o.x - f.x) ** 2 + (o.y - f.y) ** 2 < gap * gap ? 1 + (data.FOES[o.kind].boss || data.FOES[o.kind].elite ? 6 : 0) : 0), 0) }); }
    tried.sort((a, b) => b.n - a.n); for (const { f } of tried) if (out.length < n && out.every(o => Math.hypot(o.x - f.x, o.y - f.y) > gap)) out.push(f); for (const { f } of tried) if (out.length < n && !out.includes(f)) out.push(f); return out;
  }

  // ── Beams ──────────────────────────────────────────────────────────────────────────────────
  // How far something goes in a straight line. `breaks`: it opens the walls that can be broken.
  function cast(g, x, y, a, len, breaks = 0) { const c = Math.cos(a), s = Math.sin(a); for (let d = 0; d < len; d += 7) { const px = x + c * d, py = y + s * d; if (!solidAt(g.world, px, py)) continue; const i = Math.floor(py / TILE) * MAP_W + Math.floor(px / TILE); if (!breaks) { return d; } if (g.world.hp.get(i) == null) return d; hitTile(g, px, py, breaks); } return len; }
  function across(f, x, y, c, s, len, w) { const i = data.FOES[f.kind], r = i.r + w; for (const p of i.parts || [0]) { const dx = f.x + p * (f.head == null ? f.dir : Math.cos(f.head)) - x, dy = f.y + (f.head == null ? 0 : p * Math.sin(f.head)) - y, d = dx * c + dy * s; if (d > -r * .4 && d < len + r * .4 && Math.abs(dy * c - dx * s) < r) return true; } return false; }
  // Hurts all it crosses and leaves its light for a moment. Returns whom it touched, from near to far.
  function ray$1(g, { x, y, a, len, w = 4, dmg, id, tone = 'rift', life = .16, breaks = 0, through = false, quiet = false, first = false, skip, then }) {
    const c = Math.cos(a), s = Math.sin(a), far = Math.min(through ? len : cast(g, x, y, a, len, breaks), rebound(g, x, y, a, len, w, dmg, tone, life)), hit = []; each(g, f => { if (!skip?.has(f) && across(f, x, y, c, s, far, w)) hit.push(f); }); hit.sort((p, q) => (p.x - q.x) * c + (p.y - q.y) * s); if (first) hit.length = Math.min(1, hit.length); const end = first && hit.length ? Math.max(0, (hit[0].x - x) * c + (hit[0].y - y) * s) : far;
    if (tone) put$2(g, 'beam', { x, y, a, len: end, w, tone, life }); for (const f of hit) { strike(g, f, dmg, id, quiet); then?.(f); } several(g, hit.length); return Object.assign(hit, { end });
  }
  // In the desert, where a crystal stops a ray of the ship power, or as far as it goes; from there on it burns whoever is in its way, the ship too, and leaves its light.
  function rebound(g, x, y, a, len, w, dmg, tone, life = .16) {
    if (!g.lane || !g.world.lane?.mirrors) return len; const { path, hits } = lightPath(g.world, x, y, a, len, true); if (!hits.length) return len; ringing(g, hits, true); sear(g, path, { w, dmg: dmg * worth(g).damage * data.LANE.aboard.power * data.MIRROR.own, share: data.LANE.hit.normal });
    if (tone) for (let i = 1; i < path.length - 1; i++) { const [p, q] = [path[i], path[i + 1]]; put$2(g, 'beam', { x: p[0], y: p[1], a: Math.atan2(q[1] - p[1], q[0] - p[0]), len: Math.hypot(q[0] - p[0], q[1] - p[1]), w, tone, life }); } return Math.hypot(path[1][0] - x, path[1][1] - y);
  }
  // Lightning that goes from one enemy to the next.
  function leap(g, x, y, n, reach, dmg, id, skip = new Set()) { const path = [[x, y]], hit = []; for (let i = 0; i < n; i++) { const f = closest(g, x, y, reach, skip); if (!f) break; skip.add(f); hit.push(f); ({ x, y } = f); path.push([x, y]); } for (const f of hit) strike(g, f, dmg, id, true); if (hit.length) g.lines.push({ path, t: 0, life: .2 }); return hit; }
  // Lightning on everyone in sight.
  function storm(g, dmg, id, most = 40) { const p = g.player; let n = 0; each(g, f => { if (n >= most || !seen(g, f, -10) || f.kind === 'crate') return; n++; g.lines.push({ path: n % 3 ? [[f.x + (g.rng() - .5) * 60, f.y - 130], [f.x, f.y]] : [[p.x, p.y], [f.x, f.y]], t: 0, life: .22 }); strike(g, f, dmg, id, true); }); if (n) emit(g, 'arc'); several(g, n); return n; }

  // ── Shots ──────────────────────────────────────────────────────────────────────────────────
  // `then`: for each enemy it hits. `end`: when it is over. `bounce`: walls it may leave. `turn`: how much it steers. `ghost`: walls do not stop it.
  function shot(g, o) { const q = { r: 4, life: 2.4, pierce: 0, bounce: 0, ...o, k: 'shot', t: 0, hit: new Set() }, v = q.steady ? 1 : quickly(g); q.vx *= v; q.vy *= v; if (!q.blast) q.pierce += (g.modules.piercing ? gear(g, 'piercing') : 0) + (g.ship === 'railgun'); if (g.fx.length < 300) g.fx.push(q); return q; }
  const fan = (g, n, wide, f) => { for (let i = 0; i < n; i++) f((i - (n - 1) / 2) * wide, i); };
  const throwAt = (a, v) => ({ vx: Math.cos(a) * v, vy: Math.sin(a) * v });
  function finish(g, q) { if (q.gone) return; q.gone = true; if (q.blast) blast(g, q.x, q.y, q.blast * stats(g).area, q.dmg, q.id); q.end?.(q); }
  function fly(g, q, dt) {
    const p = g.player; q.mind?.(q, dt); if (q.gone) return;
    if (q.turn) { if (!q.prey || q.prey.gone) q.prey = closest(g, q.x, q.y, q.sees || 420, q.skip); if (q.prey) { const v = Math.hypot(q.vx, q.vy), a = turnTo(Math.atan2(q.vy, q.vx), Math.atan2(q.prey.y - q.y, q.prey.x - q.x), q.turn * dt); q.vx = Math.cos(a) * v; q.vy = Math.sin(a) * v; } }
    // In the desert the crystals send it back, whatever it goes through; one that bursts does it there (rules/echoes.js).
    const x = q.x, y = q.y, L = g.lane && g.world.lane; if (L?.mirrors && !q.blast) { if (sent(g, q, dt, 0)) { q.turn = 0; q.mind = q.cage = null; q.hit = new Set(); } if (stings(g, q)) { finish(g, q); return; } } else { q.x += q.vx * dt; q.y += q.vy * dt; const m = L?.mirrors && inMirror(L, q.x, q.y); if (m) { shattered(g, q, m); finish(g, q); return; } }
    // `cage`: it never leaves the screen.
    if (q.cage) { const W = g.view.w - 8, H = g.view.h - 8, dx = q.x - p.x, dy = q.y - p.y; if (Math.abs(dx) > W && Math.sign(q.vx) === Math.sign(dx)) { q.vx *= -1; corner(q, x, y); } if (Math.abs(dy) > H && Math.sign(q.vy) === Math.sign(dy)) { q.vy *= -1; corner(q, x, y); } if (Math.abs(dx) > W + 60 || Math.abs(dy) > H + 60) { q.x = p.x + Math.max(-W, Math.min(W, dx)); q.y = p.y + Math.max(-H, Math.min(H, dy)); q.path = null; } } else if (Math.abs(q.x - p.x) > g.view.w + 60 || Math.abs(q.y - p.y) > g.view.h + (q.high || 60)) { q.gone = true; return; }
    if (!q.ghost && solidAt(g.world, q.x, q.y) && !(L?.mirrors && inMirror(L, q.x, q.y))) {
      if (q.wall) { q.wall(q); if (q.gone) return; }
      if (q.bounce-- > 0) { const side = solidAt(g.world, q.x, y), up = solidAt(g.world, x, q.y); if (side || !up) q.vx *= -1; if (up || !side) q.vy *= -1; q.x = x; q.y = y; corner(q, x, y); q.hit.clear(); q.turned?.(q, up && !side); emit(g, 'spark', { x, y, wall: true }); } else { hitTile(g, q.x, q.y, q.dmg); emit(g, 'spark', { x, y, wall: true }); q.x = x; q.y = y; finish(g, q); return; }
    }
    if (q.arm > 0) { q.arm -= dt; return; }
    among(g, q.x, q.y, q.r, f => { if (f.gone || !near(f, q.x, q.y, q.r) || q.hit.has(f) || q.skip?.has(f)) return false; q.hit.add(f); if (q.blast) { finish(g, q); q.then?.(f, q); return true; } strike(g, f, q.dmg, q.id, q.quiet); emit(g, 'spark', { x: q.x, y: q.y }); q.then?.(f, q); if (q.gone) return true; if (q.pierce-- <= 0) { finish(g, q); return true; } return false; });
  }
  const corner = (q, x, y) => { (q.path ||= []).push([x, y]); if (q.path.length > 5) q.path.shift(); };

  // ── The rest of the things ─────────────────────────────────────────────────────────────────
  const KIND = {
    shot: fly, beam() {}, mark() {},
    // Hurts whoever is inside every `gap` seconds. `pull`: drags them in. `eats`: bullets. `vx`, `vy`: it moves. `with`: it goes with something.
    zone(g, z, dt) {
      if (z.with) { z.x = z.with.x + (z.dx || 0); z.y = z.with.y + (z.dy || 0); } else if (z.vx || z.vy) { const x = z.x + z.vx * dt, y = z.y + z.vy * dt; if (solidAt(g.world, x, y)) z.vx = z.vy = 0; else { z.x = x; z.y = y; } }
      z.mind?.(z, dt); if (z.wait > 0) { z.wait -= dt; return; } if (z.eats) clear(g, z.x, z.y, z.r); if (z.pull) among(g, z.x, z.y, z.from, f => { if (!f.gone && Math.abs(f.x - z.x) < z.from && Math.abs(f.y - z.y) < z.from && Math.hypot(f.x - z.x, f.y - z.y) > 6) { drag(g, f, z.x, z.y, z.pull * dt); if (small(f)) f.slow = Math.max(f.slow, .2); } });
      if ((z.beat = (z.beat ?? .05) - dt) <= 0) { z.beat = z.gap || .3; several(g, inside$2(g, z.x, z.y, z.r, f => { if (z.dmg) strike(g, f, z.dmg, z.id, true); z.then?.(f, z); })); }
    },
    // Opens from its centre and touches each one once. `half`: only to one side. `clears`: bullets.
    wave(g, z) { const u = Math.min(1, z.t / z.life), r = z.r = z.reach * (1 - (1 - u) ** 1.7); if (z.with) { z.x = z.with.x; z.y = z.with.y; } z.done ||= new Set(); if (z.clears) clear(g, z.x, z.y, r); let n = 0; among(g, z.x, z.y, r, f => { if (f.gone || z.done.has(f) || !near(f, z.x, z.y, r)) return; z.done.add(f); n++; if (z.dmg) strike(g, f, z.dmg, z.id, z.quiet); z.then?.(f, z); }); several(g, n); },
  };
  const kinds = KIND;
  function stepFx(g, dt) {
    for (let i = 0; i < g.fx.length; i++) { const q = g.fx[i]; if (q.gone) continue; q.t += dt; if (q.t >= q.life) { if (q.k === 'shot') finish(g, q); else { q.gone = true; q.end?.(q); } continue; } KIND[q.k]?.(g, q, dt); }
    g.fx = g.fx.filter(q => !q.gone);
  }

  // The powers of the twenty ships of data/fleet.js, and what they do by themselves.
  const TAU$5 = Math.PI * 2, rnd$2 = (g, n) => (g.rng() - .5) * n, heal$3 = (g, n) => mend(g, n);
  const pop = (g, s, f, q) => { s.held.delete(f); (s.pops ||= []).push({ x: q.x, y: q.y, t: s.t }); if (s.pops.length > 20) s.pops.shift(); blast(g, q.x, q.y, 50, 74 * strength(g), 'nova'); };
  const POWERS = {
    bathy(g, s, beat) { const p = g.player; if (beat(.24)) for (const k of [-1, 1]) shot(g, { look: 'grenade', id: 'nova', x: p.x + rnd$2(g, 30), y: p.y + k * 10, vx: p.vx * .3 + rnd$2(g, 190), vy: k * (90 + g.rng() * 130), r: 7, life: .5 + g.rng() * .5, dmg: 62 * strength(g), blast: 62, steady: true }); },
    nacre(g, s, beat) { const p = g.player; if (!beat(.4)) return; s.n = (s.n || 0) + .35; for (let i = 0; i < 8; i++) shot(g, { look: 'pearl', id: 'nova', x: p.x, y: p.y, ...throwAt(s.n + i / 8 * TAU$5, 290), turn: 3.4, r: 6, life: 2.2, pierce: 2, dmg: 27 * strength(g) }); },
    arsenal(g, s, beat) { const p = g.player; if (!beat(.13)) return; const k = (s.n = (s.n || 0) + 1) % 2 ? 1 : -1; shot(g, { look: 'torpedo', id: 'nova', x: p.x, y: p.y + k * 9, ...throwAt((p.dir > 0 ? 0 : Math.PI) + p.dir * k * (.3 + g.rng() * .6), 330), turn: 5, r: 8, life: 2.6, dmg: 58 * strength(g), blast: 48 }); },
    icebreaker(g, s, beat) { const p = g.player; if (!beat(1)) return; put$2(g, 'wave', { look: 'sound', id: 'nova', x: p.x, y: p.y, reach: 270, life: .8, dmg: 46 * strength(g), clears: true, then: f => freeze(f, 1.6) }); for (let i = 0; i < 18; i++) shot(g, { look: 'shard', id: 'nova', x: p.x, y: p.y, ...throwAt(i / 18 * TAU$5 + s.t, 380), r: 5, life: 1.4, pierce: 2, dmg: 26 * strength(g) }); emit(g, 'slash'); },
    corsair(g, s, beat) { const p = g.player; if (!beat(.34)) return; s.shot = s.t; for (const k of [-1, 1]) for (let i = 0; i < 4; i++) shot(g, { look: 'shell', id: 'nova', x: p.x + (i - 1.5) * 13, y: p.y + k * 9, vx: p.dir * 70 + (i - 1.5) * 62, vy: k * 350, r: 6, life: 1.1, dmg: 40 * strength(g), blast: 34 }); emit(g, 'flare', { x: p.x, y: p.y }); },
    biodome(g, s, beat, dt) { const p = g.player; heal$3(g, 3 * dt); if (!beat(.8)) return; const spots = thick(g, 2, 90); for (const q of spots.length ? spots : [{ x: p.x + p.dir * 100, y: p.y }]) put$2(g, 'zone', { look: 'acid', id: 'nova', x: q.x, y: q.y, r: 56, life: 3, gap: .4, dmg: 12 * strength(g), then: f => poison(g, f, 1, 4, 3 * strength(g)) }); },
    dynamo(g, s, beat) { if (beat(.45)) storm(g, 34 * strength(g), 'nova', 26); clear(g, g.player.x, g.player.y, 90); },
    obsidian(g, s, beat) { const p = g.player; if (!beat(.5)) return; for (const q of thick(g, 2, 80)) { put$2(g, 'zone', { look: 'fire', id: 'nova', x: q.x, y: q.y, r: 44, life: 2.2, gap: .3, dmg: 13 * strength(g), then: f => ignite(g, f, 2, 8 * strength(g)) }); blast(g, q.x, q.y, 48, 40 * strength(g), 'nova'); } for (let i = 0; i < 9; i++) shot(g, { look: 'hot', id: 'nova', x: p.x, y: p.y, ...throwAt(g.rng() * TAU$5, 330), r: 4, life: 1.2, dmg: 20 * strength(g), pierce: 1 }); },
    // An eight lying down: the second sun goes half a turn behind the first.
    ribbon(g, s, beat) { const p = g.player; s.suns = [0, 1].map(i => { const a = s.t * 4.4 + i * Math.PI; return { x: p.x + Math.sin(a) * 165, y: p.y + Math.sin(a * 2) * 74, a }; }); for (const q of s.suns) clear(g, q.x, q.y, 34); if (beat(.08)) for (const q of s.suns) inside$2(g, q.x, q.y, 30, f => strike(g, f, 27 * strength(g), 'nova', true)); },
    comet(g, s, beat) { const p = g.player; if (beat(.11)) shot(g, { look: 'star', id: 'nova', x: p.x + rnd$2(g, g.view.w * 2.3) - p.dir * 70, y: p.y - g.view.h - 30, vx: p.dir * 130, vy: 400, r: 10, life: 2.4, ghost: true, steady: true, high: 90, dmg: 66 * strength(g), pierce: 3 }); },
    triplane(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .15); if (beat(.05)) for (let i = 0; i < 3; i++) shot(g, { look: 'round', id: 'nova', x: p.x, y: p.y, ...throwAt(s.t * 7 + i / 3 * TAU$5, 460), r: 4, life: 1.2, pierce: 1, dmg: 21 * strength(g) }); },
    raven(g, s, beat) { const p = g.player; if (beat(.07)) shot(g, { look: 'quill', id: 'nova', x: p.x, y: p.y, ...throwAt((p.dir > 0 ? Math.PI : 0) + rnd$2(g, 2.6), 390), turn: 6, ghost: true, r: 6, life: 2.4, pierce: 4, dmg: 31 * strength(g) }); },
    grappler(g, s, beat) { const p = g.player, a = s.t * 5.2, R = 112 * Math.min(1, s.t * 3, (s.life - s.t) * 4); s.ball = { x: p.x + Math.cos(a) * R, y: p.y + Math.sin(a) * R, a }; const b = s.ball; clear(g, b.x, b.y, 36); for (const i of [-18, 0, 18]) for (const j of [-18, 0, 18]) hitTile(g, b.x + i, b.y + j, 30); if (beat(.09)) inside$2(g, b.x, b.y, 32, f => { strike(g, f, 52 * strength(g), 'nova'); away$4(g, f, p.x, p.y, 16); }); },
    dragonfly(g, s, beat) { const p = g.player; if (beat(.5)) { put$2(g, 'wave', { look: 'sound', id: 'nova', x: p.x, y: p.y, with: p, reach: 230, life: .45, dmg: 34 * strength(g), clears: true, quiet: true, then: f => { away$4(g, f, p.x, p.y, 46); chill(f, .8); } }); emit(g, 'slash'); } },
    lancer(g, s, beat) { const p = g.player; if (s.t < .5) return; if (!beat(.1)) return; const a = (p.dir > 0 ? 0 : Math.PI) + p.dir * Math.sin((s.t - .5) * 2.7) * .55; s.a = a; const x = p.x + Math.cos(a) * 34, y = p.y + Math.sin(a) * 14, c = Math.cos(a), k = Math.sin(a); ray$1(g, { x, y, a, len: g.view.w * 2, w: 15, dmg: 34 * strength(g), id: 'nova', tone: 'rose', life: .15, through: true, quiet: true }); for (const b of g.bullets) if ((b.x - x) * c + (b.y - y) * k > 0 && Math.abs((b.y - y) * c - (b.x - x) * k) < 20) b.gone = true; },
    rocket(g, s, beat, dt) { const p = g.player; p.inv = Math.max(p.inv, .15); slide(g.world, p, p.dir * 270 * dt, 0, 15, 7); if (beat(.09)) { put$2(g, 'zone', { look: 'fire', id: 'nova', x: p.x - p.dir * 36, y: p.y, r: 26, life: 1.6, gap: .25, dmg: 14 * strength(g), then: f => ignite(g, f, 2, 7 * strength(g)) }); inside$2(g, p.x + p.dir * 14, p.y, 34, f => strike(g, f, 44 * strength(g), 'nova')); } if (s.t >= s.life) { p.inv = Math.max(p.inv, .8); blast(g, p.x, p.y, 170, 190 * strength(g), 'nova'); emit(g, 'collapse', { x: p.x, y: p.y }); } },
    mercy(g, s, beat, dt) { const p = g.player; if (!s.given) { s.given = true; heal$3(g, 25); } heal$3(g, 5 * dt); clear(g, p.x, p.y, 60); if (beat(.5)) inside$2(g, p.x, p.y, 165, f => { stun(f, .7); strike(g, f, 17 * strength(g), 'nova', true); }); },
    eagle(g, s, beat, dt) { const p = g.player, W = g.view.w + 60; s.flock ||= []; if (beat(.24) && s.t < s.life - 1) s.flock.push({ x: p.x - p.dir * W, y: p.y + rnd$2(g, g.view.h * 1.7), dir: p.dir, done: new Set() }); for (const b of s.flock) { b.x += b.dir * 560 * dt; for (const q of g.bullets) if (Math.abs(q.x - b.x) < 30 && Math.abs(q.y - b.y) < 22) q.gone = true; each(g, f => { if (!b.done.has(f) && near(f, b.x, b.y, 27)) { b.done.add(f); strike(g, f, 96 * strength(g), 'nova'); } }); } s.flock = s.flock.filter(b => (b.x - p.x) * b.dir < W); },
    racer(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .15); if (beat(.16)) { const { x, y, dir } = p; put$2(g, 'image', { x, y, dir, life: .5, end: q => blast(g, q.x, q.y, 58, 60 * strength(g), 'nova') }); inside$2(g, x, y, 30, f => strike(g, f, 40 * strength(g), 'nova')); } },
    // Small ones go up inside a bubble. The others only get wet.
    bubble(g, s, beat, dt) {
      const p = g.player; s.held ||= new Map(); p.inv = Math.max(p.inv, .15); clear(g, p.x, p.y, 70);
      if (beat(.22)) { let n = 4; each(g, f => { if (n > 0 && s.held.size < 26 && small(f) && !s.held.has(f) && f.kind !== 'crate' && near(f, p.x, p.y, 290)) { n--; s.held.set(f, { x: f.x, y: f.y, t: 0, seed: g.rng() * 9 }); } else if (!small(f) && near(f, p.x, p.y, 150)) strike(g, f, 27 * strength(g), 'nova', true); }); if (n < 4) emit(g, 'bubble'); }
      for (const [f, q] of [...s.held]) { if (f.gone) { s.held.delete(f); continue; } q.t += dt; stun(f, .2); const y = q.y - 30 * dt; if (!boxHits(g.world, q.x, y, 6, 6)) q.y = y; f.x = q.x + Math.sin(q.t * 4 + q.seed) * 4; f.y = q.y; if (q.t > 2 || s.t >= s.life || q.t > .35 && Math.hypot(p.x - f.x, p.y - f.y) < 32) pop(g, s, f, q); }
    },
  };
  // How much more a hit does, by ship and by whom it finds.
  function sharp(g, f) { if (g.ship === 'icebreaker') return f.slow > 0 || f.frozen > 0 ? 1.35 : 1; if (g.ship === 'raven') return f.hp >= f.maxHp ? 1.4 : 1; if (g.ship === 'lancer') return Math.hypot(f.x - g.player.x, f.y - g.player.y) > 200 ? 1.25 : 1; return 1; }
  const might = g => g.ship === 'comet' ? 1 + .04 * Math.min(15, depth(g)) : g.ship === 'triplane' ? 1 + .05 * Math.min(5, Math.floor((g.streak || 0) / 25)) : 1;
  const slips = g => { if (g.ship !== 'ribbon' || g.rng() >= .125) return false; g.player.inv = Math.max(g.player.inv, .35); emit(g, 'dodge', { x: g.player.x, y: g.player.y }); return true; };
  // The hull has been hit, or a shield charge has broken.
  function stung(g, shield, out) { const p = g.player; if (!shield) g.streak = 0; if (out && g.ship === 'nacre') heal$3(g, 10); if (!shield && g.ship === 'obsidian') put$2(g, 'wave', { look: 'fire', id: 'nova', x: p.x, y: p.y, reach: 150, life: .5, dmg: 45 * strength(g), clears: true, then: f => ignite(g, f, 3, 9 * strength(g)) }); }
  function fleetHabits(g, dt) {
    const p = g.player;
    if (g.ship === 'dynamo' && (g.tick = (g.tick ?? 3) - dt) <= 0) { g.tick = 3; for (const skip = new Set(); skip.size < 3;) { const f = closest(g, p.x, p.y, 260, skip); if (!f) break; skip.add(f); g.lines.push({ path: [[p.x - p.dir * 20, p.y], [f.x, f.y]], t: 0, life: .2 }); strike(g, f, 30 * strength(g), 'nova', true); emit(g, 'arc'); } }
    if (g.ship === 'rocket') { g.pad ??= g.here; if (g.pad !== g.here) { g.pad = g.here; g.hope = Math.max(g.hope, 100); } }
    if (g.ship === 'dragonfly') for (const b of g.bullets) if (!b.grazed && !b.gone && (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 900) { b.grazed = true; g.hope = Math.min(100, g.hope + 1.5 * stats(g).hope); emit(g, 'spark', { x: b.x, y: b.y }); }
  }

  // The weapons of tiers 2 to 4: what each one does when it fires. Their numbers are in data/arsenal.js; the pieces they are made of, in tools.js.
  const TAU$4 = Math.PI * 2, view = g => Math.hypot(g.view.w, g.view.h);
  // A short name for what a weapon leaves in the place where something happened.
  const flames = (g, x, y, r, dmg, life = 2, id = 'fire') => put$2(g, 'zone', { look: 'fire', x, y, r, dmg, life: life * lasting(g), id, gap: .3, then: f => ignite(g, f, 1, dmg) });
  const pool = (g, x, y, r, dmg, life, id = 'spit', more) => put$2(g, 'zone', { look: 'acid', x, y, r, dmg, life: life * lasting(g), id, gap: .3, ...more });
  function splinters(g, x, y, n, dmg, id, more = {}) { const turn = g.rng() * TAU$4; for (let i = 0; i < n; i++) shot(g, { id, look: 'shard', x, y, ...throwAt(turn + i / n * TAU$4, 330), r: 3, dmg, life: .42, arm: .04, quiet: true, ...more }); }
  function wave(g, o) { return put$2(g, 'wave', { x: g.player.x, y: g.player.y, life: .5, tone: 'cyan', ...o }); }

  // ── Lasers that bounce ─────────────────────────────────────────────────────────────────────
  const bolts = g => g.fx.reduce((n, q) => n + (q.id === 'bouncer' && q.k === 'shot'), 0);
  function bolt(g, x, y, a, w, copies = 0) {
    const light = rank(g, 'endlesslight'), kal = rank(g, 'kaleidoscope'), hall = rank(g, 'mirrors'), most = light ? light.most : kal ? kal.most : 36; if (bolts(g) >= most) return null; const gain = 1 + (hall?.gain || 0) + (kal?.gain || 0) + (light?.gain || 0);
    return shot(g, { id: 'bouncer', look: 'bolt', x, y, ...throwAt(a, 430), r: 4, dmg: w.dmg * (light ? .55 : 1) * gain, pierce: w.pierce, bounce: light ? 1e6 : w.bounce, life: light ? 1e6 : 2.8, cage: !!light, copies, quiet: !!light,
      turned(q, flat) { if (q.copies-- > 0) { const c = Math.atan2(flat ? q.vy : -q.vy, flat ? -q.vx : q.vx), o = bolt(g, q.x, q.y, c, w, q.copies); if (o) { o.vx = Math.cos(c) * Math.hypot(q.vx, q.vy); o.vy = Math.sin(c) * Math.hypot(q.vx, q.vy); } } } });
  }
  // Mines wait for someone to come near.
  const mine = (g, x, y, w, s, seeds = w.seeds || 0) => put$2(g, 'mine', { id: 'mines', x, y, life: 11 * lasting(g), dmg: w.dmg, blast: w.blast * s.area, seeds, arm: .35, small: !seeds && !!w.seeds });
  kinds.mine = (g, m, dt) => { if ((m.arm -= dt) > 0) return; const f = closest(g, m.x, m.y, 60); if (!f || !near(f, m.x, m.y, 17)) return; m.gone = true; blast(g, m.x, m.y, m.blast, m.dmg, 'mines'); for (let i = 0; i < m.seeds; i++) { const a = i / m.seeds * TAU$4 + m.t, x = m.x + Math.cos(a) * 46, y = m.y + Math.sin(a) * 46; if (!solidAt(g.world, x, y)) put$2(g, 'mine', { id: 'mines', x, y, life: 9, dmg: m.dmg * .5, blast: m.blast * .75, seeds: 0, arm: .5, small: true }); } };
  // Three rays, or more, that turn; with others near, beams between them.
  kinds.pylon = (g, q, dt) => { if ((q.beat = (q.beat ?? .3) - dt) > 0) return; q.beat = .55; q.turn = (q.turn || 0) + .37; for (let i = 0; i < q.rays; i++) { const a = q.turn + i / q.rays * TAU$4; shot(g, { id: 'pylon', look: 'rune', x: q.x, y: q.y - 8, ...throwAt(a, 300), r: 4, dmg: q.dmg, pierce: 1, life: 1.1, quiet: true }); } if (q.net) for (const o of g.fx) if (o.k === 'pylon' && o !== q && o.born < q.born) { const a = Math.atan2(o.y - q.y, o.x - q.x); ray$1(g, { x: q.x, y: q.y, a, len: Math.hypot(o.x - q.x, o.y - q.y), w: 6, dmg: q.dmg * 1.4, id: 'pylon', tone: 'red', life: .5, through: true, quiet: true }); } };
  kinds.jelly = (g, q, dt) => {
    const p = g.player; q.x += (Math.cos(q.t * .7 + q.seed) * 16 + (Math.abs(q.x - p.x) > 210 ? Math.sign(p.x - q.x) * 80 : 0)) * dt; q.y += (Math.sin(q.t * 1.1 + q.seed) * 14 + (Math.abs(q.y - p.y) > 130 ? Math.sign(p.y - q.y) * 50 : 0)) * dt; if (q.lure) inside$2(g, q.x, q.y, 190, f => drag(g, f, q.x, q.y, 34 * dt)); if ((q.beat -= dt) > 0) return; q.beat = .5; const hit = leap(g, q.x, q.y, 2, q.reach, q.dmg, 'jelly'); if (hit.length) q.lit = q.t;
    if (q.link && hit.length) { const o = g.fx.find(o => o.k === 'jelly' && o !== q && Math.hypot(o.x - q.x, o.y - q.y) < 260); if (o) ray$1(g, { x: q.x, y: q.y, a: Math.atan2(o.y - q.y, o.x - q.x), len: Math.hypot(o.x - q.x, o.y - q.y), w: 5, dmg: q.dmg, id: 'jelly', tone: 'rose', through: true, quiet: true }); }
  };
  function jelly(g, x, y, w, s, scale = 1, more = 0) { const deep = rank(g, 'deepbloom'); return put$2(g, 'jelly', { x, y, seed: g.rng() * 6, beat: .3 + g.rng() * .3, scale, life: w.life * lasting(g) * (more < (deep?.born || 0) && scale < 1 ? .6 : 1), reach: w.reach * s.area * scale * (1 + (deep?.wide || 0)), dmg: w.dmg * scale * (1 + (deep?.gain || 0)), link: w.link, lure: !!deep, end(q) { if (more > 0) for (const k of [-1, 1]) jelly(g, q.x + k * 14, q.y, w, s, scale * .78, more - 1); } }); }
  // A half moon: it goes out in an arc, crosses the other one ahead of the ship and, from level 4, comes back the same way.
  kinds.moon = (g, q, dt) => {
    const T = .85, u = q.t / T, back = u > 1, v = back ? 2 - u : u, x = q.x0 + q.dir * v * 250, y = q.y0 + Math.sin(v * Math.PI * 1.35) * q.wide * q.side; q.a = Math.atan2(y - (q.y ?? y), x - (q.x ?? x)); q.x = x; q.y = y; q.hit ||= new Set(); if (back && !q.turned) { q.turned = true; q.hit.clear(); }
    each(g, f => { if (!q.hit.has(f) && near(f, x, y, q.r)) { q.hit.add(f); strike(g, f, q.dmg, 'crescent'); } }); const cut = q.side > 0 && rank(g, 'guillotine'); if (cut && !q.left && v > .74) { q.left = true; put$2(g, 'zone', { look: 'saw', id: 'crescent', x: q.x0 + q.dir * 185, y: q.y0, r: q.r + 17, dmg: cut.dmg, gap: .14, life: cut.life * lasting(g), pull: cut.pull, from: 120, then: f => { if (cut.end && small(f) && f.hp < f.maxHp * cut.end) strike(g, f, f.hp * 3 + 9, 'crescent', true); } }); }
  };
  // Goes up, chooses a prey and dives.
  function javelin(g, x, y, w, more = {}) { return shot(g, { id: 'javelin', look: 'javelin', x, y, vx: 0, vy: 0, r: 5, dmg: w.dmg, ghost: true, life: 2.6, pierce: 1, high: 200, ...more, mind(q, dt) { if (q.t < q.rise) { q.vy = -260 * (1 - q.t / q.rise * .7); q.vx = q.side; return; } if (!q.dived) { q.dived = true; const f = q.goal || closest(g, q.x + (g.rng() - .5) * 260, q.y + 130, 340, q.taken); q.taken?.add(f); const a = f ? Math.atan2(f.y - q.y, f.x - q.x) : 1.57 + g.player.dir * -0.5; q.vx = Math.cos(a) * 560; q.vy = Math.sin(a) * 560; } } }); }
  // The bomber crosses the screen and lets its bombs go.
  function bombers(g, w, s, ways) { ways.forEach((way, i) => put$2(g, 'bomber', { ...way, life: way.time || 1.7, wait: i * .35, left: way.bombs, n: way.bombs, dmg: w.dmg, blast: w.blast * s.area, fire: w.walls })); }
  kinds.bomber = (g, q, dt) => { const u = q.t / q.life; q.x = q.x0 + (q.x1 - q.x0) * u; q.y = q.y0 + (q.y1 - q.y0) * u; while (q.left > 0 && u > .12 + (q.n - q.left) / q.n * .78) { q.left--; bomb(g, q.x, q.y, q.dmg, q.blast, q.fire); } };
  const bomb = (g, x, y, dmg, r, walls) => put$2(g, 'bomb', { x, y, life: .42, r, end() { if (walls) for (let a = -r; a <= r; a += 12) for (let b = -r; b <= r; b += 12) hitTile(g, x + a, y + b, 200); blast(g, x, y, r, dmg, 'bomber'); } });
  // A column of light: first the mark, then the light. `vx`: it moves sideways.
  const column = (g, x, w, s, more) => put$2(g, 'column', { x, y: g.player.y, w: w.width * s.area, dmg: w.dmg, warn: .4, life: .95, id: 'orbital', ...more });
  kinds.column = (g, q, dt) => { if (q.t < q.warn) return; q.x += (q.vx || 0) * dt; if (!q.lit) { q.lit = true; emit(g, 'blast', { x: q.x, y: q.at ?? g.player.y, r: q.w * 1.3, small: true }); } q.done ||= new Map(); let n = 0; each(g, f => { if (Math.abs(f.x - q.x) > q.w + data.FOES[f.kind].r || !seen(g, f, 0) || q.t - (q.done.get(f) ?? -9) < (q.vx ? .5 : 9)) return; q.done.set(f, q.t); n++; strike(g, f, q.dmg, q.id); }); several(g, n); };
  // A wall of acid that moves on and opens.
  kinds.tide = (g, q, dt) => {
    const p = g.player, u = q.t / q.life; q.x += q.dir * q.v * dt; q.h = Math.min(q.most, q.h + q.open * dt); q.done ||= new Set(); let n = 0; if (q.full) q.y = p.y; each(g, f => { if (q.done.has(f) || Math.abs(f.x - q.x) > 12 + data.FOES[f.kind].r || Math.abs(f.y - q.y) > q.h + data.FOES[f.kind].r) return; q.done.add(f); n++; strike(g, f, q.dmg * (q.full ? 1 : 1 - u * .35), 'acidwave', true); f.shred = q.shred; f.bare = 5 * lasting(g); if (g.fused.pandemic) poison(g, f, 1, 4, 4); }); several(g, n);
    if (q.pools && (q.drip = (q.drip ?? .15) - dt) <= 0) { q.drip = .3; pool(g, q.x, q.y + (g.rng() - .5) * q.h, 20, 12, 2.4, 'acidwave'); } if (q.back && !q.turned && Math.abs(q.x - p.x) > g.view.w - 20) { q.turned = true; q.dir *= -1; q.done.clear(); q.life += 1.6; }
  };
  // A rift from side to side: whoever is on it is hurt.
  kinds.tear = (g, q, dt) => { if ((q.beat = (q.beat ?? .15) - dt) > 0) return; q.beat = .3; const c = Math.cos(q.a), s = Math.sin(q.a); let n = 0; each(g, f => { if (across(f, q.x, q.y, c, s, q.len, q.w)) { n++; strike(g, f, q.dmg, 'tear', true); } }); several(g, n); };
  // Time stands still in a strip. What they should have taken comes at the end.
  kinds.still = (g, q, dt) => { g.player; each(g, f => { if ((q.whole ? seen(g, f, 0) : Math.abs(f.x - q.x) < q.w) && !data.FOES[f.kind].lone && f.kind !== 'devourer') { f.debt ??= 0; if (!q.held.has(f)) q.held.add(f); stun(f, .1); } }); for (const b of g.bullets) if (q.whole || Math.abs(b.x - q.x) < q.w) { b.x -= b.vx * dt; b.y -= b.vy * dt; } };
  // The hook: it takes its catch with it.
  kinds.hook = (g, q, dt) => {
    const p = g.player, f = q.f; if (f.gone) { q.gone = true; return; } q.x = f.x; q.y = f.y; const a = q.swing ? q.t * 4.4 + q.i / q.of * TAU$4 : ahead(g) + Math.sin(q.t * 3.4) * 1.3, R = q.swing ? 92 : 80, tx = p.x + Math.cos(a) * R, ty = p.y + Math.sin(a) * R * .9; const i = data.FOES[f.kind]; if (!i.boss && !i.fixed && !i.lone) { const dx = tx - f.x, dy = ty - f.y, d = Math.hypot(dx, dy) || 1, k = Math.min(d, (i.elite ? 230 : 400) * dt); f.x += dx / d * k; f.y += dy / d * k; f.snag = .1; shifted(g, f); }
    if ((q.beat = (q.beat ?? 0) - dt) <= 0) { q.beat = .22; strike(g, f, q.dmg * .35, 'harpoon', true); several(g, inside$2(g, f.x, f.y, i.r + 10, o => { if (o !== f) { strike(g, o, q.dmg, 'harpoon'); away$4(g, o, f.x, f.y, 14); } })); }
  };
  // The net: those inside share what hurts one of them.
  kinds.net = (g, q, dt) => {
    const p = g.player, tow = rank(g, 'trawler'); q.catch = q.catch.filter(f => !f.gone); if (!q.catch.length) { q.gone = true; return; } let x = 0, y = 0; for (const f of q.catch) { x += f.x; y += f.y; } q.x = x / q.catch.length; q.y = y / q.catch.length; const to = tow ? { x: p.x - p.dir * 86, y: p.y } : q;
    for (const f of q.catch) { f.snag = Math.max(f.snag || 0, .1); if (Math.hypot(f.x - to.x, f.y - to.y) > 26 && !drag(g, f, to.x, to.y, (tow ? 330 : 70) * dt) && tow?.slam && !(f.bump > g.time)) { f.bump = g.time + .6; strike(g, f, tow.slam, 'net'); } } if (tow) for (const o of g.shards) if (Math.hypot(o.x - q.x, o.y - q.y) < 110) o.pulled = true;
  };
  kinds.nanites = (g, q, dt) => {
    if (!q.prey || q.prey.gone) { if (q.prey && q.tide) q.n = Math.min(q.tide, q.n + 1); q.prey = closest(g, q.x, q.y, 460); } const p = g.player, to = q.prey || p, d = Math.hypot(to.x - q.x, to.y - q.y); if (d > 700) { q.x = p.x; q.y = p.y; } const v = Math.min(d, q.v * dt); if (d > 1) { q.x += (to.x - q.x) / d * v; q.y += (to.y - q.y) / d * v; } if ((q.beat = (q.beat || 0) - dt) > 0) return; q.beat = .2; several(g, inside$2(g, q.x, q.y, 9 + Math.sqrt(q.n) * 2, f => { strike(g, f, q.dmg * q.n * (f === q.prey ? 1 : .4), 'nanites', true); if (f.gone && q.tide) q.n = Math.min(q.tide, q.n + 1); }));
  };
  const slash = (g, f, dmg, a) => { put$2(g, 'slash', { x: f.x, y: f.y, a, life: .2 }); strike(g, f, dmg, 'blades'); };

  // ── What each weapon does ──────────────────────────────────────────────────────────────────
  const ARMS = {
    bouncer(g, w) { const p = g.player, hall = rank(g, 'mirrors'); let n = 0; for (let i = 0; i < w.shots; i++) { const a = [-1.0472, 1.0472, 0, -2.0944, 2.0944, 3.1416][i % 6] + Math.floor(i / 6) * .25; if (bolt(g, p.x + p.dir * 12, p.y, p.dir > 0 ? a : Math.PI - a, w, hall?.copies || 0)) n++; } if (n) emit(g, 'shot'); },
    saw(g, w, s) { const p = g.player; for (const k of w.rear ? [1, -1] : [1]) for (const at of w.reach > 20 ? [0, 1] : [0]) { const x = p.x + p.dir * k * (24 + at * 18), r = 17 * s.area; hitTile(g, x + p.dir * k * 10, p.y, w.dmg); several(g, inside$2(g, x, p.y, r, f => { if (at && near(f, x - p.dir * k * 18, p.y, r)) return; strike(g, f, w.dmg, 'saw', true); if (w.slow) chill(f, .6); if (g.rng() < .3) emit(g, 'spark', { x: (x + f.x) / 2, y: (p.y + f.y) / 2 }); })); } },
    halo(g, w) { for (const h of g.kit.halos) if (!h.out) inside$2(g, h.x, h.y, 12, f => strike(g, f, w.dmg, 'halo', true)); },
    plasma(g, w, s) { const p = g.player, len = w.reach * s.area; for (const k of w.rear ? [1, -1] : [1]) { let n = 0; each(g, f => { const dx = (f.x - p.x) * p.dir * k, r = data.FOES[f.kind].r; if (dx < -r || dx > len + r || Math.abs(f.y - p.y) > 9 + dx * .36 + r) return; n++; strike(g, f, w.dmg, 'plasma', true); ignite(g, f, w.burn, w.dmg * 1.3); }); several(g, n); } g.kit.flame = { len, rear: w.rear, t: g.time }; if (w.trail && g.rng() < .22) flames(g, p.x + p.dir * len * (.5 + g.rng() * .5), p.y + (g.rng() - .5) * 50, 22 * s.area, w.dmg * .8, 2.2, 'plasma'); },
    mines(g, w, s) { const p = g.player; if (g.fx.reduce((n, q) => n + (q.k === 'mine'), 0) > 26) return; fan(g, w.shots, 24, k => mine(g, p.x - p.dir * (22 + Math.abs(k) * .4), p.y + k, w, s)); },
    rail(g, w, s) { const p = g.player; let again = w.again || 0; const fire = late => { const crits = g.kit.crits; ray$1(g, { x: p.x + p.dir * 14, y: p.y, a: ahead(g), len: g.view.w * 1.7, w: w.width * s.area, dmg: w.dmg, id: 'rail', tone: 'gold', life: .32, breaks: 999 }); emit(g, 'rail'); if (g.kit.crits > crits && again-- > 0) put$2(g, 'mark', { life: .16, end: fire }); }; fire(); p.vx -= p.dir * 70; },
    disc(g, w) { const p = g.player; fan(g, w.shots, .5, a => { a += ahead(g); if (w.loose) { shot(g, { id: 'disc', look: 'disc', x: p.x, y: p.y, ...throwAt(a + .4, 330), r: 11, dmg: w.dmg, pierce: 1e6, bounce: 1e6, cage: true, life: w.loose, mind(q) { if (q.t > (q.beat || 0)) { q.beat = q.t + .7; q.hit.clear(); } } }); return; } shot(g, { id: 'disc', look: 'disc', x: p.x, y: p.y, ...throwAt(a, 340), r: 11, dmg: w.dmg, pierce: 1e6, life: 3, wall(q) { if (!q.home) { q.home = true; q.hit.clear(); } q.ghost = true; }, mind(q, dt) { if (!q.home && Math.hypot(q.x - p.x, q.y - p.y) > w.dist) { q.home = q.ghost = true; q.hit.clear(); } if (q.home) { const d = Math.hypot(p.x - q.x, p.y - q.y) || 1; if (d < 16) { q.gone = true; return; } q.vx += ((p.x - q.x) / d * 390 - q.vx) * Math.min(1, dt * 9); q.vy += ((p.y - q.y) / d * 390 - q.vy) * Math.min(1, dt * 9); } } }); }); },
    flakgun(g, w, s) { const p = g.player, a = toward(g, p.x, p.y, 330); shot(g, { id: 'flakgun', look: 'shell', x: p.x + Math.cos(a) * 14, y: p.y + Math.sin(a) * 8, ...throwAt(a, 330), r: 6, dmg: w.dmg * 1.5, life: .4, end(q) { emit(g, 'blast', { x: q.x, y: q.y, r: 22, small: true }); splinters(g, q.x, q.y, w.frags, w.dmg, 'flakgun', { look: 'hot', life: .36, end: w.again && (o => { blast(g, o.x, o.y, 17 * s.area, w.dmg * .55, 'micro'); }) }); } }); emit(g, 'missile'); },
    venom(g, w) { const p = g.player, a = toward(g, p.x, p.y, 330), pl = rank(g, 'plague'); fan(g, w.shots, .13, k => shot(g, { id: 'venom', look: 'dart', x: p.x, y: p.y, ...throwAt(a + k, 460), r: 3, dmg: w.dmg, quiet: true, then: f => poison(g, f, 1, pl ? 1e4 : w.life, w.dps * (1 + (pl?.gain || 0))) })); emit(g, 'shot'); },
    quillburst(g, w) { const p = g.player, turn = g.rng() * TAU$4; for (let i = 0; i < w.shots; i++) shot(g, { id: 'quillburst', look: 'quill', x: p.x, y: p.y, ...throwAt(turn + i / w.shots * TAU$4, 390), r: 4, dmg: w.dmg, pierce: w.pierce, life: 1, quiet: true }); emit(g, 'slash'); },
    shuriken(g, w) { const p = g.player, done = new Set(), win = rank(g, 'winter'); for (let i = 0; i < w.shots; i++) { const f = closest(g, p.x, p.y, 360, done); if (f) done.add(f); const a = f ? Math.atan2(f.y - p.y, f.x - p.x) : ahead(g) + (i - .5) * .3, cold = o => { if (win) freeze(o, win.ice); else if (w.ice) freeze(o, 1.1); else chill(o, 1.6); }; shot(g, { id: 'shuriken', look: 'star', x: p.x, y: p.y, ...throwAt(a, 330), r: 8, dmg: w.dmg, then: cold, end: q => splinters(g, q.x, q.y, w.frags, w.dmg * .45, 'shuriken', { look: 'ice', skip: q.hit, then: win?.cold ? cold : o => chill(o, .8) }) }); } },
    ember(g, w, s) { const ring = late => wave(g, { id: 'ember', look: 'fire', tone: 'orange', reach: w.reach * s.area, dmg: w.dmg, life: .55, with: g.player, then: f => ignite(g, f, w.burn, w.dmg * .3) }); ring(); if (w.twice) put$2(g, 'mark', { life: .3, end: ring }); g.kit.fed = Math.min(1, g.kit.fed + .12); emit(g, 'flare', { x: g.player.x, y: g.player.y }); },
    ricochet(g, w) { const p = g.player, a = toward(g, p.x, p.y, 360); fan(g, w.shots, .16, k => shot(g, { id: 'ricochet', look: 'round', x: p.x, y: p.y, ...throwAt(a + k, 420), r: 4, dmg: w.dmg, bounce: w.bounce, pierce: w.bounce, quiet: true, turned(q) { if (w.gain) q.dmg *= 1 + w.gain; }, then(f, q) { if (q.pierce < 1) return; if (w.gain) q.dmg *= 1 + w.gain; const o = closest(g, q.x, q.y, 170, q.hit), b = o ? Math.atan2(o.y - q.y, o.x - q.x) : g.rng() * TAU$4, v = Math.hypot(q.vx, q.vy); q.vx = Math.cos(b) * v; q.vy = Math.sin(b) * v; } })); emit(g, 'shot'); },
    grenade(g, w, s) { const p = g.player, dark = rank(g, 'blackout'); const toss = (x, y, hops, skip) => shot(g, { id: 'grenade', look: 'grenade', x, y, ...throwAt(toward(g, x, y, 380, skip), 250), r: 7, turn: 5, dmg: w.dmg, blast: w.blast, life: 1.6, skip, end(q) { inside$2(g, q.x, q.y, w.blast * s.area, f => { silence(f, w.hush); skip.add(f); }); emit(g, 'arc'); if (dark) put$2(g, 'zone', { look: 'dark', id: 'grenade', x: q.x, y: q.y, r: dark.wide * s.area, life: dark.life * lasting(g), gap: .35, dmg: 9, then: f => { silence(f, .6, dark.boss); if (g.weapons.arc && g.rng() < .35) leap(g, f.x, f.y, 3, 110, 14, 'arc'); } }); if (hops > 0 && closest(g, q.x, q.y, 260, skip)) toss(q.x, q.y, hops - 1, skip); } }); for (let i = 0; i < w.shots; i++) { const skip = new Set(); if (i) { const f = closest(g, p.x, p.y, 380); if (f) skip.add(f); } toss(p.x, p.y, w.hops, skip); } },
    sonic(g, w, s) { const p = g.player, ring = n => wave(g, { id: 'sonic', look: 'sound', tone: 'green', reach: w.reach * s.area, dmg: w.dmg, clears: true, life: .42, with: p, then: f => { away$4(g, f, p.x, p.y, w.push * .5); away$4(g, f, p.x, p.y, w.push * .5); if (n) stun(f, .9); } }); ring(0); if (w.twice) put$2(g, 'mark', { life: .4, end: () => ring(1) }); emit(g, 'gravity'); },
    gravbomb(g, w, s) { const p = g.player, f = thick(g, 1)[0], x = f ? f.x : p.x + p.dir * 140, y = f ? f.y : p.y, fall = n => put$2(g, 'zone', { look: 'gravity', id: 'gravbomb', x, y, r: 26, dmg: 6, life: 1.2, pull: w.pull, from: 120 * s.area, gap: .25, mind() { if (w.twice) for (const q of g.shards) if (Math.hypot(q.x - x, q.y - y) < 160) q.pulled = true; }, end() { blast(g, x, y, w.blast * s.area, w.dmg, 'gravbomb'); emit(g, 'collapse', { x, y }); if (n) fall(0); } }); fall(w.twice ? 1 : 0); },
    nanites(g, w) { let q = g.kit.nano; if (!q || q.gone) q = g.kit.nano = put$2(g, 'nanites', { x: g.player.x, y: g.player.y, life: 1e9, n: w.count }); q.n = Math.max(q.n, w.count); q.v = w.speed; q.dmg = w.dmg; q.tide = w.tide; },
    cryoray(g, w, s) { const p = g.player, done = new Set(); for (let i = 0; i < w.beams; i++) { const f = closest(g, p.x, p.y, w.reach, done); if (!f) return; done.add(f); const a = Math.atan2(f.y - p.y, f.x - p.x); ray$1(g, { x: p.x, y: p.y, a, len: Math.hypot(f.x - p.x, f.y - p.y) + 8, w: 4 * s.area, dmg: w.dmg, id: 'cryoray', tone: 'rift', life: .13, quiet: true, then: o => { chill(o, .5); if (o.frozen > 0) return; o.cold = (o.cold || 0) + w.cd; if (o.cold >= w.need) { o.cold = 0; freeze(o, w.ice * lasting(g), true); o.shatter = w.shatter; } } }); } },
    spit(g, w, s) { const p = g.player; for (const f of [...thick(g, w.shots, 60), ...Array(3)].slice(0, w.shots)) { const x = f ? f.x : p.x + p.dir * (90 + g.rng() * 90), y = f ? f.y : p.y + (g.rng() - .5) * 110, d = Math.hypot(x - p.x, y - p.y), t = Math.max(.15, d / 330); shot(g, { id: 'spit', look: 'blob', x: p.x, y: p.y, vx: (x - p.x) / t, vy: (y - p.y) / t, r: 5, dmg: w.dmg, life: t, steady: true, end: q => pool(g, q.x, q.y, w.blast * s.area, w.dmg, w.life, 'spit', { grow: w.grow }) }); } },
    harpoon(g, w) { const p = g.player, all = g.foes.filter(f => !f.gone && !f.asleep && !data.FOES[f.kind].lone && !data.FOES[f.kind].fixed && !data.FOES[f.kind].boss && f.kind !== 'devourer' && Math.hypot(f.x - p.x, f.y - p.y) < w.reach).sort((a, b) => b.maxHp - a.maxHp).slice(0, w.shots); all.forEach((f, i) => { strike(g, f, w.dmg, 'harpoon'); if (!f.gone) put$2(g, 'hook', { f, x: f.x, y: f.y, life: w.life * amp(g, 'duration'), dmg: w.dmg, swing: w.swing, i, of: all.length }); }); if (!all.length) g.timers.harpoon = .4; else emit(g, 'slash'); },
    orbital(g, w, s) { const p = g.player; if (w.sweep) { column(g, p.x - g.view.w, w, s, { vx: g.view.w * 2 / 1.7, life: 2.1 }); return; } const all = thick(g, w.shots, 80); if (!all.length) { g.timers.orbital = .4; return; } for (const f of all) column(g, f.x, w, s, { at: f.y }); },
    blades(g, w, s) { const p = g.player, all = g.foes.filter(f => !f.gone && f.kind !== 'keeper' && (w.any ? seen(g, f, -10) : near(f, p.x, p.y, w.reach * s.area))); if (!all.length) { g.timers.blades = .12; return; } for (let i = 0; i < w.shots && all.length; i++) slash(g, all.splice(Math.floor(g.rng() * all.length), 1)[0], w.dmg, g.rng() * TAU$4); emit(g, 'slash'); },
    splitter(g, w, s) { const p = g.player, a = toward(g, p.x, p.y, 380), done = new Set(), fire = (x, y, a, len, dmg, tone, skip) => ray$1(g, { x, y, a, len, w: 5 * s.area, dmg, id: 'splitter', tone, life: .26, first: true, skip }); for (let k = 0; k < w.shots; k++) { const [f] = fire(p.x, p.y, a + (k ? (k % 2 ? 1 : -1) * .25 * Math.ceil(k / 2) : 0), 380, w.dmg, 'rose', done); if (!f) continue; done.add(f); const limbs = (from, n, dmg, deep) => { const kids = []; for (let i = 0; i < n; i++) { const o = closest(g, from.x, from.y, w.reach * s.area, done), b = o ? Math.atan2(o.y - from.y, o.x - from.x) : a + (i - (n - 1) / 2) * .6; if (o) { done.add(o); kids.push(o); } fire(from.x, from.y, b, w.reach * s.area, dmg, ['gold', 'green', 'rift'][i % 3], new Set([from])); } if (deep) for (const o of kids.slice(0, 3)) limbs(o, 3, dmg * .7); }; limbs(f, w.limbs, w.dmg * .8, w.again); } emit(g, 'laser'); },
    singcannon(g, w, s) { const p = g.player, a = ahead(g); for (let i = 0; i < w.shots * (w.twin ? 2 : 1); i++) { const twin = w.twin, side = i % 2 ? 1 : -1, y0 = Math.floor(i / (twin ? 2 : 1)) * 44; put$2(g, 'zone', { look: 'hole', id: 'singcannon', x: p.x + p.dir * 30, y: p.y + y0, vx: twin ? 0 : Math.cos(a) * 62, vy: 0, r: w.blast * s.area, dmg: w.dmg, gap: .16, life: w.life * lasting(g), pull: 130, from: 60 + w.blast * 2.2, eats: true, ...(twin && { x0: p.x + p.dir * 40, y0: p.y + y0, mind(z) { z.x = z.x0 + z.dir0 * z.t * 58 + Math.cos(z.t * 2.6) * 42 * side; z.y = z.y0 + Math.sin(z.t * 2.6) * 42 * side; }, }) }).dir0 = p.dir; } emit(g, 'gravity'); },
    pylon(g, w) { const p = g.player, n = w.net ? 3 : 1; for (let i = 0; i < n; i++) { let x = p.x + (n > 1 ? Math.cos(i * 2.094 - 1.57) * 100 : p.dir * 60), y = p.y + (n > 1 ? Math.sin(i * 2.094 - 1.57) * 84 : 0); if (solidAt(g.world, x, y)) { x = p.x; y = p.y; } put$2(g, 'pylon', { x, y, rays: w.rays, dmg: w.dmg, net: w.net, life: w.life * lasting(g) * (n > 1 ? .6 : 1), born: g.time + i * .001 }); } emit(g, 'warn'); },
    tear(g, w, s) { const p = g.player, W = g.view.w, all = thick(g, w.count, 90); for (let i = 0; i < w.count; i++) { const f = all[i], y = f ? f.y : p.y + (i - 1) * 80, a = (g.rng() - .5) * .5, len = W * 2.1; put$2(g, 'tear', { x: p.x - Math.cos(a) * W * 1.05, y: y - Math.sin(a) * W * 1.05, a, len, w: w.width * s.area, dmg: w.dmg, life: w.life * lasting(g), seed: g.rng() * 9 }); } emit(g, 'rift', { x: p.x, y: p.y, own: true }); },
    timelance(g, w, s) { const p = g.player, f = thick(g, 1, w.width)[0], held = new Set(); put$2(g, 'still', { x: f ? f.x : p.x + p.dir * 140, y: p.y, w: w.width / 2 * s.area, whole: w.whole, life: w.life * amp(g, 'duration'), held, end() { for (const o of held) { const due = o.debt || 0; o.debt = null; o.snag = 0; if (!o.gone) strike(g, o, w.dmg + due * w.gain, 'debt'); } emit(g, 'collapse', { x: p.x, y: p.y }); } }); emit(g, 'warn'); },
    dyingstar(g, w) { const p = g.player, less = 1 - p.hull / Math.max(1, g.kit.top); wave(g, { id: 'dyingstar', look: 'star', tone: 'gold', reach: view(g), dmg: w.dmg * (1 + Math.max(0, less) * 1.8), life: .7, with: p }); emit(g, 'flare', { x: p.x, y: p.y }); },
    torpedo(g, w) { const p = g.player, re = rank(g, 'reaction'); fan(g, w.shots, 26, k => shot(g, { id: 'torpedo', look: 'torpedo', x: p.x + p.dir * 10, y: p.y + k, ...throwAt(ahead(g), 90), r: 9, turn: 1.2, dmg: w.dmg, blast: w.blast, life: 3.6, mind(q, dt) { const v = 1 + dt * 1.5; if (Math.hypot(q.vx, q.vy) < 300) { q.vx *= v; q.vy *= v; } }, end: re && (() => {}) })); emit(g, 'missile'); },
    crescent(g, w, s) { const p = g.player; for (let i = 0; i < w.shots; i++) put$2(g, 'moon', { x0: p.x, y0: p.y, dir: p.dir, side: i % 2 ? 1 : -1, wide: i < 2 ? 62 : 104, r: w.size * s.area, dmg: w.dmg, life: w.back ? 1.7 : .85 }); emit(g, 'slash'); },
    javelin(g, w) { const p = g.player, taken = new Set(); fan(g, w.shots, 15, (k, i) => javelin(g, p.x + k * .3, p.y - 6, w, { side: k * 1.7, rise: .42 + i * .025, blast: w.blast, taken })); emit(g, 'missile'); },
    net(g, w) { const tow = rank(g, 'trawler'), most = Math.max(w.most, tow?.most || 0), f = thick(g, 1)[0]; if (!f) { g.timers.net = .4; return; } const all = g.foes.filter(o => !o.gone && small(o) && !o.net && Math.hypot(o.x - f.x, o.y - f.y) < 95).sort((a, b) => Math.hypot(a.x - f.x, a.y - f.y) - Math.hypot(b.x - f.x, b.y - f.y)).slice(0, most); if (!all.length) { g.timers.net = .4; return; } const q = put$2(g, 'net', { x: f.x, y: f.y, catch: all, share: w.share, life: w.life * lasting(g) * (tow ? 1.4 : 1), end: () => { for (const o of all) if (o.net === q) o.net = null; } }); for (const o of all) { o.net = q; strike(g, o, w.dmg, 'net'); } emit(g, 'slash'); },
    bonelance(g, w) { const p = g.player; fan(g, w.shots, 30, k => lance(g, p.x + p.dir * 10, p.y + k, ahead(g), w)); emit(g, 'slash'); },
    // With an empty mouth it spits what it has: a small shot.
    mawcannon(g, w) { const p = g.player, k = g.kit; const n = Math.max(2, k.eaten), a = toward(g, p.x, p.y, 380); k.eaten = 0; for (let i = 0; i < Math.max(1, w.shots || 1); i++) shot(g, { id: 'mawcannon', look: 'gulp', x: p.x + p.dir * 18, y: p.y, ...throwAt(a, 300), r: 7 + n * .9, size: n, dmg: w.dmg * n, pierce: w.pierce }); emit(g, 'burst', { x: p.x, y: p.y, r: 10, look: 'acid' }); },
    jelly(g, w, s) { const p = g.player, deep = rank(g, 'deepbloom'); let n = g.fx.reduce((s, q) => s + (q.k === 'jelly' && q.scale === 1), 0); for (; n < w.count; n++) jelly(g, p.x + (g.rng() - .5) * 170, p.y + (g.rng() - .5) * 120, w, s, 1, deep?.born || 0); g.timers.jelly = 1; },
    chain(g, w, s) { const lash = (from, to, delay) => put$2(g, 'lash', { from, to, reach: w.reach * s.area, dmg: w.dmg, life: .26, wait: delay, dir: g.player.dir }); if (w.full) { lash(-1.6, 4.7, 0); lash(1.6, -4.7, .3); } else { lash(-1.6, 1.6, 0); if (w.back) lash(1.6, -1.6, .3); } emit(g, 'slash'); },
    acidwave(g, w, s) { const p = g.player, big = rank(g, 'blacktide'), one = (dir, x = p.x) => put$2(g, 'tide', { x, y: p.y, dir, v: 230, h: big ? g.view.h : 18 * w.size, most: big ? g.view.h : 74 * w.size * s.area, open: 62 * w.size * s.area, dmg: w.dmg * (1 + (big?.gain || 0)), shred: Math.max(w.shred, big?.shred || 0), pools: w.pools, full: !!big, back: big?.back, life: big ? 2.4 : 1.5 }); one(p.dir); if (w.rear) one(-p.dir); if (big?.twice) put$2(g, 'mark', { life: .45, end: () => one(p.dir) }); emit(g, 'burst', { x: p.x, y: p.y, r: 16, look: 'acid' }); },
    vortex(g, w, s) { const p = g.player; for (let i = 0; i < w.shots; i++) put$2(g, 'zone', { look: 'whirl', id: 'vortex', x: p.x - p.dir * (46 + i * 74), y: p.y, r: 34 * s.area, dmg: w.dmg, gap: .2, pull: w.pull, from: 130 * s.area, life: w.life * lasting(g), end: w.burst ? z => blast(g, z.x, z.y, 62 * s.area, w.burst, 'vortex') : null }); emit(g, 'gravity'); },
    suns(g, w, s) { for (const q of g.kit.suns) if (!q.out) several(g, inside$2(g, q.x, q.y, w.size * s.area * q.k, f => { strike(g, f, w.dmg * (rank(g, 'solarcrown') ? rank(g, 'solarcrown').dmg / 20 : 1), 'suns', true); ignite(g, f, 1.4, w.dmg * .4); })); const [a, b] = g.kit.suns; if (w.ray && a && !a.out && !rank(g, 'solarcrown')) ray$1(g, { x: a.x, y: a.y, a: Math.atan2(b.y - a.y, b.x - a.x), len: Math.hypot(b.x - a.x, b.y - a.y), w: 5, dmg: w.dmg * .8, id: 'suns', tone: 'gold', life: .2, through: true, quiet: true }); },
    bomber(g, w, s) { const p = g.player, W = g.view.w + 60, raid = rank(g, 'raid'); if (raid) { const all = thick(g, raid.spots, 80), ways = all.map((f, i) => ({ x0: f.x - 150, y0: f.y - 90, x1: f.x + 150, y1: f.y + 90, bombs: 3, time: .8 })); if (!ways.length) { g.timers.bomber = .4; return; } bombers(g, { ...w, dmg: w.dmg * (1 + raid.gain), walls: raid.walls }, s, ways); return; } const f = thick(g, 1)[0], y = f ? f.y : p.y; bombers(g, w, s, Array.from({ length: w.shots }, (_, i) => ({ x0: p.x - p.dir * W * (i % 2 ? -1 : 1), x1: p.x + p.dir * W * (i % 2 ? -1 : 1), y0: y + (i % 2 ? 70 : 0), y1: y + (i % 2 ? 70 : 0), bombs: w.bombs }))); emit(g, 'missile'); },
    mortar(g, w, s) { const p = g.player, all = thick(g, w.shots, 34); for (let i = 0; i < w.shots; i++) { const f = all[i % Math.max(1, all.length)], x = f ? f.x + (i >= all.length ? (g.rng() - .5) * 50 : 0) : p.x + p.dir * (80 + i * 40), y = f ? f.y : p.y + (g.rng() - .5) * 80, t = .75 + i * .06; put$2(g, 'shell', { x0: p.x, y0: p.y, x1: x, y1: y, x: p.x, y: p.y, life: t, end() { blast(g, x, y, w.blast * s.area, w.dmg, 'mortar'); if (w.fire) flames(g, x, y, 28 * s.area, 12, 2.4, 'mortar'); } }); } emit(g, 'missile'); },
  };
  kinds.shell = (g, q) => { const u = q.t / q.life; q.x = q.x0 + (q.x1 - q.x0) * u; q.y = q.y0 + (q.y1 - q.y0) * u - Math.sin(u * Math.PI) * 90; };
  kinds.lash = (g, q, dt) => { if (q.wait > 0) { q.wait -= dt; q.t = 0; return; } const p = g.player, was = q.a ?? q.from; q.a = q.from + (q.to - q.from) * Math.min(1, q.t / (q.life * .8)); q.x = p.x; q.y = p.y; q.done ||= new Set(); const kill = rank(g, 'executioner'); let n = 0, fell = false; each(g, f => { if (q.done.has(f) || !near(f, p.x, p.y, q.reach)) return; const a = Math.atan2(f.y - p.y, (f.x - p.x) * q.dir), lo = Math.min(was, q.a) - .15, hi = Math.max(was, q.a) + .15; if (![a, a + TAU$4, a - TAU$4].some(v => v >= lo && v <= hi)) return; q.done.add(f); n++; strike(g, f, q.dmg * (kill && f.hp < f.maxHp / 2 ? kill.gain : 1), 'chain'); if (f.gone) fell = true; }); several(g, n); if (fell && kill?.again && !q.more) { q.more = true; put$2(g, 'lash', { ...q, k: undefined, t: 0, a: null, done: null, wait: .3, from: q.to, to: q.from, more: true }).k = 'lash'; } };
  // A lance flies, stops and stays in the air. Whoever touches it is hurt.
  function lance(g, x, y, a, w, far = 190, more = {}) { const ice = rank(g, 'glacier'); return shot(g, { id: 'bonelance', look: 'lance', x, y, ...throwAt(a, 520), r: 6, dmg: w.dmg, pierce: 1e6, life: far / 520, a, then: ice && (f => freeze(f, 1)), end(q) { put$2(g, 'stuck', { x: q.x, y: q.y, a, dmg: w.dmg * .45, life: w.life * lasting(g), frags: w.frags, ice, ...more, end(z) { if (z.frags) splinters(g, z.x, z.y, z.frags, w.dmg * .4, 'bonelance', { look: 'quill' }); } }); } }); }
  kinds.stuck = (g, q, dt) => { if (q.guard) clear(g, q.x, q.y, 20); if ((q.beat = (q.beat ?? 0) - dt) > 0) return; q.beat = .3; const c = Math.cos(q.a), s = Math.sin(q.a); each(g, f => { if (across(f, q.x - c * 22, q.y - s * 22, c, s, 44, 5)) { strike(g, f, q.dmg, 'bonelance', true); if (q.ice) freeze(f, .8); } }); };

  // ── Each instant ───────────────────────────────────────────────────────────────────────────
  // What goes with the ship whether it fires or not: the ring drones, the suns and the mouth.
  function carry(g, dt, level) {
    const p = g.player, k = g.kit, halo = level('halo'), suns = level('suns'), maw = level('mawcannon');
    if (halo) {
      while (k.halos.length < halo.count) k.halos.push({ x: p.x, y: p.y }); k.halos.length = halo.count; const ease = 1 - Math.exp(-11 * dt); k.halos.forEach((h, i) => { if (h.out) return; const [dx, dy] = halo.count === 1 ? [58, 0] : halo.count === 2 ? [56, i ? 25 : -25] : [[70, 0], [46, 42], [46, -42]][i % 3]; h.x += (p.x + p.dir * dx - h.x) * ease; h.y += (p.y + dy + Math.sin(g.time * 2 + i) * 3 - h.y) * ease; });
      const gild = (q, copy) => { if (q.halo || !(q.vx || q.vy)) return; for (const h of k.halos) if (!h.out && (q.x - h.x) ** 2 + (q.y - h.y) ** 2 < 420) { q.halo = true; q.dmg *= 1 + halo.gain; h.lit = g.time; if (halo.split) copy(q); return; } }, turn = (q, a) => { const v = Math.hypot(q.vx, q.vy), b = Math.atan2(q.vy, q.vx) + a; return { vx: Math.cos(b) * v, vy: Math.sin(b) * v, a: (q.a || 0) + a }; };
      for (let i = 0, n = g.shots.length; i < n; i++) gild(g.shots[i], q => { q.dmg *= .62; g.shots.push({ ...q, ...turn(q, .2), hit: null }); Object.assign(q, turn(q, -0.1)); }); for (let i = 0, n = g.fx.length; i < n; i++) if (g.fx[i].k === 'shot' && g.fx.length < 260) gild(g.fx[i], q => { q.dmg *= .62; g.fx.push({ ...q, ...turn(q, .2), hit: new Set(q.hit), path: null }); });
    } else k.halos.length = 0;
    if (suns) {
      const crown = rank(g, 'solarcrown'), s = level.area; while (k.suns.length < 2) k.suns.push({ x: p.x, y: p.y, k: 1 }); k.orbit += suns.spin * dt; k.suns.forEach((q, i) => { if (q.out > 0) { q.out -= dt; q.x = p.x; q.y = p.y; return; } q.out = 0; const a = k.orbit + i * Math.PI, R = (crown ? 34 : suns.reach) * s; q.k = crown ? 1 + crown.most * k.fed : 1; q.x = p.x + Math.cos(a) * R; q.y = p.y + Math.sin(a) * R * (crown ? .8 : 1); q.r = suns.size * s * q.k; if (crown?.eats) clear(g, q.x, q.y, q.r + 4); }); if (crown) k.fed = Math.max(0, k.fed - dt * .025);
    } else k.suns.length = 0;
    if (maw) { const x = p.x + p.dir * 22, r = maw.reach * level.area; k.mouth = { x, y: p.y, r, full: k.eaten / maw.most }; if (k.eaten < maw.most) { const n = clear(g, x, p.y, r); if (n) { k.eaten = Math.min(maw.most, k.eaten + n); k.gulped = g.time; } } } else k.mouth = null;
    stepFx(g, dt);
  }
  // Fire, poison and the rest go on by themselves, twice a second.
  function ail(g, dt) {
    const pl = rank(g, 'plague'); each(g, f => {
      if (f.hush > 0) { f.hush -= dt; f.wait = Math.max(f.wait, .35); if (f.wind > 0) f.wind += dt; } if (f.bare > 0 && (f.bare -= dt) <= 0) f.shred = 0; if (f.frozen > 0 && g.fused.winter) clear(g, f.x, f.y, data.FOES[f.kind].r + 7); if (!(f.burn > 0) && !(f.sick > 0)) return; if (f.burn > 0) f.burn -= dt; if (f.sick > 0 && (f.sick -= dt) <= 0) f.venom = 0;
      if ((f.itch = (f.itch ?? .5) - dt) > 0) return; f.itch = .5; if (f.sick > 0) { strike(g, f, f.venom * f.toxin * .5, 'poison', true); if (pl && !f.gone && g.rng() < .3) { let n = pl.spread; for (const o of g.foes) { if (n <= 0) break; if (o !== f && !o.gone && !(o.venom > 2) && Math.hypot(o.x - f.x, o.y - f.y) < 74) { n--; poison(g, o, 1, 1e4, f.toxin); } } } } if (!f.gone && f.burn > 0) strike(g, f, f.heat * .5, 'burn', true);
    });
  }

  // What the evolutions of data/evolutions.js do. Those that only change a number of a weapon or a module are read there, with `rank`.
  const TAU$3 = Math.PI * 2, count$1 = (g, f) => g.fx.reduce((n, q) => n + !!f(q), 0), fast = g => Math.hypot(g.player.vx, g.player.vy) > stats(g).speed * .82;
  const gold = (g, x, y, a, dmg, id, v = 420, pierce = 1) => g.shots.push({ id, kind: 'pulse', x, y, ...throwAt(a, v), r: 4, dmg, pierce, gold: true });
  // Goes out, and comes back hurting again.
  function boomerang(g, o, dist) { const p = g.player; return shot(g, { r: 6, pierce: 1e6, life: 4, x: p.x, y: p.y, ...o, wall(q) { if (!q.home) q.hit.clear(); q.home = q.ghost = true; }, mind(q, dt) { if (!q.home && Math.hypot(q.x - p.x, q.y - p.y) > dist) { q.home = q.ghost = true; q.hit.clear(); } if (q.home) { const d = Math.hypot(p.x - q.x, p.y - q.y) || 1; if (d < 16) q.gone = true; q.vx += ((p.x - q.x) / d * 420 - q.vx) * Math.min(1, dt * 9); q.vy += ((p.y - q.y) / d * 420 - q.vy) * Math.min(1, dt * 9); } } }); }

  // ── A weapon has fired ─────────────────────────────────────────────────────────────────────
  function onFire(g, id, w, s) {
    const p = g.player, k = g.kit; let r;
    if (id === 'turret' && (r = rank(g, 'twin')) && (k.rounds += w.barrels) >= r.need) { k.rounds = 0; for (let i = 0; i < r.shots; i++) gold(g, p.x, p.y, g.turret.a + (i - (r.shots - 1) / 2) * .08, r.dmg, 'cannon'); emit(g, 'shot'); }
    if (id === 'cannon') {
      if ((r = rank(g, 'pearlgun')) && every$1(g, 'pearlgun', 1.3)) for (let i = 0; i < r.shots; i++) boomerang(g, { id: 'pearl', look: 'pearl', ...throwAt(ahead(g) + (i - (r.shots - 1) / 2) * .3, 380), dmg: r.dmg, r: 7 }, r.dist);
      if ((r = rank(g, 'skarrhstorm')) && every$1(g, 'skarrhstorm', .45)) for (let i = 0; i < r.shots; i++) gold(g, p.x, p.y, i / r.shots * TAU$3 + g.time, w.dmg, 'cannon', 400, 2);
    }
    if ((id === 'cannon' || id === 'turret') && (r = rank(g, 'armageddon')) && every$1(g, 'armageddon', .9)) for (let i = 0; i < r.guns; i++) { const x = p.x + (i % 2 ? 1 : -1) * p.dir * (g.view.w - 30), y = p.y + (i < 2 ? -1 : 1) * g.view.h * .62, f = closest(g, x, y, 900), a = f ? Math.atan2(f.y - y, f.x - x) : (i % 2 ? ahead(g) + Math.PI : ahead(g)); k.guns ||= []; k.guns[i] = { a, t: g.time }; ray$1(g, { x, y, a, len: g.view.w * 2.2, w: 13, dmg: r.dmg, id: 'cannon', tone: 'red', life: .3, through: true }); }
    if (id === 'laser') {
      if ((r = rank(g, 'prisms')) && g.pearls.length && every$1(g, 'prisms', .55)) { const done = new Set(); for (let i = 0; i < r.rays; i++) { const q = g.pearls[i % g.pearls.length], f = closest(g, q.x, q.y, 300, done); if (!f) break; done.add(f); ray$1(g, { x: q.x, y: q.y, a: Math.atan2(f.y - q.y, f.x - q.x), len: 340, w: 4, dmg: r.dmg, id: 'laser', tone: 'gold' }); } }
      if ((r = rank(g, 'blacksun')) && every$1(g, 'blacksun', .6)) { const b = g.beams.at(-1); if (b) put$2(g, 'tear', { look: 'scar', x: p.x + p.dir * 16, y: p.y, a: ahead(g), len: b.len, w: 11 * s.area, dmg: r.dmg, life: r.life * amp(g, 'duration'), seed: g.rng() * 9 }); }
    }
    // The reflection of the ship, on the other side of the screen, fires too.
    if ((r = rank(g, 'betweenworlds')) && every$1(g, 'mirror' + id, .22)) { const x = p.x + p.dir * g.view.w * .55, a = toward(g, x, p.y, 380); shot(g, { id, look: 'echo', x, y: p.y, ...throwAt(a, 430), r: 5, dmg: Math.max(12, (w.dmg || 12) * (w.shots || 1)) * r.share, pierce: 1, ghost: true, quiet: true }); }
  }
  // ── A hit has been given ───────────────────────────────────────────────────────────────────
  function onHit(g, f, id) {
    let r; const k = g.kit; if (id === 'laser' && (r = rank(g, 'tesla')) && !(f.tesla > g.time) && count$1(g, q => q.k === 'spark') < 8) { f.tesla = g.time + .7; put$2(g, 'spark', { life: .2 }); const hit = leap(g, f.x, f.y, r.jumps, r.reach, r.dmg, 'tesla', new Set([f])); if (hit.length) emit(g, 'arc'); }
    if (id === 'field' && (r = rank(g, 'staticstorm')) && ++k.hits >= r.need && every$1(g, 'staticstorm', .5)) { k.hits = 0; storm(g, r.dmg, 'staticstorm'); } if (k.dawn > g.time && id !== 'dawn') heal$2(g, .05);
  }
  // Any explosion: how big and how strong it is in the end, and what it does to those inside.
  function swell(g, x, y, r, dmg, id) {
    const e = (id === 'missile' || id === 'cluster' || id === 'micro') && rank(g, 'emp'), m = rank(g, 'criticalmass'), k = g.kit; if (e) r *= 1 + e.wide; if (!m || id === 'nova') return [r, dmg]; k.booms = (k.booms || []).filter(b => g.time - b.t < .7); const n = Math.min(m.most, k.booms.reduce((s, b) => s + (Math.hypot(b.x - x, b.y - y) < r + 20), 0)); if (k.booms.length < 60) k.booms.push({ x, y, t: g.time }); return [r * Math.min(1.8, 1 + n * .06), dmg * (1 + n * m.gain)];
  }
  function inBlast(g, f, id) { const e = (id === 'missile' || id === 'cluster' || id === 'micro') && rank(g, 'emp'); if (e) { silence(f, e.life); stun(f, e.life); } }
  // A missile of a cluster that will not split any more.
  function lastBranch(g, q) {
    const v = rank(g, 'voidcluster'), n = rank(g, 'endlesssalvo'); if (v && g.rng() < v.odds && count$1(g, o => o.look === 'void') < 14) put$2(g, 'zone', { look: 'void', id: 'dark', x: q.x, y: q.y, r: 34 * stats(g).area, dmg: v.dmg, gap: .3, life: 1.5, pull: v.pull, from: 95 * stats(g).area });
    const c = rank(g, 'cluster'); if (n && c && g.rng() < n.odds && g.shots.reduce((s, o) => s + (o.id === 'cluster'), 0) < 8) g.shots.push({ id: 'cluster', kind: 'missile', x: q.x, y: q.y, a: g.rng() * TAU$3, speed: 110, vx: 0, vy: 0, r: 4, dmg: c.dmg, blast: c.blast, life: 3, arm: .2, left: Math.min(3, c.splits) });
  }
  // ── An enemy has fallen ────────────────────────────────────────────────────────────────────
  function onFall(g, f, id) {
    const info = data.FOES[f.kind], k = g.kit; let r; if (!info.xp) return;
    if (f.frozen > 0) { if (f.shatter) splinters(g, f.x, f.y, f.shatter, 22, 'cryoray', { look: 'ice' }); if ((r = rank(g, 'winter'))) splinters(g, f.x, f.y, r.frags, 24, 'shuriken', { look: 'ice', then: r.cold ? o => freeze(o, 1) : o => chill(o, 1) }); }
    if (f.venom > 0) { const v = g.weapons.venom && g.weapons.venom >= data.MAX_LEVEL; if (v && !g.fused.plague) { const o = closest(g, f.x, f.y, 90, new Set([f])); if (o) poison(g, o, Math.max(1, Math.round(f.venom / 2)), 5, f.toxin); } if ((r = rank(g, 'pandemic')) && count$1(g, q => q.k === 'wave') < 12) wave(g, { id: 'poison', look: 'venom', tone: 'green', x: f.x, y: f.y, reach: r.reach, dmg: r.dmg, life: .4, quiet: true, then: (o, { stacks }) => poison(g, o, stacks, 1e4, 4), stacks: r.stacks }); }
    if (f.burn > 0 && (r = rank(g, 'wildfire')) && count$1(g, q => q.k === 'wave') < 12) { wave(g, { id: 'burn', look: 'fire', tone: 'orange', x: f.x, y: f.y, reach: r.reach, dmg: r.dmg, life: .35, quiet: true, then: o => ignite(g, o, 2, 8) }); k.hot = g.time + 3; k.fed = Math.min(1, k.fed + .04); }
    if (id === 'torpedo' && (r = rank(g, 'reaction')) && g.rng() < r.odds) burst(g, f.x, f.y, r.blast, 60, 'torpedo');
    if (id === 'dark' && (r = rank(g, 'harvest')) && g.rng() < r.odds) shard(g, f.x, f.y, info.xp, true);
    if (g.weapons.dyingstar && g.evolved.dyingstar && id === 'dyingstar') heal$2(g, .5);
    for (const q of g.fx) if (q.grow && q.look === 'acid' && q.r < 90 && near(f, q.x, q.y, q.r)) { q.r += 5; q.life += .25; break; }
    if (rank(g, 'carnival')) k.whirl = Math.min(1, (k.whirl || 0) + .03); if (g.time < (k.devour || 0)) heal$2(g, .4); else if ((r = rank(g, 'protocol')) && ++k.meals >= r.need) { k.meals = 0; k.devour = g.time + r.life * amp(g, 'duration'); emit(g, 'flare', { x: g.player.x, y: g.player.y }); }
    // Each kill is one more laser. When no more fit, they feed the sun that goes ahead.
    if ((r = rank(g, 'endlesslight')) && g.weapons.bouncer && g.rng() < .5) { const p = g.player, w = { dmg: 30, bounce: 4, pierce: 99 }; if (!bolt(g, p.x, p.y, g.rng() * TAU$3, w)) k.sun = Math.min(1, (k.sun || 0) + .02); }
    if (f.omen) { const kinds = new Set([f.kind]), r = rank(g, 'extinction'); if (r?.kinds > 1) { const o = g.foes.find(o => !o.gone && small(o) && o.kind !== f.kind && data.FOES[o.kind].xp && seen(g, o, 0)); if (o) kinds.add(o.kind); } later(g, .1, () => { emit(g, 'collapse', { x: f.x, y: f.y }); each(g, o => { if (!seen(g, o, 0)) return; if (kinds.has(o.kind) && small(o)) strike(g, o, o.hp * 4 + 9, 'omen', true); else if (r?.dmg) strike(g, o, r.dmg, 'omen', true); }); }); }
  }
  // ── The ship has been hit ──────────────────────────────────────────────────────────────────
  function onWound(g, loss, shield) {
    const p = g.player, k = g.kit; let r; k.wall = null;
    if (shield && (r = rank(g, 'phoenix'))) { wave(g, { id: 'phoenix', look: 'fire', tone: 'orange', reach: r.reach * stats(g).area, dmg: r.dmg, clears: true, then: f => ignite(g, f, 2, 10) }); g.hope = Math.min(100, g.hope + r.hope); }
    if ((r = rank(g, 'ossuary'))) for (let i = 0; i < r.shots; i++) lance(g, p.x, p.y, i / r.shots * TAU$3 + g.rng() * .3, { dmg: r.dmg, life: 3, frags: 0 }, 70, { guard: r.guard });
    if ((r = rank(g, 'porcupine')) && every$1(g, 'porcupine', .5)) for (let i = 0; i < r.shots; i++) boomerang(g, { id: 'quillburst', look: 'quill', ...throwAt(i / r.shots * TAU$3, 400), dmg: r.dmg, r: 4, quiet: true }, 190);
    if ((r = rank(g, 'stormskin')) && every$1(g, 'stormskin', r.cd)) storm(g, r.dmg, 'arc');
    if ((r = rank(g, 'darkmirror'))) { const done = new Set(); for (let i = 0; i < r.shots; i++) { const f = closest(g, p.x, p.y, 420, done); if (!f) break; done.add(f); openDark(g, f, r.gain); } }
    const kn = rank(g, 'knives'); k.open = kn ? (k.open || 0) * kn.keep : 0;
  }
  function onDodge(g) { const r = rank(g, 'untouchable'), p = g.player, k = g.kit; if (!r) return; k.streak = Math.min(r.most, k.streak + r.gain); const { x, y } = p; put$2(g, 'image', { x, y, dir: p.dir, life: .45, end: () => blast(g, x, y, r.blast, 50, 'image') }); }
  // A hit that would be the last one. Leaves some hull when something prevents it.
  function onDeadly(g) {
    const p = g.player; let r; if ((r = rank(g, 'betweenworlds'))?.swap && every$1(g, 'swap', r.swap)) { p.hull = Math.max(20, stats(g).hull * .25); p.inv = 2; const x = p.x + p.dir * g.view.w * .5; if (!solidAt(g.world, x, p.y) && cast(g, p.x, p.y, ahead(g), Math.abs(x - p.x)) >= Math.abs(x - p.x) - 8) p.x = x; emit(g, 'dodge', { x: p.x, y: p.y, saved: true }); return; }
    if ((r = rank(g, 'secondchance')) && !(g.time < (g.kit.wait.chance ?? 0)) && g.rng() < r.odds) { g.kit.wait.chance = g.time + 60; p.hull = 1; p.inv = 2; emit(g, 'dodge', { x: p.x, y: p.y, saved: true }); }
  }
  // Whoever is run over instead of hurting the ship.
  function runOver(g, f) { const i = data.FOES[f.kind], ram = rank(g, 'ram'), k = g.kit; if (!small(f)) return false; if (g.time < (k.devour || 0)) { strike(g, f, 160, 'protocol'); return true; } if (ram && i.r <= ram.size && fast(g)) { strike(g, f, ram.dmg, 'ram'); return true; } return false; }

  // ── The power of the ship, crystals and pearls ─────────────────────────────────────────────
  function onPower(g) {
    const p = g.player, k = g.kit; let r; if ((r = rank(g, 'lastlight'))) { g.hope = Math.max(g.hope, r.back); put$2(g, 'sweep', { life: r.life * amp(g, 'duration'), dmg: r.dmg }); }
    if ((r = rank(g, 'supernova')) && k.suns.length) { for (const q of k.suns) q.out = r.back; const x = p.x + p.dir * 120, y = p.y; blast(g, x, y, r.blast, r.dmg, 'suns'); inside$2(g, x, y, r.blast, f => ignite(g, f, 3, 16)); emit(g, 'collapse', { x, y }); }
  }
  kinds.sweep = (g, q, dt) => { if ((q.beat = (q.beat ?? 0) - dt) > 0) return; q.beat = .05; const p = g.player, a = q.t / q.life * TAU$3; for (const b of [a, a + Math.PI]) ray$1(g, { x: p.x, y: p.y, a: b, len: g.view.w * 1.2, w: 14, dmg: q.dmg * .5, id: 'laser', tone: 'gold', life: .1, through: true, quiet: true }); };
  function onCrystal(g, dark) {
    const p = g.player, k = g.kit, s = stats(g); let r; if (dark) openDark(g, p, 1); if ((r = rank(g, 'maelstrom'))) k.swell = Math.min(r.most, (k.swell || 0) + .02);
    if ((r = rank(g, 'reactor')) && ++k.crystals >= r.need) { k.crystals = 0; heal$2(g, s.hull * r.heal); wave(g, { id: 'pulse', look: 'sound', tone: 'green', reach: Math.hypot(g.view.w, g.view.h), dmg: r.dmg, life: .6, with: p, quiet: true }); }
    if ((r = rank(g, 'voyage')) && g.run > 60) { if (p.charges < s.charges) mendShield(g, r.charge * 4 / s.recharge); else heal$2(g, r.heal); }
  }
  function onPearl(g, b, q) {
    const r = rank(g, 'gravpearls'), c = rank(g, 'veilcrown'), k = g.kit, p = g.player; if (c && p.charges < stats(g).charges) mendShield(g, c.charge * 3 / stats(g).recharge); if (!r) return; k.caught = (k.caught || []).filter(t => g.time - t < 1); if (k.caught.length >= r.most * g.pearls.length) return; k.caught.push(g.time); shot(g, { id: 'pearl', look: 'back', x: q.x, y: q.y, ...throwAt(toward(g, q.x, q.y, 360), 380), r: 4, dmg: r.dmg, pierce: 1, quiet: true });
  }
  const crown = g => { const c = rank(g, 'veilcrown'), s = stats(g).charges; return c && s && g.player.charges >= s ? 1 + c.wide : 1; };

  // ── Each instant ───────────────────────────────────────────────────────────────────────────
  function stepEvolutions(g, dt) {
    const p = g.player, k = g.kit, F = g.fused; if (!Object.keys(F).length) return; const s = stats(g), A = s.area, on = id => F[id] ? rank(g, id) : null; let r;
    if ((r = on('firering'))) { k.orbit += dt * 1.6; k.ring = [0, 1, 2, 3].map(i => { const a = k.orbit * 1.2 + i * TAU$3 / 4; return { a, x: p.x + Math.cos(a) * 46, y: p.y + Math.sin(a) * 38 }; }); if (every$1(g, 'firering', r.cd * s.cooldown)) for (const q of k.ring) if (!solidAt(g.world, q.x, q.y)) g.shots.push({ id: 'turret', kind: 'round', x: q.x, y: q.y, ...throwAt(q.a, 480), r: 2.5, dmg: r.dmg }); } else k.ring.length = 0;
    if ((r = on('horizon')) && g.weapons.field) { const R = weaponField(g) * A; if (g.pearls.length) g.pearls.forEach((q, i) => { const a = Math.atan2(q.y - p.y, q.x - p.x); q.x = p.x + Math.cos(a) * R; q.y = p.y + Math.sin(a) * R; }); inside$2(g, p.x, p.y, R * 1.7, f => { if (Math.hypot(f.x - p.x, f.y - p.y) > R * .9) drag(g, f, p.x, p.y, r.pull * dt); }); }
    if ((r = on('mechanics')) && k.calm > r.wait && g.options.length) heal$2(g, s.hull * r.heal * dt);
    if ((r = on('slipstream')) && p.inv <= 0 && (g.bullets.some(b => !b.gone && (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 900) || g.foes.some(f => !f.gone && data.FOES[f.kind].dmg && near(f, p.x, p.y, 22)))) k.sure = g.time + r.life * amp(g, 'duration');
    if ((r = on('gravitywell')) && every$1(g, 'gravitywell', .1)) for (let i = 0; i < 14 && g.shards.length; i++) { const q = g.shards[Math.floor(g.rng() * g.shards.length)]; if (!q.pulled) inside$2(g, q.x, q.y, r.reach, f => drag(g, f, q.x, q.y, r.pull * .1)); }
    if ((r = on('pendrone'))) for (const h of k.halos) dash$1(g, h, r, dt); if ((r = on('laserdrones')) && k.halos.length && every$1(g, 'laserdrones', r.cd * s.cooldown)) { const a = g.rng() * TAU$3; for (const h of k.halos) for (let i = 0; i < 6; i++) ray$1(g, { x: h.x, y: h.y, a: a + i / 6 * TAU$3, len: r.len * A, w: 3, dmg: r.dmg, id: 'laser', tone: 'rift', quiet: true }); emit(g, 'laser'); }
    if ((r = on('skyfall')) && every$1(g, 'skyfall', r.cd * s.cooldown)) { const all = thick(g, r.shots, 30); for (let i = 0; i < r.shots; i++) { const f = all[i % Math.max(1, all.length)], x = f ? f.x + (g.rng() - .5) * 30 : p.x + (g.rng() - .5) * g.view.w * 1.5, y = f ? f.y : p.y + (g.rng() - .5) * g.view.h; const { wide } = r; later(g, i * .05, () => fallen$2(g, x, y, 46, wide * A)); } }
    if ((r = on('hungrymaw')) && k.mouth) { const m = k.mouth; if (every$1(g, 'bite', r.cd)) { const f = g.foes.find(f => !f.gone && data.FOES[f.kind].r <= r.size && small(f) && near(f, m.x, m.y, m.r)); if (f) bite$1(g, f, r.heal); else k.wait.bite = g.time + .1; } }
    if ((r = on('mirrordrive')) && fast(g)) { k.back = Math.min(2, (k.back || 0) + r.rate * dt); for (const b of g.bullets) if (k.back >= 1 && !b.gone && (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < r.reach ** 2) { k.back--; b.gone = true; shot(g, { id: 'reflect', look: 'back', x: b.x, y: b.y, ...throwAt(Math.atan2(-b.vy, -b.vx), 380), r: 4, dmg: r.dmg, pierce: 1, quiet: true }); emit(g, 'block', { x: b.x, y: b.y }); } }
    if ((r = on('ghosts')) && p.trail.length > 30 && every$1(g, 'ghosts', .4)) { const w = 24 * r.share; for (let i = 0; i < r.count; i++) { const [x, y] = p.trail[Math.min(p.trail.length - 1, 22 + i * 20)]; shot(g, { id: 'option', look: 'echo', x, y, ...throwAt(toward(g, x, y, 340), 400), r: 4, dmg: w * 1.6, pierce: 1, quiet: true }); } }
    if ((r = on('maelstrom'))) { k.swell = Math.max(0, (k.swell || 0) - dt * .06); const R = weaponField(g) * A * 2.2; for (const q of g.shards) if ((q.x - p.x) ** 2 + (q.y - p.y) ** 2 < R * R) q.pulled = true; inside$2(g, p.x, p.y, R, f => drag(g, f, p.x, p.y, r.pull * .5 * dt)); }
    if ((r = on('kaleidoscope')) && !F.endlesslight && every$1(g, 'kaleidoscope', .12)) { const all = g.fx.filter(q => q.id === 'bouncer' && q.k === 'shot' && !q.born); for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) { const a = all[i], b = all[j]; if ((a.x - b.x) ** 2 + (a.y - b.y) ** 2 > 200 || a.met === b || a.t < .15) continue; a.met = b; b.met = a; const o = bolt(g, (a.x + b.x) / 2, (a.y + b.y) / 2, Math.atan2(a.vy + b.vy, a.vx + b.vx) + 1.57, { dmg: a.dmg * .6, bounce: 2, pierce: 3 }); if (o) { o.born = true; o.life = 1.6; } } }
    if ((r = on('abyss'))) { if (every$1(g, 'abyss', r.cd)) k.dark = g.time + r.life * amp(g, 'duration'); if (g.time < (k.dark || 0)) { each(g, f => silence(f, .2, true)); if (every$1(g, 'abyssbolt', .3)) for (let i = 0; i < 3; i++) { const f = pick(g); if (f) leap(g, f.x + 20, f.y - 90, 4, 150, r.dmg, 'arc'); } } }
    if ((r = on('carnival'))) carnival(g, r, dt, A);
    if ((r = on('glacier'))) { if (every$1(g, 'glacier', r.cd) && !k.wall) k.wall = { until: g.time + r.life * amp(g, 'duration') }; if (k.wall && g.time > k.wall.until) k.wall = null; if (k.wall) { const R = k.wall.r = 58; k.wall.turn = g.time * .7; for (const b of g.bullets) { const d = Math.hypot(b.x - p.x, b.y - p.y); if (d < R + 9 && d > R - 14) b.gone = true; } each(g, f => { const d = Math.hypot(f.x - p.x, f.y - p.y), q = data.FOES[f.kind].r; if (d < R + q + 6 && d > R - q - 10) { away$4(g, f, p.x, p.y, 200 * dt); chill(f, .5); if (r.dmg && !(f.iced > g.time)) { f.iced = g.time + .4; strike(g, f, r.dmg, 'glacier', true); } } }); } }
    if ((r = on('ghostengine'))) { if (fast(g) && every$1(g, 'ghostengine', r.cd)) k.ghost = g.time + r.life * amp(g, 'duration'); if (g.time < (k.ghost || 0)) { p.inv = Math.max(p.inv, .12); inside$2(g, p.x, p.y, 16, f => { if (!(f.ghosted > g.time)) { f.ghosted = g.time + .4; strike(g, f, r.dmg, 'ghost'); } }); } }
    if ((r = on('eclipse'))) { if (every$1(g, 'eclipse', r.cd)) { k.shade = g.time + r.life * amp(g, 'duration'); emit(g, 'warn'); } if (g.time < (k.shade || 0) && every$1(g, 'eclipsefall', .11)) { const f = g.rng() < .6 && pick(g), x = f ? f.x : p.x + (g.rng() - .5) * g.view.w * 1.8, y = f ? f.y : p.y + (g.rng() - .5) * g.view.h * 1.8; if (g.rng() < .5) bomb(g, x, y, r.dmg, 40); else fallen$2(g, x, y, r.dmg, 26); } }
    if ((r = on('protocol')) && g.time < (k.devour || 0) && every$1(g, 'maw', .2)) { const x = p.x + p.dir * 40; clear(g, x, p.y, 44); several(g, inside$2(g, x, p.y, 44, f => strike(g, f, r.dmg * .6, 'protocol', true))); }
    if ((r = on('endlesslight')) && k.sun > .05) { const R = (12 + 26 * k.sun) * (r.walls ? 1.4 : 1); k.sunAt = { x: p.x + p.dir * 74, y: p.y, r: R }; if (every$1(g, 'sun', .2)) several(g, inside$2(g, k.sunAt.x, p.y, R, f => strike(g, f, 30 + 50 * k.sun, 'bouncer', true))); } else k.sunAt = null;
    if ((r = on('crunch')) && every$1(g, 'crunch', r.cd)) { const x = p.x + p.dir * 90, y = p.y; const { dmg } = r; put$2(g, 'crunch', { x, y, life: 1.9, end() { emit(g, 'collapse', { x, y }); let n = 0; each(g, f => { if (seen(g, f, 0)) { n++; strike(g, f, dmg, 'crunch'); } }); several(g, n); emit(g, 'blast', { x, y, r: 130 }); g.bullets.length = 0; } }); emit(g, 'gravity'); }
    if ((r = on('extinction')) && every$1(g, 'extinction', r.cd)) { const by = new Map(); each(g, f => { if (small(f) && data.FOES[f.kind].xp && seen(g, f, -20)) by.set(f.kind, (by.get(f.kind) || 0) + 1); }); const [kind] = [...by].sort((a, b) => b[1] - a[1])[0] || [], f = g.foes.find(f => f.kind === kind && !f.gone && seen(g, f, -20)); if (f) { f.omen = true; emit(g, 'warn'); } else k.wait.extinction = g.time + 1; }
    if ((r = on('stormgod')) && every$1(g, 'stormgod', r.cd * s.cooldown)) { storm(g, r.dmg, 'arc', 26); if (r.again) for (let i = 0; i < 4; i++) { const f = pick(g); if (f) leap(g, f.x, f.y, 3, 120, r.dmg * .6, 'arc', new Set([f])); } }
    if ((r = on('livingleviathan'))) tails(g, r, dt);
    if ((r = on('dawn'))) { if (every$1(g, 'dawn', r.cd)) { k.dawn = g.time + r.life * amp(g, 'duration'); emit(g, 'flare', { x: p.x, y: p.y }); } if (g.time < (k.dawn || 0) && every$1(g, 'dawnburn', .5)) { let n = 0; each(g, f => { if (seen(g, f, 0)) { n++; strike(g, f, r.dmg, 'dawn', true); } }); several(g, n); } }
    if ((r = on('frozenhorizon'))) { const R = r.reach * A; for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < R * R) { b.x -= b.vx * dt * .92; b.y -= b.vy * dt * .92; } each(g, f => { if (near(f, p.x, p.y, R - 8)) { f.held = 2; if (small(f)) f.snag = Math.max(f.snag || 0, .1); else chill(f, .2); } else if (f.held > 0 && --f.held <= 0 && r.burst) strike(g, f, r.burst, 'horizon'); }); }
  }
  const weaponField = g => g.kit.field || 58, pick = g => { for (let i = 0; i < 8; i++) { const f = g.foes[Math.floor(g.rng() * g.foes.length)]; if (f && !f.gone && f.kind !== 'keeper' && seen(g, f, -30)) return f; } return null; };
  const fallen$2 = (g, x, y, dmg, r) => put$2(g, 'fall', { x, y, life: .32, end() { blast(g, x, y, r, dmg, 'javelin'); if (count$1(g, q => q.look === 'fire' && q.k === 'zone') < 18) flames(g, x, y, r * .8, 9, 1.6, 'javelin'); } });
  function bite$1(g, f, n) { const l = rank(g, 'leviathanheart'); strike(g, f, f.hp * 4 + 9, 'bite', true); if (!f.gone) return; heal$2(g, n); if (l) g.kit.grown = Math.min(l.most, g.kit.grown + l.gain); emit(g, 'bite', { x: f.x, y: f.y }); }
  // A drone goes straight through whatever is ahead of its prey, and comes back.
  function dash$1(g, h, r, dt) {
    if (!h.out) { if ((h.rest = (h.rest ?? 0) - dt) > 0) return; const f = closest(g, h.x, h.y, r.reach); if (!f) return; const a = Math.atan2(f.y - h.y, f.x - h.x); h.out = { a, left: r.reach * 1.1, hit: new Set() }; h.size = r.size; }
    const o = h.out, p = g.player; if (o.left > 0) { h.x += Math.cos(o.a) * 560 * dt; h.y += Math.sin(o.a) * 560 * dt; o.left -= 560 * dt; inside$2(g, h.x, h.y, 11 * r.size, f => { if (!o.hit.has(f)) { o.hit.add(f); strike(g, f, r.dmg, 'halo'); emit(g, 'spark', { x: h.x, y: h.y }); } }); return; } const d = Math.hypot(p.x - h.x, p.y - h.y) || 1; h.x += (p.x - h.x) / d * 480 * dt; h.y += (p.y - h.y) / d * 480 * dt; o.a = Math.atan2(p.y - h.y, p.x - h.x); if (d < 70) { h.out = null; h.rest = .45 * stats(g).cooldown; }
  }
  // Blades and chains that turn round the ship.
  function carnival(g, r, dt, A) {
    const k = g.kit, p = g.player, kn = rank(g, 'knives'); k.whirl = Math.max(0, (k.whirl || 0) - dt * .06); k.open = kn ? Math.min(1, (k.open || 0) + dt / kn.time) : 0; const speed = 1 + r.most * k.whirl; k.spin = (k.spin || 0) + dt * 3.4 * speed; const R = (66 + k.open * (g.view.w * .8 - 66)) * A, n = 4 + Math.round(k.open * 6); k.knives = Array.from({ length: n }, (_, i) => { const a = k.spin / (1 + k.open * 1.6) + i / n * TAU$3, q = kn && i % 2 ? R * .55 : R; return { x: p.x + Math.cos(a) * q, y: p.y + Math.sin(a) * q * .85, a, r: r.wide * A }; });
    for (const q of k.knives) inside$2(g, q.x, q.y, q.r, f => { if (f.cut > g.time) return; f.cut = g.time + .28 / speed; strike(g, f, r.dmg * (1 + (kn?.gain || 0)), 'carnival', true); });
  }
  // The tail of the living ship: a chain of points that follow one another and strike.
  function tails(g, r, dt) {
    const k = g.kit, p = g.player; k.tails ||= []; while (k.tails.length < r.tails) k.tails.push([]); const n = Math.round(r.len / 13); k.tails.forEach((t, j) => { while (t.length < n) t.push({ x: p.x, y: p.y }); let x = p.x - p.dir * 20, y = p.y + (j ? 8 : k.tails.length > 1 ? -8 : 0); t.forEach((q, i) => { const a = (p.dir > 0 ? Math.PI : 0) + Math.sin(g.time * 7 - i * .5 + j * 2) * (.25 + i * .09), tx = x + Math.cos(a) * 13, ty = y + Math.sin(a) * 13; q.x += (tx - q.x) * Math.min(1, dt * 20); q.y += (ty - q.y) * Math.min(1, dt * 20); ({ x, y } = q); }); for (let i = 1; i < t.length; i += 2) inside$2(g, t[i].x, t[i].y, 9, f => { if (f.lashed > g.time) return; f.lashed = g.time + .4; strike(g, f, r.dmg, 'tail'); if (r.elite && data.FOES[f.kind].elite && !f.gone && f.hp < f.maxHp * r.elite) bite$1(g, f, 6); }); });
  }
  // The black hole of the Big Crunch: it takes everything in sight to one point before it bursts.
  kinds.crunch = (g, q, dt) => { clear(g, q.x, q.y, 60); each(g, f => { if (seen(g, f, 0)) { drag(g, f, q.x, q.y, 260 * dt); if (small(f)) f.slow = Math.max(f.slow, .2); } }); };

  // The modules of tiers 2 to 4, and the moments of the game in which modules and evolutions have something to say:
  // a hit given, an enemy that falls, a hit taken. The evolutions themselves are in evolutions.js.
  const kit = () => ({ halos: [], suns: [], ring: [], orbit: 0, fed: 0, eaten: 0, crits: 0, top: 100, calm: 0, streak: 0, grown: 0, wait: {}, rounds: 0, hits: 0, kills: 0, meals: 0, crystals: 0, quick: 0, mul: { damage: 1, rate: 1, regen: 0, hull: 0, fear: 1 } });
  // True at most once every `gap` seconds.
  const every$1 = (g, key, gap) => { if (g.time < (g.kit.wait[key] ?? 0)) return false; g.kit.wait[key] = g.time + gap; return true; };
  const later = (g, secs, f) => put$2(g, 'mark', { life: secs, end: f });
  // `lv`: the step a module has reached, from 1 to 5, of its ten levels.
  const lv = (g, id) => data.fifth(g.modules[id] || 0), extra$1 = (g, id) => data.GEAR[id].dmg[g.modules[id] || 0], low = g => 1 - g.player.hull / Math.max(1, g.kit.top);

  // What modules and evolutions add to the ship, worked out once per step.
  function tune(g, dt) {
    const k = g.kit, m = k.mul, fly = gear(g, 'flywheel'), wind = rank(g, 'secondwind'), hurt = Math.max(0, low(g)); k.calm += dt; if (wind?.keep && hurt > .67) { k.fury = g.time + wind.keep; k.worst = Math.max(hurt, g.time < (k.fury || 0) ? k.worst || 0 : 0); } const pain = g.time < (k.fury || 0) ? Math.max(hurt, k.worst || 0) : hurt, still = lv(g, 'flywheel') === 5 ? 20 : 30;
    m.damage = 1 + extra$1(g, 'extrabarrel') + extra$1(g, 'piercing') + (lv(g, 'coil') === 5 ? .1 : 0) + gear(g, 'adrenal') * Math.min(1, pain * 1.25) + fly * Math.min(1, k.calm / still) + k.streak;
    const per = rank(g, 'perpetual'), wild = rank(g, 'wildfire'); m.rate = (1 + (per ? per.most * Math.min(1, g.run / data.FAR) : 0)) * (1 + (wild && g.time < (k.hot || 0) ? wild.fast : 0));
    m.regen = gear(g, 'medic') * (wind && hurt > .67 ? wind.gain : 1); m.hull = k.grown; m.fear = 1 - gear(g, 'calm'); m.sure = g.time < (k.sure || 0);
    const every = gear(g, 'lure'); if (every && !g.decoy && g.time > (k.nextLure ?? 4) && g.special?.id !== 'phantom') { k.nextLure = g.time + every; const l = lv(g, 'lure'), p = g.player, d = g.decoy = { x: p.x - p.dir * 30, y: p.y, vx: 0, vy: 0, lure: true }; later(g, l > 2 ? 3 : 2, () => { if (g.decoy === d) g.decoy = null; if (l === 5) blast(g, d.x, d.y, 80, 90, 'lure'); }); }
  }
  // More projectiles, and what the evolutions do to a weapon.
  function refit$1(g, id, w) {
    const more = gear(g, 'extrabarrel') + (rank(g, 'magazine') && g.time < (g.kit.loaded || 0) ? g.kit.quick : 0), hor = id === 'field' && rank(g, 'horizon'), mael = id === 'field' && rank(g, 'maelstrom'); if (!(more && w.shots) && !hor && !mael) return w; w = { ...w }; if (more && w.shots) w.shots += more;
    if (hor) { w.dmg *= 1 + hor.gain; w.radius *= 1 + hor.wide; } if (mael) w.radius *= 1 + Math.min(mael.most, g.kit.swell || 0); return w;
  }
  // A shot of the first weapons, the moment it appears.
  function ready$1(g, q) { q.set = true; if (!q.blast) q.pierce = (q.pierce || 0) + (lv(g, 'piercing') ? gear(g, 'piercing') : 0); const v = 1 + gear(g, 'coil'); if (q.blast) q.fast = v; else { q.vx *= v; q.vy *= v; } const gold = q.blast && rank(g, 'golden'); if (gold && g.rng() < gold.odds) { q.golden = true; q.dmg *= 5; } }

  // How much more a hit hurts because of who takes it and in what state.
  function weigh(g, f, id) {
    const i = data.FOES[f.kind]; let m = f.shred ? 1 + f.shred : 1; if (f.frozen > 0 && f.brittle) m *= 2; if (g.modules.hunter && (i.boss || i.elite)) m *= 1 + gear(g, 'hunter'); if (!f.struck) { f.struck = true; m *= 1 + gear(g, 'targeting'); }
    const pl = f.sick > 0 && rank(g, 'plague'); if (pl) m *= 1 + pl.weak; const x = rank(g, 'crossfire'); if (x && (id === 'turret' || id === 'option')) { f[id === 'turret' ? 'tagT' : 'tagO'] = g.time; if (g.time - (f.tagT ?? -9) < 1.2 && g.time - (f.tagO ?? -9) < 1.2) m *= 1 + x.gain; } if (f.held > 0) m *= 1 + (rank(g, 'frozenhorizon')?.gain || 0); return m;
  }
  function given(g, f, id, crit, amount) {
    if (crit) g.kit.crits++; const c = gear(g, 'coating'); if (c && g.rng() < c) chill(f, lv(g, 'coating') === 5 ? 2.4 : 1.2);
    if (f.net && id !== 'net' && !f.net.gone) for (const o of [...f.net.catch]) if (o !== f && !o.gone) strike(g, o, amount * f.net.share, 'net', true); onHit(g, f, id);
  }
  function felled(g, f, id) {
    const info = data.FOES[f.kind], k = g.kit; k.kills++; if (info.xp) {
      const u = gear(g, 'unstable'); if (u && g.rng() < u) burst(g, f.x, f.y, lv(g, 'unstable') === 5 ? 50 : 34, 34, 'unstable'); if (lv(g, 'pump') && g.rng() < gear(g, 'pump')) heal$2(g, lv(g, 'pump') === 5 ? 2 : 1);
      const s = gear(g, 'salvage'); if (s) { if (g.rng() < s * .08) drop(g, f.x, f.y, 'credit'); if (g.rng() < s * .006) drop(g, f.x, f.y, g.rng() < .6 ? 'pulse' : 'repair'); } if (g.golden) for (let i = 0; i < 3; i++) shard(g, f.x + (g.rng() - .5) * 20, f.y + (g.rng() - .5) * 20, info.xp * .5);
    } onFall(g, f, id);
  }
  const heal$2 = mend;
  // An explosion a moment later. There are never so many waiting that the game suffers.
  function burst(g, x, y, r, dmg, id) { if (g.fx.reduce((n, q) => n + (q.k === 'pop'), 0) < 16) put$2(g, 'pop', { x, y, life: .07 + g.rng() * .1, end: () => blast(g, x, y, r * stats(g).area, dmg, id) }); }
  function dodge(g) { const n = gear(g, 'evasion'); if (!n || g.rng() >= n) return false; g.player.inv = Math.max(g.player.inv, .35); emit(g, 'dodge', { x: g.player.x, y: g.player.y }); onDodge(g); return true; }
  function wounded(g, loss, shield) { const k = g.kit, p = g.player, st = gear(g, 'stasis'); if (st) { k.stasis = st; if (lv(g, 'stasis') === 5) clear(g, p.x, p.y, 150); } onWound(g, loss, shield); k.calm = 0; k.streak = 0; }
  const deadly = g => onDeadly(g);
  // Someone touches the ship.
  function touched$1(g, f) { const n = lv(g, 'quills'), p = g.player; if (!n) return; const d = gear(g, 'quills'); strike(g, f, d, 'quills'); if (small(f)) for (let i = 0; i < (n > 2 ? 5 : 3); i++) away$4(g, f, p.x, p.y, 9); if (n === 5) inside$2(g, p.x, p.y, 60, o => { if (o !== f) strike(g, o, d * .6, 'quills'); }); }

  // The powers of the ships that were bosses (data/flagships.js), and what they do by themselves.
  const TAU$2 = Math.PI * 2, rnd$1 = (g, n) => (g.rng() - .5) * n, front$1 = p => p.dir > 0 ? 0 : Math.PI;
  const down = (g, x, y, w, dmg, tone, then) => ray$1(g, { x, y: y - g.view.h - 60, a: Math.PI / 2, len: g.view.h * 2 + 160, w, dmg, id: 'nova', tone, life: .28, through: true, quiet: true, then });
  // The breath of Umbra: whoever is ahead, at any distance, and every bullet on its way. Its light is drawn by draw/umbra-show.js.
  function breathe(g, { wide, dmg }) { const p = g.player, x = p.x + p.dir * data.SPINES.mouth; ray$1(g, { x, y: p.y, a: front$1(p), len: g.view.w * 2, w: wide, dmg: dmg * strength(g), id: 'nova', tone: null, through: true, quiet: true }); for (const b of g.bullets) if ((b.x - x) * p.dir > 0 && Math.abs(b.y - p.y) < wide + 4) b.gone = true; }
  const FLAG_POWERS = {
    // The green light looks first; where it has looked, the gates fall.
    ninth(g, s, beat) { const p = g.player, a = front$1(p); ray$1(g, { x: p.x + p.dir * 30, y: p.y, a: a + Math.sin(s.t * 5) * .3, len: 260, w: 5, dmg: 1.6 * strength(g), id: 'nova', tone: 'green', life: .1, through: true, quiet: true }); if (!beat(.8)) return; const x = p.x + p.dir * (90 + (s.n = (s.n || 0) + 1) % 3 * 70); down(g, x, p.y, 26, 104 * strength(g), 'gold', f => stun(f, .8)); emit(g, 'clank'); },
    breaker(g, s, beat) { const p = g.player; if (beat(.2)) { s.n = (s.n || 0) + .55; for (let i = 0; i < 4; i++) shot(g, { look: 'hot', id: 'nova', x: p.x, y: p.y, ...throwAt(s.n + i / 4 * TAU$2, 350), r: 8, life: 2.4, pierce: 3, bounce: 3, dmg: 34 * strength(g) }); } },
    systole(g, s, beat) { const p = g.player; if (s.t < .4 || !beat(.07)) return; const u = Math.min(1, (s.t - .4) / 2.3), a = p.dir > 0 ? (.5 - u) * Math.PI : (.5 + u) * Math.PI; ray$1(g, { x: p.x + Math.cos(a) * 30, y: p.y + Math.sin(a) * 18, a, len: g.view.w * 2, w: 20, dmg: 44 * strength(g), id: 'nova', tone: 'rose', life: .13, through: true, quiet: true }); for (const b of g.bullets) { const x = b.x - p.x, y = b.y - p.y; if (x * Math.cos(a) + y * Math.sin(a) > 0 && Math.abs(y * Math.cos(a) - x * Math.sin(a)) < 24) b.gone = true; } },
    vespera(g, s, beat) { const p = g.player; if (beat(.16)) shot(g, { look: 'bolt', id: 'nova', x: p.x, y: p.y, ...throwAt(g.rng() * TAU$2, 430), r: 6, life: 3.4, pierce: 6, bounce: 9, cage: true, dmg: 30 * strength(g) }); clear(g, p.x, p.y, 46); },
    boreal(g, s, beat) { const p = g.player; if (beat(.1)) shot(g, { look: 'lance', id: 'nova', x: p.x + rnd$1(g, g.view.w * 2), y: p.y - g.view.h - 30, vx: p.dir * 60, vy: 470, r: 9, life: 2.2, ghost: true, steady: true, high: 90, pierce: 2, dmg: 46 * strength(g), then: f => freeze(f, 1.4) }); },
    caldera(g, s, beat) { const p = g.player; if (!beat(.13)) return; const a = front$1(p) + rnd$1(g, .7), v = throwAt(a, 190 + g.rng() * 120); put$2(g, 'zone', { look: 'fire', id: 'nova', x: p.x + p.dir * 34, y: p.y, ...v, r: 28, life: 1.9, gap: .28, dmg: 17 * strength(g), then: f => ignite(g, f, 2.5, 9 * strength(g)) }); for (const b of g.bullets) if ((b.x - p.x) * p.dir > 0 && (b.x - p.x) * p.dir < 190 && Math.abs(b.y - p.y) < 60) b.gone = true; },
    dionaea(g, s, beat) { const p = g.player; if (!beat(.85)) return; const at = thick(g, 3, 80); for (const q of at.length ? at : [{ x: p.x + p.dir * 90, y: p.y }]) put$2(g, 'zone', { look: 'acid', id: 'nova', x: q.x, y: q.y, r: 40, life: 1.8, gap: .3, pull: 90, from: 110, dmg: 18 * strength(g), then: f => { poison(g, f, 1, 3, 4 * strength(g)); heal$2(g, .12); } }); },
    meridian(g, s, beat) { const p = g.player; if ((s.n || 0) >= 12 || !beat(.31)) return; const a = -Math.PI / 2 + (s.n = (s.n || 0) + 1) / 12 * TAU$2; ray$1(g, { x: p.x, y: p.y, a, len: g.view.w * 1.4, w: 17, dmg: 118 * strength(g), id: 'nova', tone: 'gold', life: .3, through: true, quiet: true }); clear(g, p.x, p.y, 70); emit(g, 'slash'); },
    wasp(g, s, beat) { const p = g.player; if (beat(.09)) shot(g, { look: 'dart', id: 'nova', x: p.x, y: p.y, ...throwAt(g.rng() * TAU$2, 330), turn: 7, r: 5, life: 2.4, pierce: 1, dmg: 24 * strength(g), then: f => poison(g, f, 1, 3, 3 * strength(g)) }); },
    trench(g, s, beat) { const p = g.player; if (s.on) return; s.on = true; put$2(g, 'zone', { look: 'whirl', id: 'nova', x: p.x, y: p.y, with: p, r: 74, life: s.life, gap: .16, pull: 120, from: 250, eats: true, dmg: 17 * strength(g) }); },
    admiral(g, s, beat) { const p = g.player; if (!beat(.42)) return; const at = thick(g, 3, 60); for (const q of at.length ? at : [{ x: p.x + p.dir * 130, y: p.y }]) { down(g, q.x, p.y, 13, 62 * strength(g), 'red'); blast(g, q.x, q.y, 40, 24 * strength(g), 'nova'); } },
    goliath(g, s, beat) { const p = g.player, W = g.view.w * .95; if (!beat(.1)) return; const n = s.n = (s.n || 0) + 1, u = (n % 14) / 13; if (n % 14 === 1) s.row = rnd$1(g, g.view.h * 1.1); blast(g, p.x + p.dir * (u * 2 - 1) * W, p.y + (s.row || 0) + rnd$1(g, 30), 58, 74 * strength(g), 'nova'); },
    titan(g, s, beat) { const p = g.player; if (beat(.24)) put$2(g, 'zone', { look: 'void', id: 'nova', x: p.x + p.dir * 40, y: p.y, ...throwAt(front$1(p) + rnd$1(g, .5), 230), r: 42, life: 1.7, gap: .16, pull: 60, from: 90, eats: true, dmg: 21 * strength(g) }); },
    sentinel(g, s, beat) { const p = g.player; clear(g, p.x, p.y, 120); inside$2(g, p.x, p.y, 330, f => stun(f, .3)); if (beat(.5)) put$2(g, 'wave', { look: 'star', id: 'nova', x: p.x, y: p.y, with: p, reach: 330, life: .45, dmg: 42 * strength(g), quiet: true }); },
    umbra(g, s, beat) { const B = data.SPINES.breath, p = g.player; if (!s.on) { s.on = 1; g.spines = 0; g.sigh = null; emit(g, 'seacharge', { x: p.x, y: p.y }); } if (s.t < B.from) { clear(g, p.x, p.y, 44); return; } if (s.on === 1) { s.on = 2; emit(g, 'seabreath', { x: p.x + p.dir * data.SPINES.mouth, y: p.y, own: true }); } if (s.t < B.to && beat(data.SPINES.gap)) breathe(g, B); },
    heart(g, s, beat) { const p = g.player; if (!beat(.72)) return; heal$2(g, 3); emit(g, 'beat', { k: .9 }); put$2(g, 'wave', { look: 'fire', id: 'nova', x: p.x, y: p.y, with: p, reach: 250, life: .5, dmg: 60 * strength(g), clears: true, quiet: true, then: f => away$4(g, f, p.x, p.y, 20) }); },
  };
  // How much more a hit does, by whom it finds; how much more all of them do; and how much sooner it fires.
  const aimed$1 = (g, f) => { const p = g.player, x = (f.x - p.x) * p.dir; return g.ship === 'ninth' ? x > 0 && x < 210 && Math.abs(f.y - p.y) < 46 ? 1.3 : 1 : g.ship === 'trench' && x < -10 ? 1.35 : 1; };
  const seasoned$1 = g => g.ship === 'meridian' ? 1 + Math.min(.3, g.time / 60 * .03) : 1;
  const pace$1 = g => g.ship === 'heart' ? 1 - .2 * (g.crowd || 0) : 1;
  function sting$1(g, f, crit) { if (g.ship === 'caldera' && g.rng() < .125) ignite(g, f, 2.5, 8 * strength(g)); if (g.ship === 'dionaea' && crit) poison(g, f, 2, 3, 3 * strength(g)); if (g.ship === 'sentinel' && g.rng() < .05) stun(f, 1); }
  function fallen$1(g, f) {
    const i = data.FOES[f.kind]; if (g.ship === 'titan' && (i.elite || i.boss)) heal$2(g, 25); if (!i.xp) return;
    if (g.ship === 'breaker' && g.rng() < 1 / 7) for (let k = 0; k < 5; k++) shot(g, { look: 'hot', id: 'nova', x: f.x, y: f.y, ...throwAt(g.rng() * TAU$2, 330), r: 4, life: .7, dmg: 18 * strength(g), quiet: true });
    if (g.ship === 'systole' && (g.pulse = (g.pulse || 0) + 1) % 12 === 0) { emit(g, 'beat', { k: .5 }); put$2(g, 'wave', { look: 'fire', id: 'nova', x: g.player.x, y: g.player.y, with: g.player, reach: 130, life: .4, dmg: 34 * strength(g), quiet: true }); }
    if (g.ship === 'umbra' && !g.special && !g.sigh && g.time - (g.kindled ?? -9) >= data.SPINES.each) { g.kindled = g.time; g.spines = (g.spines || 0) + 1; if (g.spines >= data.SPINES.n) { g.sigh = { t: 0, beat: 0 }; emit(g, 'sigh', { x: g.player.x, y: g.player.y }); } }
    if (g.ship === 'wasp' && g.rng() < .1) put$2(g, 'zone', { look: 'acid', id: 'nova', x: f.x, y: f.y, r: 30, life: 3, gap: .4, dmg: 7 * strength(g), then: o => chill(o, .6) });
  }
  function broken(g) { const p = g.player; if (g.ship === 'goliath') { put$2(g, 'wave', { look: 'star', id: 'nova', x: p.x, y: p.y, reach: 170, life: .5, dmg: 55 * strength(g), clears: true, then: f => { if (small(f)) away$4(g, f, p.x, p.y, 40); } }); emit(g, 'collapse', { x: p.x, y: p.y }); } }
  function flagHabits(g, dt) {
    const p = g.player, wait = secs => { if ((g.tick = (g.tick ?? secs) - dt) > 0) return false; g.tick = secs; return true; };
    if (g.ship === 'heart') { if (wait(.5)) { let n = 0; inside$2(g, p.x, p.y, 300, f => { if (data.FOES[f.kind].xp) n++; }); g.crowd = Math.min(1, n / 20); } }
    else if (g.ship === 'umbra') { const s = g.sigh; if (!s) return; if (s.t >= s.beat) { s.beat += data.SPINES.gap; breathe(g, data.SPINES.sigh); } if ((s.t += dt) >= data.SPINES.sigh.life) { g.sigh = null; g.spines = 0; } }
    else if (g.ship === 'boreal') { if (wait(.25)) inside$2(g, p.x, p.y, 95, f => chill(f, .5)); }
    else if (g.ship === 'admiral') { if (wait(4)) { const f = closest(g, p.x, p.y, 380); if (!f) { g.tick = .5; return; } for (const k of [-1, 0, 1]) shot(g, { look: 'shell', id: 'nova', x: p.x + k * 14, y: p.y - 14, ...throwAt(Math.atan2(f.y - p.y + 14, f.x - p.x) + k * .09, 380), r: 6, life: 1.4, dmg: 34 * strength(g), blast: 36 }); emit(g, 'flare', { x: p.x, y: p.y }); } }
    else if (g.ship === 'vespera' && wait(2)) { let b = null, d = 150 ** 2; for (const q of g.bullets) { const e = (q.x - p.x) ** 2 + (q.y - p.y) ** 2; if (!q.gone && e < d) { d = e; b = q; } } if (!b) { g.tick = .15; return; } b.gone = true; shot(g, { look: 'bolt', id: 'nova', x: b.x, y: b.y, ...throwAt(Math.atan2(-b.vy, -b.vx), 460), r: 5, life: 1.4, pierce: 2, dmg: 40 * strength(g) }); emit(g, 'reflect', { x: b.x, y: b.y }); }
  }

  // The powers of the ships of the houses, the peoples and the factions (data/houses.js), and what they do by themselves.
  const TAU$1 = Math.PI * 2, rnd = (g, n) => (g.rng() - .5) * n, front = p => p.dir > 0 ? 0 : Math.PI;
  const HOUSE_POWERS = {
    amaranth(g, s) { if (s.on) return; s.on = true; const p = g.player; for (let i = 0; i < 6; i++) put$2(g, 'zone', { look: 'page', at: p, id: 'nova', x: p.x, y: p.y, r: 25, life: s.life, gap: .14, eats: true, dmg: 21 * strength(g), mind(z) { const a = z.t * 3.4 + i / 6 * TAU$1, d = Math.min(1, z.t * 3) * (72 + Math.sin(z.t * 2.4) * 26); z.x = p.x + Math.cos(a) * d; z.y = p.y + Math.sin(a) * d; } }); },
    joric(g, s, beat) { const p = g.player; clear(g, p.x, p.y, 48); if (!beat(.2)) return; const done = new Set(); for (let i = 0; i < 4; i++) { const f = closest(g, p.x, p.y, 420, done); if (!f) break; done.add(f); ray$1(g, { x: p.x, y: p.y - 6, a: Math.atan2(f.y - p.y + 6, f.x - p.x), len: 440, w: 4, dmg: 27 * strength(g), id: 'nova', tone: 'gold', life: .2, quiet: true, first: true, then: o => stun(o, .6) }); } },
    kurogane(g, s, beat) { if ((s.n || 0) > 2 || !beat(.7)) return; s.n = (s.n || 0) + 1; const p = g.player; for (let i = 0; i < 3; i++) put$2(g, 'zone', { look: 'cog', tone: 'red', id: 'nova', x: p.x, y: p.y, r: 30, life: 2.4, gap: .13, dmg: 23 * strength(g), mind(z) { const a = z.t * 3 + i / 3 * TAU$1 + s.n; z.x = p.x + Math.cos(a) * z.t * 110; z.y = p.y + Math.sin(a) * z.t * 90; } }); emit(g, 'slash'); },
    solari(g, s, beat) { const p = g.player; clear(g, p.x, p.y, 60); if (!beat(.1)) return; for (let i = 0; i < 10; i++) ray$1(g, { x: p.x, y: p.y, a: i / 10 * TAU$1 + s.t * .8, len: 190, w: 6, dmg: 13 * strength(g), id: 'nova', tone: 'gold', life: .13, through: true, quiet: true }); },
    valerius(g, s, beat) { const p = g.player; if (beat(.11)) shot(g, { look: 'pearl', id: 'nova', x: p.x, y: p.y, ...throwAt(g.rng() * TAU$1, 360), turn: 9, r: 6, life: 3, pierce: 2, bounce: 3, dmg: 32 * strength(g) }); },
    volkov(g, s, beat) { const p = g.player; if (!beat(.5)) return; const at = thick(g, 3, 70); for (const q of at.length ? at : [{ x: p.x + p.dir * 100, y: p.y }]) for (const k of [-1, 1]) ray$1(g, { x: q.x - 62, y: q.y - k * 44, a: k * .617, len: 152, w: 13, dmg: 46 * strength(g), id: 'nova', tone: 'red', life: .24, through: true, quiet: true }); emit(g, 'slash'); },
    kaelen(g, s, beat) { const p = g.player; clear(g, p.x, p.y, 170); if (!beat(.6)) return; inside$2(g, p.x, p.y, 420, f => silence(f, .9, true)); put$2(g, 'wave', { look: 'sound', id: 'nova', x: p.x, y: p.y, with: p, reach: 260, life: .55, dmg: 34 * strength(g), clears: true, quiet: true }); },
    ailuran(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .12); if (!beat(.16)) return; const f = closest(g, p.x, p.y, 230), a = f ? Math.atan2(f.y - p.y, f.x - p.x) : front(p) + rnd(g, 1.4), x = p.x + Math.cos(a) * 26, y = p.y + Math.sin(a) * 26, c = a + (s.side = -(s.side || 1)) * .35; for (const k of [-15, 0, 15]) ray$1(g, { x: x - Math.sin(a) * k, y: y + Math.cos(a) * k, a: c, len: 150, w: 5, dmg: 21 * strength(g), id: 'nova', tone: 'green', life: .16, through: true, quiet: true }); },
    bloomstrider(g, s, beat) { const p = g.player; if (!beat(.45)) return; s.n = (s.n || 0) + 1; heal$2(g, 2); for (let i = 0; i < 9; i++) shot(g, { look: 'rune', id: 'nova', x: p.x, y: p.y, ...throwAt((i + s.n / 2) / 9 * TAU$1, 250), r: 9, life: 1.3, pierce: 4, dmg: 34 * strength(g) }); put$2(g, 'wave', { look: 'acid', id: 'nova', x: p.x, y: p.y, with: p, reach: 120, life: .4, dmg: 22 * strength(g), clears: true, quiet: true }); },
    celestiari(g, s, beat) { const p = g.player; if (!beat(.12)) return; const u = Math.sin(s.t * 5) * .75; for (const k of [0, Math.PI]) for (const m of [-1, 1]) shot(g, { look: 'lance', id: 'nova', x: p.x, y: p.y, ...throwAt(k + m * u, 460), r: 8, life: 1.1, pierce: 3, dmg: 24 * strength(g) }); clear(g, p.x, p.y, 55); },
    ethereal(g, s, beat) { const p = g.player; if (!beat(.13)) return; const x = p.x + rnd(g, 260), y = p.y + rnd(g, 170), f = closest(g, x, y, 380); put$2(g, 'wave', { look: 'sound', id: 'nova', x, y, reach: 26, life: .25, dmg: 14 * strength(g), clears: true, quiet: true }); ray$1(g, { x, y, a: f ? Math.atan2(f.y - y, f.x - x) : front(p), len: 330, w: 7, dmg: 48 * strength(g), id: 'nova', tone: 'rift', life: .2, through: true, quiet: true }); },
    human(g, s, beat) { const p = g.player; if (!beat(.07)) return; const n = s.n = (s.n || 0) + 1; for (const k of [-15, 15]) shot(g, { look: 'bolt', id: 'nova', x: p.x + p.dir * 20, y: p.y + k, ...throwAt(front(p) + rnd(g, .1), 640), r: 5, life: 1, pierce: 1, dmg: 22 * strength(g) }); if (n % 4 === 0) shot(g, { look: 'dart', id: 'nova', x: p.x, y: p.y, ...throwAt(front(p) + (n % 8 ? 1 : -1) * 1.1, 330), turn: 7, r: 6, life: 2.4, blast: 44, dmg: 46 * strength(g) }); },
    kryllian(g, s, beat) { const p = g.player; if (!beat(.75)) return; for (const k of [-1, 1]) put$2(g, 'zone', { look: 'cog', tone: 'orange', id: 'nova', x: p.x, y: p.y, r: 32, life: .5, gap: .1, dmg: 22 * strength(g), mind(z) { const u = Math.min(1, z.t / .42); z.x = p.x + p.dir * (60 + u * 62); z.y = p.y + k * (1 - u * u) * 92; }, end: k > 0 ? z => { blast(g, z.x, z.y, 74, 58 * strength(g), 'nova'); inside$2(g, z.x, z.y, 74, f => stun(f, .7)); emit(g, 'clank'); } : null }); },
    kryx(g, s) { if (s.on) return; s.on = true; const p = g.player; for (let i = 0; i < 3; i++) shot(g, { look: 'beast', id: 'nova', x: p.x, y: p.y, ...throwAt(front(p) + (i - 1) * .8, 430), turn: 12, sees: 520, r: 15, life: s.life, ghost: true, steady: true, pierce: 1e6, dmg: 50 * strength(g), then(f, q) { q.prey = null; q.skip = new Set([f]); if (q.hit.size > 4) q.hit.clear(); }, mind(q) { if (!q.prey && Math.hypot(q.x - p.x, q.y - p.y) > 260) { const a = Math.atan2(p.y - q.y, p.x - q.x); Object.assign(q, throwAt(a, 430)); } } }); },
    riftspinner(g, s, beat) { const p = g.player; if (!beat(.24)) return; let x = p.x, y = p.y; const at = thick(g, 5, 60); if (!at.length) at.push({ x: p.x + p.dir * 160, y: p.y + rnd(g, 80) }); for (const f of at) { ray$1(g, { x, y, a: Math.atan2(f.y - y, f.x - x), len: Math.hypot(f.x - x, f.y - y) + 14, w: 6, dmg: 29 * strength(g), id: 'nova', tone: 'rift', life: .26, through: true, quiet: true, then: o => stun(o, .5) }); ({ x, y } = f); } },
    synthetic(g, s, beat) { const p = g.player; if (!beat(.08)) return; const u = Math.min(1, s.t / 1.2), gap = (1 - u) * 44; for (const k of gap > 2 ? [-1, 1] : [0]) ray$1(g, { x: p.x + p.dir * 24, y: p.y + k * gap, a: front(p), len: g.view.w * 1.7, w: k ? 6 : 19, dmg: (k ? 12 : 31) * strength(g), id: 'nova', tone: 'rift', life: .1, through: true, quiet: true }); },
    freefleet(g, s, beat) { const p = g.player; if (beat(.07)) put$2(g, 'zone', { look: 'fire', id: 'nova', x: p.x - p.dir * 24, y: p.y, r: 24, life: 1.9, gap: .22, dmg: 19 * strength(g) }); if (g.time >= (s.next || 0)) { s.next = g.time + .3; for (const k of [-0.12, .12]) shot(g, { look: 'sun', id: 'nova', x: p.x, y: p.y, ...throwAt(front(p) + k, 520), r: 8, life: 1, pierce: 3, dmg: 30 * strength(g) }); } },
    explorers(g, s, beat) { const p = g.player; if (!beat(.8)) return; s.n = (s.n || 0) + 1; for (let i = 0; i < 4; i++) put$2(g, 'zone', { look: 'whirl', id: 'nova', x: p.x, y: p.y, ...throwAt(i / 4 * TAU$1 + (s.n % 2 ? 0 : TAU$1 / 8), 170), r: 36, life: 1.7, gap: .14, pull: 90, from: 110, eats: true, dmg: 20 * strength(g) }); },
    solara(g, s, beat) { const p = g.player; let n = 0; for (const b of g.bullets) if (!b.gone && n < 6 && (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 130 ** 2) { b.gone = true; n++; shot(g, { look: 'sun', id: 'nova', x: b.x, y: b.y, ...throwAt(Math.atan2(b.y - p.y, b.x - p.x), 380), turn: 8, r: 7, life: 2, pierce: 1, dmg: 44 * strength(g) }); } if (beat(.5)) { s.n = (s.n || 0) + 1; put$2(g, 'wave', { look: 'fire', id: 'nova', x: p.x, y: p.y, with: p, reach: 170, life: .45, dmg: 32 * strength(g), quiet: true }); for (let i = 0; i < 6; i++) shot(g, { look: 'sun', id: 'nova', x: p.x, y: p.y, ...throwAt((i + s.n / 2) / 6 * TAU$1, 330), r: 7, life: 1.4, pierce: 2, dmg: 26 * strength(g) }); } },
    commerce(g, s, beat) { const p = g.player; if (!beat(.26)) return; const k = s.side = -(s.side || 1); shot(g, { look: 'grenade', id: 'nova', x: p.x, y: p.y + k * 16, vx: p.dir * (60 + g.rng() * 190), vy: k * (120 + g.rng() * 120), r: 9, life: .55 + g.rng() * .3, blast: 78, dmg: 74 * strength(g) }); },
  };
  // How much more a hit does, by whom it finds; how much more all of them do; how much sooner it fires; and how much surer it is.
  const aimed = (g, f) => g.ship === 'volkov' && f.hp < f.maxHp / 2 ? 1.25 : g.ship === 'kryllian' ? 1 + Math.min(.3, (f.vise || 0) * .02) : 1;
  const carried = g => ['weapons', 'modules', 'fused', 'amps'].reduce((n, k) => n + Object.keys(g[k] || {}).length, 0);
  const seasoned = g => { switch (g.ship) {
    case 'amaranth': return 1 + Math.min(.25, carried(g) * .015);
    case 'solari': return g.crowned ? 1.2 : 1;
    case 'valerius': return 1 + Math.min(.25, Math.floor((g.credits || 0) / 8) * .01);
    case 'kryx': return 1 + (g.frenzy || 0) * .025;
    case 'synthetic': return 1 + Math.min(.25, Math.floor(g.kills / 120) * .01);
    case 'freefleet': return 1 + (g.wind || 0) * .2;
    case 'explorers': return 1 + Math.min(.28, g.secrets * .04);
    default: return 1;
  } };
  const pace = g => g.ship === 'kurogane' ? 1 / (1 + Object.keys(g.modules).length * .025) : 1;
  const keen = g => g.ship === 'ailuran' && (g.lull || 0) >= 3 ? .2 : 0;
  function sting(g, f) { if (g.ship === 'kryllian') f.vise = (f.vise || 0) + 1; else if (g.ship === 'kaelen' && g.rng() < 1 / 12) silence(f, 3); else if (g.ship === 'riftspinner' && !g.tying && g.rng() < 1 / 15) { g.tying = true; leap(g, f.x, f.y, 2, 170, 16 * strength(g), 'nova', new Set([f])); g.tying = false; } }
  function fallen(g, f) { if (!data.FOES[f.kind].xp) return; if (g.ship === 'kryx') { g.frenzy = Math.min(10, (g.frenzy || 0) + 1); g.calming = 4; } if (g.ship === 'bloomstrider' && g.rng() < .1) put$2(g, 'zone', { look: 'acid', id: 'nova', x: f.x, y: f.y, r: 34, life: 3.2, gap: .35, dmg: 9 * strength(g) }); }
  // Something has touched it: `shield`, that the shield took it, and `out`, that it has broken.
  function touched(g, shield, out) {
    const p = g.player; g.lull = 0; if (g.ship === 'celestiari' && out) { g.halo = 2; emit(g, 'dodge', { x: p.x, y: p.y }); }
    if (g.ship === 'joric' && shield) { const f = closest(g, p.x, p.y, 420); if (f) ray$1(g, { x: p.x, y: p.y, a: Math.atan2(f.y - p.y, f.x - p.x), len: 440, w: 5, dmg: 46 * strength(g), id: 'nova', tone: 'gold', life: .2, quiet: true }); }
  }
  // The Ethereal lets a hit through, and the Human does not fall yet.
  function phased(g) { if (g.ship !== 'ethereal' || g.time < (g.veil || 0)) return false; g.veil = g.time + 7; g.player.inv = Math.max(g.player.inv, .5); emit(g, 'dodge', { x: g.player.x, y: g.player.y }); return true; }
  function stubborn(g) { const at = g.here ?? 0; if (g.ship !== 'human' || g.lane || (g.stood ||= []).includes(at)) return false; g.stood.push(at); const p = g.player; p.hull = 1; p.inv = Math.max(p.inv, 2); put$2(g, 'wave', { look: 'star', id: 'nova', x: p.x, y: p.y, with: p, reach: 200, life: .5, dmg: 60 * strength(g), clears: true }); emit(g, 'collapse', { x: p.x, y: p.y }); return true; }
  function houseHabits(g, dt) {
    const p = g.player; g.lull = (g.lull || 0) + dt; if (g.halo > 0) { g.halo -= dt; p.sore = 0; p.inv = Math.max(p.inv, .1); }
    if (g.ship === 'solari') g.crowned = p.charges >= stats(g).charges - .05;
    else if (g.ship === 'freefleet') { const v = Math.min(1, Math.hypot(p.vx, p.vy) / stats(g).speed); g.wind = (g.wind || 0) + (v - (g.wind || 0)) * Math.min(1, dt * 1.6); }
    else if (g.ship === 'kryx' && g.frenzy && (g.calming -= dt) <= 0) g.frenzy = 0;
    else if (g.ship === 'solara' && !g.special) g.hope = Math.min(HOPE_MAX, g.hope + dt * .8);
  }

  // The powers of the three ships of the story (data/endings.js), and what they do by themselves.
  const NEAR = 190, CROWD$1 = { each: .015, top: .24 }, HOURS = { each: .01, top: .3 }, FIRST = 1.5;
  const ENDING_POWERS = {
    goshawk(g, s, beat) { const p = g.player; if (!beat(.17)) return; const at = thick(g, 4, 60), q = at.length ? at[s.n = ((s.n || 0) + 1) % at.length] : closest(g, p.x, p.y, 520) || { x: p.x + p.dir * 180, y: p.y }, h = g.view.h * .9, lean = p.dir * h * .55; shot(g, { look: 'sun', id: 'nova', x: q.x - lean, y: q.y - h, ...throwAt(Math.atan2(h, lean), 780), r: 9, life: .95, high: 900, steady: true, ghost: true, pierce: 6, dmg: 38 * strength(g), mind(o) { if (o.y < q.y) return; o.gone = true; blast(g, o.x, o.y, 66, 40 * strength(g), 'nova'); } }); },
    swift(g, s, beat) { const p = g.player; clear(g, p.x + p.dir * 50, p.y, 60); if (!beat(.07)) return; const u = .06 + Math.abs(Math.sin(s.t * 4.2)) * .8, front = p.dir > 0 ? 0 : Math.PI; for (const k of [-1, 1]) ray$1(g, { x: p.x + p.dir * 18, y: p.y, a: front + k * u, len: 430, w: 8, dmg: 21 * strength(g), id: 'nova', tone: 'rift', life: .1, through: true, quiet: true }); if (u < .12 && g.time > (s.cut || 0)) { s.cut = g.time + .4; emit(g, 'slash'); } },
    // Whoever it holds gets, at the end, everything at once.
    aeon(g, s, beat) { const p = g.player, held = s.held ||= new Set(); clear(g, p.x, p.y, 210); if (s.t > s.life - .12) { if (!s.done) { s.done = true; for (const f of [...held].slice(0, 40)) if (!f.gone) blast(g, f.x, f.y, 34, 120 * strength(g), 'nova'); emit(g, 'collapse', { x: p.x, y: p.y }); } return; } if (!beat(.25)) return; inside$2(g, p.x, p.y, 330, f => { stun(f, .5); held.add(f); }); if ((s.n = (s.n || 0) + 1) % 4 === 1) put$2(g, 'wave', { look: 'sound', id: 'nova', x: p.x, y: p.y, with: p, reach: 330, life: .9, dmg: 8 * strength(g), quiet: true }); },
  };
  const told = g => g.ship === 'goshawk' ? 1 + Math.min(CROWD$1.top, (g.crowd || 0) * CROWD$1.each) : g.ship === 'aeon' ? 1 + Math.min(HOURS.top, Math.floor(g.time / 60) * HOURS.each) : 1;
  const first = (g, f) => g.ship === 'swift' && f.hp >= f.maxHp ? FIRST : 1;
  function endingHabits(g, dt) { if (g.ship !== 'goshawk' || (g.counting = (g.counting || 0) - dt) > 0) return; g.counting = .2; g.crowd = inside$2(g, g.player.x, g.player.y, NEAR, () => {}); }

  // The special power of each ship, and what some of them do by themselves. It is charged with Hope, by destroying enemies.
  const all$1 = (g, f) => { for (const o of [...g.foes]) if (!o.gone) f(o); }, boost = g => 1 + g.level * .085;
  function usePower(g) {
    if (g.hope < 100 || g.state !== 'play') return false; const p = g.player, { life } = data.SHIPS[g.ship].power; g.hope = 0; g.special = life ? { id: g.ship, t: 0, life, beat: 0, x: p.x + p.dir * 150, y: p.y } : null; emit(g, 'nova', { x: p.x, y: p.y, ship: g.ship });
    p.inv = Math.max(p.inv, life ? 1 : 2); if (g.ship === 'vanguard') { g.bullets.length = 0; all$1(g, f => { if (seen(g, f, 0)) strike(g, f, data.FOES[f.kind].boss ? 260 + g.level * 14 : 130 + g.level * 14, 'nova'); }); } if (g.ship === 'phantom') g.decoy = { x: p.x, y: p.y, vx: 0, vy: 0 }; if (g.ship === 'weaver') g.special.x = p.x + p.dir * 150;
    if (g.ship === 'bloom') mend(g, 35); if (g.ship === 'eclipse') for (const b of g.bullets) { b.gone = true; const v = Math.hypot(b.vx, b.vy) || 1; g.shots.push({ id: 'cannon', kind: 'pulse', x: b.x, y: b.y, vx: -b.vx / v * 330, vy: -b.vy / v * 330, r: 4, dmg: 34 * boost(g), pierce: 2 }); }
    // Back to where it was five seconds ago, with the hull it had then.
    if (g.ship === 'chronos') { const was = g.past?.[0]; blast(g, p.x, p.y, 120, 90 * boost(g), 'nova'); if (was) { g.lines.push({ path: [[p.x, p.y], [was.x, was.y]], t: 0, life: .5 }); p.x = was.x; p.y = was.y; p.vx = p.vy = 0; mend(g, Math.max(0, was.hull - p.hull)); blast(g, p.x, p.y, 120, 90 * boost(g), 'nova'); } g.past = []; }
    if (g.ship === 'hive') g.special.bees = Array.from({ length: 10 }, (_, i) => ({ x: p.x, y: p.y, a: i * .628, wait: i * .05 })); if (g.ship === 'magma') g.special.pools = []; if (g.ship === 'ark') g.special.held = new Map();
    if (g.ship === 'bulwark') g.allies = [0, 1, 2, 3].map(i => ({ x: p.x - p.dir * (g.view.w + 30 + i * 26), y: p.y + (i % 2 ? 60 : -60), dir: p.dir, side: (i % 2 ? 1 : -1) * (i < 2 ? 1 : 1.9), back: i < 2 ? 34 : 64, wait: i * .07, t: 0, life })); return true;
  }
  const RUN$1 = {
    skarrh(g, s, beat) { const p = g.player; if (beat(.09)) for (let i = 0; i < 8; i++) { const a = s.t * 2.6 + i * .7854; g.shots.push({ id: 'cannon', kind: 'pulse', x: p.x + Math.cos(a) * 18, y: p.y + Math.sin(a) * 12, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, r: 4, dmg: 17 * boost(g), pierce: 1, gold: true }); } },
    bastion(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .15); for (const b of g.bullets) if (!b.gone && (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 3600) { b.gone = true; const v = Math.hypot(b.vx, b.vy) || 1; g.shots.push({ id: 'cannon', kind: 'pulse', x: b.x, y: b.y, vx: -b.vx / v * 380, vy: -b.vy / v * 380, r: 4, dmg: 30 * boost(g), pierce: 1, gold: true }); emit(g, 'block', { x: b.x, y: b.y }); } if (beat(.2)) all$1(g, f => { if (near(f, p.x, p.y, 52)) strike(g, f, 42 * boost(g), 'nova'); }); },
    tempest(g, s, beat) { const p = g.player; if (!beat(.16)) return; const done = new Set(); for (let i = 0; i < 6; i++) { const f = closest(g, p.x, p.y, 330, done); if (!f) break; done.add(f); g.lines.push({ path: [[p.x, p.y], [(p.x + f.x) / 2 + (g.rng() - .5) * 40, (p.y + f.y) / 2 + (g.rng() - .5) * 40], [f.x, f.y]], t: 0, life: .16 }); strike(g, f, 24 * boost(g), 'nova', true); } if (done.size) emit(g, 'arc'); for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 4900) b.gone = true; },
    // Nothing stops it but solid rock.
    ironbore(g, s, beat, dt) { const p = g.player; p.inv = Math.max(p.inv, .15); for (const a of [22, 34, 44]) for (const b of [-14, 0, 14]) hitTile(g, p.x + p.dir * a, p.y + b, 99); slide(g.world, p, p.dir * 250 * dt, 0, 15, 7); if (beat(.1)) all$1(g, f => { if (near(f, p.x + p.dir * 16, p.y, 38)) strike(g, f, 40 * boost(g), 'nova'); }); },
    bloom(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .15); if (beat(.3)) for (let i = 0; i < 16; i++) { const a = i * .3927 + s.t; g.shots.push({ id: 'cannon', kind: 'pulse', x: p.x + Math.cos(a) * 18, y: p.y + Math.sin(a) * 12, vx: Math.cos(a) * 360, vy: Math.sin(a) * 360, r: 5, dmg: 30 * boost(g), pierce: 4, gold: true }); } },
    ouroboros(g, s, beat) { const p = g.player, R = 104; p.inv = Math.max(p.inv, .15); for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < R * R) { b.gone = true; emit(g, 'block', { x: b.x, y: b.y }); } const hit = beat(.25); all$1(g, f => { const i = data.FOES[f.kind]; if (!near(f, p.x, p.y, R - 6)) return; if (!i.fixed && !i.boss && !i.elite && !data.FOES[f.kind].lone) { const dx = f.x - p.x, dy = f.y - p.y, d = Math.hypot(dx, dy) || 1, k = Math.min(9, R + 6 - d); if (k > 0 && !boxHits(g.world, f.x + dx / d * k, f.y + dy / d * k, 5, 5)) { f.x += dx / d * k; f.y += dy / d * k; } } if (hit) strike(g, f, 16 * boost(g), 'nova', true); }); },
    // Nobody can fire; bosses take longer between attacks.
    eclipse(g, s, beat, dt) { all$1(g, f => { f.wait = data.FOES[f.kind].boss ? f.wait + dt * .5 : Math.max(f.wait, .35); }); },
    cryos(g, s, beat, dt) { for (const b of g.bullets) { b.x -= b.vx * dt * .7; b.y -= b.vy * dt * .7; } const hit = beat(.25); all$1(g, f => { if (!seen(g, f, 0)) return; if (!data.FOES[f.kind].lone) f.slow = Math.max(f.slow, .3); if (hit) strike(g, f, 7 * boost(g), 'nova', true); }); },
    seraph(g, s, beat) { const p = g.player; if (!beat(.12)) return; s.done = new Set(); for (const k of [-1, 1]) { const y = p.y + k * 16, f = closest(g, p.x, y, 400, s.done); if (f) s.done.add(f); const a = f ? Math.atan2(f.y - y, f.x - p.x) : (p.dir > 0 ? 0 : Math.PI) + k * .3; g.shots.push({ id: 'cannon', kind: 'pulse', x: p.x, y, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, r: 4, dmg: 24 * boost(g), pierce: 2 }); } },
    // From prey to prey, always to a free place beside it that could also be reached by flying: never behind a shut door.
    ronin(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .4); if (!beat(.13)) return; s.done ||= new Set(); const map = flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), 42, 34), beside = f => [1, -1].find(k => !boxHits(g.world, f.x - k * 30, f.y, 15, 8) && arrives(map, f.x - k * 30, f.y)), shut = new Set(), next = done => { for (;;) { const f = closest(g, p.x, p.y, 460, new Set([...done, ...shut])); if (!f || data.FOES[f.kind].boss || beside(f)) return f; shut.add(f); } }; const f = next(s.done) || next([]); if (!f) return; s.done.add(f); const from = [p.x, p.y], side = beside(f); if (side && !data.FOES[f.kind].boss) { p.x = f.x - side * 30; p.y = f.y; p.dir = side; p.vx = side * 60; p.vy = 0; } g.lines.push({ path: [from, [f.x, f.y]], t: 0, life: .22 }); strike(g, f, 95 * boost(g), 'nova'); emit(g, 'arc'); },
    devourer(g, s, beat) { const p = g.player, len = s.len = 24 + rayLength(g.world, p.x + p.dir * 24, p.y, p.dir, g.view.w * 2), inside = (x, y, r) => (x - p.x) * p.dir > -10 && (x - p.x) * p.dir < len + r && Math.abs(y - p.y) < 30 + r; for (const b of g.bullets) if (inside(b.x, b.y, 3)) b.gone = true; if (beat(.1)) { rebound(g, p.x + p.dir * 24, p.y, p.dir > 0 ? 0 : Math.PI, g.view.w * 2, 26, 20 * boost(g), 'green'); hitTile(g, p.x + p.dir * (len + 6), p.y, 20); all$1(g, f => { if (inside(f.x, f.y, data.FOES[f.kind].r)) strike(g, f, 20 * boost(g), 'nova', true); }); } },
    helios(g, s, beat) { const p = g.player; for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 6400) b.gone = true; if (beat(.5)) { s.pulse = s.t; all$1(g, f => { if (near(f, p.x, p.y, 175)) strike(g, f, 46 * boost(g), 'nova', true); }); emit(g, 'flare', { x: p.x, y: p.y }); } },
    // A cone in front of the ship: it pushes, hurts and clears the bullets.
    leviatan(g, s, beat, dt) { const p = g.player, inside = (x, y, r) => { const e = (x - p.x) * p.dir; return e > -10 && e < 350 && Math.abs(y - p.y) < 22 + e * .5 + r; }; for (const b of g.bullets) if (inside(b.x, b.y, 3)) b.gone = true; const hit = beat(.12); all$1(g, f => { const i = data.FOES[f.kind]; if (!inside(f.x, f.y, i.r)) return; if (!i.fixed && !i.boss && !data.FOES[f.kind].lone) { const v = (i.elite ? 40 : 190) * dt * p.dir; if (!boxHits(g.world, f.x + v, f.y, 6, 6)) f.x += v; } if (hit) strike(g, f, 19 * boost(g), 'nova', true); }); },
    singularity(g, s, beat, dt) { const p = g.player; s.holes = [0, 1, 2].map(i => { const a = s.t * 2.1 + i * 2.0944; return { x: p.x + Math.cos(a) * 112, y: p.y + Math.sin(a) * 92 }; }); const hit = beat(.15); for (const h of s.holes) { for (const b of g.bullets) if ((b.x - h.x) ** 2 + (b.y - h.y) ** 2 < 2700) b.gone = true; all$1(g, f => { const i = data.FOES[f.kind], dx = h.x - f.x, dy = h.y - f.y, d = Math.hypot(dx, dy) || 1; if (d < 130 && !i.fixed && !i.boss && !i.elite && !data.FOES[f.kind].lone) { const v = Math.min(d, 230 * dt); f.x += dx / d * v; f.y += dy / d * v; f.slow = .2; } if (hit && near(f, h.x, h.y, 40)) strike(g, f, 17 * boost(g), 'nova', true); }); } },
    magma(g, s, beat) { const p = g.player; if (beat(.12)) { s.pools.push({ x: p.x - p.dir * 26, y: p.y, t: s.t }); if (s.pools.length > 34) s.pools.shift(); all$1(g, f => { if (s.pools.some(q => near(f, q.x, q.y, 34))) strike(g, f, 17 * boost(g), 'nova', true); }); } for (const b of g.bullets) if (s.pools.some(q => (b.x - q.x) ** 2 + (b.y - q.y) ** 2 < 900)) b.gone = true; },
    prismatic(g, s, beat) { const p = g.player, turn = s.t * 1.25; const across = (x, y) => { const dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy); if (d > 270) return 1e9; const a = (Math.atan2(dy, dx) - turn) % 1.0472, q = Math.min(Math.abs(a), 1.0472 - Math.abs(a)); if (s.far && d > s.far[(Math.round((Math.atan2(dy, dx) - turn) / 1.0472) % 6 + 6) % 6]) return 1e9; return Math.sin(q) * d; }; const now = beat(.1); if (now && mirrored(g)) s.far = [0, 1, 2, 3, 4, 5].map(i => rebound(g, p.x, p.y, turn + i * 1.0472, 270, 8, 21 * boost(g), ['rift', 'rose', 'rift'][i % 3], .12)); for (const b of g.bullets) if (across(b.x, b.y) < 9) b.gone = true; if (now) all$1(g, f => { if (across(f.x, f.y) < data.FOES[f.kind].r + 8) strike(g, f, 21 * boost(g), 'nova', true); }); },
    mantis(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .15); if (!beat(.2)) return; s.n = (s.n || 0) + 1; s.cut = s.t; const side = s.side = p.dir * (s.n % 3 ? 1 : -1), inside = (x, y, r) => (x - p.x) * side > -16 && (x - p.x) ** 2 + (y - p.y) ** 2 < (128 + r) ** 2; for (const b of g.bullets) if (inside(b.x, b.y, 0)) b.gone = true; all$1(g, f => { if (inside(f.x, f.y, data.FOES[f.kind].r)) strike(g, f, 52 * boost(g), 'nova'); }); emit(g, 'slash'); },
    // Three shots along the whole screen. Walls do not stop them.
    railgun(g, s, beat) { const p = g.player; if (!beat(.5)) return; s.shot = s.t; s.from = [p.x, p.y, p.dir]; const len = s.len = rebound(g, p.x, p.y, p.dir > 0 ? 0 : Math.PI, g.view.w * 2, 16, 230 * boost(g), 'rift', .3), inside = (x, y, r) => (x - p.x) * p.dir > -10 && (x - p.x) * p.dir < len && Math.abs(y - p.y) < 20 + r; for (const b of g.bullets) if (inside(b.x, b.y, 3)) b.gone = true; for (let d = 20; d < len; d += 12) for (const k of [-12, 0, 12]) hitTile(g, p.x + p.dir * d, p.y + k, 200); all$1(g, f => { if (inside(f.x, f.y, data.FOES[f.kind].r)) strike(g, f, 230 * boost(g), 'nova'); }); p.vx -= p.dir * 90; emit(g, 'rail'); },
    scrap(g) { const p = g.player; for (const b of g.bullets) if (!b.gone && seen(g, b, 0)) { b.gone = true; if (g.shards.length < 400) g.shards.push({ x: b.x, y: b.y, value: .5, t: 0, vx: 0, vy: 0, pulled: true }); } for (const q of g.shards) if (seen(g, q, 0)) q.pulled = true; for (const o of g.items) if (!o.still && seen(g, o, 0)) { const dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy) || 1; o.x += dx / d * 5; o.y += dy / d * 5; } },
    hive(g, s, beat, dt) { const p = g.player; s.bees.forEach((b, i) => { b.wait -= dt; const f = !b.to || b.to.gone || !seen(g, b.to, 0) ? b.to = closest(g, b.x, b.y, 420) : b.to, tx = f ? f.x : p.x + Math.cos(s.t * 3 + i * .628) * 46, ty = f ? f.y : p.y + Math.sin(s.t * 3 + i * .628) * 34, a = Math.atan2(ty - b.y, tx - b.x) + Math.sin(s.t * 11 + i) * .5, d = Math.hypot(tx - b.x, ty - b.y), v = Math.min(d + 20, 330) * dt; b.a = a; b.x += Math.cos(a) * v; b.y += Math.sin(a) * v; if (f && b.wait <= 0 && near(f, b.x, b.y, 8)) { b.wait = .3; strike(g, f, 25 * boost(g), 'nova', true); b.to = null; } }); },
    // Whoever is near stays where it is, and the roots feed on it.
    ark(g, s, beat) { const p = g.player, hit = beat(.4); all$1(g, f => { const i = data.FOES[f.kind]; if (!near(f, p.x, p.y, 230)) return; if (!i.fixed && !i.boss && !i.elite && !data.FOES[f.kind].lone) { const at = s.held.get(f); if (at) [f.x, f.y] = at; else s.held.set(f, [f.x, f.y]); } if (hit) strike(g, f, 24 * boost(g), 'nova', true); }); for (const f of s.held.keys()) if (f.gone) s.held.delete(f); },
    orrery(g, s, beat) { const p = g.player; s.planets = [0, 1, 2, 3, 4].map(i => { const a = s.t * (4.2 - i * .55) + i * 2.4, r = (46 + i * 31) * Math.min(1, s.t * 3); return { x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r * .85, r: 9 + i * 2.2, a }; }); for (const b of g.bullets) if (s.planets.some(q => (b.x - q.x) ** 2 + (b.y - q.y) ** 2 < (q.r + 5) ** 2)) b.gone = true; if (beat(.09)) all$1(g, f => { if (s.planets.some(q => near(f, q.x, q.y, q.r))) strike(g, f, 32 * boost(g), 'nova', true); }); },
    nautilus(g, s, beat) { const p = g.player; if (!beat(.28)) return; const done = new Set(); s.at = s.t; s.grabs = []; for (let i = 0; i < 6; i++) { const f = closest(g, p.x, p.y, 270, done); if (!f) break; done.add(f); s.grabs.push([f.x, f.y]); const i2 = data.FOES[f.kind]; if (!i2.fixed && !i2.boss && !i2.elite && !data.FOES[f.kind].lone) { const dx = p.x - f.x, dy = p.y - f.y, d = Math.hypot(dx, dy) || 1; if (d > 60 && !boxHits(g.world, f.x + dx / d * 16, f.y + dy / d * 16, 5, 5)) { f.x += dx / d * 16; f.y += dy / d * 16; } } strike(g, f, 58 * boost(g), 'nova'); } if (done.size) emit(g, 'slash'); },
    // The light looks for the strongest one that has not been judged yet.
    obelisk(g, s, beat) { if (!beat(.2)) return; s.done ||= []; let best = null; for (const f of g.foes) if (!f.gone && seen(g, f, -20) && f.kind !== 'keeper' && !s.done.includes(f) && (!best || f.hp > best.hp)) best = f; if (!best) { s.done.length = 0; return; } s.done.push(best); if (s.done.length > 5) s.done.shift(); (s.rays ||= []).push({ x: best.x, y: best.y, t: s.t }); if (s.rays.length > 5) s.rays.shift(); strike(g, best, 130 * boost(g), 'nova'); blast(g, best.x, best.y, 42, 48 * boost(g), 'nova'); },
    claw(g, s, beat) { const p = g.player; if (!beat(.45)) return; const f = closest(g, p.x, p.y, 290); if (!f) return; const i = data.FOES[f.kind], from = [f.x, f.y], to = [p.x + p.dir * 92, p.y]; if (!i.fixed && !i.boss && !i.elite && !data.FOES[f.kind].lone && !boxHits(g.world, to[0], to[1], 5, 5)) [f.x, f.y] = to; s.grab = { from, to, t: s.t }; strike(g, f, 210 * boost(g), 'nova'); blast(g, ...to, 60, 80 * boost(g), 'nova'); },
    diamond(g, s, beat) { const p = g.player, across = (x, y) => { const dx = (x - p.x) * p.dir, dy = y - p.y, d = Math.hypot(dx, dy); if (dx < 0 || d > 520) return 1e9; const a = Math.atan2(dy, dx), k = Math.max(-3, Math.min(3, Math.round(a / .15))); if (s.far && d > s.far[k + 3]) return 1e9; return Math.abs(Math.sin(a - k * .15)) * d; }, now = beat(.1); if (now && mirrored(g)) s.far = [-3, -2, -1, 0, 1, 2, 3].map(k => rebound(g, p.x, p.y, p.dir > 0 ? k * .15 : Math.PI - k * .15, 520, 7, 19 * boost(g), ['rose', 'gold', 'gold', 'green', 'rift', 'rift', 'rift'][k + 3], .12)); for (const b of g.bullets) if (across(b.x, b.y) < 9) b.gone = true; if (now) all$1(g, f => { if (across(f.x, f.y) < data.FOES[f.kind].r + 7) strike(g, f, 19 * boost(g), 'nova', true); }); },
    // The engine runs people over, and so do the cars behind it.
    loco(g, s, beat, dt) { const p = g.player; p.inv = Math.max(p.inv, .15); slide(g.world, p, p.dir * 170 * dt, 0, 15, 7); s.cars = [1, 2, 3, 4, 5, 6].map(i => p.trail[Math.min(p.trail.length - 1, i * 9)]).filter(Boolean); if (beat(.1)) all$1(g, f => { if (near(f, p.x + p.dir * 14, p.y, 36)) strike(g, f, 44 * boost(g), 'nova'); else if (s.cars.some(([x, y]) => near(f, x, y, 17))) strike(g, f, 26 * boost(g), 'nova', true); }); },
    angler(g, s, beat) { const p = g.player, x = p.x + p.dir * 78, y = p.y; for (const b of g.bullets) if ((b.x - x) ** 2 + (b.y - y) ** 2 < 4900) b.gone = true; if (!beat(.42)) return; s.bite = s.t; let fed = 0; all$1(g, f => { if (!near(f, x, y, 72)) return; strike(g, f, 120 * boost(g), 'nova'); if (f.gone) fed++; }); mend(g, Math.min(6, fed)); emit(g, 'slash'); },
    crane(g, s, beat) { const p = g.player, R = 34 + 170 * Math.abs(Math.sin(s.t * 1.5708)); s.blades = Array.from({ length: 8 }, (_, i) => { const a = s.t * 4.4 + i * .7854; return { x: p.x + Math.cos(a) * R, y: p.y + Math.sin(a) * R * .85, a }; }); for (const b of g.bullets) if (s.blades.some(q => (b.x - q.x) ** 2 + (b.y - q.y) ** 2 < 256)) b.gone = true; if (beat(.07)) all$1(g, f => { if (s.blades.some(q => near(f, q.x, q.y, 13))) strike(g, f, 34 * boost(g), 'nova', true); }); },
    legion(g, s, beat) { const p = g.player, R = 142 * Math.min(1, s.t * 3, (s.life - s.t) * 3); p.inv = Math.max(p.inv, .15); s.parts = Array.from({ length: 8 }, (_, i) => { const a = s.t * 1.5 + i * .7854; return { x: p.x + Math.cos(a) * R, y: p.y + Math.sin(a) * R, a }; }); for (const b of g.bullets) if (Math.abs(Math.hypot(b.x - p.x, b.y - p.y) - R) < 12) b.gone = true; if (!beat(.12)) return; all$1(g, f => { const d = Math.hypot(f.x - p.x, f.y - p.y), r = data.FOES[f.kind].r; if (Math.abs(d - R * .96) < 13 + r) strike(g, f, 30 * boost(g), 'nova', true); }); s.n = (s.n || 0) + 1; const q = s.parts[s.n * 3 % 8], f = closest(g, q.x, q.y, 220); if (f) { g.lines.push({ path: [[q.x, q.y], [f.x, f.y]], t: 0, life: .14 }); strike(g, f, 60 * boost(g), 'nova'); } },
    phantom(g) { g.player.inv = Math.max(g.player.inv, .15); },
    solaris(g, s, beat) { const p = g.player; for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 11000) b.gone = true; if (beat(.15)) all$1(g, f => { if (near(f, p.x, p.y, 128)) strike(g, f, 13 * boost(g), 'nova', true); }); },
    weaver(g, s, beat, dt) { for (const b of g.bullets) { const dx = s.x - b.x, dy = s.y - b.y, d = Math.hypot(dx, dy) || 1; if (d < 34) b.gone = true; else if (d < 300) { b.vx += dx / d * 900 * dt; b.vy += dy / d * 900 * dt; } } all$1(g, f => { const i = data.FOES[f.kind], dx = s.x - f.x, dy = s.y - f.y, d = Math.hypot(dx, dy) || 1; if (d < 330 && !i.fixed && !i.boss && !data.FOES[f.kind].lone) { const v = Math.min(d, (i.elite ? 60 : 210) * dt); f.x += dx / d * v; f.y += dy / d * v; f.slow = .3; } }); if (beat(.2)) all$1(g, f => { if (near(f, s.x, s.y, 70)) strike(g, f, 11 * boost(g), 'nova', true); }); if (s.t >= s.life) { blast(g, s.x, s.y, 170, 150 * boost(g), 'nova'); emit(g, 'collapse', { x: s.x, y: s.y }); } },
  };
  Object.assign(RUN$1, POWERS, FLAG_POWERS, HOUSE_POWERS, ENDING_POWERS);
  function stepPower(g, dt) { const s = g.special; if (!s) return; s.t += dt; RUN$1[s.id]?.(g, s, gap => { if (s.t < s.beat) return false; s.beat = s.t + gap; return true; }, dt); if (s.t >= s.life) { g.special = null; g.decoy = null; emit(g, 'spent'); } }
  const frozen = g => g.special?.id === 'prism' || g.special?.id === 'chronos';
  // What some ships do all the time.
  function habits(g, dt) {
    fleetHabits(g, dt); flagHabits(g, dt); houseHabits(g, dt); endingHabits(g, dt); const p = g.player; if (g.ship === 'chronos') { g.past ||= []; if ((g.tick = (g.tick || 0) - dt) <= 0) { g.tick = .25; g.past.push({ x: p.x, y: p.y, hull: p.hull }); if (g.past.length > 20) g.past.shift(); } }
    if (g.ship === 'loco') g.steam = Math.min(.3, g.steam + dt * .01);
    if (g.ship === 'magma' && (g.tick = (g.tick || 0) - dt) <= 0) { g.tick = .25; all$1(g, f => { if (near(f, p.x, p.y, 20)) strike(g, f, 11 * boost(g), 'nova', true); }); }
  }

  // The stomach of The Trench (what is common to every inside, in den.js). Acid rises and drips from the ceiling, and an organ hangs from it. The organ fires too, hides when it is hurt and lets go curtains of acid rays. Break it and the boss spits the ship out, knocked out, with its light in the open.
  const K = data.BELLY.k, { sin: sin$4, cos: cos$2, max: max$3, min: min$4, hypot: hypot$4, abs: abs$3 } = Math;
  const line = (list, x) => { for (let i = 1; i < list.length; i++) if (x <= list[i][0]) { const [a, b] = list[i - 1], [u, v] = list[i]; return b + (v - b) * clamp((x - a) / (u - a || 1), 0, 1); } return list.at(-1)[1]; };
  // Heights of the ceiling and of the floor, in units from the corner of the picture.
  const roofAt = x => line(data.BELLY.roof, x / K) * K, floorAt = x => line(data.BELLY.floor, x / K) * K;
  const LEFT = data.BELLY.roof[0][0] * K, RIGHT = data.BELLY.roof.at(-1)[0] * K;
  const acidAt = (b, x) => b.level + 2.2 * sin$4(x * .043 + b.t * 2) + 1.3 * sin$4(x * .085 - b.t * 3);
  // The mouth has shut on the ship: first the dark, then the inside.
  // `free`: when it feasts nobody can stay out, so going in costs nothing.
  function swallow(g, f, free = false) { if (g.den || !free && !maul(g, data.BELLY.gulp, f.kind)) return false; if (free) g.player.inv = Math.max(g.player.inv, 1); emit(g, 'swallow', { x: g.player.x, y: g.player.y }); if (g.state === 'play') goIn(g, f, 'belly', f.sink); return true; }
  // How far a point of the stomach is from the middle of the nearest gap of a curtain, along its normal.
  const offGap = (r, x, y) => { const v = (x * r.nx + y * r.ny - r.c) / data.BELLY.ray.gap; return (v - Math.round(v)) * data.BELLY.ray.gap; };
  // Parallel rays that cross the whole stomach. One of the gaps is always within reach of the ship.
  function curtain(g, b) {
    const p = g.player, a = data.BELLY.ray.angles[b.turn++ % data.BELLY.ray.angles.length] * Math.PI / 180, x = clamp(p.x - b.x + (g.rng() - .5) * 130, LEFT + 60, RIGHT - 60), top = roofAt(x) + 30, low = min$4(floorAt(x), acidAt(b, x)) - 30, y = top > low ? (top + low) / 2 : clamp(p.y - b.y + (g.rng() - .5) * 110, top, low), nx = cos$2(a), ny = sin$4(a);
    b.rays = { a: a + Math.PI / 2, nx, ny, c: x * nx + y * ny, t: 0, u: 0, on: false }; emit(g, 'warn');
  }
  // Where it comes out: another place each time. Where the ceiling is low the acid reaches it sooner, so there it only hangs while there is time to break it; never in the last phase, when the acid does not stop.
  function hang$1(g, b) { const list = data.BELLY.anchors.filter(q => q !== b.at), free = list.filter(q => q[1] < 150 || b.phase < 3 && (q[1] + data.BELLY.organ.len + 150) * K < (b.level ?? 1e9)); b.at = free[Math.floor(g.rng() * free.length)]; }
  function organ(g, b, dt) {
    const p = g.player, R = data.BELLY.ray, n = b.phase - 1, last = n > 1, o = b.foe;
    if (!last && !b.hide && b.life <= data.BELLY.cuts[b.cut]) { b.cut++; b.hide = { left: data.BELLY.rounds[n] }; b.rest = .1; emit(g, 'drip', { x: o.x, y: o.y, hit: true }); }
    b.up = clamp(b.up + (b.hide ? 1.5 : -1.3) * dt, 0, 1); b.still = !!b.hide; b.guard = b.up > .2 || !!b.hide; o.shy = b.guard; const r = b.rays;
    if (r) { r.t += dt; r.u = min$4(1, r.t / R.warn); if (r.t > R.warn && !r.on) { r.on = true; emit(g, 'ray'); } if (r.on && abs$3(offGap(r, p.x - b.x, p.y - b.y)) > R.gap / 2 - R.half - 5) hurt(g, 22 + grade(g) * 4, 'acid'); if (r.t > R.warn + R.burn) { b.rays = null; b.rest = R.rest[n]; if (b.hide && --b.hide.left <= 0) { b.hide = null; hang$1(g, b); } } }
    else if ((last || b.hide && b.up >= 1) && (b.rest -= dt) <= 0) curtain(g, b);
    if (g.state !== 'play') return;
    if (!b.guard && (b.gun -= dt) <= 0) { const G = data.BELLY.gun, a = Math.atan2(p.y - o.y, p.x - o.x); b.gun = G.every[n]; b.kick = max$3(b.kick, .5); g.shooter = b.by.kind; for (let i = 0; i < G.n; i++) bullet(g, o.x, o.y, a + (i - (G.n - 1) / 2) * G.fan, G.v, 5); }
    for (const q of g.bullets) { q.t += dt; q.x += q.vx * dt; q.y += q.vy * dt; if (q.t > 7 || BELLY.wall(b, q.x - b.x, q.y - b.y) || q.y > b.y + acidAt(b, q.x - b.x) + 4) q.gone = true; else if (abs$3(q.x - p.x) < q.r + 9 && abs$3(q.y - p.y) < q.r + 4 && hurt(g, q.dmg, 'bullet:' + q.from)) q.gone = true; }
  }
  const BELLY = {
    hold: data.BELLY.hold, life: data.BELLY.life, last: data.BELLY.last, share: data.BELLY.share, cost: b => max$3(data.BELLY.share, b.by.m.fed || 0), exit: data.BELLY.exit.map(v => v * K), out: [150, 26], wall: (b, x, y) => x < LEFT || x > RIGHT || y < roofAt(x) || y > floorAt(x),
    start(g, b) { hang$1(g, b); Object.assign(b, { size: 1, jerk: 0, up: 0, cut: 0, turn: 0, hide: null, rays: null, rest: 2.4, gun: 2, kick: 0, sear: 0, wait: 1.2, n: 0, drops: [], ripples: [], glands: data.BELLY.glands.map(([x, w]) => ({ x: x * K, y: roofAt(x * K), w: w * K, charge: 0 })), level: data.BELLY.level[0] * K }); Object.assign(b.foe, BELLY.place(b)); return [330 * K, 560 * K]; },
    keep(b, p) { p.x = clamp(p.x, b.x + LEFT + 17, b.x + RIGHT - 17); const x = p.x - b.x, top = max$3(roofAt(x - 14), roofAt(x + 14)) + 8, low = min$4(floorAt(x - 14), floorAt(x + 14)) - 8; p.y = clamp(p.y, b.y + top, b.y + max$3(top, low)); },
    place(b) { const O = data.BELLY.organ; b.a = .33 * sin$4(b.t * 1.63) + .048 * sin$4(b.t * 3.2) + b.kick * .14; b.len = (O.len + O.sway * sin$4(b.t * 1.29 + .15) - b.kick * 19) * K * (1 - b.up) - 95 * b.up; return { x: b.x + b.at[0] * K + b.len * sin$4(b.a), y: b.y + b.at[1] * K + b.len * cos$2(b.a) }; },
    after(g, b, f) { f.m.fed = max$3(0, (f.m.fed || 0) - (b.paid || 0)); f.drag = null; f.m.full = data.BELLY.again; f.m.spent = false; f.m.s = ''; if (b.won) f.m.choke = data.BELLY.choke; },
    calm(g, b, dt) { b.rays = null; for (const q of b.ripples) q.t += dt; b.drops = []; },
    step(g, b, dt, s, struck) {
      const p = g.player, D = data.BELLY.drop, u = b.u, x = p.x - b.x; for (const q of b.ripples) q.t += dt; b.ripples = b.ripples.filter(q => q.t < 2.2); b.level = (data.BELLY.level[0] + (data.BELLY.level[1] - data.BELLY.level[0]) * u) * K; b.kick = max$3(0, b.kick - dt * 3); b.jerk -= dt; if (struck) { b.kick = max$3(b.kick, .6); if (b.jerk <= 0) { b.jerk = data.BELLY.jerk; emit(g, 'squirm', { x: b.foe.x, y: b.foe.y }); } } b.size += (data.BELLY.organ.least + (1 - data.BELLY.organ.least) * max$3(0, b.life) - b.size) * min$4(1, dt * 6);
      organ(g, b, dt); if (g.state !== 'play') return;
      // Its glands swell before they let go, while the organ hangs. One of each three is over the ship.
      if (!b.guard && (b.wait -= dt) <= 0) { b.wait = D.every[0] + (D.every[1] - D.every[0]) * u; const free = b.glands.filter(q => !q.charge && q.y + 34 < b.level), one = b.n++ % 3 === 2 ? free.reduce((v, q) => !v || abs$3(q.x - x) < abs$3(v.x - x) ? q : v, null) : free[Math.floor(g.rng() * free.length)]; if (one) one.charge = .001; }
      for (const q of b.glands) if (q.charge && (q.charge += dt / D.swell) >= 1) { q.charge = 0; b.drops.push({ x: q.x, y: q.y + 32, r: 8.5 + (b.n % 4) * 1.2, v: D.v }); }
      for (const q of b.drops) {
        q.v += D.g * dt; q.y += q.v * dt; const low = min$4(floorAt(q.x), acidAt(b, q.x)); if (q.y + q.r > low) { q.gone = true; b.ripples.push({ x: q.x, y: low, t: 0, wet: low < floorAt(q.x) - 2 }); emit(g, 'drip', { x: b.x + q.x, y: b.y + low }); }
        else if (hypot$4(q.x - x, q.y - (p.y - b.y)) < q.r + 11 && p.inv <= 0) { q.gone = true; hurt(g, D.dmg + grade(g) * 3, 'acid'); emit(g, 'drip', { x: b.x + q.x, y: b.y + q.y, hit: true }); }
      }
      b.drops = b.drops.filter(q => !q.gone);
      // The acid burns whoever touches it, and throws the ship up.
      b.sear -= dt; b.wet = p.y + 6 > b.y + acidAt(b, x); if (b.wet && b.sear <= 0) { b.sear = data.BELLY.sear; p.inv = min$4(p.inv, p.sore || 0); if (p.inv < .5) p.inv = 0; hurt(g, s.hull * data.BELLY.burn, 'acid'); p.ky = -150; b.ripples.push({ x, y: b.level, t: 0, wet: true }); emit(g, 'drip', { x: p.x, y: b.y + b.level, hit: true }); }
      if (g.state === 'play' && u >= 1) { caught(g, 'acid'); if (g.state === 'play') eject(g, false); }
    },
  };

  // Inside a boss. The Trench swallows the ship (belly.js); into the hangar of the Iron Goliath it goes by itself (hold.js).
  // While the ship is inside, `g.den` holds everything and the world outside waits. What is solid there is the line of its walls (`world.inside`), so shots and blasts meet it as they meet any wall.
  //   `s`: 'gulp' (it is dark), 'in', 'spit' (on the way out). `x`, `y`: corner of the picture. `by`: the boss. `foe`: what has to be broken. `life`: what is left of it, from 1 to 0. `won`: it broke.
  const { sin: sin$3, max: max$2, min: min$3, hypot: hypot$3, abs: abs$2, sign: sign$1, exp } = Math, placeOf$1 = b => b.kind === 'hangar' ? HOLD : BELLY, KEPT = ['foes', 'bullets', 'lashes', 'zones', 'rays', 'shards', 'items', 'allies', 'shots', 'lines', 'beams'], [W$1, H$1] = data.DEN.size; // the place, by a function: these files need each other
  // `at`: where the ship is drawn to in the dark.
  function goIn(g, f, kind, at) { g.den = { kind, s: 'gulp', t: 0, by: f, phase: f.phase || 1, at }; }
  function enter(g) {
    const b = g.den, P = placeOf$1(b), a = arena(b.by.region), p = g.player; b.kept = Object.fromEntries(KEPT.map(k => [k, g[k]])); for (const k of KEPT) g[k] = []; g.pull = 0;
    Object.assign(b, { s: 'in', t: 0, x: (a.x0 + a.x1) / 2 - W$1 / 2, y: MID * TILE - H$1 / 2, life: 1, hit: 0, store: 0 }); g.world.inside = (x, y) => P.wall(b, x - b.x, y - b.y); b.foe = spawn(g, 'organ', 0, 0, { plain: true, region: b.by.region }); b.foe.hp = b.foe.maxHp = b.foe.seen = 1e9;
    const [x, y] = P.start(g, b); Object.assign(p, { x: b.x + x, y: b.y + y, vx: 0, vy: 0, kx: 0, ky: 0, dir: 1, turn: 0, inv: 1.2 }); p.trail.length = 0; g.options = []; g.decoy = null; emit(g, 'inside', { kind: b.kind, x: p.x, y: p.y });
  }
  // What the boss loses goes down with the life of what is inside, blow by blow. `P.cost`: when it is not the common part.
  function toll$1(b, P) { const f = b.by, owed = (P.cost?.(b) ?? P.share) * (1 - max$2(0, b.life)), n = owed - (b.paid || 0); if (n > 0) { b.paid = owed; f.hp = max$2(f.maxHp * 1e-5, f.hp - f.maxHp * n); } }
  // Out again. `won`: what was inside is broken, and the boss pays for it.
  function leave(g) {
    const b = g.den, f = b.by, p = g.player, a = arena(f.region), P = placeOf$1(b); for (const k of KEPT) g[k] = b.kept[k]; g.bullets = []; g.lashes = []; g.world.inside = null; b.foe.shy = false; g.den = null; g.decoy = null; g.options = []; p.trail.length = 0;
    Object.assign(p, { x: clamp(f.x + f.dir * P.out[0], a.x0 + 60, a.x1 - 60), y: clamp(f.y + P.out[1], a.y0 + 60, a.y1 - 60), dir: -f.dir, turn: 0, vx: f.dir * 120, vy: 0, kx: f.dir * 520, ky: P.out[1] > 60 ? 160 : -60, inv: 1.6 }); g.flowWait = 0;
    toll$1(b, P); f.flash = .3; P.after(g, b, f); if (b.won) emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y }); emit(g, 'spat', { kind: b.kind, x: p.x, y: p.y, won: !!b.won, own: !!b.own });
  }
  // Everything pushes towards the way out.
  function eject(g, won, own = false) { const b = g.den, p = g.player; Object.assign(b, { s: 'spit', out: 0, won, own, from: [p.x, p.y] }); b.foe.gone = won; g.foes = []; g.shots = []; g.bullets = []; emit(g, 'retch', { kind: b.kind, x: won ? b.foe.x : p.x, y: won ? b.foe.y : p.y, won, own }); }
  // One step. The world outside does not move.
  function stepDen(g, input, dt) {
    const b = g.den, p = g.player, P = placeOf$1(b); const late = dt * (g.tempo = tempo(stats(g).speed, data.FAIR.map)); b.t += b.s === 'in' ? late : dt; p.inv = max$2(0, p.inv - dt); p.mauled = max$2(0, (p.mauled || 0) - dt); p.sore = max$2(0, (p.sore || 0) - dt); p.scraped = max$2(0, (p.scraped || 0) - dt);
    if (b.s === 'gulp') { const k = 1 - exp(-9 * dt); if (b.at) { p.x += (b.at.x - p.x) * k; p.y += (b.at.y - p.y) * k; } if (b.t > data.DEN.dark) enter(g); return; }
    if (b.s === 'in' && !b.still) b.rise = (b.rise || 0) + late; b.u = b.s === 'in' ? min$3(1, (b.rise || 0) / P.hold[b.phase - 1]) : b.u; // `still`: what rises, waits
    if (b.s === 'spit') { b.out += dt; const v = min$3(1, b.out / 1.15), x = b.x + P.exit[0], y = b.y + P.exit[1]; p.x = b.from[0] + (x - b.from[0]) * v * v; p.y = b.from[1] + (y - b.from[1]) * Math.sqrt(v) - sin$3(v * 3.1416) * 14; p.dir = -1; p.inv = 1; P.calm?.(g, b, dt); if (b.out > data.DEN.out) leave(g); return; }
    // The ship hovers: there is no room to cruise.
    const s = stats(g); let ix = input.x || 0, iy = input.y || 0; const l = hypot$3(ix, iy); if (l > 1) { ix /= l; iy /= l; } g.steer = [ix, iy]; if (abs$2(ix) > .3 && sign$1(ix) !== p.dir) { p.dir = sign$1(ix); emit(g, 'turn'); }
    const k = 1 - exp(-13 * dt), fade = exp(-7 * dt); p.vx += (ix * s.speed - p.vx) * k; p.vy += (iy * s.speed - p.vy) * k; p.kx *= fade; p.ky *= fade; const mx = p.vx + p.kx, my = p.vy + p.ky; p.hitWall = slide(g.world, p, mx * dt, my * dt, 15, 7); if (p.hitWall && (abs$2(p.vx) > 12 || abs$2(p.vy) > 12)) crash(g, p.hitWall, mx, my);
    P.keep(b, p); const o = b.foe; Object.assign(o, P.place(b)); o.t += dt; o.flash -= dt; o.pearl -= dt; o.frozen = o.snag = 0; stepWeapons(g, dt); habits(g, dt); stepPower(g, dt); stepFusions(g, dt); ail(g, dt); if (g.state !== 'play') return;
    // How hard it is hit matters between two bounds: nobody skips this, and nobody is left in here for being weak.
    const raw = b.guard ? 0 : o.seen - o.hp, [least, most] = b.phase > 2 && P.last || P.life; o.hp = o.seen = 1e9; o.gone = false; if (raw > 0) { b.hit = .35; b.store = min$3(1 / least, b.store + raw / (b.by.maxHp * P.share)); } if (b.guard) b.hit = b.store = 0; if ((b.hit -= dt) > 0) { const n = clamp(b.store, dt / most, dt / least); b.store = max$2(0, b.store - n); b.life -= n; toll$1(b, P); }
    if (b.life <= 0) { eject(g, true); return; } P.step(g, b, late, s, raw > 0); for (const key of ['foes', 'shots', 'lines', 'beams', 'bullets', 'items', 'shards']) if (g[key].some(q => q.gone)) g[key] = g[key].filter(q => !q.gone);
  }

  // The hangar of the Iron Goliath (what is common to every inside, in den.js). The ship goes in while it launches its fighters; the reactor is at the far end, and the fighters come out head-on.
  // Then the doors shut. Out before that, or with the reactor broken: whoever stays has it vented on top.
  const { sin: sin$2, min: min$2, hypot: hypot$2} = Math, [W, H] = data.DEN.size;
  // Whether a module of the author's is solid at a point: from the ceiling or from the floor.
  const solid$2 = (side, n, u, v) => { const m = masksOf(data.HANGAR.art)[side][n], i = Math.floor(u / 5), j = Math.floor(v / 5), k = j * 40 + i; return i >= 0 && i < 40 && j >= 0 && j < 42 && m[k >> 3] >> (7 - (k & 7)) & 1; };
  const wall = (b, x, y) => { if (x < 6 || x > W - 6 || y < 4 || y > H - 4) return true; const n = min$2(data.HANGAR.tops.length - 1, Math.floor(x / data.MODULE.wide)), u = x - n * data.MODULE.wide; return !!(y < 210 && solid$2('top', data.HANGAR.tops[n], u, y) || y > H - 210 && solid$2('bottom', data.HANGAR.floors[n], u, y - H + 210)); };
  // Where its mouth is, on its hull.
  const mouthOf = f => ({ x: f.x + f.dir * data.HANGAR.mouth[0], y: f.y + data.HANGAR.mouth[1] });
  function board(g, f) { if (g.den) return false; emit(g, 'board', { x: g.player.x, y: g.player.y }); goIn(g, f, 'hangar', mouthOf(f)); return true; }
  const HOLD = {
    hold: data.HANGAR.hold, life: data.HANGAR.life, share: data.HANGAR.share, exit: data.HANGAR.exit, out: [40, 95], wall,
    start(g, b) { Object.assign(b, { wait: .5, n: 0, shut: 0, vent: 0 }); Object.assign(b.foe, HOLD.place(b)); return [150, H / 2]; },
    keep(b, p) { p.x = clamp(p.x, b.x + 22, b.x + data.HANGAR.reactor[0] - 40); p.y = clamp(p.y, b.y + 40, b.y + H - 40); }, place: b => ({ x: b.x + data.HANGAR.reactor[0], y: b.y + data.HANGAR.reactor[1] }),
    after(g, b, f) { f.act = null; f.bay = 0; f.rest = 4; if (b.won) f.weary = data.HANGAR.tired; },
    step(g, b, dt) {
      const p = g.player, left = b.t - data.HANGAR.hold[b.phase - 1] + data.HANGAR.warn; b.shut = clamp(left / data.HANGAR.warn, 0, 1); if (left > 0 && left - dt <= 0) emit(g, 'warn');
      // Out by the way it came, while there is a way.
      if (p.x - b.x < 44 && b.t > 1 && b.shut < .8) { eject(g, false, true); return; }
      // Its fighters: a rank with one row free, each time another.
      if ((b.wait -= dt) <= 0 && b.shut < .5) { b.wait = data.HANGAR.every; const free = Math.floor(g.rng() * data.HANGAR.rows.length); data.HANGAR.rows.forEach((y, i) => { if (i === free || (i + b.n) % 5 === 4 && b.phase < 3) return; const o = spawn(g, data.HANGAR.who, b.x + W + 20 + (i % 2) * 34, b.y + y, { plain: true, region: b.by.region, dir: -1 }); o.row = y; o.seed = i; }); b.n++; emit(g, 'launch', { x: b.x + W - 40, y: b.y + H / 2 }); }
      for (const o of g.foes) { if (o === b.foe || o.gone) continue; o.t += dt; o.flash -= dt; o.pearl -= dt; o.frozen -= dt; o.dir = -1; if (!(o.frozen > 0)) { o.x -= (data.HANGAR.v + b.phase * 14) * dt * (o.slow > 0 ? .5 : 1); o.y = b.y + o.row + sin$2(o.t * 2.2 + o.seed) * 9; } o.slow -= dt; if (o.x < b.x - 20) o.gone = true; else if (hypot$2(o.x - p.x, o.y - p.y) < 25 && p.inv <= 0) { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 8, kind: data.HANGAR.who }); hurt(g, data.HANGAR.dmg + grade(g) * 3, data.HANGAR.who); if (g.state !== 'play') return; } }
      if (b.u >= 1) { b.vent = 1; emit(g, 'inferno', { x: b.foe.x, y: b.foe.y }); caught(g, 'reactor'); if (g.state === 'play') eject(g, false); }
    },
  };

  // How the bosses behave: how they come in, wake, change their body, call their own waves and choose what to do next.
  // Each act is a small plan with a warning, a blow and a rest. What each boss uses is in data/bosses.js.
  const who = g => g.mark || g.player, mid = f => { const a = arena(f.region); return [(a.x0 + a.x1) / 2, (a.y0 + a.y1) / 2]; };
  // Towards a point, with weight: it speeds up, drifts and brakes. Returns how far it is.
  function go(f, x, y, v, dt, grip = 2.6) { const dx = x - f.x, dy = y - f.y, d = Math.hypot(dx, dy) || 1, k = v * Math.min(1, d / 80), q = Math.min(1, dt * grip); f.mx = (f.mx || 0) + (dx / d * k - (f.mx || 0)) * q; f.my = (f.my || 0) + (dy / d * k - (f.my || 0)) * q; f.x += f.mx * dt; f.y += f.my * dt; return d; }
  const inside$1 = (f, m = 205) => { const a = arena(f.region); f.x = clamp(f.x, a.x0 + m, a.x1 - m); f.y = clamp(f.y, a.y0 + 105, a.y1 - 105); }, face$1 = (g, f) => { f.dir = Math.sign(who(g).x - f.x) || f.dir; };
  const zone$2 = (g, x, y, r, warn, look = 'bolt', dmg = 20) => g.zones.push({ x, y, r, warn, t: 0, life: warn + .4, look, dmg });
  const ray = (g, f, a, va, len, warn, life, o = {}) => { const r = { by: f, a, va, len, warn, life: warn + life, t: 0, h: 7, look: 'rose', ...o }; g.rays.push(r); return r; };
  const ring$2 = (g, f, n, v, gap, look = 'veil', turn = f.t) => { const hole = Math.floor(g.rng() * n); for (let i = 0; i < n; i++) if ((i - hole + n) % n >= gap) bullet(g, f.x, f.y, turn + i / n * 6.2832, v, 4, look); };
  const every = (a, id, gap, t = a.t) => { if (t < (a[id] ?? 0)) return false; a[id] = t + gap; return true; };

  // ── Its own waves ──────────────────────────────────────────────────────────────────────────
  function call(g, f, more = 0) {
    const w = (data.BOSSES[f.kind] || data.MODULAR[f.kind])?.wave; if (!w) return 0; const alive = g.foes.filter(o => o.called === f.id && !o.gone).length, n = Math.min(w.n + Math.min(3, Math.floor(grade(g) / 2)) + more, data.FIGHT.most - alive), kind = w.who[(f.calls = (f.calls || 0) + 1) % w.who.length], p = who(g), W = g.view.w + 24; if (n <= 0) return 0; let made = 0;
    const put = (x, y, o = {}) => { if (within$1(f.region, x, y, 30) && !boxHits(g.world, x, y, 9, 9)) { spawn(g, kind, x, y, { plain: true, called: f.id, dir: Math.sign(p.x - x) || 1, a: Math.atan2(p.y - y, p.x - x), ...o }); made++; } };
    const side = Math.sign(p.x - f.x) || 1; for (let i = 0; i < n; i++) {
      if (w.how === 'pincer') for (const q of [-1, 1]) put(p.x + q * (W + i * 26), p.y + (i - (n - 1) / 2) * 44, { wave: 16 }); else if (w.how === 'stream') put(f.x - f.dir * (30 + i * 16), f.y + (i - (n - 1) / 2) * 24);
      else if (w.how === 'wall') { if (i !== Math.floor(n / 2) || n < 4) put(p.x + side * W, p.y + (i - (n - 1) / 2) * 58); } else { const a = i / n * 6.2832 + f.t; put(p.x + Math.cos(a) * 290, p.y + Math.sin(a) * 230); }
    }
    if (made) emit(g, 'called', { kind, x: f.x, y: f.y }); return made;
  }
  // When a boss arrives, everything that was in the way leaves.
  function clearField(g, f) { const a = arena(f.region); for (const o of g.foes) if (o !== f && !o.gone && !data.FOES[o.kind].boss && !data.FOES[o.kind].lone && (!data.FOES[o.kind].fixed || o.x > a.x0 - 60)) { o.gone = true; if (data.FOES[o.kind].xp) shard(g, o.x, o.y, data.FOES[o.kind].xp); if (Math.abs(o.x - g.player.x) < g.view.w && Math.abs(o.y - g.player.y) < g.view.h) emit(g, 'boom', { x: o.x, y: o.y, r: 6, kind: o.kind }); } g.bullets.length = g.lashes.length = g.zones.length = 0; if (g.event) g.event.t = Math.max(g.event.t, g.event.life); }

  // ── The shelters of the breath ─────────────────────────────────────────────────────────────
  // Eight tiles by five: thick walls, a hollow for one ship, and an entrance of loose debris on the side away from the boss.
  const WIDE = 8, TALL = 5;
  function shelter(g, f, tx, ty, side) {
    const w = g.world, s = { side, tiles: [], gate: [], x0: 1e9, x1: 0, y0: 1e9, y1: 0 }; for (let y = 0; y < TALL; y++) for (let x = 0; x < WIDE; x++) {
      const u = side > 0 ? x : WIDE - 1 - x, i = (ty + y) * MAP_W + tx + x, rim = y === 0 || y === TALL - 1; if (rim && (u === 0 || u === WIDE - 1)) continue; const loose = !rim && u >= WIDE - 2, hollow = !rim && u > 1 && !loose;
      if (hollow) { s.x0 = Math.min(s.x0, (tx + x) * TILE); s.x1 = Math.max(s.x1, (tx + x + 1) * TILE); s.y0 = Math.min(s.y0, (ty + y) * TILE); s.y1 = Math.max(s.y1, (ty + y + 1) * TILE); continue; }
      w.tiles[i] = loose ? CRACKED : SOLID; if (loose) { w.hp.set(i, 20); s.gate.push(i); } s.tiles.push(i); w.changed.push(i);
    }
    s.gx = (side > 0 ? tx + WIDE : tx) * TILE; s.cy = (ty + TALL / 2) * TILE; w.version++; const p = g.player, x0 = tx * TILE - 18, x1 = (tx + WIDE) * TILE + 18; if (p.x > x0 && p.x < x1 && p.y > ty * TILE - 10 && p.y < (ty + TALL) * TILE + 10) p.x = side > 0 ? x1 + 4 : x0 - 4; emit(g, 'fell', { x: (tx + WIDE / 2) * TILE, y: s.cy }); return s;
  }
  const room$2 = (g, tx, ty) => { for (let y = -1; y <= TALL; y++) for (let x = -2; x < WIDE + 2; x++) if (g.world.tiles[(ty + y) * MAP_W + tx + x] !== EMPTY) return false; return true; };
  // Where debris can fall near the ship, away from `x`; it is marked on the floor before it lands.
  function debris(g, f, from, B) { const b = arena(f.region), p = g.player, spots = []; for (let i = 0; i < 120 && spots.length < B.spots; i++) { const k = 1 + i / 30, x = clamp(p.x + (g.rng() - .5) * 420 * k, b.x0 + 110, b.x1 - 110), y = clamp(p.y + (spots.length ? 1 : -1) * (50 + g.rng() * 100 * k), b.y0 + 70, b.y1 - 70), tx = Math.round(x / TILE) - WIDE / 2, ty = Math.round(y / TILE) - 2; if ((x - from) * f.dir < 90 || spots.some(s => Math.abs(s[0] - tx) < 13 && Math.abs(s[1] - ty) < 9) || !room$2(g, tx, ty)) continue; spots.push([tx, ty]); for (const q of [-42, 0, 42]) zone$2(g, (tx + 4) * TILE + q, (ty + 2.5) * TILE, 34, B.fall - .4, 'rock', 14); } return spots; }
  function dropCover(g) { if (!g.cover) return; for (const s of g.cover.list) for (const i of s.tiles) if (g.world.tiles[i] !== EMPTY) { clearTile(g.world, i); if (i % 3 === 0) emit(g, 'crumble', { x: (i % MAP_W + .5) * TILE, y: (Math.floor(i / MAP_W) + .5) * TILE }); } g.cover = null; }
  const covered = g => !!g.cover?.list.some(s => g.player.x > s.x0 - 8 && g.player.x < s.x1 + 8 && g.player.y > s.y0 - 2 && g.player.y < s.y1 + 2);
  // The entrance falls whole as soon as one of its pieces breaks, or if the ship pushes long enough.
  function openGates(g, dt) { const p = g.player; for (const s of g.cover.list) { if (!s.gate.length) continue; const push = (p.x - s.gx) * s.side > 0 && Math.abs(p.x - s.gx) < 24 && Math.abs(p.y - s.cy) < 22 && p.dir === -s.side; s.push = push ? (s.push || 0) + dt : 0; if (s.push > .7 || s.gate.some(i => g.world.tiles[i] !== CRACKED)) { for (const i of s.gate) if (g.world.tiles[i] === CRACKED) { clearTile(g.world, i); emit(g, 'crumble', { x: (i % MAP_W + .5) * TILE, y: (Math.floor(i / MAP_W) + .5) * TILE }); } s.gate = []; } } }

  // ── What they can do ───────────────────────────────────────────────────────────────────────
  // Each act keeps its notes in `a` and returns true when it is over.
  const dash = (rounds, v, trail) => (g, f, dt, a) => {
    const p = who(g), b = arena(f.region); a.left ??= typeof rounds === 'function' ? rounds(f) : rounds; a.s ??= 0;
    if (a.s === 0) { face$1(g, f); const side = p.x - f.x > 0 ? -1 : 1; go(f, clamp(p.x + side * 370, b.x0 + 205, b.x1 - 205), p.y, 290, dt, 4); inside$1(f); a.k = (a.k || 0) + dt; if (a.k > .9 && Math.abs(p.y - f.y) < 26 || a.k > 1.7) { a.s = 1; a.k = .75; a.d = f.dir; a.y = f.y; f.mx = f.my = 0; emit(g, 'warn'); } return false; }
    if (a.s === 1) { a.band = { y: f.y, dir: a.d, u: 1 - a.k / .75 }; f.x -= a.d * 34 * dt; if ((a.k -= dt) <= 0) { a.s = 2; a.x = f.x; a.band = null; emit(g, 'lash'); } return false; }
    f.x += a.d * v * dt; f.rush = .1; if (trail && Math.abs(f.x - a.x) > (a.n = a.n || 0)) { a.n += 62; zone$2(g, f.x - a.d * 120, f.y, 34, .45, 'rock', 16); } if (Math.abs(f.x - a.x) > 640 || f.x < b.x0 + 195 || f.x > b.x1 - 195) { inside$1(f, 195); a.s = 0; a.k = .2; a.n = 0; if (--a.left <= 0) { f.weary = 1.9; return true; } } return false;
  };
  const ACTS = {
    charge: dash(f => (f.phase || 1) > 2 ? 2 : 1, 560), ram: dash(f => (f.phase || 1), 500, true),
    // Curls up: nothing hurts it, and it throws back part of what hits it.
    coil(g, f, dt, a) { const p = who(g); f.ward = .1; face$1(g, f); go(f, p.x - f.dir * 320, p.y, 70, dt); inside$1(f); if (f.parry > 0 && every(a, 'back', .42)) { f.parry = 0; bullet(g, f.x + f.dir * 160, f.y, aim(g, f), 135, 4, 'veil'); } if (a.t < 3.2) return false; ring$2(g, f, 18, 120, 4); f.weary = 1.5; return true; },
    // Its tail (or its whips) sweeps the space in front.
    tail(g, f, dt, a) { if (!a.on) { a.on = true; face$1(g, f); const up = g.rng() < .5 ? 1 : -1, c = f.dir > 0 ? 0 : Math.PI; ray(g, f, c - up * f.dir * 1.15, up * f.dir * .95, 400, .8, 2.4); emit(g, 'warn'); } return a.t > 3.4; },
    whips(g, f, dt, a) { if (!a.on) { a.on = true; face$1(g, f); const c = f.dir > 0 ? 0 : Math.PI, up = g.rng() < .5 ? 1 : -1; for (let i = 0; i < 3; i++) ray(g, f, c + up * f.dir * (-1.5 + i * .75), up * f.dir * (.62 + i * .16), 430 - i * 30, .9 + i * .3, 2.1, { whip: true }); emit(g, 'warn'); } go(f, f.x, who(g).y, 40, dt); inside$1(f); if (a.t < 3.8) return false; f.weary = 1.2; return true; },
    brood(g, f, dt, a) { const p = who(g); go(f, p.x - f.dir * 360, p.y - 60, 80, dt); inside$1(f); if (a.t > .5 && !a.on) { a.on = true; for (let i = 0; i < 5; i++) spawn(g, 'spore', f.x + Math.cos(i * 1.2566) * 90, f.y + Math.sin(i * 1.2566) * 80, { a: aim(g, f) + (i - 2) * .55, plain: true, called: f.id }); } return a.t > 2; },
    // Flies over the ship and lets a row of bombs fall under it, once each way.
    carpet(g, f, dt, a) { const p = who(g), b = arena(f.region), top = clamp(p.y - 215, b.y0 + 105, b.y1 - 105); a.d ??= Math.sign(p.x - f.x) || 1; if (!a.on) { f.dir = a.d; if (go(f, clamp(p.x - a.d * 340, b.x0 + 205, b.x1 - 205), top, 230, dt, 4) < 40 || a.t > 2.2) { a.on = true; a.x = f.x; emit(g, 'warn'); } inside$1(f); return false; } f.dir = a.d; f.x += a.d * 210 * dt; f.y += (top - f.y) * Math.min(1, dt); if (every(a, 'drop', .2)) zone$2(g, f.x, clamp(p.y + (g.rng() - .5) * 170, b.y0 + 20, b.y1 - 20), 32, .95, 'rock', 20); if (Math.abs(f.x - a.x) < 600 && f.x > b.x0 + 195 && f.x < b.x1 - 195) return false; inside$1(f, 195); a.left = (a.left ?? 2) - 1; a.d *= -1; a.on = false; a.t = 0; return a.left <= 0; },
    // Opens its hangar and launches its fighters. It hardly moves meanwhile, and the ship can go in: what there is inside, in hold.js.
    hangar(g, f, dt, a) {
      const p = who(g), m = mouthOf(f); f.bay = .1; f.guard = false; if (!a.on) { a.on = true; face$1(g, f); emit(g, 'hangar', { x: m.x, y: m.y }); } if (a.t < 1) go(f, p.x - f.dir * 300, p.y - 15, 60, dt); inside$1(f); if (a.t > .6 && every(a, 'out', 2.1)) call(g, f);
      if (a.t > .5 && Math.hypot(g.player.x - m.x, g.player.y - m.y) < data.HANGAR.near) { board(g, f); return false; } return a.t > data.HANGAR.open;
    },
    // The bare reactor runs wild, and then it has to cool.
    overload(g, f, dt, a) { const [x, y] = mid(f); go(f, x, y, 120, dt); if (a.t < 1) { f.glow = a.t; if (every(a, 'w', 9)) emit(g, 'warn'); return false; } f.glow = 1; if (every(a, 'fire', .16)) { a.turn = (a.turn || 0) + .33; for (let i = 0; i < 4; i++) bullet(g, f.x, f.y, a.turn + i * 1.5708, 104, 4); } if (a.t < 4.2) return false; f.glow = 0; f.weary = 3.2; return true; },
    // Its magnet drags the ship and the wrecks, and then throws them.
    magnet(g, f, dt, a) { g.pull = 74; const p = who(g); go(f, p.x - f.dir * 340, p.y, 40, dt); inside$1(f); if (!a.on) { a.on = true; emit(g, 'gravity'); } if (every(a, 'rock', .3)) { const q = g.rng() * 6.2832; zone$2(g, p.x + Math.cos(q) * 95 + (p.vx || 0) * .6, p.y + Math.sin(q) * 95, 27, 1, 'rock', 18); } if (a.t < 3.6) return false; g.pull = 0; ring$2(g, f, 26, 150, 5, 'ember'); emit(g, 'lash'); f.weary = 1.4; return true; },
    // Four arms turn like a wheel while the water pulls towards them.
    wheel(g, f, dt, a) { g.pull = a.t > 1 ? 40 : 0; if (!a.on) { a.on = true; const va = g.rng() < .5 ? .72 : -0.72; for (let i = 0; i < 4; i++) ray(g, f, f.t + i * 1.5708, va, 390, 1.1, 3.6, { whip: true }); emit(g, 'warn'); } if (a.t < 4.8) return false; g.pull = 0; f.weary = 1.3; return true; },
    // Sinks into its own ink, out of reach, and comes out behind the ship.
    dive(g, f, dt, a) { const p = who(g), b = arena(f.region); g.pull = 0; if (a.t < 2) { f.hid = .1; if (!a.on) { a.on = true; emit(g, 'inked', { x: f.x, y: f.y }); } if (a.t > .7 && every(a, 'ink', .4)) zone$2(g, p.x + (p.vx || 0) * .7, p.y + (p.vy || 0) * .5, 34, .85, 'acid', 16); return false; } if (!a.out) { a.out = { x: clamp(p.x - p.dir * 300, b.x0 + 205, b.x1 - 205), y: clamp(p.y, b.y0 + 105, b.y1 - 105) }; zone$2(g, a.out.x, a.out.y, 120, .9, 'bolt', 26); } if (a.t < 2.9) { f.hid = .1; f.x = a.out.x; f.y = a.out.y; return false; } face$1(g, f); f.mx = f.my = 0; ring$2(g, f, 14, 118, 3); emit(g, 'jump', { x: f.x, y: f.y }); f.weary = 1.6; return true; },
    // Rings of blows close on the ship: out before the last one.
    squeeze(g, f, dt, a) { const p = who(g); if (!a.on) { a.on = true; a.x = p.x; a.y = p.y; [[150, 12, .8], [92, 8, 1.35]].forEach(([r, n, w]) => { const hole = Math.floor(g.rng() * n); for (let i = 0; i < n; i++) if (i !== hole && (i + 1) % n !== hole) zone$2(g, a.x + Math.cos(i / n * 6.2832) * r, a.y + Math.sin(i / n * 6.2832) * r, 30, w); }); zone$2(g, a.x, a.y, 66, 2.1, 'bolt', 24); emit(g, 'warn'); } return a.t > 2.5; },
    // Jumps three times, and each time its light goes out to both sides.
    blink(g, f, dt, a) { const p = who(g), b = arena(f.region); if (every(a, 'jump', .95)) { a.n = (a.n || 0) + 1; if (a.n > 3) { f.weary = 1.7; return true; } emit(g, 'jump', { x: f.x, y: f.y }); const q = [[-1, -90], [1, 90], [-1, 0]][a.n - 1]; f.x = clamp(p.x + q[0] * p.dir * 330, b.x0 + 205, b.x1 - 205); f.y = clamp(p.y + q[1], b.y0 + 105, b.y1 - 105); f.mx = f.my = 0; face$1(g, f); emit(g, 'jump', { x: f.x, y: f.y }); for (const d of [-1, 1]) g.lashes.push({ y: f.y, h: 10, t: 0, warn: .7, life: 1.1, x: f.x + d * 90, dir: d, look: 'veil' }); emit(g, 'warn'); } return false; },
    prism(g, f, dt, a) { const [x, y] = mid(f); go(f, x, y, 160, dt); if (a.t > .8 && !a.on) { a.on = true; const c = aim(g, f) + 1.05, va = g.rng() < .5 ? .4 : -0.4; for (let i = 0; i < 3; i++) ray(g, f, c + i * 2.0944, va, 620, 1, 4, { look: ['rose', 'gold', 'cyan'][i] }); emit(g, 'warn'); } if (a.t < 5.9) return false; f.weary = 1.6; return true; },
    // The two hands of a clock.
    hands(g, f, dt, a) { const p = who(g); if (!a.on) { a.on = true; const c = aim(g, f) + 2; ray(g, f, c, .95, 370, 1, 5, { h: 9 }); ray(g, f, c + 1.6, .3, 560, 1, 5); emit(g, 'warn'); } go(f, f.x, p.y, 26, dt); inside$1(f); if (a.t < 6) return false; f.weary = 1.5; return true; },
    // Shots appear round the ship, stopped in time. Out through the gap before they move.
    stop(g, f, dt, a) { const p = who(g); if (every(a, 'ring', 1.7) && (a.n = (a.n || 0) + 1) < 3) { const n = 22, hole = Math.floor(g.rng() * n), R = 170; emit(g, 'gravity'); for (let i = 0; i < n; i++) if ((i - hole + n) % n > 5) { const q = i / n * 6.2832, b = bullet(g, p.x + Math.cos(q) * R, p.y + Math.sin(q) * R, 0, 0, 4, 'veil'); if (b) b.warp = 1.5 + (i % 2) * .25; } } go(f, p.x - f.dir * 340, p.y, 60, dt); inside$1(f); return a.t > 4; },
    volley(g, f, dt, a) { const list = partsOf(g, f); if (!list.length) return true; const p = who(g); go(f, p.x - f.dir * 350, p.y, 70, dt); inside$1(f); if (every(a, 'fire', .24)) { const o = list[(a.i = (a.i || 0) + 1) % list.length]; for (const q of [-0.09, .09]) bullet(g, o.x, o.y, aim(g, o) + q, 150, 4); } return a.t > 2.6; },
    cross(g, f, dt, a) { const [x, y] = mid(f); go(f, x, y, 170, dt); if (a.t > .9 && !a.on) { a.on = true; const c = aim(g, f) + .78; a.rays = [0, 1, 2, 3].map(i => ray(g, f, c + i * 1.5708, .42, 620, 1.1, 5.2, { look: 'gold', h: 9 })); emit(g, 'warn'); } if (a.on && !a.back && a.t > 4.6) { a.back = true; for (const r of a.rays) r.va *= -1; } if (a.t < 7.3) return false; f.weary = 2.2; return true; },
    // Falls in on itself, throws its light out, and has to cool down.
    flare(g, f, dt, a) { const [x, y] = mid(f); go(f, x, y, 170, dt); if (a.t < 1.5) { g.pull = 70; f.glow = a.t / 1.5; if (!a.on) { a.on = true; emit(g, 'gravity'); } return false; } g.pull = 0; f.glow = 1; if (every(a, 'ring', .7) && (a.n = (a.n || 0) + 1) < 5) { ring$2(g, f, 28, 128, 6, 'ember', a.n * .11); emit(g, 'lash'); } if (a.t < 4.4) return false; f.glow = 0; f.weary = 4.2; return true; },
    // Two walls of blood close in, with one gap.
    walls(g, f, dt, a) { const p = who(g); if (every(a, 'wall', 1.9) && (a.n = (a.n || 0) + 1) < 4) { const gap = p.y + (g.rng() - .5) * 150; f.thump = f.t; for (const q of [-1, 1]) for (let y = -8; y <= 8; y++) { const at = p.y + y * 30; if (Math.abs(at - gap) > 48) { const b = bullet(g, p.x + q * 330, at, q > 0 ? Math.PI : 0, 104, 5, 'veil'); if (b) b.dmg *= .9; } } emit(g, 'warn'); } return a.t > 5.4; },
    // The breath. Debris falls and makes shelters: break in through the loose side, away from it, and stay in the hollow until it ends.
    breath(g, f, dt, a) {
      const B = data.FIGHT.breath, b = arena(f.region), p = g.player; g.pull = 0; if (!a.on) { a.on = true; a.side = p.x > (b.x0 + b.x1) / 2 ? -1 : 1; a.x = a.side < 0 ? b.x0 + 225 : b.x1 - 225; a.spots = []; emit(g, 'breath', { x: f.x, y: f.y }); }
      f.dir = -a.side; if (a.t < B.fall + B.load) { go(f, a.x, (b.y0 + b.y1) / 2, 330, dt, 4); inside$1(f); }
      if (a.t > .35 && !a.fell) { a.fell = true; for (let i = 0; i < 90 && a.spots.length < B.spots; i++) { const k = 1 + i / 30, x = clamp(p.x + (g.rng() - .5) * 420 * k, b.x0 + 110, b.x1 - 110), y = clamp(p.y + (a.spots.length ? 1 : -1) * (50 + g.rng() * 100 * k), b.y0 + 70, b.y1 - 70), tx = Math.round(x / TILE) - WIDE / 2, ty = Math.round(y / TILE) - 2; if (Math.abs(x - a.x) < 330 || a.spots.some(s => Math.abs(s[0] - tx) < 13 && Math.abs(s[1] - ty) < 9) || !room$2(g, tx, ty)) continue; a.spots.push([tx, ty]); for (const q of [-42, 0, 42]) zone$2(g, (tx + 4) * TILE + q, (ty + 2.5) * TILE, 34, B.fall - .4, 'rock', 14); } if (!a.spots.length) return true; }
      if (a.t > B.fall && !g.cover && !a.burnt) g.cover = { t: 0, list: a.spots.map(([x, y]) => shelter(g, f, x, y, -a.side)) }; if (g.cover) { g.cover.t += dt; openGates(g, dt); }
      if (a.t < B.fall + B.load) { f.maw = clamp((a.t - .3) / (B.fall + B.load - .3), 0, 1); g.bullets.length = Math.min(g.bullets.length, 24); return false; }
      if (!f.blast) emit(g, 'inferno', { x: f.x, y: f.y }); f.maw = 0; f.blast = a.t - B.fall - B.load + .01; a.burnt = true; g.bullets.length = 0; for (const o of g.foes) if (o.called === f.id) o.gone = true;
      if (!a.hit && f.blast > .12 && !covered(g)) a.hit = maul(g, B.share, 'breath'); if (f.blast < B.burn) return false; f.blast = 0; dropCover(g); f.weary = B.tired; return true;
    },
  };
  function endAct(g, f) { f.act = null; g.rays.length = 0; f.maw = f.blast = f.glow = 0; dropCover(g); g.pull = 0; }
  // Begins an act by its name. Also for the tests and for the console.
  function begin$1(g, f, id) { f.act = { id, t: 0 }; f.last = id; f.parry = 0; f.mark = 0; }

  // ── One step of a boss ─────────────────────────────────────────────────────────────────────
  // `think`: how it moves and fires between two acts.
  function stepBoss(g, f, dt, think) {
    turnDome(g, f, dt); const plan = data.BOSSES[f.kind]; for (const k of ['ward', 'hid', 'bay', 'rush', 'weary']) f[k] = Math.max(0, (f[k] || 0) - dt); if (!plan) return think();
    if (arriving(g, f, dt)) return; if (f.sleeps) { f.wait = 1; if ((f.waking += dt) > data.FIGHT.wake) { f.sleeps = false; f.waking = 0; ring$2(g, f, 24, 90, 5); } return; }
    if (f.gape > 0) { f.wait = Math.max(f.wait, .4); return; } // with its ribs open it does nothing else
    const was = f.phase || 1; if (!f.act && phase(g, f) !== was) { endAct(g, f); f.rest = 2.4; if (plan.form === f.phase) { f.morph = data.FIGHT.morph; emit(g, 'morph', { kind: f.kind, x: f.x, y: f.y }); } else call(g, f, 2); }
    if (f.morph > 0) { const [x, y] = mid(f); go(f, x, y, 130, dt); f.wait = 1; const half = data.FIGHT.morph / 2, before = f.morph; f.morph -= dt; if (before > half && f.morph <= half) { f.form = 2; emit(g, 'transform', { kind: f.kind, x: f.x, y: f.y }); } if (f.morph <= 0) { ring$2(g, f, 26, 110, 6); call(g, f); f.rest = 1.6; } return; }
    if (g.spawnWait < 1e6 && f.act?.id !== 'breath' && (f.call = (f.call ?? 4) - dt) <= 0) { f.call = plan.wave.every * (g.foes.some(o => o.called === f.id && !o.gone) ? .6 : 1); call(g, f); }
    if (f.act) { const a = f.act; a.t += dt; f.wait = .5; if (ACTS[a.id](g, f, dt, a)) { f.act = null; f.maw = f.blast = f.glow = 0; f.rest = data.FIGHT.rest[(f.phase || 1) - 1]; f.toll = f.hp; } return; }
    // Whoever hits very hard does not skip its attacks: each part of its life brings the next one at once.
    f.toll ??= f.hp; if (f.toll - f.hp > f.maxHp * data.FIGHT.toll) f.rest = 0;
    if (f.weary > 0) { f.y += Math.sin(f.t * 9) * 12 * dt; f.wait = Math.max(f.wait, .3); return; }
    if ((f.rest = (f.rest ?? 3.2) - dt) <= 0 && Math.abs(g.player.x - f.x) < 620) { const list = plan.acts[(f.phase || 1) - 1], free = list.filter(id => id !== (f.last ?? plan.last)); begin$1(g, f, free[Math.floor(g.rng() * free.length)] || list[0]); return; } think();
  }
  // Beams that turn with their owner.
  function stepRays(g, dt) { const p = g.player; for (const r of g.rays) { r.t += dt; if (r.by.gone) { r.gone = true; continue; } r.x = r.by.x; r.y = r.by.y; if (r.t > r.warn * .6) r.a += r.va * dt; if (r.t > r.warn) { if (!r.hot) { r.hot = true; emit(g, 'ray'); } const c = Math.cos(r.a), s = Math.sin(r.a), dx = p.x - r.x, dy = p.y - r.y, u = dx * c + dy * s; if (u > 20 && u < r.len && Math.abs(dy * c - dx * s) < r.h + 5) maul(g, data.FIGHT.maul.ray, r.by.kind); } if (r.t > r.life) r.gone = true; } if (g.rays.some(r => r.gone)) g.rays = g.rays.filter(r => !r.gone); }
  // What the bar says during an act, and how much reaches a boss because of what it is doing (null: as always).
  const actSoak = f => f.sleeps || f.enter > 0 || f.morph > 0 || f.ward > 0 || f.hid > 0 ? 0 : f.weary > 0 ? data.FIGHT.weary : null;

  // The bosses in pieces. Their bodies stop every shot: each one can only be hurt where, and when, its own rule says.
  //   Bastion IX: its reactor, from between its two gates while they are open. Quebranta: a rock that splits; its last pieces join again. Systole: the crystal of its brow, by surviving its bite and, inside a shelter, its ray.
  //   Vespera: the real one of three. Boreal: only the ice of the ceiling hurts it. Caldera: its burning vertebra, from the tail to the head. Dionaea: three flowers asleep at once.
  //   Meridian: the seals of both arms, and then the core. The Red Admiral: it makes arms; clear one whole and hit the place it grew from. The Wasp Queen: whoever feeds her. The Trench: its lure, against the current; later, only from its stomach.
  // Poses and joints come from the author's kit. They are written looking to the left, in units from the middle of the body, and mirrored when it looks to the right.
  const { sin: sin$1, cos: cos$1, PI: PI$2, atan2, hypot: hypot$1, min: min$1, max: max$1, abs: abs$1, sign, floor } = Math, TAU = PI$2 * 2, ease$1 = v => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); }, polar = (p, l, a) => ({ x: p.x + l * cos$1(a), y: p.y + l * sin$1(a) });
  const isRig = f => !!data.FOES[f.kind].rig;
  const nodesOf = f => Object.values(f.nodes || {}).filter(n => !n.gone);

  // ── The bench where each pose is put together ──────────────────────────────────────────────
  // `local` to the body: x grows towards its tail. World: mirrored by where it looks.
  // One that leans has all of it turned `f.roll` around `f.hub`, a point of its body.
  const lean = (p, c, a) => { const x = p.x - c.x, y = p.y - c.y, s = sin$1(a), k = cos$1(a); return { x: c.x + x * k - y * s, y: c.y + x * s + y * k }; };
  const out = (f, p) => { const q = f.roll ? lean(p, f.hub, f.roll) : p; return { x: f.x - f.dir * q.x, y: f.y + q.y }; }, into = (f, p) => { const q = { x: (f.x - p.x) * f.dir, y: p.y - f.y }; return f.roll ? lean(q, f.hub, -f.roll) : q; }, angle = (f, a) => f.dir > 0 ? PI$2 - a : a;
  function bench(g, f, dt) {
    const P = data.RIG[f.kind].pieces, d = data.MODULAR[f.kind], m = f.m, shapes = f.shapes = [], hull = f.hull = [], walls = f.walls = []; f.marks = [];
    const k = (key, size) => size ? size / max$1(P[key].w, P[key].h) : P[key].k;
    const b = {
      P, d, m, dt, me: into(f, g.player), out: p => out(f, p), P0: g.player, fury: 1 + .16 * ((f.phase || 1) - 1),
      // A piece: where its pivot is, how long its longest side is (or as large as it can be), its angle.
      put(key, p, size, a = 0, alpha = 1, o) { shapes.push({ key, x: p.x, y: p.y, k: k(key, size), a, alpha, ...o }); }, raw(key, p, scale, a = 0, alpha = 1, o) { shapes.push({ key, x: p.x, y: p.y, k: scale, a, alpha, ...o }); },
      // A link from one point to another, by its two joints.
      link(key, p, q, end = P[key].end || P[key].tip, o) { const [x, y] = P[key].at, u = end[0] - x, v = end[1] - y; shapes.push({ key, x: p.x, y: p.y, k: hypot$1(q.x - p.x, q.y - p.y) / hypot$1(u, v), a: atan2(q.y - p.y, q.x - p.x) - atan2(v, u), alpha: 1, ...o }); },
      // A point of a picture, once it is placed.
      spot(key, p, s, a, [x, y]) { const dx = (x - P[key].at[0]) * s, dy = (y - P[key].at[1]) * s; return { x: p.x + dx * cos$1(a) - dy * sin$1(a), y: p.y + dx * sin$1(a) + dy * cos$1(a) }; },
      // A mouth: skull and jaw share their hinge. Gives the tip, and its scale and turn.
      maw(p, s, open, tilt = 0) { const M = data.RIG[f.kind].mouth, z = clamp(open, 0, 1), a = M.closed.map((v, i) => tilt + v + z * (M.open[i] - v)); b.raw('jaw', p, s * M.scale[1], a[1]); b.raw('skull', p, s, a[0]); const w = s * P.skull.w; return { tip: polar(p, w * .73, PI$2 + tilt), w, a: a[0] }; },
      body(p, r, bite = 0) { hull.push({ ...out(f, p), r, bite }); }, wall(p, r) { walls.push({ ...out(f, p), r }); },
      fire(p, n, step, v, look = 'ember', r = 4, a0) { const w = out(f, p), a = a0 ?? atan2(g.player.y - w.y, g.player.x - w.x); for (let i = 0; i < n; i++) bullet(g, w.x, w.y, a + (i - (n - 1) / 2) * step, v * b.fury, r, look); f.lit = { ...w, t: f.t }; },
      burst(p, n, v, look = 'ember', gap = 0) { const w = out(f, p), hole = floor(g.rng() * n), t = g.rng(); for (let i = 0; i < n; i++) if (!gap || (i - hole + n) % n >= gap) bullet(g, w.x, w.y, t + i / n * TAU, v, 4, look); },
      // A place that can be hit. `feeds`: what it loses, the boss loses. Gives true in the step in which it breaks.
      node(id, p, r, share, o = {}) { const w = o.world ? p : out(f, p); let n = f.nodes[id]; if (n?.gone) { bleed(f, n); delete f.nodes[id]; return true; } if (!n) { n = f.nodes[id] = spawn(g, 'node', w.x, w.y, { plain: true, of: f.id, region: f.region }); n.hp = n.maxHp = n.seen = f.maxHp * share; } n.x = w.x; n.y = w.y; n.r = r; n.feeds = !!o.feeds; n.shy = !!o.shy; n.closed = !!o.closed; n.dull = o.dull || 0; n.look = o.look || ''; bleed(f, n); return false; },
      drop(id) { const n = f.nodes[id]; if (n) { bleed(f, n); n.gone = true; delete f.nodes[id]; } }, has: id => !!f.nodes[id] && !f.nodes[id].gone,
      // A clock with a name: true every so many seconds.
      every(id, s) { if ((m[id] = (m[id] ?? s * .6) - dt * b.fury) > 0) return false; m[id] = s; return true; },
      bite: (share = d.maul) => maul(g, share, f.kind),
    };
    return b;
  }
  // What a weak point has lost since the last time goes to the boss.
  function bleed(f, n) { const now = max$1(0, n.hp), d = n.seen - now; n.seen = now; if (n.feeds && d > 0) f.hp -= d; }
  const heal$1 = (f, n) => { f.hp = min$1(f.maxHp, f.hp + f.maxHp * n); }, exposed = (g, f) => emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y });
  // Its hall. While it is on its way in, the walls do not stop it.
  const room$1 = f => { const a = arena(f.region); return f.enter > 0 ? { ...a, x0: a.x0 - 999, x1: a.x1 + 999 } : a; };
  // It keeps in front of the ship, inside its arena, and turns at once when the ship has passed it.
  function stalk(g, f, b, y = 0, w = 190) {
    const p = g.player, a = room$1(f), d = b.d, ahead = (p.x - f.x) * f.dir; if (ahead < -70 && (f.turning = (f.turning || 0) + b.dt) > .45) { f.dir *= -1; f.turning = 0; emit(g, 'jump', { x: f.x, y: f.y }); } else if (ahead > 0) f.turning = 0;
    go(f, clamp(p.x - f.dir * d.far, a.x0 + w, a.x1 - w), clamp((d.level ? a.y0 + (a.y1 - a.y0) * d.level : f.y + sign(p.y - f.y - y) * max$1(0, abs$1(p.y - f.y - y) - d.loose)) + sin$1(f.t * 1.3) * 22, a.y0 + 150, a.y1 - 150), d.v * 2, b.dt); f.x = clamp(f.x, a.x0 + w, a.x1 - w);
  }

  // ── Each one ───────────────────────────────────────────────────────────────────────────────
  // `m` is its memory.
  // Where the Admiral makes its arms, by layers: `under` come out from behind the hull, the others in front of it. Mount in its picture, and to which side each one curls.
  const DECK = [{ at: [900, 880], side: 1 }, { at: [260, 500], side: -1, under: true }, { at: [440, 850], side: 1 }, { at: [950, 400], side: -1, under: true }, { at: [1230, 890], side: 1, under: true }];
  // How much each link has to turn for `n` links of length `l` to span a distance.
  const bow = (n, l, D) => { if (n < 2 || D >= n * l * .999) return 0; let a = 0, z = min$1(6 / n, 2.4); for (let i = 0; i < 18; i++) { const t = (a + z) / 2; if (l * abs$1(sin$1(n * t / 2)) / sin$1(t / 2) > D) a = t; else z = t; } return (a + z) / 2; };
  // How two gates shut, `v` seconds after their time: first they rise a little, then they fall at once, and on meeting they bounce. Gives what is left of the opening and what is added to it.
  function shutting(d, v) {
    const [up, high] = d.lift, [long, hop] = d.bounce; if (v <= 0) return [1, 0]; if (v < up) return [1, high * sin$1(PI$2 / 2 * v / up)]; const u = (v - up) / d.slam; if (u < 1) return [1 - u * u, high * (1 - u * u)]; const w = (v - up - d.slam) / long; if (w >= 1) return [0, 0]; return [0, w < .62 ? hop * sin$1(PI$2 * w / .62) : hop / 2 * sin$1(PI$2 * (w - .62) / .38)];
  }
  const THINK$2 = {
    // Two armoured gates in front of a reactor. What is fired from outside them barely hurts it, and whoever is there when they shut is crushed.
    bastion(g, f, m, b) {
      const { P, d } = b, s = P.body.k, Z = d.laser, extra = m.long && !m.feint ? Z.on : 0, t0 = d.open[0], t1 = d.open[1] + extra; m.t = (m.t ?? 0) + b.dt; if (m.t >= d.cycle + extra) { m.t -= d.cycle + extra; m.feint = f.phase > 1 && (m.odd = !m.odd); m.long = f.phase > 2 && m.mid > .4; m.spent = m.caught = false; m.dip = 0; }
      // From just before they open until they are shut it stays where it is, and so does the gap: it has to be possible to get in.
      m.still = m.t > t0 - d.brace && m.t < t1 + d.lift[0] + d.slam + d.bounce[0]; if (!m.still) { stalk(g, f, b, 52, 235); m.sway = (m.sway || 0) + b.dt; }
      // From its second phase on, every other time it only half shuts, and opens again: whoever stays has more time.
      if (m.feint && m.t > t1) { m.feint = false; m.dip = d.dip; m.t = t1 - d.more; } m.dip = max$1(0, (m.dip || 0) - b.dt); const u = m.t, [shut, more] = shutting(d, u - t1), k = ease$1((u - t0 + .6) / .6) * shut * (1 - .52 * sin$1(PI$2 * m.dip / d.dip)), o = b.spot('body', { x: 0, y: 0 }, s, 0, P.body.socket), x = -196, half = d.travel * k + more;
      // In its last phase, before they shut for good, a laser as wide as the gap comes out of the reactor and crosses the whole screen. All of it turns with the laser, slowly, to one side, any of the two, and comes back; then they shut.
      // So the light is always right between the gates: they are put with the reactor in their middle beforehand, while they are shut (`m.mid`).
      const near = t1 - u, last = extra && u > t0 && shut > 0 && near < Z.on + Z.warn, v = clamp(1 - near / Z.on, 0, 1), swing = min$1(1, 2.08 * min$1(v, 1 - v)); if (last && !m.lase) { emit(g, 'warn'); m.side = g.rng() < .5 ? -1 : 1; } if (last && near < Z.on && m.lase !== 2) emit(g, 'ray'); m.lase = last ? near < Z.on ? 2 : 1 : 0;
      if (!m.still) m.mid = f.phase > 2 ? min$1(1, (m.mid || 0) + b.dt) : 0; const gap = o.y + 34 * sin$1(m.sway * 1.1) * (1 - ease$1(m.mid)); f.hub = o; f.roll = last ? m.side * Z.turn * PI$2 / 180 * (swing - .05 * sin$1(TAU * swing)) : 0; b.me = into(f, g.player); const me = b.me;
      const guns = [{ x, y: gap - half - 118 }, { x, y: gap + half + 118 }]; for (const q of guns) b.put('truss', { x: x / 2 - 4, y: q.y });
      b.raw('body', { x: 0, y: 0 }, s); m.eye = clamp((m.eye || 0) + (k > .4 && u < t1 && !m.spent ? 4 : -7) * b.dt, 0, 1); f.eye = ease$1(m.eye); b.put('core', o, 0, f.t * .44, 1, { split: 13 * f.eye }); b.put('port', o, 0, 0, 1, { split: 5 * f.eye }); b.body({ x: 20, y: -20 }, 118); b.body({ x: 40, y: 70 }, 80);
      // Between the gates and the reactor: where it can really be hurt, and where they crush.
      const left = t1 - u, within = me.x > x - 34 && me.x < o.x + 30 && abs$1(me.y - gap) < d.travel + 12, open = k > .4 && !m.spent; m.gate = { x, gap, half, u, left, open, within, hot: open && !m.dip ? clamp(1 - left / (t1 - t0), 0, 1) : 0 }; f.gate = m.gate;
      [-1, 1].forEach((q, i) => { b.put('door', { x, y: gap + q * half }, 0, q < 0 ? 0 : PI$2); for (let n = 0; n < 4; n++) b.wall({ x, y: gap + q * (half + 28 + n * 50) }, 34); const gun = guns[i], a = atan2(gun.y - me.y, gun.x - me.x); b.put('weapon', gun, 0, a); b.put('port', gun, 58); m['tip' + i] = b.spot('weapon', gun, P.weapon.k, a, P.weapon.muzzles[floor(m.t * 2) % 2]); });
      if (open) { if (b.node('core', o, 40, d.share, { feeds: true, look: 'hot', dull: within ? 0 : d.outside })) { m.spent = true; m.t = max$1(m.t, t1 - (extra ? Z.on + Z.warn : d.grace)); m.feint = false; b.burst(o, 16, 110, 'ember', 4); } } else b.drop('core');
      // The reactor beats faster and faster until they shut.
      if (open && (m.beat = (m.beat || 0) - b.dt) <= 0) { m.beat = .85 - .68 * m.gate.hot; const w = b.out(o); emit(g, 'beat', { x: w.x, y: w.y, k: m.gate.hot }); f.thump = f.t; }
      // `ray.a`: its turn, seen from the reactor.
      m.gate.ray = last ? { on: left < Z.on, u: clamp((Z.on + Z.warn - left) / Z.warn, 0, 1), x: o.x, y: o.y, a: -f.roll, h: half + 14, long: Z.long } : null;
      if (m.gate.ray?.on) { const along = o.x - me.x, off = me.y - o.y; if (along > -20 && along < Z.long && abs$1(off) < half + 10 && maul(g, d.maul, f.kind)) { if (me.x > x - 60) Object.assign(g.player, b.out({ x: x - 70, y: gap })); g.player.kx = f.dir * 160; g.player.ky = (off < 0 ? -1 : 1) * 520; } }
      if (f.roll) for (const q of f.shapes) { Object.assign(q, lean(q, o, f.roll)); q.a += f.roll; }
      if (u > t1 && shut <= 0 && !m.slam) { m.slam = true; const w = b.out({ x, y: gap }); emit(g, 'clank', { x: w.x, y: w.y }); } if (u < t1) m.slam = false;
      if (u > t1 && k < .3 && !m.caught && within) { m.caught = true; const w = b.out({ x: x - 70, y: gap }); if (caught(g, f.kind)) { g.player.x = w.x; g.player.kx = f.dir * 620; g.player.ky = 0; } }
      if (b.every('gun', k > .3 ? 2.1 : 1.35)) b.fire(m['tip' + (m.n = (m.n || 0) + 1) % 2], 1 + (f.phase > 1), .16, 150); if (f.phase > 1 && k > .9 && !m.shot) { m.shot = true; b.fire(o, 3 + f.phase * 2, .15, 118, 'veil'); } if (u < .3) m.shot = false;
    },
    // A refinery inside a rock. It splits in two, and each half in two; the last pieces look for each other and join again.
    quebranta(g, f, m, b) {
      const { d } = b, a = room$1(f), R = [80, 62, 40]; m.rocks ??= [{ id: 'r1', k: 0, x: f.x, y: f.y, vx: f.dir * d.speed[0], vy: d.speed[0] * .7, spin: 0 }]; m.turn = (m.turn || 0) + b.dt * .7;
      const born = []; for (const o of m.rocks) {
        const r = R[o.k]; o.x += o.vx * b.fury * b.dt; o.y += o.vy * b.fury * b.dt; o.spin += b.dt * (.2 + .4 * o.k) * sign(o.vx); if (o.x < a.x0 + r) o.vx = abs$1(o.vx); if (o.x > a.x1 - r) o.vx = -abs$1(o.vx); if (o.y < a.y0 + r) o.vy = abs$1(o.vy); if (o.y > a.y1 - r) o.vy = -abs$1(o.vy);
        if (abs$1(o.x - g.player.x) > 560) o.vx = abs$1(o.vx) * sign(g.player.x - o.x); if (abs$1(o.y - g.player.y) > 330) o.vy = abs$1(o.vy) * sign(g.player.y - o.y); // it does not go away from the ship
        f.shapes.push({ key: ['factory', 'rock', 'chunk'][o.k], x: o.x, y: o.y, k: [.5, .5, .32][o.k], a: o.spin * (o.k ? 1 : .25), alpha: 1, free: true }, { key: o.k > 1 ? 'ore' : 'core', x: o.x, y: o.y, k: [.3, .26, .2][o.k], a: -o.spin, alpha: 1, free: true }); f.hull.push({ x: o.x, y: o.y, r: r - 8, bite: d.maul * [1, .85, .6][o.k] });
        if (!o.k) for (let i = 0; i < 6; i++) { const q = polar(o, 128, m.turn + i / 6 * TAU); f.shapes.push({ key: 'chunk', ...q, k: .2, a: i + m.turn * 2, alpha: 1, free: true }); f.walls.push({ ...q, r: 25 }); }
        if (b.node(o.id, o, r, d.share[o.k], { feeds: true, world: true, look: 'rock' })) { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 30 - o.k * 9, kind: f.kind }); if (o.k < 2) for (const q of [-1, 1]) { const v = d.speed[o.k + 1]; born.push({ id: o.id + (q > 0 ? 'b' : 'a'), mum: o.id, k: o.k + 1, x: clamp(o.x + q * 42, a.x0 + 60, a.x1 - 60), y: clamp(o.y + q * 46, a.y0 + 60, a.y1 - 60), vx: q * v * .75, vy: q * v * .66, spin: q, age: 0 }); } if (!o.k) for (let i = 0; i < 12; i++) bullet(g, o.x, o.y, i / 12 * TAU, 105, 5); }
      }
      m.rocks = m.rocks.filter(o => !o.gone).concat(born);
      // Two small pieces of the same rock that live too long are a rock again.
      for (const o of m.rocks) if (o.k === 2 && (o.age += b.dt) > d.mend) { const q = m.rocks.find(n => n !== o && n.mum === o.mum && n.age > d.mend - 1); if (!q) { continue; } const D = hypot$1(q.x - o.x, q.y - o.y) || 1; for (const [i, n] of [[1, o], [-1, q]]) { n.vx = i * (q.x - o.x) / D * 190; n.vy = i * (q.y - o.y) / D * 190; } if (D < 60) { b.drop(o.id); b.drop(q.id); o.gone = q.gone = true; m.again = (m.again || 0) + 1; heal$1(f, d.share[1]); m.rocks.push({ id: o.mum + '*' + m.again, k: 1, x: o.x, y: o.y, vx: d.speed[1] * .7, vy: d.speed[1] * .6, spin: 0 }); emit(g, 'mended', { x: o.x, y: o.y }); } break; }
      m.rocks = m.rocks.filter(o => !o.gone); if (m.rocks.length) { const o = m.rocks[0]; f.x = o.x; f.y = o.y; f.dir = sign(g.player.x - f.x) || f.dir; if (b.every('fire', 1.7)) { const q = m.rocks[floor(g.rng() * m.rocks.length)], w = atan2(g.player.y - q.y, g.player.x - q.x); for (let i = -1; i < 2; i++) bullet(g, q.x, q.y, w + i * .4, 100, 5); } }
    },
    // A skull that follows the ship. It opens its jaws, marks its way and lunges. After each bite that fails it is tired.
    // It hangs from chains that cross the floor, the ceiling and the flesh behind it. It bites; and by turns it drinks from the chains and sweeps everything with a ray, from the floor to the ceiling.
    sistole(g, f, m, b) {
      const { P, d } = b, s = P.skull.k, a = arena(f.region), p = g.player, W = f.wall ??= -f.dir || 1, back = W > 0 ? a.x1 : a.x0, home = back - W * d.home; f.dir = -W; m.s ??= 'prowl'; m.t = (m.t || 0) + b.dt * (m.s === 'tired' || m.s === 'sweep' ? 1 : b.fury); f.band = f.sweep = null; let open = .3 + .25 * sin$1(f.t * 2.4), tilt = .1 * sin$1(f.t * 1.7), charge = 0;
      const next = s_ => { m.s = s_; m.t = 0; }, rest = () => { m.spent = false; exposed(g, f); next('tired'); };
      if (m.s === 'prowl') { go(f, W > 0 ? clamp(p.x + d.far, back - d.reach, home) : clamp(p.x - d.far, home, back + d.reach), clamp(p.y - 10, MID * TILE - 190, MID * TILE + 190) + 18 * sin$1(f.t * 1.3), d.v * 2.6, b.dt); if (b.every('fire', 1.5)) b.fire({ x: -150, y: 30 }, 5, .24, 122, 'veil', 5); if (m.t > d.prowl) { if (m.ray = !m.ray) { next('gape'); emit(g, 'warn'); } else { next('charge'); m.twice = false; m.spots = null; b.drop('gem'); emit(g, 'breath', { x: f.x, y: f.y }); } } }
      else if (m.s === 'gape') { open = 1; tilt = 0; f.y += clamp(p.y - 20 - f.y, -80 * b.dt, 80 * b.dt); f.x += W * 26 * b.dt; f.band = { dir: f.dir, u: min$1(1, m.t / .85), y: f.y, len: 760 }; if (m.t > .85) { next('lunge'); emit(g, 'lash'); } }
      else if (m.s === 'lunge') { open = m.t < .42 ? 1 : 0; tilt = 0; f.x = clamp(f.x + f.dir * 900 * b.dt, a.x0 + 150, a.x1 - 150); if (m.t > .62) { if (f.phase > 2 && !m.twice) { m.twice = true; next('gape'); } else { m.twice = false; rest(); } } }
      else if (m.s === 'tired') { open = .12; tilt = .2; f.y += 14 * sin$1(f.t * 5) * b.dt; if (m.t > 2.8) next('prowl'); }
      else {
        // Drinking: the light runs along the chains to its mouth while debris falls and makes shelters. Then the ray, and in its last phase also the way back.
        go(f, home, MID * TILE, 330, b.dt, 4); const T = d.ray; if (m.s === 'charge') { f.busy = true; charge = clamp(m.t / (T.fall + T.load), 0, 1); open = .2 + .8 * charge; tilt = (.05 + .1 * charge) * sin$1(f.t * 40) * charge - .97 * ease$1((charge - .6) / .3); if (m.t > .3 && !m.spots) m.spots = debris(g, f, back - W * (d.home + 190), T); if (m.t > T.fall && m.spots?.length && !g.cover) g.cover = { t: 0, list: m.spots.map(([x, y]) => shelter(g, f, x, y, f.dir)) }; if (m.t >= T.fall + T.load) { next('sweep'); m.up = true; m.hit = false; g.bullets.length = 0; emit(g, 'inferno', { x: f.x, y: f.y }); } }
        else { charge = 1; open = 1; }
        if (g.cover) { g.cover.t += b.dt; openGates(g, b.dt); } g.bullets.length = min$1(g.bullets.length, 24);
        const u = m.s === 'sweep' ? clamp(m.t / T.burn, 0, 1) : 0, k = m.up === false ? 1 - u : u, local = -PI$2 / 2 + PI$2 * k; if (m.s === 'sweep') tilt = local * .62; const throat = polar({ x: 40, y: 0 }, 14, PI$2 + tilt), w = b.out(throat), A = f.dir > 0 ? -local : PI$2 + local, c = cos$1(A), n = sin$1(A);
        // It ends where it meets the rock.
        const len = min$1(c > .001 ? (a.x1 + 14 - w.x) / c : c < -1e-3 ? (a.x0 - 14 - w.x) / c : 1e9, n > .001 ? (a.y1 + 14 - w.y) / n : n < -1e-3 ? (a.y0 - 14 - w.y) / n : 1e9); f.sweep = { ...w, a: A, len, on: m.s === 'sweep', u: charge, up: m.up !== false, dir: f.dir };
        if (m.s === 'sweep') { const dx = p.x - w.x, dy = p.y - w.y, along = dx * c + dy * n; if (!m.hit && along > -10 && along < len + 20 && abs$1(dy * c - dx * n) < T.half && !covered(g)) m.hit = b.bite(T.share); if (u >= 1) { if (f.phase > 2 && m.up) { m.up = false; m.t = 0; m.hit = false; emit(g, 'inferno', { x: f.x, y: f.y }); } else { m.up = true; f.busy = false; dropCover(g); rest(); } } }
      }
      // Nobody goes behind it: what it hangs from pushes the ship out.
      const line = m.s === 'lunge' || m.s === 'tired' || m.s === 'gape' ? home : f.x + f.dir * (f.sweep ? 80 : 0), past = (p.x - line) * W; if (past > 0 && !(f.enter > 0)) { const x = p.x - W * min$1(past, 320 * b.dt); if (!boxHits(g.world, x, p.y, 15, 7)) p.x = x; }
      // The chains. First the ones behind, smaller and in the dark, which sink into the flesh; then the two that cross the arena.
      const L = P.upper.k * 195, chain = (from, to, size, o) => { const A0 = b.out(from), dx = to.x - A0.x, dy = to.y - A0.y, D = hypot$1(dx, dy), N = max$1(1, Math.ceil(D / (L * size))), path = [A0]; let q = from; for (let i = 1; i <= N; i++) { const v = i / N, h = 13 * sin$1(f.t * 1.8 + i * .9 + to.y) * sin$1(v * PI$2) + (o.sag || 0) * sin$1(v * PI$2), z = { x: A0.x + dx * v - dy / D * h, y: A0.y + dy * v + dx / D * h }, e = into(f, z); b.link('upper', q, e, undefined, o); q = e; path.push(z); } f.lines.push({ path, size }); }; f.lines = []; f.charge = charge;
      const lean = clamp((p.x - f.x) * .03, -16, 16); for (const [y, end, size, sag] of [[-52, -0.86, .72, 30], [44, .8, .72, -26], [-34, -0.42, .82, -20], [30, .36, .82, 24]]) chain({ x: 58 + lean * f.dir, y }, { x: back + W * 190, y: MID * TILE + end * (a.y1 - a.y0) / 2 }, size, { dim: true, sag });
      for (const q of [-1, 1]) chain({ x: 26, y: q * 24 }, { x: f.x + (home + W * 60 - f.x) * .8, y: MID * TILE + q * 860 }, 1, { sag: 22 * q });
      const { tip, a: turn } = b.maw({ x: 40, y: 0 }, s, open, tilt), o = b.spot('skull', { x: 40, y: 0 }, s, turn, P.skull.crystal); f.bone = { ...o, a: turn + P.skull.axis }; b.body({ x: 0, y: -6 }, 66); b.body({ x: -62, y: 8 }, 48); b.body(tip, 40, m.s === 'lunge' ? d.maul : 0);
      // The crystal can always be reached, but between two attacks it only gives so much.
      if (m.s === 'charge' || m.s === 'sweep') b.drop('gem'); else if (!m.spent) { if (b.node('gem', o, 27, d.share, { feeds: true, look: 'red' })) { m.spent = true; b.fire(o, 7, .3, 130, 'veil', 5); } } else b.drop('gem');
    },
    // Three moths and only one of flesh: the one with the round pink crystal. Shots on a reflection come back.
    vespera(g, f, m, b) {
      const { d } = b; stalk(g, f, b, 0, 230); m.t = (m.t ?? 0) + b.dt * b.fury; const n = floor(m.t / d.round); if (n !== m.n) { if (m.n != null && !m.hurt) { m.wrath = .5; } m.n = n; m.hurt = m.spent = false; let r; do r = floor(g.rng() * 3); while (r === m.real); m.real = r; m.swap = .45; b.drop('real'); emit(g, 'jump', { x: f.x, y: f.y }); } m.swap = max$1(0, (m.swap || 0) - b.dt); m.glare = max$1(0, (m.glare || 0) - b.dt);
      for (let j = 0; j < 3; j++) {
        const p = { x: 70 * sin$1(j * 2.094 + f.t * .84) - (j === 1 ? 60 : -40), y: (j - 1) * 172 + 24 * sin$1(f.t * 2.3 + j) }, a = .27 + .24 * sin$1(f.t * 5 + j), real = j === m.real, alpha = (real ? 1 : .8) * (1 - m.swap * 1.6); b.put('wingL', { x: p.x - 14, y: p.y }, 0, -a, alpha); b.put('wingR', { x: p.x + 14, y: p.y }, 0, a, alpha); b.put('thorax', p, 0, 0, alpha); const o = { x: p.x, y: p.y - 26 }; b.put(real ? 'core' : 'prism', o, 0, 0, alpha); b.body(p, 32);
        if (m.swap > 0) { b.drop('m' + j); continue; }
        if (real) { b.drop('m' + j); if (!m.spent && b.node('real', o, 28, d.share, { feeds: true, look: 'pink' })) { m.spent = true; b.burst(o, 14, 115, 'veil', 4); } if (f.nodes.real && f.nodes.real.hp < f.nodes.real.maxHp) m.hurt = true; if (b.every('fire', 1.4)) b.fire(o, 3, .26, 138, 'veil'); }
        else { b.node('m' + j, o, 30, 1, { shy: true, look: 'glass' }); const q = f.nodes['m' + j]; if (q?.struck && m.glare <= 0) { m.glare = .8; b.fire(o, 3 + f.phase, .17, 190, 'veil', 5); emit(g, 'block', { x: q.x, y: q.y }); } if (q) q.struck = false; if (m.wrath > 0) b.burst(o, 10, 105, 'veil', 3); }
      }
      m.wrath = 0;
    },
    // A serpent of ice with no wound to open. What hurts it hangs over its back: three icicles, held by a crystal each.
    boreal(g, f, m, b) {
      const { d } = b, S = data.RIG.boreal.spine, Z = .9; room$1(f); m.ice ??= [0, 1, 2].map(() => ({ fall: 0, v: 0, cool: 1.2, spent: false })); m.hit = (m.hit ?? 9) + b.dt; m.rush = max$1(0, (m.rush || 0) - b.dt); f.band = null;
      if (m.lunge == null) stalk(g, f, b, 40, 300); const t = f.t * b.fury, w = TAU * t / S.period, fore = m.lunge > .75 && m.lunge < 1.35 ? ease$1((m.lunge - .75) / .22) * (1 - ease$1((m.lunge - 1.05) / .3)) : 0;
      // The curve of the back, and the plates shared out along its length.
      const at = u => { const late = m.hit - abs$1((m.at ?? .5) - u) * .74, recoil = late < 0 ? 0 : Math.exp(-late * 4) * sin$1(late * 11) * 44, x0 = -286 + 40 * cos$1(w) - 230 * fore; return { x: x0 + (258 + 16 * sin$1(w) - x0) * u, y: S.amplitude * Z * sin$1(w - u * S.wave) * (.85 + .15 * u) * (1 - fore * (1 - u)) + 13 * cos$1(w + u * 5) + recoil + (m.aim || 0) * fore * (1 - u), u }; };
      const line = [{ ...at(0), d: 0 }]; for (let k = 1; k <= 60; k++) { const p = at(k / 60), q = line[k - 1]; p.d = q.d + hypot$1(p.x - q.x, p.y - q.y); line.push(p); } const whole = S.widths.reduce((x, y) => x + y, 0), parts = []; let used = 0, n = 1;
      for (let j = 0; j <= S.pieces.length; j++) { const at_ = line[60].d * used / whole; while (n < 60 && line[n].d < at_) n++; const p = line[n - 1], q = line[n], c = at((n - 1 + clamp((at_ - p.d) / (q.d - p.d || 1), 0, 1)) / 60), y = at(c.u - .032), z = at(c.u + .032), size = (S.widths[j] || S.tip) * Z; parts.push({ ...c, a: atan2(z.y - y.y, z.x - y.x), size, key: S.pieces[j] || 'spear', r: j === S.pieces.length ? 22 : size * (S.pieces[j] === 'ring' ? .26 : .34) }); used += S.widths[j] || 0; }
      for (let j = parts.length - 1; j >= 0; j--) { const p = parts[j]; b.put(p.key, p, p.size, p.a * (p.key === 'spear' ? .69 : .86)); b.body(p, p.r); }
      // The head bites when it has been hurt, or when it gets tired of waiting.
      const h = parts[0]; if (m.lunge == null && (m.wait = (m.wait ?? 6) - b.dt * b.fury) <= 0) { m.lunge = 0; emit(g, 'warn'); } if (m.lunge != null) { m.lunge += b.dt * b.fury; if (m.lunge < .7) { m.aim = clamp(b.me.y - h.y, -190, 190); f.marks.push({ line: true, ...b.out(h), a: angle(f, atan2(m.aim, -260)), len: 330 }); } if (m.lunge > .75 && !m.roar) { m.roar = true; emit(g, 'lash'); } if (m.lunge > 1.5) { m.lunge = null; m.roar = false; m.wait = 5.5; } }
      const { tip } = b.maw({ x: h.x - 12, y: h.y + 2 }, .46, m.lunge != null ? 1 : .2 + .5 * (.5 + .5 * sin$1(f.t * 3)), h.a * .28); b.body(tip, 42, m.lunge > .75 && m.lunge < 1.3 ? d.maul : 0); if (m.lunge == null && m.hit > .8 && b.every('fire', 1.7)) { if (b.me.x < h.x + 40) b.fire(tip, 5, .22, 132, 'veil', 4); else { const q = parts.reduce((x, y) => abs$1(y.x - b.me.x) < abs$1(x.x - b.me.x) ? y : x); b.fire(q, 5, .26, 128, 'veil', 4); } } // over its back, its plates fire
      const top = [-262, -234, -280], X = [-150, 10, 170]; m.ice.forEach((c, j) => {
        c.cool -= b.dt; if (c.spent || c.cool > 0) return; const p = { x: X[j], y: top[j] + c.fall }; b.put('ice', p, 0, .018 * cos$1(f.t * 4 + j)); if (!c.v) { b.put('core', p); if (b.node('ice' + j, p, 30, d.hook, { look: 'ice' })) { c.v = 150; emit(g, 'crumble', b.out(p)); } return; }
        c.v += 760 * b.dt; c.fall += c.v * b.dt; const low = { x: p.x, y: p.y + 84 }, w_ = b.out(low), back = parts.find(q => hypot$1(q.x - low.x, q.y - low.y) < q.r + 14); if (hypot$1(w_.x - g.player.x, w_.y - g.player.y) < 24) b.bite(.25);
        if (back) { c.spent = true; f.hp -= f.maxHp * d.share; f.flash = .3; m.hit = 0; m.at = back.u; m.wait = min$1(m.wait ?? 9, 1.4); emit(g, 'crack', { ...w_ }); emit(g, 'boom', { ...w_, r: 26, kind: f.kind }); for (const o of m.ice) o.cool = max$1(o.cool, 2.8); for (let q = 0; q < 3; q++) b.drop('ice' + q); } else if (p.y > 300) { c.v = c.fall = 0; c.cool = 2.3; }
      }); if (m.ice.every(c => c.spent)) m.ice.forEach((c, j) => Object.assign(c, { spent: false, fall: 0, v: 0, cool: 2.4 + j * .4 }));
      f.head = b.out(tip);  },
    // A serpent of slag that hunts the ship round the arena. One vertebra burns; the next one lights when it breaks. It stops to breathe fire.
    caldera(g, f, m, b) {
      const { d } = b, a = room$1(f), p = g.player, N = 9, GAP = 58; m.a ??= f.dir > 0 ? 0 : PI$2; m.left ??= 6; m.trail ??= Array.from({ length: 140 }, (_, i) => ({ x: f.x - cos$1(m.a) * i * 5, y: f.y - sin$1(m.a) * i * 5 })); m.wait = (m.wait ?? 4) - b.dt * b.fury; f.band = null;
      const want = atan2(p.y - f.y + 120 * sin$1(f.t * .8), p.x - f.x), turn = v => { const q = atan2(sin$1(want - m.a), cos$1(want - m.a)); m.a += clamp(q, -v * b.dt, v * b.dt); }; let v = d.v * (1 + (6 - m.left) * .07), jaw = .35 + .3 * sin$1(f.t * 4.2);
      if (m.wait <= 0 && m.fire == null && hypot$1(p.x - f.x, p.y - f.y) < 430) { m.fire = 0; emit(g, 'warn'); }
      if (m.fire != null) { m.fire += b.dt; jaw = 1; v *= .22; if (m.fire < 1) turn(2.4); else turn(.55); f.flame = { t: m.fire, a: m.a, len: 330, half: .27, on: m.fire > 1.05 }; if (m.fire > 1.05) { const q = atan2(sin$1(atan2(p.y - f.y, p.x - f.x) - m.a), cos$1(atan2(p.y - f.y, p.x - f.x) - m.a)), D = hypot$1(p.x - f.x, p.y - f.y); if (D < 345 && D > 40 && abs$1(q) < .25) b.bite(); if (!m.roar) { m.roar = true; emit(g, 'ray'); } } if (m.fire > 2.6) { m.fire = null; m.roar = false; f.flame = null; m.wait = d.every; } } else turn(1.5);
      f.x = clamp(f.x + cos$1(m.a) * v * b.fury * b.dt, a.x0 + 60, a.x1 - 60); f.y = clamp(f.y + sin$1(m.a) * v * b.fury * b.dt, a.y0 + 60, a.y1 - 60); f.dir = cos$1(m.a) >= 0 ? 1 : -1; const l = m.trail[0]; if (hypot$1(f.x - l.x, f.y - l.y) >= 5) { m.trail.unshift({ x: f.x, y: f.y }); m.trail.length = 140; }
      const spot = i => m.trail[min$1(139, floor(26 / 5 + i * GAP / 5))]; f.dir > 0; let hot = null; m.hush = max$1(0, (m.hush || 0) - b.dt);
      for (let i = N - 1; i >= 0; i--) { const q = spot(i), r = m.trail[min$1(139, floor(26 / 5 + i * GAP / 5) + 4)], back = atan2(r.y - q.y, r.x - q.x); f.shapes.push({ key: 'scale', x: q.x, y: q.y, k: (138 - i * 6) / 324, a: back + sin$1(f.t + i) * .25, alpha: 1, free: true }); f.hull.push({ x: q.x, y: q.y, r: 42 - i * 2, bite: 0 }); if (i === m.left + 1) hot = q; }
      f.shapes.push({ key: 'jaw', ...jawOf(f, jaw)[1] }, { key: 'skull', ...jawOf(f, jaw)[0] }); f.hull.push({ x: f.x + cos$1(m.a) * 62, y: f.y + sin$1(m.a) * 62, r: 40, bite: 0 });    if (hot && m.hush <= 0) { f.shapes.push({ key: 'core', ...hot, k: .32, a: f.t * 2, alpha: 1, free: true }); if (b.node('v' + m.left, hot, 40, d.share, { feeds: true, world: true, look: 'hot' })) { m.left--; m.hush = 1.3; f.hp = min$1(f.hp, f.maxHp * m.left * d.share); emit(g, 'boom', { ...hot, r: 26, kind: f.kind }); for (let i = 0; i < 12; i++) bullet(g, hot.x, hot.y, i / 12 * TAU, 105, 5); } }
      if (m.fire == null && b.every('spit', 1.1)) bullet(g, f.x + cos$1(m.a) * 80, f.y + sin$1(m.a) * 80, aim(g, f) + .2 * sin$1(f.t), 140, 5);
    },
    // A bud with three mouths. Each flower that shuts sleeps for a while: with the three asleep the bud opens.
    dionea(g, f, m, b) {
      const { P, d, me } = b; stalk(g, f, b, 0, 110); m.sleep ??= [0, 0, 0]; m.open = max$1(0, (m.open || 0) - b.dt);
      for (let j = 0; j < 3; j++) {
        const was = m.sleep[j]; if (was > 0 && m.open <= 0) { m.sleep[j] = max$1(0, was - b.dt); if (!m.sleep[j]) emit(g, 'mended', { x: f.x, y: f.y }); } const asleep = m.sleep[j] > 0; m['snap' + j] = max$1(0, (m['snap' + j] || 0) - b.dt);
        const reach = (m['snap' + j] > 0 && m['snap' + j] < .55 ? 1 : 0), long = 232 + 34 * cos$1(f.t * 1.3 + j * 2) + 90 * reach, to = { x: -long, y: (j - 1) * 150 + 30 * sin$1(f.t * 1.6 + j) }; if (!asleep) to.y += clamp(me.y - to.y, -70, 70) * (m['snap' + j] > 0 ? 1 : .5); const e = m['e' + j] ||= { ...to }; e.x += (to.x - e.x) * min$1(1, b.dt * 7); e.y += (to.y - e.y) * min$1(1, b.dt * 4);
        let q = { x: 0, y: 0 }; for (let n = 1; n <= 4; n++) { const u = n / 4, p = { x: e.x * u, y: e.y * u + 16 * sin$1(f.t * 1.6 + j + n) * sin$1(u * PI$2) }; b.link('upper', q, p); q = p; }
        if (asleep) { const late = m.sleep[j] < 2.4 && m.open <= 0; b.put('bud', q, 96 + (late ? 8 * abs$1(sin$1(f.t * 9)) : 0), late ? .16 * sin$1(f.t * 34) : 0); // it trembles when it is about to wake up
          b.body(q, 24); continue; }
        const { tip } = b.maw(q, .4, m['snap' + j] > 0 ? (reach ? .1 : 1) : .5 + .5 * sin$1(f.t * 3 + j), .11 * sin$1(f.t + j)); b.put('core', q); b.body(tip, 30, reach ? d.maul : 0); b.body(q, 26, reach ? d.maul : 0); if (b.node('h' + j, q, 32, d.head, { look: 'green' })) { m.sleep[j] = d.sleep; if (m.sleep.every(v => v > 0)) { m.open = d.open; m.spent = false; exposed(g, f); } } if (m['snap' + j] <= 0 && hypot$1(me.x - tip.x, me.y - tip.y) < 135 && b.every('snap', 1.2)) { m['snap' + j] = 1.15; emit(g, 'warn'); }
      }
      const wide = m.open > 0 && !m.spent; b.put('bud', { x: 0, y: 0 }, 0, wide ? .05 * sin$1(f.t * 30) : 0); b.body({ x: 6, y: 6 }, 58); if (wide) { b.put('core', { x: 0, y: 0 }, 88, f.t); if (b.node('root', { x: 0, y: 0 }, 50, d.share, { feeds: true, look: 'green' })) m.open = 0; if (m.open <= .02) { b.drop('root'); m.spent = true; m.open = 0; m.sleep = [1.6, 1.6, 1.6]; b.burst({ x: 0, y: 0 }, 22, 108, 'ember', 5); } } else { b.drop('root'); }
      const awake = [0, 1, 2].filter(j => !(m.sleep[j] > 0)); if (awake.length && b.every('seed', 1.6)) b.fire(m['e' + awake[floor(g.rng() * awake.length)]], 3, .4, 100, 'ember', 5);  },
    // A mask with two long arms. One marks the ship, launches and drags it in; the seals of both keep the core shut.
    meridiano(g, f, m, b) {
      const { P, d, me } = b, s = P.body.k * .98; stalk(g, f, b, 0, 190); m.t = (m.t ?? 0) + b.dt * b.fury; m.arms ??= [1, 1]; const u = m.t % d.cycle, turn = floor(m.t / d.cycle), o = b.spot('body', { x: 0, y: 0 }, s, 0, P.body.socket); b.raw('body', { x: 0, y: 0 }, s); b.body({ x: 0, y: 0 }, 118);
      if (u < 1.55 || !m.lock) m.lock = { x: g.player.x, y: g.player.y }; const lock = into(f, m.lock), charge = ease$1((u - .78) / .78), launch = ease$1((u - 1.7) / .6), back = ease$1((u - 3.4) / 1.4); let active = turn % 2; if (!m.arms[active]) active = 1 - active; if (m.arms[active] && u > .7 && u < 2.4) f.marks.push({ lock: true, ...m.lock, u: min$1(1, (u - .7) / 1), hot: u > 1.55 });
      for (let j = 0; j < 2; j++) {
        const q = j ? 1 : -1, root = polar(o, 86, q * (1.59 + .42 * sin$1(m.t * .52))); b.put('port', root, 58); if (!m.arms[j]) continue; let ext = (.18 * charge + .82 * launch) * (1 - back); if (j !== active) ext *= .3; const base = { x: -215 + 24 * cos$1(m.t * 1.7 + j), y: q * 128 + 36 * sin$1(m.t * 1.42 + j) }, end = { x: base.x + (lock.x + 14 - base.x) * ext, y: base.y + (lock.y - base.y) * ext }; if (f.grip?.arm === j) { end.x = me.x + 10; end.y = me.y; }
        const wrist = { x: end.x + 84, y: end.y }; let was = root, seal; for (let n = 1; n <= 6; n++) { const w = n / 6, bow = sin$1(PI$2 * w), to = { x: (1 - w) * root.x + w * wrist.x, y: root.y + (wrist.y - root.y) * w + bow * (q * (74 - 58 * ext) + 22 * cos$1(m.t * 2 + w * 4 + j)) }; b.link(n % 2 ? 'upper' : 'forearm', was, to); was = to; if (n === 3) seal = to; } b.link('weapon', wrist, end); b.put('joint', seal);
        if (!(m.rest > 0) && b.node('seal' + j, seal, 30, d.seal, { look: 'gold' })) { m.arms[j] = 0; if (f.grip?.arm === j) f.grip = null; if (!m.arms[1 - j]) { m.open = d.open; m.spent = false; m.lid = 0; exposed(g, f); } }
        if (j === active && u > 1.95 && u < 2.9 && !f.grip && m.held !== turn && hypot$1(end.x - me.x, end.y - me.y) < 40 && g.player.inv <= .3) { m.held = turn; f.grip = { arm: j, t: 0, free: 0 }; emit(g, 'warn'); }
      }
      hold(g, f, b, o); core(g, f, m, b, o, 36, () => { m.arms = [1, 1]; }); if (b.every('sun', m.open > 0 ? 1.7 : 2.2)) b.burst(o, 12, 104, 'ember', 3);
    },
    // Her workers bring her food from both ends of the arena. Each one that arrives mends her; each one that falls starves her.
    vespa(g, f, m, b) {
      const { P, d } = b, Z = .78, s = P.thorax.k * .82, a = room$1(f); m.bees ??= []; m.t = (m.t || 0) + b.dt; f.band = null; m.wait = (m.wait ?? 6) - b.dt * b.fury;
      if (m.dash == null) { stalk(g, f, b, 90 * sin$1(f.t * 1.1), 190); if (m.wait <= 0) { m.dash = 0; emit(g, 'warn'); } } else { m.dash += b.dt * b.fury; if (m.dash < .85) { f.y += clamp(g.player.y - f.y, -90 * b.dt, 90 * b.dt); if (sign(g.player.x - f.x) !== f.dir) f.dir *= -1; f.band = { dir: f.dir, u: min$1(1, m.dash / .85), y: f.y }; } else { if (!m.roar) { m.roar = true; emit(g, 'lash'); } f.x += f.dir * 600 * b.dt; if (m.dash > 1.65 || f.x < a.x0 + 150 || f.x > a.x1 - 150) { m.dash = null; m.roar = false; m.wait = 6.2; f.x = clamp(f.x, a.x0 + 150, a.x1 - 150); } } }
      const rush = m.dash > .85, tilt = .09 * sin$1(f.t * 2.6), at = q => b.spot('thorax', { x: 0, y: 0 }, s, tilt, P.thorax[q]), hinge = at('wingHinge'), waist = at('waist'), neck = at('neck'); neck.x -= 12;
      b.put('wing', hinge, 188 * Z, -0.48 + .38 * sin$1(f.t * 19), .7); b.put('abdomen', waist, 0, (rush ? -0.1 : .32) + .1 * sin$1(f.t * 2)); b.raw('thorax', { x: 0, y: 0 }, s, tilt); b.put('wing', hinge, 0, .12 + .38 * sin$1(f.t * 19 + .65)); const { tip } = b.maw(neck, .32, .5 + .5 * sin$1(5 * f.t), .1); b.body({ x: 0, y: 6 }, 52); b.body({ x: 96, y: 36 }, 52); b.body(tip, 34, rush ? d.maul : 0);
      if (b.every('hive', d.every) && m.bees.length < 7) { const q = m.bees.length % 2 ? 1 : -1, x = g.player.x + (g.rng() < .5 ? -1 : 1) * (g.view.w + 30); m.bees.push({ id: 'bee' + (m.n = (m.n || 0) + 1), x: clamp(x, a.x0 + 20, a.x1 - 20), y: clamp(f.y + q * (110 + g.rng() * 150), a.y0 + 40, a.y1 - 40), s: g.rng() * 6 }); }
      for (const o of m.bees) { const k = atan2(f.y - o.y, f.x - o.x); o.x += cos$1(k) * 92 * b.fury * b.dt; o.y += (sin$1(k) * 92 + 46 * cos$1(f.t * 2.4 + o.s)) * b.dt; f.shapes.push({ key: 'bee', x: o.x, y: o.y, k: .2, a: 0, alpha: 1, free: true, face: cos$1(k) > 0 ? 1 : -1 });
        if (b.node(o.id, o, 27, d.bee, { world: true, look: 'amber' })) { o.gone = true; f.hp -= f.maxHp * d.share; f.flash = .15; } else if (hypot$1(f.x - o.x, f.y - o.y) < 56) { o.gone = true; b.drop(o.id); heal$1(f, d.share); emit(g, 'fed', { x: f.x, y: f.y }); b.burst({ x: 0, y: 0 }, 10, 110, 'ember', 3); } }
      m.bees = m.bees.filter(o => !o.gone); if (m.dash == null && b.every('fire', 1.5)) b.fire(tip, 2 + f.phase, .3, 136);
    },
    // A fish of the deep. In its first phase its lure opens and everything is dragged into its mouth, shots too.
    // From the second on it lets jellyfish out. The dead ones stay afloat, and when none is left alive it opens its mouth and swallows them to mend. The ship goes with them, whatever it does, and that costs it nothing: the fight goes on inside, since nothing hurts it from outside. Only when its stomach has thrown the ship out is it knocked out, with its light in the open; when it wakes up, all of it again.
    fosa(g, f, m, b) {
      const { P, d } = b, s = P.skull.k, late = f.phase > 1, was = m.choke || 0, out = (m.choke = max$1(0, was - b.dt)) > 0, full = (m.full = max$1(0, (m.full || 0) - b.dt)) > 0, p = g.player, a0 = room$1(f); m.t = out ? 0 : (m.t ?? 0) + b.dt * b.fury; const u = m.t % d.cycle; m.gasp = max$1(0, (m.gasp || 0) - b.dt);
      if (!out && !late && u < .5) m.spent = false; if (out) { f.y = clamp(f.y + (14 + 26 * sin$1(f.t * 1.4)) * b.dt, a0.y0 + 120, a0.y1 - 120); f.x += 5 * sin$1(f.t * 23) * b.dt * 6; } else stalk(g, f, b, 0, 215);
      const feast = late && !out && m.s === 'feast', want = out ? .5 + .05 * sin$1(f.t * 3) : feast ? 1 : m.gasp > 0 ? .5 : 0; m.z = (m.z || 0) + clamp(want - (m.z || 0), -2.4 * b.dt, 2.4 * b.dt); const z = late || out ? m.z : m.z = ease$1((u - .92) / .7) * (1 - ease$1((u - 3.96) / .68)) * (full ? 0 : 1); m.lid = clamp((m.lid || 0) + (out ? 3 : -3) * b.dt, 0, 1); const lid = late || out ? m.lid : z, tilt = (m.sag = (m.sag || 0) + ((out ? .2 : 0) - (m.sag || 0)) * min$1(1, b.dt * 4)); f.out = out;
      b.put('tail', { x: 118, y: 0 }, 0, .1 * sin$1(f.t * 2) * (out ? .4 : 1) - tilt); const { tip, a } = b.maw({ x: 48, y: 0 }, s, z, -tilt), o = b.spot('skull', { x: 48, y: 0 }, s, a, P.skull.bulb), eye = b.spot('skull', { x: 48, y: 0 }, s, a, P.skull.eye); for (const q of [-1, 1]) b.put(q > 0 ? 'shellR' : 'shellL', { x: o.x + q * (24 * sin$1(lid * 1.14) - .4), y: o.y - 24 * (1 - cos$1(lid * 1.14)) }, 0, -q * lid * 1.14); b.body({ x: 20, y: 0 }, 72); b.body({ x: 110, y: 0 }, 56);
      const mouth = { x: -62, y: 26 }, w = b.out(mouth), k = out || !late && full || late && !feast ? 0 : clamp((z - .5) / .4, 0, 1), dx = w.x - p.x, dy = w.y - p.y, D = hypot$1(dx, dy) || 1; f.sink = { ...w, k }; f.lure = { ...b.out(o), z: lid }; f.eye = b.out(eye);
      // Its jellyfish. The ones that get lost far away come out again.
      f.dead ??= []; for (const q of f.dead) { q.t += b.dt; q.vx *= 1 - b.dt; q.vy *= 1 - b.dt; q.x = clamp(q.x + q.vx * b.dt, a0.x0 + 30, a0.x1 - 30); q.y = clamp(q.y + (q.vy + 5 * sin$1(q.t * 1.3 + q.seed)) * b.dt, a0.y0 + 30, a0.y1 - 30); }
      if (late && !out) {
        f.call = 7; if (m.s !== 'brood' && m.s !== 'feast') { m.s = 'brood'; m.left = d.brood.n[f.phase - 1]; m.next = d.brood.first; m.brood = []; }
        for (const o of m.brood) if (o.gone) { if (abs$1(o.x - p.x) > g.view.w * 1.7 || abs$1(o.y - p.y) > g.view.h * 1.7) m.left++; else f.dead.push({ x: o.x, y: o.y, vx: (o.x - p.x) * .15, vy: (o.y - p.y) * .15, t: 0, seed: o.id, dir: o.dir }); } m.brood = m.brood.filter(o => !o.gone);
        if (m.s === 'brood') { if (m.left > 0 && (m.next -= b.dt) <= 0) { m.left--; m.next = d.brood.every; m.gasp = .35; m.brood.push(spawn(g, 'krill', w.x + f.dir * 10, w.y + (g.rng() - .5) * 30, { plain: true, called: f.id, wait: 1.6 })); emit(g, 'burst', { x: w.x, y: w.y, r: 14, look: 'violet' }); } if (!m.left && !m.brood.length) { m.s = 'feast'; m.at = 0; } }
        else { m.at += b.dt; for (const q of f.dead) if (z > .6) { const e = hypot$1(w.x - q.x, w.y - q.y) || 1, v = 90 + m.at * 150; q.vx += ((w.x - q.x) / e * v - q.vx) * min$1(1, b.dt * 3); q.vy += ((w.y - q.y) / e * v - q.vy) * min$1(1, b.dt * 3); if (e < 34 || m.at > d.feast + 2) { q.gone = true; const had = f.hp; heal$1(f, d.heal); m.fed = (m.fed || 0) + (f.hp - had) / f.maxHp; emit(g, 'fed', { x: w.x, y: w.y }); } } f.dead = f.dead.filter(q => !q.gone); }
      }
      if (k > 0) { const v = d.pull * k * (1 + .3 * Math.exp(-D / 150)), spin = .2; f.drag = [(dx - dy * spin) / D * v, (dy + dx * spin) / D * v]; for (const q of g.bullets) { const e = hypot$1(w.x - q.x, w.y - q.y) || 1; q.vx += (w.x - q.x) / e * 60 * k * b.dt; q.vy += (w.y - q.y) / e * 60 * k * b.dt; } if (feast) devour(g, f, w, m.at, b.dt); else if (D < 52) swallow(g, f); } else f.drag = null;
      if (k > .3 && !m.told) { m.told = true; emit(g, 'gravity'); } if (k <= 0) m.told = false; const open = lid > .6 && !m.spent && (out || !late); if (open) { if (b.node('lure', o, 26, d.share, { feeds: true, look: 'amber' })) { m.spent = true; m.choke = min$1(m.choke, .9); } } else b.drop('lure'); if (z < .3 && !out && b.every('fire', 1)) b.fire(tip, 3 + f.phase, .28, 118, 'veil', 5);
    },
    // A shipyard at war: it makes arms and lengthens them, link by link, until they reach the ship. Each one is cut from its claw backwards; once it is gone, the place it grew from lies open.
    almirante(g, f, m, b) {
      const { P, d } = b, s = P.body.k, loc = q => b.spot('body', { x: 0, y: 0 }, s, 0, q), o = loc(P.body.socket), Y = d.yard; stalk(g, f, b, 30, 250); m.t = (m.t ?? 0) + b.dt * b.fury; m.arms ??= DECK.map((_, j) => ({ s: j < 2 ? 'grow' : 'shut', n: j < 2 ? 3 : 0, t: 0, wait: 0 }));
      const busy = m.arms.filter(a => a.s !== 'shut').length, slide = clamp((-b.me.x - d.far) * .05, -13, 13);    // A new one, wherever there is room.
      if (busy < Y.arms[(f.phase || 1) - 1] && (m.next = (m.next ?? Y.next) - b.dt * b.fury) <= 0) { const free = m.arms.filter(a => a.s === 'shut' && a.wait <= 0); if (free.length) { m.next = Y.next; Object.assign(free[floor(g.rng() * free.length)], { s: 'grow', n: 1, t: 0, tip: null, born: 0 }); } }
      const arm = j => {
        const D = DECK[j], a = m.arms[j], at = loc(D.at), q0 = { x: at.x + slide * (D.under ? 1 : -0.5), y: at.y }, look = n => D.under && n < a.n * .55 ? { dim: true } : undefined; a.wait = max$1(0, a.wait - b.dt); a.at = q0; b.put('port', q0, 62, 0, 1, D.under ? { dim: true } : undefined); if (a.s !== 'grow') return;
        const k = f.nodes['link' + j]; if (k && k.hp < (a.hp ?? 1e9)) a.stall = .9; a.hp = k?.hp; a.stall = max$1(0, (a.stall || 0) - b.dt); // while it is being hit, it does not grow
        if (!(a.stall > 0) && (a.t += b.dt * b.fury) > Y.link && a.n < Y.most) { a.t = 0; a.n++; a.born = 0; } a.born = min$1(1, (a.born ?? 1) + b.dt / .7);
        // Its claw goes after the ship as far as it can, slowly; the links fold to fit.
        const l = Y.size, long = l * (a.n - 1 + a.born), dx = b.me.x - q0.x, dy = b.me.y - q0.y + (j - 2) * 14 * sin$1(f.t * .9 + j), away = hypot$1(dx, dy) || 1, near = long + 70 > away, want = min$1(long * .985, max$1(60, away - 66)), to = { x: q0.x + dx / away * want, y: q0.y + dy / away * want + 12 * sin$1(f.t * 1.5 + j * 2) }; a.tip ??= { x: q0.x - 40, y: q0.y }; const ex = to.x - a.tip.x, ey = to.y - a.tip.y, e = hypot$1(ex, ey) || 1, v = min$1(e, Y.v * b.fury * b.dt); a.tip.x += ex / e * v; a.tip.y += ey / e * v;
        const cx = a.tip.x - q0.x, cy = a.tip.y - q0.y, D0 = clamp(hypot$1(cx, cy), 20, long), ln = long / a.n, th = bow(a.n, ln, D0) * D.side; let q = q0, w = atan2(cy, cx) + (a.n - 1) * th / 2; for (let n = 0; n < a.n; n++) { const z = polar(q, ln, w); b.link(n % 2 ? 'forearm' : 'upper', q, z, undefined, look(n)); if (n) b.put('joint', q, 46, w, 1, look(n)); q = z; w -= th; }
        const claw = polar(q, 96, atan2(b.me.y - q.y, b.me.x - q.x)); b.link('weapon', q, claw); b.put('joint', q); b.body(claw, 28, d.maul); b.body(q, 20, d.maul); if (near) { if (!a.told) { a.told = true; emit(g, 'warn'); } } else a.told = false;
        if (b.node('link' + j, q, 34, d.link, { look: 'red' })) { const w0 = b.out(q); emit(g, 'boom', { x: w0.x, y: w0.y, r: 14, kind: f.kind }); a.n--; a.t = -0.4; a.born = 1; a.tip = { x: q0.x + (a.tip.x - q0.x) * .8, y: q0.y + (a.tip.y - q0.y) * .8 }; if (a.n < 1) { a.s = 'open'; a.t = 0; exposed(g, f); } }
      };
      m.arms.forEach((a, j) => { if (DECK[j].under) arm(j); }); b.raw('body', { x: 0, y: 0 }, s); b.body({ x: -150, y: 30 }, 82); b.body({ x: 0, y: 40 }, 100); b.body({ x: 140, y: 20 }, 95); b.put('core', o, 0, m.t * .4); b.put('port', o); for (const q of [-1, 1]) b.put(q < 0 ? 'lockL' : 'lockR', o); m.arms.forEach((a, j) => { if (!DECK[j].under) arm(j); });
      // An arm fully cleared: where it was made is open, for a while.
      m.arms.forEach((a, j) => { if (a.s !== 'open') return; a.t += b.dt; b.put('core', a.at, 58, f.t * 2); b.put('port', a.at, 70); const done = b.node('yard' + j, a.at, 36, d.share, { feeds: true, look: 'hot' }); if (done) { a.s = 'shut'; a.wait = Y.rest; const w = b.out(a.at); emit(g, 'boom', { x: w.x, y: w.y, r: 26, kind: f.kind }); b.burst(a.at, 14, 108, 'ember', 4); } else if (a.t > d.open) { b.drop('yard' + j); Object.assign(a, { s: 'grow', n: 1, t: 0, born: 0, tip: null }); } });
      // The guns, one after another; and every so often the whole deck at once, along four marked lines.
      if ((m.side = (m.side ?? 7) - b.dt * b.fury) <= 0) { m.side = 7.5; const y = g.player.y; for (const q of [-84, -28, 28, 84]) g.lashes.push({ y: y + q, h: 9, t: 0, warn: 1.1, life: 1.6, x: f.x + f.dir * 200, dir: f.dir, look: 'gold' }); emit(g, 'warn'); } if (b.every('gun', .7)) { const q = loc(P.body.muzzles[m.n = ((m.n ?? 0) + 1) % 4]); m.n === 3 ? b.fire(q, 3, .19, 128, 'ember', 5) : b.fire(q, 1, 0, 150, 'ember', 5); }
      if (b.me.y > 125 && abs$1(b.me.x) < 230 && b.every('keel', .9)) b.fire({ x: b.me.x, y: 118 }, 3, .34, 112, 'ember', 5); // nobody rests under its keel
    },
  };
  // The feast of The Trench. Its breath grows until no engine is enough, nothing hurts the ship on the way, and no wall keeps it out.
  const FEAST = { v: 110, more: 150, sure: 3.2 };
  function devour(g, f, w, at, dt) {
    const p = g.player, dx = w.x - p.x, dy = w.y - p.y, D = hypot$1(dx, dy) || 1, go = min$1(D, (FEAST.v + FEAST.more * at + hypot$1(p.vx, p.vy) * min$1(1, at)) * dt), x = dx / D * go, y = dy / D * go; p.inv = max$1(p.inv, .25); if (at > FEAST.sure) { p.x += x; p.y += y; } else slide(g.world, p, x, y, 15, 7); if (!f.dead.length && hypot$1(w.x - p.x, w.y - p.y) < 52) swallow(g, f, true); // the last one in
  }
  // The skull and the jaw of a serpent that turns every way: upside down when it goes to the right, so that its brow is always up.
  function jawOf(f, z) { const M = data.RIG[f.kind].mouth, P = data.RIG[f.kind].pieces, s = P.skull.k * .92, right = f.dir > 0, a0 = right ? f.m.a : f.m.a - PI$2, turn = M.closed.map((v, i) => v + z * (M.open[i] - v)), o = i => ({ x: f.x, y: f.y, k: s * M.scale[i], a: a0 + (right ? -turn[i] : turn[i]), alpha: 1, free: true, face: right ? 1 : -1 }); return [o(0), o(1)]; }
  // The core behind two locks: it opens when both arms are gone, gives so much and shuts again with new arms.
  function core(g, f, m, b, o, r, again) {
    m.rest = max$1(0, (m.rest || 0) - b.dt); // the new arms take a while to have their seals
    m.open = max$1(0, (m.open || 0) - b.dt); m.lid = clamp((m.lid || 0) + (m.open > 0 ? b.dt : -b.dt) / .5, 0, 1); b.put('core', o, 0, f.t * .6); b.put('port', o); for (const q of [-1, 1]) b.put(q < 0 ? 'lockL' : 'lockR', { x: o.x + q * m.lid * r * 1.5, y: o.y }, 0, 0);
    if (m.open > 0 && m.lid > .8) { if (b.node('core', o, r + 6, b.d.share, { feeds: true, look: 'hot' })) m.open = 0; } if (m.open <= 0 && m.arms.every(v => !v)) { b.drop('core'); m.rest = 2.6; again(); b.burst(o, 20, 112, 'ember', 5); }
  }
  // Caught by a claw: it drags the ship to its body. Steering the other way frees it; if not, it crushes.
  function hold(g, f, b, o) {
    const h = f.grip; if (!h) return; const p = g.player, to = b.out(o), dx = p.x - to.x, dy = p.y - to.y, D = hypot$1(dx, dy) || 1, [ix, iy] = g.steer || [0, 0]; h.t += b.dt; f.drag = [-dx / D * 118, -dy / D * 118]; if ((ix * dx + iy * dy) / D > .4) h.free += b.dt; if (h.free > .6) { f.grip = f.drag = null; emit(g, 'freed', { x: p.x, y: p.y }); } else if (h.t > 1.7) { f.grip = f.drag = null; b.bite(); }
  }

  // ── One step ───────────────────────────────────────────────────────────────────────────────
  function stepRig(g, f, dt) {
    f.nodes ||= {}; f.m ||= {}; const d = data.MODULAR[f.kind]; phase(g, f); const come = arriving(g, f, dt), whole = f.hp; if (come) { for (const o of f.m.rocks || []) { o.x = f.x; o.y = f.y; } f.m.swap = 0; }
    const b = bench(g, f, come ? 0 : dt); // on its way its pose is put together, but its clocks do not run
    f.drag = null; THINK$2[f.kind](g, f, f.m, b); for (const n of Object.values(f.nodes)) if (!n.gone && come) { n.hp = n.maxHp; n.seen = n.hp; } if (come) f.hp = whole;
    if (f.hp <= f.maxHp * 1e-6) { for (const id of Object.keys(f.nodes)) b.drop(id); f.hp = 0; g.pull = 0; dropCover(g); fell(g, f); return; }
    if (come) return; for (const h of f.hull) if (h.bite && hypot$1(h.x - g.player.x, h.y - g.player.y) < h.r + 6) maul(g, h.bite, f.kind);
    for (const w of f.walls) if (hypot$1(w.x - g.player.x, w.y - g.player.y) < w.r + 4) { hurt(g, data.FOES[f.kind].dmg * data.RISE.blow(g.threat), f.kind); break; }
    if (d.wave && !f.busy && g.spawnWait < 1e6 && (f.call = (f.call ?? 7) - dt) <= 0) { f.call = d.wave.every * (g.foes.some(o => o.called === f.id && !o.gone) ? .6 : 1); call(g, f); }
  }
  // A shot against the body: it goes on only if it flies towards something that can be hit.
  const heads = (f, q) => { const v = hypot$1(q.vx, q.vy) || 1, x = q.vx / v, y = q.vy / v; return q.target?.of === f.id || nodesOf(f).some(n => { if (n.shy) return false; const dx = n.x - q.x, dy = n.y - q.y; return dx * x + dy * y > -n.r && abs$1(dx * y - dy * x) < n.r + (q.r || 0); }); };
  const walled = (f, q) => f.walls?.some(w => (w.x - q.x) ** 2 + (w.y - q.y) ** 2 < (w.r + (q.r || 0)) ** 2);

  // The Precursor Mantis. It stays where it is and turns to face the ship; a beam comes out of each claw, half a turn apart, and they shut on the ship until they are parallel,
  // with little room between them; then the whole of it turns. After that it throws itself at the ship, and against a wall it is left bare. Meanwhile a turret on each wall fires, and the four of them hold its shield up.
  // Designed by the author. Its numbers are in data/bosses.js; its light, in draw/mantis-show.js; its claws, in draw/limbs.js.
  //   `f.head`: where its nose looks. `f.dir` and `f.tilt`: the same for its drawing, that is mirrored so as not to fly on its back. `f.m`: { s, t, open, reach, on }: what it does, since when, how far each beam is from its nose, how far its arms are stretched and how lit the beams are.
  const PI$1 = Math.PI, HALF = PI$1 / 2, { cos, sin, abs, min, max, hypot } = Math, BODY = [-140, -95, -50, 0, 50, 95, 135], ease = u => u * u * (3 - 2 * u);
  const inward = { top: [0, 1], bottom: [0, -1], left: [1, 0], right: [-1, 0] };
  // How far it reaches towards a wall from its middle, as it is turned.
  const span = f => [abs(cos(f.head)) * data.MANTIS.reach + abs(sin(f.head)) * 70, abs(sin(f.head)) * data.MANTIS.reach + abs(cos(f.head)) * 70];
  // Where each beam comes from and where it goes: its claw hangs from an arm, to one side of its nose.
  function beamsOf(f) {
    const m = f.m; if (!m) return []; const c = cos(f.tilt), s = sin(f.tilt), d = f.dir;
    return [-1, 1].map(q => { const x = 76, y = q * (45 + (data.MANTIS.gap / 2 - 45) * m.reach), u = cos(m.open), v = q * sin(m.open); return { x: f.x + c * d * x - s * y, y: f.y + s * d * x + c * y, a: Math.atan2(s * d * u + c * v, c * d * u - s * v), q }; });
  }
  // How far a beam goes: up to the wall of the room.
  function reachOf(f, b) { const a = arena(f.region), c = cos(b.a), s = sin(b.a); return max(0, min(abs(c) < 1e-6 ? 1e9 : ((c > 0 ? a.x1 : a.x0) - b.x) / c, abs(s) < 1e-6 ? 1e9 : ((s > 0 ? a.y1 : a.y0) - b.y) / s)) + 10; }
  // A turret on each wall. Those of the sides are away from the door.
  function turretsOf(g, f) {
    const a = arena(f.region), cx = (a.x0 + a.x1) / 2, cy = MID * TILE, wait = i => ({ wait: 1.6 + i * data.MANTIS.gun.wait / 4 });
    return [['top', cx, a.y0 + 90], ['right', a.x1 - 90, cy + 190], ['bottom', cx, a.y1 - 90], ['left', a.x0 + 90, cy - 190]].map(([wall, x, y], i) => { const [u, v] = inward[wall]; if (v) x = [0, 60, -60, 120, -120, 180, -180].map(q => cx + q).find(q => !(g.world.decor[f.region] || []).some(d => d.side && Math.abs(d.x - q) < 46 && Math.abs(d.y - y) < 130)) ?? cx; let n = 0; while (n < 88 && !solidAt(g.world, x - u * n, y - v * n)) n++; n -= data.MANTIS.seat; return { wall, x: x - u * n, y: y - v * n, ...wait(i) }; });
  }
  function stepTurret(g, f, dt, v, o) { if (o.enter > 0 || (f.wait -= dt) > 0) return; const { gun } = data.MANTIS; f.wait = gun.wait; f.shot = f.t; emit(g, 'battery', { x: f.x, y: f.y }); const [u, w] = inward[f.wall]; for (let i = 0; i < gun.n; i++) bullet(g, f.x + u * 9, f.y + w * 9, aim(g, f) + (i - (gun.n - 1) / 2) * gun.fan, gun.v, 4); }
  function pose(f) { const up = f.dir > 0 ? f.head : f.head - PI$1; f.tilt = Math.atan2(sin(up), cos(up)); f.hull = BODY.map(p => ({ x: f.x + cos(f.head) * p, y: f.y + sin(f.head) * p, r: 34 })); }
  const to = (m, s) => { m.s = s; m.t = 0; };
  // Against a wall: debris falls from the ceiling, the turret of that wall goes with it, and it is left bare.
  function crash$1(g, f, wall) {
    const a = arena(f.region), [u, v] = inward[wall], p = g.player, at = { x: u ? (u > 0 ? a.x0 : a.x1) : f.x + cos(f.head) * data.MANTIS.reach, y: v ? (v > 0 ? a.y0 : a.y1) : f.y + sin(f.head) * data.MANTIS.reach };
    f.x += u * 12; f.y += v * 12; f.weary = data.MANTIS.stun; emit(g, 'impact', { ...at, wall, x0: a.x0, x1: a.x1, y0: a.y0, y1: a.y1 });
    for (const o of g.foes) if (o.of === f.id && o.wall === wall && !o.gone) { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 24, kind: 'plate' }); }
    for (let i = 0; i < data.MANTIS.rocks; i++) { const near = i < 3; g.zones.push({ x: clamp(near ? p.x + (g.rng() - .5) * 260 : a.x0 + 60 + g.rng() * (a.x1 - a.x0 - 120), a.x0 + 30, a.x1 - 30), y: clamp(p.y + (g.rng() - .5) * (near ? 200 : 420), a.y0 + 40, a.y1 - 40), r: 26 + g.rng() * 12, warn: 1.1 + i * .14, t: 0, life: 1.5 + i * .14, look: 'rock', dmg: 18 }); }
  }
  function stepMantis(g, f, dt) {
    const m = f.m ||= { s: 'track', t: 0, open: 0, reach: 0, on: 0 }, a = arena(f.region), p = g.mark || g.player; f.head ??= f.dir > 0 ? 0 : PI$1; phase(g, f);
    if (arriving(g, f, dt)) { f.head = PI$1; pose(f); return; }
    const want = aim(g, f), follow = v => { f.head = turnTo(f.head, want, v * dt); }, [w, h] = [a.x1 - a.x0, a.y1 - a.y0]; m.t += dt;
    if (m.s === 'back') { // it gets loose and leaves room to turn
      const x = clamp(f.x, a.x0 + min(w / 2, 225), a.x1 - min(w / 2, 225)), y = clamp(f.y, a.y0 + min(h / 2, 225), a.y1 - min(h / 2, 225)), k = 1 - Math.exp(-3 * dt); f.x += (x - f.x) * k; f.y += (y - f.y) * k; follow(data.MANTIS.turn * .6); if (m.t > data.MANTIS.back) to(m, 'track');
    } else if (m.s === 'track') { follow(data.MANTIS.turn); if (m.t > data.MANTIS.track) { to(m, 'charge'); emit(g, 'warn'); } }
    else if (m.s === 'charge') { follow(data.MANTIS.turn); const u = min(1, m.t / data.MANTIS.charge); m.open = HALF * ease(u); m.reach = min(1, u * 2.2); if (u >= 1) { to(m, 'close'); emit(g, 'beams'); } }
    else if (m.s === 'close') { follow(data.MANTIS.follow); m.on = min(1, m.t * 5); m.open = HALF * (1 - ease(min(1, m.t / data.MANTIS.close))); if (m.t > data.MANTIS.close) { to(m, 'sweep'); m.open = 0; m.way = wayOut(g, f, p); } }
    else if (m.s === 'sweep') { const v = min(data.MANTIS.most, data.MANTIS.drift / max(150, hypot(p.x - f.x, p.y - f.y))); f.head += m.way * v * min(1, m.t * 2) * dt; if (m.t > data.MANTIS.sweep) { to(m, 'fade'); } }
    else if (m.s === 'fade') { m.on = max(0, 1 - m.t / data.MANTIS.fade); if (m.t > data.MANTIS.fade) { m.on = 0; to(m, 'aim'); } }
    else if (m.s === 'aim') { m.reach = max(0, 1 - m.t * 2); if (m.t < data.MANTIS.aim - data.MANTIS.lock) follow(data.MANTIS.turn * 1.6); else if (!m.set) { m.set = true; emit(g, 'warn'); } if (m.t > data.MANTIS.aim) { m.set = false; to(m, 'dash'); emit(g, 'lash'); } }
    else if (m.s === 'dash') {
      f.rush = .1; const c = cos(f.head), s = sin(f.head), v = data.MANTIS.dash * min(1, .35 + m.t * 4); f.x += c * v * dt; f.y += s * v * dt; const [q, r] = span(f), wall = c > .02 && f.x + q > a.x1 ? 'right' : c < -0.02 && f.x - q < a.x0 ? 'left' : s > .02 && f.y + r > a.y1 ? 'bottom' : s < -0.02 && f.y - r < a.y0 ? 'top' : null;
      if (wall) { f.rush = 0; crash$1(g, f, wall); to(m, 'stun'); }
    } else if (m.s === 'stun' && !(f.weary > 0)) to(m, 'back');
    // It only goes over to its other side when it has nothing lit: a flip swaps its claws.
    if (['back', 'track', 'aim'].includes(m.s) && cos(f.head) * f.dir < -0.15) f.dir *= -1;
    pose(f); if (m.on > .5 && ['close', 'sweep'].includes(m.s)) for (const b of beamsOf(f)) { const c = cos(b.a), s = sin(b.a), dx = g.player.x - b.x, dy = g.player.y - b.y, u = dx * c + dy * s; if (u > 0 && u < reachOf(f, b) && abs(dy * c - dx * s) < data.MANTIS.half + 5) maul(g, data.FIGHT.maul.ray, f.kind); }
  }
  // The side to turn to: the one with more room where the ship would end up.
  function wayOut(g, f, p) { const a = arena(f.region), d = max(150, hypot(p.x - f.x, p.y - f.y)), turn = min(data.MANTIS.most, data.MANTIS.drift / d) * data.MANTIS.sweep, room = q => { const x = f.x + cos(f.head + q * turn) * d, y = f.y + sin(f.head + q * turn) * d; return min(x - a.x0, a.x1 - x, y - a.y0, a.y1 - y); }, l = room(-1), r = room(1); return min(l, r) > 70 ? g.rng() < .5 ? -1 : 1 : l > r ? -1 : 1; }

  // What has to be done to hurt each boss. Every one asks for something different, and none of them is only a long bar of life:
  //   Precursor Mantis: four turrets hold its shield up, one on each wall; and it is bare when it runs into a wall. Goliath: its front is armour; the way to its reactor is its hangar.
  //   Scrap Colossus: it covers itself with plates, and mends with the scrap that reaches it. Kraken: cut its tentacles.
  //   Abyssal Titan: its ribs open and close, and its core is only reached from inside its chest. Quartz: its reflections have to be broken. Sentinel: it goes back in time unless the hourglass falls.
  //   Celestial Engine: its spheres feed it. Heart: the arteries mend it.
  // The life of a phase never runs over into the next one, so however hard the ship hits, each phase is played. Shares and seconds are in data/enemies.js.
  const isPart = f => !!data.FOES[f.kind].part;
  const partsOf = (g, f) => g.foes.filter(o => o.of === f.id && !o.gone);
  const TOP = [1, .66, .33], BOTTOM = [.66, .33, 0], step$1 = f => (f.phase || 1) - 1;
  const floorOf = f => f.maxHp * BOTTOM[step$1(f)];
  const heal = (f, n) => { f.hp = Math.min(f.maxHp * TOP[step$1(f)], f.hp + f.maxHp * n); };
  const put$1 = (g, f, kind, extra) => { const o = spawn(g, kind, f.x, f.y, { plain: true, of: f.id, region: f.region, ...extra }); o.hp = o.maxHp = f.maxHp * data.WEAK.share[kind]; return o; };
  const wheel = (g, f, kind, n, r) => { for (let i = 0; i < n; i++) put$1(g, f, kind, { turn: i / n * 6.2832, orbit: r }); };
  const spots$1 = [[.16, .18], [.84, .82], [.84, .18], [.16, .82], [.5, .1]];
  const place = (g, f, kind, n) => { const a = arena(f.region); for (let i = 0; i < n; i++) { const [u, v] = spots$1[i]; put$1(g, f, kind, { x: a.x0 + 40 + (a.x1 - a.x0 - 80) * u, y: a.y0 + 40 + (a.y1 - a.y0 - 80) * v }); } };
  // What a boss calls when a phase starts. The first one is only to know its shots, except for those whose rule is always there.
  const CALL = {
    kryx: (g, f) => turretsOf(g, f).forEach(o => put$1(g, f, 'pillbox', o)), colossus: (g, f, n) => n > 1 && wheel(g, f, 'plate', 3 + n, 215),
    kraken(g, f, n) { if (n < 2) return; const m = g.mark || g.player, a = arena(f.region); for (let i = 0; i < n + 1; i++) { const q = i / (n + 1) * 6.2832 + .8; put$1(g, f, 'tentacle', { x: clamp(m.x + Math.cos(q) * 230, a.x0 + 30, a.x1 - 30), y: clamp(m.y + Math.sin(q) * 150, a.y0 + 40, a.y1 - 40), wait: 1.4 + i * .5 }); } },
    titan(g, f) { f.shell = data.WEAK.shut; }, quartz(g, f, n) { if (n > 1) { wheel(g, f, 'mirror', n, 0); emit(g, 'jump', { x: f.x, y: f.y }); } }, sentinel(g, f, n) { f.plant = n > 1 ? .5 : 7; },
    engine: (g, f, n) => n < 2 && wheel(g, f, 'sphere', 2 + n, 235), heart: (g, f, n) => place(g, f, 'artery', 1 + n),
  };
  const again$1 = { engine: true, heart: true };
  // The Rift Titan. Its ribs open when it has been shut for a while, or when its breath has worn it out, and it stays still. The core is inside its chest: only there can it be really hurt, and there its ribs shut like a trap.
  const inChest = (f, p) => { const [x, y, w, h] = data.WEAK.chest; return Math.abs(p.x - f.x - f.dir * x) < w && Math.abs(p.y - f.y - y) < h; };
  function ribs(g, f, dt) {
    const wide = f.gape > 0; if (!wide) { f.shell = f.form === 2 ? f.weary > 0 && !f.act ? 0 : 1 : f.shell - dt; if (f.shell <= 0 && !f.act && !(f.enter > 0) && !f.sleeps) { f.gape = data.WEAK.gape; f.mx = f.my = 0; emit(g, 'ribs', { x: f.x, y: f.y }); } }
    else {
      const was = f.gape; f.gape -= dt; if (was > data.WEAK.snap && f.gape <= data.WEAK.snap) emit(g, 'warn'); f.weary = 0;
      if (f.gape <= 0) { f.gape = 0; f.shell = data.WEAK.shut; f.rest = Math.max(f.rest || 0, 1.4); f.shells = (f.shells || 0) + 1; emit(g, 'snap', { x: f.x, y: f.y }); if (inChest(f, g.player) && caught(g, f.kind)) { const p = g.player; p.kx = f.dir * 640; p.ky = 0; p.x = f.x + f.dir * 150; } }
    }
    const to = f.gape > data.WEAK.snap ? 1 : f.gape > 0 ? .72 + .1 * Math.sin(f.t * 60) : 0; f.ribs = (f.ribs || 0) + (to - (f.ribs || 0)) * Math.min(1, dt * (to ? 7 : 26)); f.trial = f.form !== 2 && !(f.gape > 0); f.core = f.gape > 0;
  }
  // After each step of a boss.
  function tend(g, f, dt) {
    const now = f.phase || 1; if (!CALL[f.kind]) return; // Those of the Mantis come back together, a while after the last one has fallen, and not when it changes of phase.
    if (f.kind === 'kryx' && f.tried) { f.tried = now; if (partsOf(g, f).length) f.unarmed = null; else if (g.time - (f.unarmed ??= g.time) >= data.MANTIS.again) { f.unarmed = null; f.tried = 0; } }
    if (f.tried !== now) { f.tried = now; f.open = 0; for (const o of partsOf(g, f)) o.gone = true; CALL[f.kind](g, f, now); f.trial = g.foes.some(o => o.of === f.id && !o.gone); if (f.trial) emit(g, 'trial', { kind: f.kind }); }
    const left = partsOf(g, f).length; f.stun = Math.max(0, (f.stun || 0) - dt); if (f.stun > 0) f.wait = Math.max(f.wait, .3);
    if (f.trial && !left && f.kind !== 'sentinel' && f.kind !== 'titan') { f.trial = false; f.open = data.WEAK.open; f.stun = data.WEAK.stun; emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y }); }
    if (f.kind === 'titan' && !(f.morph > 0)) { ribs(g, f, dt); return; }
    if (f.form === 2 || f.morph > 0) { f.gape = 0; f.trial = false; f.core = f.kind === 'goliath' ? false : f.weary > 0; return; }
    if (again$1[f.kind]) { f.core = !f.trial; if (!f.trial && (f.open -= dt) <= 0) { CALL[f.kind](g, f, now); f.trial = true; } if (f.kind === 'heart' && left) heal(f, data.WEAK.mend * left * dt); }
    if (f.kind === 'colossus' && now > 1 && !f.trial && (f.plant = (f.plant ?? 3) - dt) <= 0) { f.plant = data.WEAK.scrap; const a = arena(f.region); for (const q of [-1, 1]) put$1(g, f, 'scrap', { x: q < 0 ? a.x0 + 30 : a.x1 - 30, y: clamp(f.y + q * 230, a.y0 + 30, a.y1 - 30) }); }
    if (f.kind === 'sentinel') {
      const glass = partsOf(g, f)[0]; if (f.trial && !glass) { f.trial = false; f.stun = f.dazed = data.WEAK.daze; f.plant = data.WEAK.glass; emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y }); } f.dazed = Math.max(0, (f.dazed || 0) - dt);
      if (glass) { glass.left -= dt; if (glass.left <= 0) { glass.gone = true; f.trial = false; f.plant = data.WEAK.glass; f.hp = Math.max(f.hp, Math.min(f.maxHp * TOP[step$1(f)], f.memo + f.maxHp * data.WEAK.rewind)); emit(g, 'rewind', { x: f.x, y: f.y }); } }
      else if ((f.plant -= dt) <= 0) { const m = g.mark || g.player, a = arena(f.region), side = m.x > (a.x0 + a.x1) / 2 ? -1 : 1; put$1(g, f, 'hourglass', { x: clamp(m.x + side * 260, a.x0 + 50, a.x1 - 50), y: clamp(m.y + (g.rng() < .5 ? -1 : 1) * 150, a.y0 + 60, a.y1 - 60), left: data.WEAK.fall }); f.memo = f.hp; f.trial = true; emit(g, 'trial', { kind: f.kind }); }
    }
  }
  // How much of a blow reaches it. Nothing: the shot bounces off.
  function soak(g, f) {
    if (isRig(f)) return 0;
    const now = actSoak(f); if (now != null && !(f.kind === 'titan' && now > 0)) return now; if (f.kind === 'titan') return f.gape > 0 && inChest(f, g.player) ? data.WEAK.inside : f.form === 2 || f.gape > 0 ? data.WEAK.outside : 0;
    if (f.form === 2) return f.kind === 'goliath' ? data.WEAK.bare : data.FIGHT.armoured;
    if (f.kind === 'goliath') return f.stun > 0 ? 1.4 : (g.player.x - f.x) * f.dir > 0 ? data.WEAK.front : data.WEAK.rear;
    if (f.kind === 'sentinel') return f.dazed > 0 ? data.WEAK.back : f.trial ? data.WEAK.front : 1; return f.trial ? 0 : 1;
  }
  const owner = (g, f) => g.foes.find(o => o.id === f.of && !o.gone), circle = (f, o, dt, v) => { f.turn += v * dt; f.x = o.x + Math.cos(f.turn) * f.orbit; f.y = o.y + Math.sin(f.turn) * f.orbit * .72; };
  const part = think => (g, f, dt, v) => { const o = owner(g, f); if (!o) { f.gone = true; return; } think(g, f, dt, v, o); };
  const PARTS$1 = {
    node: part(() => {}), pillbox: part(stepTurret),
    pylon: part((g, f) => { if (f.wait < 0) return; f.wait -= 1 / 60; if (f.wait <= 0) { f.wait = 3; for (const q of [0]) bullet(g, f.x, f.y - 14, aim(g, f) + q, 100, 4, 'veil'); } }),
    plate: part((g, f, dt, v, o) => circle(f, o, dt, 1.1)),
    sphere: part((g, f, dt, v, o) => { circle(f, o, dt, o.phase > 2 ? -0.9 : .7); if ((f.wait -= dt) <= 0) { f.wait = 2.8; bullet(g, f.x, f.y, aim(g, f), 104, 4); } }),
    scrap: part((g, f, dt, v, o) => { const a = Math.atan2(o.y - f.y, o.x - f.x); f.x += Math.cos(a) * v * dt; f.y += Math.sin(a) * v * dt; if (Math.hypot(o.x - f.x, o.y - f.y) < 70) { f.gone = true; heal(o, data.WEAK.gain); emit(g, 'mended', { x: o.x, y: o.y }); } }),
    tentacle: part((g, f, dt) => { const m = g.mark || g.player; f.dir = Math.sign(m.x - f.x) || 1; f.wait -= dt; if (f.dash > 0) { f.dash -= dt; f.x += Math.cos(f.a) * 250 * dt; f.y += Math.sin(f.a) * 250 * dt; } else if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) f.dash = .42; } else if (f.wait <= 0) { f.wait = 3.2; f.mark = .6; f.a = aim(g, f); } }),
    // The reflections stand round the ship with the real one, and turn slowly.
    mirror: part((g, f, dt, v, o) => { const m = g.mark || g.player, a = arena(o.region), k = Math.min(1, dt * 2.6); f.turn += .32 * dt; f.x += (clamp(m.x + Math.cos(f.turn) * 330, a.x0 + 130, a.x1 - 130) - f.x) * k; f.y += (clamp(m.y + Math.sin(f.turn) * 205, a.y0 + 80, a.y1 - 80) - f.y) * k; f.dir = Math.sign(m.x - f.x) || 1; if ((f.wait -= dt) <= 0) { f.wait = 2.4; for (let i = -1; i < 2; i++) bullet(g, f.x + f.dir * 110, f.y, aim(g, f) + i * .2, 104, 4, 'veil'); } }),
    hourglass: part(() => {}), artery: part((g, f, dt) => { if ((f.wait -= dt) <= 0) { f.wait = 3.4; for (let i = 0; i < 6; i++) bullet(g, f.x, f.y, f.t + i * 1.0472, 70, 4, 'veil'); } }),
  };

  // Chapter Eight: whoever answers the crew list, and what each one of them does in the last fight. They say nothing while it lasts, and none of it changes how the boss is fought.
  // `S.crew`: { id: true when they answered, false when they did not }; whoever is not aboard is not in it. The row of faces at the bottom is screens/roll.js.
  // Each one in turn, one every few seconds, and then again from the first. `sour`: whoever gets on with the player this badly does not answer.
  const HELP = { every: 5.2, first: 2.4, sour: -3, lit: 1.6 };
  // Those who quarrelled in chapter six, by the ways taken in the third and in the fifth: when the truth was told they fight together and it lasts twice as long, and when it was covered up the second one is not there.
  const PAIRS = { AA: ['bloomstrider', 'kurogane'], BA: ['joric', 'amaranth'], AB: ['valerius', 'ethereal'], BB: ['joric', 'kaelen'] };
  const pairOf = S => PAIRS[(S.ways[3] || 'A') + (S.ways[5] || 'A')];
  // Those who slept a hundred years, and who would have liked to be told.
  const LATE = ['kryllian', 'pilot', 'rift-spinner', 'bloomstrider', 'valerius', 'joric', 'celestiari'];
  function count(S) {
    const out = {}, here = story$1.ANSWERS.filter(w => S.has(w)); for (const w of here) out[w] = (S.ties[w] || 0) > HELP.sour; if (S.flags.row === 'cover') { const w = pairOf(S)[1]; if (w in out) out[w] = false; }
    if (S.flags.years === 'hidden') { const hurt = here.filter(w => LATE.includes(w)).sort((a, b) => (S.ties[a] || 0) - (S.ties[b] || 0)); if (hurt.length && hurt.every(w => out[w])) out[hurt[0]] = false; } S.crew = out; return out;
  }
  const near$1 = (g, more = 60) => g.foes.filter(f => !f.gone && !data.FOES[f.kind].boss && !f.of && seen(g, f, more)), put = (g, id, o) => { g.places[id] = { t: 0, on: true, look: id, ...o }; };
  // `k` is 2 for the two who do it together.
  const DOES = {
    kryx: (g, k) => mend(g, stats(g).hull * .14 * k),
    kryllian: (g, k) => { g.hope = Math.min(100, g.hope + 40 * k); g.over = Math.max(g.over, 3 * k); },
    pilot: (g, k) => put(g, 'wing', { x: g.player.x - g.view.w * 1.1, y: g.player.y - 70, v: 380, left: 3.4 * k, wait: 0, dmg: 26 }),
    'rift-spinner': (g, k) => { for (const f of near$1(g)) f.slow = Math.max(f.slow || 0, 5 * k); put(g, 'web', { x: g.player.x, y: g.player.y, left: 1.4 }); },
    bloomstrider: (g, k) => put(g, 'bloom', { x: g.player.x, y: g.player.y, left: 9 * k }),
    valerius: g => drop(g, g.player.x + g.player.dir * 60, g.player.y, 'chest'),
    joric: g => { mendShield(g, 99); },
    celestiari: (g, k) => { g.veins = Math.max(g.veins || 0, 14 * k); },
    'lisa-park': (g, k) => { for (let i = 0; i < 3 * k; i++) drop(g, g.player.x + (g.rng() - .5) * 220, g.player.y + (g.rng() - .5) * 140, ['credit', 'repair', 'overdrive', 'credit', 'module'][Math.floor(g.rng() * 5)]); },
    amaranth: (g, k) => { g.over = Math.max(g.over, 8 * k); },
    kurogane: (g, k, b) => { const all = partsOf(g, b).slice(0, k); if (!all.length) b.stun = Math.max(b.stun || 0, 1.5 * k); for (const f of all) { f.hp = Math.min(f.hp, 1); strike(g, f, 1e6, 'nova'); } },
    ethereal: g => { g.spare = Math.max(g.spare || 0, .5); },
    kaelen: (g, k) => { g.player.inv = Math.max(g.player.inv, 3.5 * k); },
    solari: (g, k) => { const p = g.player, a = g.lure = { x: p.x - p.dir * 120, y: p.y - 60, vx: 0, vy: 0, lure: true, left: 5 * k }; g.decoy = a; },
    volkov: (g, k) => put(g, 'broadside', { x: g.player.x, y: g.player.y, left: 2.2 * k, wait: 0, dmg: 44 }),
    nyx: (g, k) => { g.draws = Math.max(g.draws || 0, 6 * k); },
    celestia: (g, k, b) => { b.stun = Math.max(b.stun || 0, 3 * k); for (const q of g.bullets) q.gone = true; },
    captain: g => { g.spare = 1; },
  };
  const fire = (g, o, x, y, v) => { const f = closest(g, x, y, 900) || boss(g); if (!f) return; const a = Math.atan2(f.y - y, f.x - x); g.shots.push({ id: 'cannon', kind: 'pulse', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 4, dmg: o.dmg * (1 + g.level * .085), pierce: 1, gold: true }); };
  function stepHelp(g, S, dt) {
    const b = boss(g), p = g.player, P = g.places, H = g.help ||= { t: HELP.every - HELP.first, i: 0, who: null, lit: 0 }; H.lit = Math.max(0, H.lit - dt); if (!H.lit) H.who = null;
    if (b && (H.t += dt) >= HELP.every) {
      H.t = 0; const all = story$1.ANSWERS.filter(w => S.crew?.[w]); if (all.length) { const w = all[H.i++ % all.length], pair = S.flags.row === 'truth' ? pairOf(S) : [], both = pair.includes(w) && pair.every(q => S.crew[q]); DOES[w](g, both ? 2 : 1, b); H.who = both ? pair : [w]; H.lit = HELP.lit; emit(g, 'help', { x: p.x, y: p.y, who: w }); }
    }
    // What takes a while.
    const w = P.wing; if (w) { w.x += w.v * dt; w.y += (p.y - 70 - w.y) * dt; if ((w.left -= dt) <= 0 || w.x > p.x + g.view.w * 1.3 && (w.x = p.x - g.view.w * 1.1, w.left < 1)) delete P.wing; else if ((w.wait -= dt) <= 0) { w.wait = .13; fire(g, w, w.x + 26, w.y, 460); } }
    const v = P.broadside; if (v) { v.x = p.x; v.y = p.y; if ((v.left -= dt) <= 0) delete P.broadside; else if ((v.wait -= dt) <= 0) { v.wait = .2; for (const y of [-34, 34]) fire(g, v, p.x - p.dir * 26, p.y + y, 420); } }
    const h = P.bloom; if (h) { if ((h.left -= dt) <= 0) delete P.bloom; else if (Math.hypot(h.x - p.x, h.y - p.y) < 110) mend(g, stats(g).hull * .03 * dt); }
    const q = P.web; if (q && (q.left -= dt) <= 0) delete P.web; if (g.veins) g.veins = Math.max(0, g.veins - dt);
    if (g.lure) { g.lure.left -= dt; g.lure.x += Math.sin(g.time * 3) * 40 * dt; if (g.lure.left <= 0) { if (g.decoy === g.lure) g.decoy = null; g.lure = null; } }
    if (g.draws) { g.draws = Math.max(0, g.draws - dt); for (const o of g.shards) o.pulled = true; for (const o of g.items) if (!o.still) { const d = Math.hypot(p.x - o.x, p.y - o.y) || 1; o.x += (p.x - o.x) / d * 260 * dt; o.y += (p.y - o.y) / d * 260 * dt; } }
  }
  // When it is over nothing of it is left.
  function rest(g) { for (const id of ['wing', 'broadside', 'bloom', 'web']) delete g.places[id]; if (g.lure && g.decoy === g.lure) g.decoy = null; g.lure = g.help = null; g.veins = g.draws = g.spare = 0; }

  // The three endings, after the last door. Home: the corridor, and then the dock. The Captain's Order: a small room with a lever. One Box: half of it in each room, and a field a hundred and three years later.
  // `S.done` says which one has been reached: what comes after it is in screens/after.js.
  const back$1 = () => [{ chat: true, lines: [] }], still = more => ({ min: 14 * 60 + 26, back: back$1, peace: true, enter(g, S, spot) { S.cap = S.min; more.enter?.(g, S, spot); }, step: more.step });
  const fade = (g, dt, to, pace = .5) => { g.dark = (g.dark || 0) + Math.max(-pace * dt, Math.min(pace * dt, to - (g.dark || 0))); if (to > .02 && g.dark < .02) g.dark = .02; };
  // Where it ends. The run is over, and nobody has lost.
  const over = (g, S, which) => { S.done = which; g.state = 'told'; S.next = 'end'; emit(g, 'told', { done: which }); return false; }, end$1 = which => ({ id: 'over', mute: true, wait: 1.6, run: (g, S) => S.wait <= 0 && over(g, S, which) });
  const on = (zone, to) => ({ id: 'doors', mute: true, run: doors(() => [[to, 0, { chap: 8, zone, bare: true }]]) });

  // ── Home ──
  const corridor = () => [
    { id: 'open', wait: 1.4, mute: true, say: () => story$1.ENDS.open },
    { id: 'byeone', wait: 2.4, mute: true, at: [68, 80], look: 'years', reach: 240, goal: () => lang.tr('Go with them'), say: () => story$1.ENDS.byeone },
    { id: 'byetwo', wait: 2.4, mute: true, say: () => story$1.ENDS.byetwo },
    { id: 'forty', wait: 2.4, mute: true, at: [77, 72], look: 'neighbour', reach: 260, goal: () => lang.tr('Go to the window'), say: () => story$1.ENDS.forty },
    { id: 'burning', wait: 2.6, mute: true, then: (g, S) => { S.min = S.cap = 14 * 60 + 28; }, say: () => story$1.ENDS.burning },
    on('D', data.STAGE.threshold),
  ];
  const dock$1 = () => [
    { id: 'dock', wait: 1.6, mute: true, at: [34, 84], room: [96, 62], look: 'lanterns', floor: true, reach: 300, goal: () => lang.tr('Go to the lights'), say: () => story$1.ENDS.dock },
    { id: 'captain', wait: 1.6, mute: true, say: () => story$1.ENDS.captain },
    { id: 'supper', wait: 1.6, mute: true, at: [70, 84], room: [96, 62], look: 'candle', piece: 'p01_2', reach: 280, goal: () => lang.tr('Go to the candle'), say: () => [story$1.ENDS.supper, story$1.ENDS.missing] },
    end$1('home'),
  ];
  const home$1 = {
    H: way(corridor, still({ step(g, S, dt) { if (S.at === 'burning' && S.wait <= 1.2 && !S.burnt) { S.burnt = true; emit(g, 'warn'); } if ((S.murmur = (S.murmur ?? 1) - dt) <= 0 && !['burning', 'doors'].includes(S.at)) { S.murmur = 7.4; emit(g, 'crowd', { k: .7 }); } fade(g, dt, S.at === 'doors' ? .5 : 0); } })),
    D: way(dock$1, still({ enter(g, S) { S.min = S.cap = 14 * 60 + 28; }, step(g, S, dt) { fade(g, dt, S.at === 'supper' || S.at === 'over' ? .2 : .42); } })),
  };

  // ── The Captain's Order ──
  // The lever takes two of them, and it takes a while. Whoever moves away has to start again.
  const LEVER = { reach: 90, time: 5 };
  const lever = () => lang.tr('Stay beside the lever until it gives');
  function pull(g, S, dt) { const o = g.places.lever; if (S.part === 2) return true; g.goal = lever(); count$3(g, lang.tr('The lever'), (1 - o.charge) * LEVER.time, o.near); g.aim = { x: o.x, y: o.y, kind: 'story' }; o.asks = true; o.near = away$1(g, o) < LEVER.reach; const was = o.charge; o.charge = o.near ? Math.min(1, o.charge + dt / LEVER.time) : Math.max(0, o.charge - dt / LEVER.time); if (o.charge && Math.floor(was * 5) !== Math.floor(o.charge * 5)) emit(g, 'thud'); if (o.charge < 1) return false; o.asks = o.near = false; o.done = true; S.part = 2; emit(g, 'blackout'); return true; }
  const room = () => [
    { id: 'lever', wait: 1.4, mute: true, at: [74, 90], look: 'lever', floor: true, reach: 260, goal: () => lang.tr('Go to the lamp'), say: () => story$1.ENDS.lever },
    { id: 'print', wait: 1.6, mute: true, say: () => story$1.ENDS.print },
    { id: 'people', wait: 1.6, mute: true, say: () => story$1.ENDS.people },
    { id: 'pen', wait: 1.6, mute: true, say: () => story$1.ENDS.pen },
    { id: 'pull', mute: true, run: Object.assign(pull, { goal: lever }) },
    { id: 'goodnight', wait: 1.8, mute: true, then: (g, S) => { S.min = S.cap = 14 * 60 + 27; }, say: () => story$1.ENDS.goodnight },
    { id: 'passing', wait: 5.4, mute: true, say: () => story$1.ENDS.passing },
    { id: 'relief', wait: 5, mute: true, say: () => [story$1.ENDS.relief, story$1.ENDS.asleep] },
    end$1('order'),
  ];
  const DIM = { goodnight: .3, passing: .5, relief: .5, over: .92 };
  const order = {
    O: way(room, still({ step(g, S, dt) {
      fade(g, dt, DIM[S.at] || 0, .22); const P = g.places, p = g.player; if (S.at === 'goodnight' && S.wait > 0 && (S.murmur = (S.murmur || 0) - dt) <= 0) { S.murmur = 9; emit(g, 'crowd', { k: .5 }); }
      // It goes by outside, stands still to listen, and goes on.
      if (S.at === 'passing' || P.shadow) { const o = P.shadow ||= { u: 0, look: 'shadow', t: 0, x: p.x, y: p.y }; if (!o.told) { o.told = true; emit(g, 'beastby'); } const halt = S.at === 'passing' && o.u > .46; o.pace = (o.pace ?? 1) + ((halt ? 0 : 1) - (o.pace ?? 1)) * Math.min(1, dt * 2); o.u += o.pace * dt / 10; o.x = p.x; o.y = p.y; if (o.u > 1.1) delete P.shadow; }
    } })),
  };

  // ── One Box ──
  const halves = () => [
    { id: 'split', wait: 1.4, mute: true, say: () => story$1.ENDS.split },
    { id: 'halves', wait: 3, mute: true, at: [64, 80], look: 'seam', reach: 260, goal: () => lang.tr('Go to the end of the region'), say: () => story$1.ENDS.halves },
    on('Y', data.STAGE.garden),
  ];
  const meadow = () => [
    { id: 'field', wait: 1.8, mute: true, say: () => story$1.ENDS.field },
    { id: 'cushion', wait: 1, mute: true, at: [62, 96], room: [96, 62], look: 'rusted', floor: true, reach: 230, goal: () => lang.tr('Go and look'), say: () => story$1.ENDS.cushion },
    end$1('box'),
  ];
  const box$1 = {
    X: way(halves, still({ step(g, S, dt) { fade(g, dt, S.at === 'doors' ? .6 : S.at === 'halves' ? .25 : 0); if (S.at === 'doors') S.min = S.cap = 14 * 60 + 27; } })),
    // Whoever wakes up there is the one who stayed. The red ship went where the player did.
    Y: way(meadow, still({ enter(g, S) { S.min = S.cap = 14 * 60 + 27; S.hull = S.flags.mine ? null : 'human'; } })),
  };

  // Chapter Eight, 14:26. One region, the last one, and behind it two doors without a sign. Which ending it is depends on the door and on how the two of them get on: the endings are in tale-ends.js.
  const close = S => (S.ties[story$1.other(S.me)] || 0) >= 0, quieter = () => lang.tr('Look for somewhere quieter');
  const maw = () => [
    { id: 'minute', wait: 1, calm: true, mute: true, say: () => story$1.EIGHT.minute },
    { id: 'dated', wait: 5, at: [62, 122], room: [96, 62], look: 'babble', calm: true, goal: () => lang.tr('Follow the voices'), say: () => story$1.EIGHT.dated, step: 1 },
    { id: 'callback', wait: 5, calm: true, mute: true, say: () => story$1.EIGHT.callback },
    { id: 'together', when: close, wait: 6, at: [66, 40], look: 'lull', calm: true, goal: quieter, say: () => story$1.EIGHT.together, step: 2 },
    { id: 'apart', when: S => !close(S), wait: 6, at: [66, 40], look: 'lull', calm: true, goal: quieter, say: () => story$1.EIGHT.apart, step: 2 },
    { id: 'nextdoor', wait: 5, calm: true, mute: true, say: () => story$1.EIGHT.nextdoor },
    { id: 'roll', wait: 6, at: [124, 60], room: [96, 62], look: 'babble', calm: true, goal: () => lang.tr('Follow the voices'), say: S => { count(S); return [story$1.EIGHT.roll, story$1.EIGHT.airlock]; }, step: 3 },
    { id: 'bridge', calm: true, mute: true, run: hall(() => story$1.EIGHT.record) },
    { id: 'boss', run: fight, then: rest },
    // It does not burst: it stops.
    { id: 'still', calm: true, mute: true, wait: 2.6, say: () => [story$1.EIGHT.still, story$1.EIGHT.color] },
    { id: 'waiting', calm: true, mute: true, wait: 3, say: S => { S.flags.followed = S.flags.lamp === 'left' || S.flags.beam === 'on'; return [story$1.EIGHT.waiting, story$1.EIGHT.last]; } },
    { id: 'doors', calm: true, mute: true, run: Object.assign(choose$1, { goal: onward }) },
  ];
  // One of them sounds, and the other one does not. Neither has a sign.
  const CHOOSE = { apart: 7, every: 7.4 };
  const zoneOf = (S, sound) => close(S) ? sound ? 'H' : 'O' : 'X';
  function choose$1(g, S, dt) {
    g.goal = lang.tr('Choose a portal'); if (!g.portals.length) { for (const [door, y] of [['sound', -7], ['silent', CHOOSE.apart]]) doorway(g, data.STAGE.hour, y, { chap: 8, zone: zoneOf(S, door === 'sound'), door, bare: true }); emit(g, 'open'); }
    if ((S.murmur = (S.murmur || 0) - dt) <= 0) { S.murmur = CHOOSE.every; const o = g.portals.find(q => q.door === 'sound'), k = Math.max(.12, Math.min(1, 1.15 - away$1(g, o) / 760)); emit(g, 'crowd', { k }); } return false;
  }
  // The network, heard now and then along the way: a few words of somebody, to somebody.
  const WAY = ['minute', 'dated', 'callback', 'together', 'apart', 'nextdoor', 'roll'], CHAT$1 = { first: 12, every: 23 };
  function heard$1(g, S, dt) {
    if (!WAY.includes(S.at)) return; S.voices = (S.voices ?? CHAT$1.first) - dt; if (S.voices > 0 || !idle(g) || S.said || boss(g)) return; S.voices = CHAT$1.every; const n = S.turn = (S.turn || 0) % 6 + 1; emit(g, 'crowd', { k: .45 }); say(g, story$1.EIGHT['murmur' + n]);
  }
  const back = S => [...backs(story$1.EIGHT, S), story$1.EIGHT.backkai, story$1.EIGHT.backany];
  const eight = {
    A: way(maw, { boss: 'heart', min: 14 * 60 + 26, back, enter(g, S) { S.cap = S.min; g.help = null; g.spare = 0; }, step(g, S, dt) {
      const b = boss(g); if (b) b.hushes = true; if (S.at === 'boss') stepHelp(g, S, dt); heard$1(g, S, dt);
      // The call that has been made goes on ringing, very low, under everything else.
      if (S.flags.callback === true && S.at !== 'callback' && !['still', 'waiting'].includes(S.at) && (S.tone = (S.tone ?? 0) - dt) <= 0) { S.tone = 6; emit(g, 'dial'); }
    } }),
    H: home$1.H, D: home$1.D, O: order.O, X: box$1.X, Y: box$1.Y,
  };

  // The chapters of the story, one after another: who plays each one, and what is left behind when it has been played.
  // A chapter with two regions has two ways, A and B, and `S.ways` says which. 4.5 is Hydros Prime, between the fourth and the fifth.
  // The list is made when it is asked for, because the chapters and the story know each other.
  const book = () => ({ 1: one$1, 2: two, 3: three, 4: four, 4.5: hydros, 5: five, 6: six, 7: seven, 8: eight });
  const last = () => Math.max(...Object.keys(book()));
  // A chapter that goes on in another region has more lists, with a name of their own: `S.zone`.
  const chapter = S => { const c = book()[S.chapter]; return c.step ? c : c[S.zone] || c[S.ways[S.chapter]] || c.A; };
  // `path`: the regions of a chapter. `done`: how it is left if nothing goes undone, for whoever starts further on. `A`: which of the two ways.
  const PAST = {
    1: { path: () => ['threshold', 'hour'], done: S => { Object.assign(S.flags, { box: S.me, hask: true, dock: 'shuttle', named: true }); S.board('synthetic'); } },
    2: { path: A => [A ? 'belt' : 'graveyard'], done: (S, A) => { Object.assign(S.flags, { lamp: 'left', deal: 'truth', echo: false }); for (const w of A ? ['kryx', 'kryllian', 'pilot'] : ['kryx', 'pilot', 'rift-spinner']) S.board(w); } },
    3: { path: A => [A ? 'hive' : 'hollow'], done: (S, A) => { Object.assign(S.flags, A ? { hive: 'left' } : { crystal: 'left' }, { years: 'told', line3: false, away: 'kryx' }); for (const w of A ? ['bloomstrider', 'valerius'] : ['joric', 'celestiari']) S.board(w); } },
    4: { path: () => ['storm'], done: S => { Object.assign(S.flags, { day: 2, petition: 'went', receipt: S.ways[2] === 'B' ? 'ivo' : 'hask', cousin: 'left', price: 'told', unsaid: 'left', line4: false, away: '' }); S.board('lisa-park'); S.rel('lisa-park', 3); } },
    4.5: { path: () => ['slipstream:11'], done: S => { Object.assign(S.flags, { beacon: 'picked' }); S.meet('contact'); S.rel('contact', 2); } },
    5: { path: A => [A ? 'datavault' : 'garden'], done: (S, A) => { Object.assign(S.flags, A ? { signature: 'shared', index: 'burned' } : { promise: 'no' }, { whoami: 'no', line5: false }); for (const w of A ? ['amaranth', 'kurogane'] : ['kaelen', 'ethereal']) S.board(w); S.rel('contact', 2); } },
    6: { path: A => [A ? 'temple' : 'reef', 'slipstream:08'], done: (S, A) => { Object.assign(S.flags, A ? { varga: 'paid', beam: 'on' } : { capsule: 'shut' }, { row: 'truth', line6: false }); for (const w of [...A ? ['solari', 'volkov'] : [], 'celestia']) S.board(w); S.rel('contact', A ? 0 : 3); } },
    7: { path: () => ['eater', 'slipstream:12', 'slipstream:03', 'hour'], done: S => { Object.assign(S.flags, { signature: S.flags.signature || 'shared', fight: 'yield', pods: 'picked', heart: 'left', line7: false }); S.board('captain'); S.rel(story$1.other(S.me), 3); if (!S.has('rift-spinner')) S.board('rift-spinner'); else S.board('kryllian'); } },
    8: { path: () => ['maw', 'hour'], done: S => { Object.assign(S.flags, { callback: true, door: 'sound' }); } },
  };
  // A chapter of several regions, begun at one of them, for whoever tries the story out (rules/tale-trial.js): the region, what has still to be decided there, and what has just been. `end`: which ending it is.
  const door = (sound, home) => S => { const stays = sound ? story$1.other(S.me) : S.me; Object.assign(S.flags, { door: sound ? 'sound' : 'silent', stays, mine: !sound, followed: S.flags.lamp === 'left' || S.flags.beam === 'on' }); const w = story$1.other(S.me); S.ties[w] = home ? Math.max(0, S.ties[w] || 0) : Math.min(-1, S.ties[w] ?? -1); count(S); };
  const PARTS = {
    6: { C: { at: 'slipstream:08', open: ['row', 'line6'] } },
    7: { B: { at: 'slipstream:12', open: ['pods', 'heart', 'line7'] }, R: { at: 'graveyard', open: ['heart', 'line7'], was: S => { S.flags.pods = 'chase'; } }, C: { at: 'slipstream:03', open: ['heart', 'line7'] }, N: { at: 'hour', open: ['line7'] } },
    8: { H: { at: 'hour', end: 'home', was: door(true, true) }, O: { at: 'hour', end: 'order', was: door(false, true) }, X: { at: 'hour', end: 'box', was: door(true, false) } },
  };
  // What goes with something decided otherwise than in `PAST`. `late`: Red Wake is already behind.
  function follow(S, late) { const F = S.flags; if (F.hask === false) S.missed = true; if (F.petition === 'stayed') delete F.receipt; if (F.capsule === 'open') S.board('nyx'); if (F.pods !== 'chase') delete F.thirtytwo; else if (late) { F.thirtytwo ??= 'left'; if (F.thirtytwo === 'up') S.board('corsair'); } }
  // Where a chapter starts, by its name.
  const siteOf = (n, way, zone) => PARTS[n]?.[zone]?.at || PAST[n].path(way !== 'B')[0];
  const placeOf = (n, way, zone) => { const [id, theme] = siteOf(n, way, zone).split(':'); return theme ? [...data.THEMES, data.DEEP].find(t => t.id === theme).name : data.STAGES[data.STAGE[id]].name; };
  const forks = n => PAST[n].path(true)[0] !== PAST[n].path(false)[0];

  // What Tikka sells in the story, and what has been bought there. It is written with the rest of what is kept between games (rules/hangar.js), and only the story reads it.
  const ADVANCED = Object.keys(data.WEAPONS).filter(id => data.WEAPONS[id].tier > 1);
  const BENCH_KEYS = ['tokens', ...Object.keys(data.BENCH).map(id => 'bench_' + id), ...ADVANCED.map(id => 'arm_' + id)];
  // `log`: the totals; `keep`: writes them down. A weapon is 1 when it has been bought and 2 once it has been offered on board.
  function createBench(log, keep) {
    const level = id => log['bench_' + id] || 0, arms = n => ADVANCED.filter(id => log['arm_' + id] && (!n || log['arm_' + id] === n));
    const cost = id => id in data.BENCH ? level(id) < data.BENCH[id][0] ? Math.round(data.BENCH[id][1] * (1 + data.BENCH_RISE * level(id))) : 0 : log['arm_' + id] ? 0 : data.ARMS_COST[data.WEAPONS[id].tier];
    return {
      level, cost, get tokens() { return log.tokens; }, earn(n) { log.tokens += n; keep(); }, get opened() { return arms(); }, get due() { return arms(1); }, shown(id) { if (log['arm_' + id] === 1) { log['arm_' + id] = 2; keep(); } },
      // What is for sale: the upgrades, and the weapons that neither the other modes nor the bench have opened yet.
      ware: reach => [Object.keys(data.BENCH), ADVANCED.filter(id => data.WEAPONS[id].tier > data.tierOf(reach))],
      buy(id) { const c = cost(id); if (!c || log.tokens < c) return false; log.tokens -= c; if (id in data.BENCH) log['bench_' + id]++; else log['arm_' + id] = 1; keep(); return true; },
      get bought() { return Object.keys(data.BENCH).reduce((n, id) => n + level(id), 0) + arms().length; },
      // The levels of the two workshops together.
      perks: base => ({ ...base, ...Object.fromEntries(Object.keys(data.BENCH).map(id => [id, (base[id] || 0) + level(id)])) }),
    };
  }
  // What a run of the story takes from the bench. `how.bench`: { tokens, opened, due }.
  const supply = (g, how = {}) => Object.assign(g, { tokens: 0, opened: [], due: [], ...how.bench });
  // The same with the run already on its way: the new hull and cells come full.
  function refit(g, how) { const was = stats(g), p = g.player; g.perks = how.perks; supply(g, how); const now = stats(g); p.hull += Math.max(0, now.hull - was.hull); p.charges += Math.max(0, now.charges - was.charges); return g; }

  // What the story mode keeps. `g.saved` goes to the disk as it is, plain data, and has up to three moments of the same region:
  // itself, the way in; `check`, the last checkpoint that was touched; and `spot`, where the ship was the last time anybody looked.
  // The way in has only the ship and the story. The other two have the place as well: what is open, what is broken and what is left to pick up.

  const SEED = 1427; // the map
  // Going back to a checkpoint costs credits: twice as many each time. It starts again in each region.
  const TOLL = n => 2 ** n;
  const ALL = Object.keys(data.SHIPS), AGAIN = 6; // seconds before what follows them is on them again
  const GEAR = ['weapons', 'modules', 'evolved', 'fused', 'amps', 'power', 'spent', 'pending'], KEEP = ['level', 'xp', 'credits', 'cores', 'tier', 'time', 'away', 'kills', 'free', 'hope', 'secrets'];
  const FLOWN = ['rerolls', 'extras', 'steps', 'healed', 'dust', 'grit', 'secretTotal', 'revived', 'doom', 'woken', 'slain', 'crateWait', 'eventWait', 'pass', 'stay', 'over', 'fever', 'auto'];
  const TOLD = ['beacons', 'bossOf', 'missions', 'hold', 'want', 'still', 'sheathed'], OWN = new Set(['mast', 'clearance']); // what goes with the story, and not with the ship
  const copy = o => JSON.parse(JSON.stringify(o)), some = (g, list) => Object.fromEntries(list.map(k => [k, g[k]]));

  // ── The way in ──
  // In a side stage the arsenal of the ship is asleep (rules/lane.js), and that is the one that is kept.
  const pack = g => copy({ leg: g.here, tale: g.tale, gear: some({ ...g, ...g.lane?.kept }, GEAR), ...some(g, KEEP) });
  const routeTo = (S, leg) => S.path.slice(0, (leg ?? (S.chapter === 1 ? 0 : 2)) + 1).map(id => data.STAGE[id.split(':')[0]]), themeOf$1 = (S, leg) => S.path[leg]?.split(':')[1] || null;
  // The region is made with the clock at zero, so what hunts them is counted from the time that they already have.
  function unpack(save, { perks = {}, reach = 0, bench } = {}) {
    const tale = wake(save.tale), g = newGame({ seed: SEED, route: routeTo(tale, save.leg), theme: themeOf$1(tale, save.leg), perks, found: ALL, known: { reach }, tale }), p = supply(g, { bench }).player; g.from = g.head = 0;
    if (save.gear) { Object.assign(g, copy(save.gear)); for (const k of KEEP) if (save[k] != null) g[k] = save[k]; if (!g.slain) g.doom += g.time; const s = stats(g); p.hull = s.hull; p.charges = s.charges; } if (tale.test) g.safe = !!tale.test.safe;
    g.threat = Math.max(g.threat, threatOf(g)); // in a side stage nobody counts it again, and its enemies would be those of the first minute
    if (save.place) rebuild(g, copy(save)); if (save.gear) turnLeaf(g, 1); return g;
  }
  const keep$1 = g => { g.saved = pack(g); emit(g, 'saved'); };

  // ── Any other moment ──
  // The ground as it is made, to tell later what has changed in it. The turrets and the like get a number.
  const ground = (w, leg) => { const out = new Uint8Array(REGION_W * MAP_H); for (let y = 0; y < MAP_H; y++) out.set(w.tiles.subarray(y * MAP_W + leg * REGION_W, y * MAP_W + (leg + 1) * REGION_W), y * REGION_W); return out; };
  function firstLook(g) { g.ground = ground(g.world, g.here); g.leaf = null; g.foes.forEach((f, i) => { f.nth = i; }); }
  // Nobody is saying anything that has to be heard to the end, and there is no fight with a boss.
  const quiet = g => !g.ring && !g.lane && g.tale.at !== 'boss' && (!g.talk || g.talk.chat) && g.talks.every(t => t.scene.chat);
  // Nothing starts right after a talk: first that it has ended is written down.
  const idle = g => !g.talk && !g.talks.length && !g.fold;
  // `g.leaf`: the story as it was at the last quiet moment. Whoever leaves in the middle of a talk finds it from its beginning, with the ship where it was.
  function turnLeaf(g, dt) {
    if (g.lane) { g.fold = false; return; }
    g.leafWait = (g.leafWait || 0) - dt; const step = S => S && S.at + (S.part || ''), was = step(g.leaf?.tale), now = step(g.tale); if (!quiet(g) || was === now && g.leafWait > 0 && !g.fold) return; g.leafWait = .5; g.fold = false; const h = g.hauler;
    g.leaf = copy({ tale: g.tale, ...some(g, TOLD), places: g.places, portals: g.portals, hauler: h && { ...h, map: null, version: -1, wait: 0 }, items: g.items.filter(o => OWN.has(o.kind)) });
    // What has been heard or decided is not asked again: a step of the story goes with the last checkpoint, wherever that is.
    const c = was && was !== now && g.saved?.check; if (c && c.leg === g.here) { g.saved.check = { ...snap(g), at: c.at }; emit(g, 'saved'); }
  }
  // The whole moment, or null when there is nothing to keep yet.
  function snap(g) {
    const L = g.leaf, w = g.world, leg = g.here, p = g.player; if (!L || g.lane || g.saved?.leg !== leg || g.state !== 'play' && g.state !== 'talk') return null;
    const now = ground(w, leg), cover = new Set((g.cover?.list || []).flatMap(s => s.tiles)), cells = [], X0 = leg * REGION_W; for (let i = 0; i < now.length; i++) if (now[i] !== g.ground[i] && !cover.has(Math.floor(i / REGION_W) * MAP_W + X0 + i % REGION_W)) cells.push(i, now[i]);
    const own = o => OWN.has(o.kind), round = n => Math.round(n * 10) / 10;
    return copy({
      ...pack(g), tale: L.tale, credits: g.credits - ((g.tale.earned || 0) - (L.tale.earned || 0)), told: some(L, TOLD), flown: some(g, FLOWN), at: { x: round(p.x), y: round(p.y), dir: p.dir, hull: p.hull, charges: p.charges },
      scent: g.beast && !g.beast.gone ? { hp: g.beast.hp, t: g.beast.t, crack: g.beast.crack, wait: AGAIN } : g.scent,
      place: {
        cells, open: w.doors.filter(d => d.region === leg && (d.open || d.seal)).map(d => d.id), rooms: w.secrets.filter(s => s.region === leg).map(s => [s.rooms.filter(q => q.open).length, s.rooms.map(q => +!!q.sounded)]), whole: [...w.blind.keys()], foes: g.foes.filter(f => f.nth != null && !f.gone).map(f => f.nth),
        items: [...g.items.filter(o => !own(o) && !o.gone), ...L.items], shards: g.shards.map(q => [round(q.x), round(q.y), round(q.value), ...q.n > 1 || q.dark ? [q.n || 1, q.dark || 0] : []]), places: L.places, portals: L.portals, hauler: L.hauler,
      },
    });
  }
  // Over a region just made, all that had been done in it.
  function rebuild(g, q) {
    const w = g.world, leg = g.here, P = q.place, p = g.player, X0 = leg * REGION_W; g.tale = wake(q.tale); g.tale.said = false; Object.assign(g, q.told, q.flown, { talks: [], talk: null, ring: null, places: P.places, portals: P.portals, hauler: P.hauler, scent: q.scent });
    w.secrets.filter(s => s.region === leg).forEach((s, i) => { const [n, sounded] = P.rooms[i] || [0, []]; for (let k = 0; k < n; k++) uncover(g, s, k); s.rooms.forEach((r, k) => { r.sounded = !!sounded[k]; }); });
    for (let k = 0; k < P.cells.length; k += 2) w.tiles[Math.floor(P.cells[k] / REGION_W) * MAP_W + X0 + P.cells[k] % REGION_W] = P.cells[k + 1];
    for (const d of w.doors) if (d.region === leg && P.open.includes(d.id)) { d.open = false; unlock(w, d); d.u = 1; }
    for (const i of w.hp.keys()) if (w.tiles[i] !== CRACKED && w.tiles[i] !== PANEL) w.hp.delete(i); const whole = new Set(P.whole); for (const i of w.blind.keys()) if (!whole.has(i)) w.blind.delete(i); w.version++;
    g.secretTotal = q.flown.secretTotal; g.foes = g.foes.filter(f => P.foes.includes(f.nth)); g.items = P.items; g.shards = P.shards.map(([x, y, value, n = 1, dark = 0]) => ({ x, y, value, n, dark, t: 2, vx: 0, vy: 0 }));
    Object.assign(p, { x: q.at.x, y: q.at.y, dir: q.at.dir, hull: Math.min(p.hull, q.at.hull ?? 1e9), charges: Math.min(p.charges, q.at.charges ?? 1e9), inv: 2 }); g.leaf = null;
  }

  // ── Killed ──
  // What going back to the last checkpoint costs, and what there is to pay with. Credits are never lost: neither those that have been found since then, nor those of a purchase that is undone.
  function toll(g) { const c = g.saved?.check; if (!c || c.leg !== g.here) return null; const cost = TOLL(g.tale.paid || 0), purse = Math.max(g.credits, c.credits); return { cost, purse, can: purse >= cost }; }
  // It is 14:27 again. Only those who are awake remember, and one of them says so.
  function again(save, how) { save.tale.deaths++; const g = unpack(save, how); if (g.here !== 1) chapter(g.tale).back(g, g.tale); return g; }
  function fallBack(g, how) {
    const q = g.saved, t = toll(g), S = g.tale, P = S.past, p = g.player; q.spot = null; let next; const over = { ...S.over, ...S.begun }; /* what has begun to be said is not said again */ if (P && S.flags.day !== 2) (P.falls ||= []).push([Math.round(p.x), Math.round(p.y)]); // the first of two equal days: somebody will remember it
    if (t?.can) { const c = q.check; c.credits = t.purse - t.cost; c.at.hull = c.at.charges = null; Object.assign(c.tale, { paid: (S.paid || 0) + 1, deaths: S.deaths + 1, visits: S.visits, past: P, over }); next = again(copy({ ...c, tale: { ...c.tale, deaths: S.deaths } }), how); }
    else { q.check = null; q.credits = Math.max(q.credits, g.credits); q.tale.deaths = S.deaths + 1; q.tale.visits = S.visits; q.tale.past = P; q.tale.over = over; next = again(copy({ ...q, tale: { ...q.tale, deaths: S.deaths } }), how); }
    q.leg ??= next.here; next.saved = q; return next;
  }
  // Whoever left comes back to the same point.
  function goOn(q, how) { const g = unpack(copy(q.spot || q.check || q), how); q.leg ??= g.here; g.saved = q; return g; } // up to 0.48.0 it was not written which region it was

  // The doors of a region and what opens each one: an access pass that has to be found, a console, the guard in front of
  // it, or, for the gate of the arena, the missions. Where they are is in rules/layout.js.
  const away$3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  // The shut door that something is behind, or undefined.
  const lockOf = (g, o) => g.world.doors.find(d => !d.open && d.cell >= 0 && d.region === g.here && Math.abs(o.x / TILE - d.region * REGION_W - 2 - (d.cell % COLS + .5) * CELL_W) < CELL_W / 2 && Math.abs(o.y / TILE - MID - (Math.floor(d.cell / COLS) - 2) * CELL_H) < CELL_H / 2);
  // Where to go first when what is wanted is behind a door.
  function keyTo(g, o) {
    const d = lockOf(g, o); if (!d) return null; const at = q => q && { x: q.x, y: q.y, kind: d.kind, of: q };
    if (d.kind === 'pass') return g.pass === d.region ? { ...d.front, kind: 'door', of: d } : at(g.items.find(q => q.kind === 'pass')); if (d.kind === 'console') return at(g.items.find(q => q.kind === 'console' && q.door === d.id)); return at(g.foes.find(f => f.door === d.id && !f.gone));
  }
  function open(g, d) { unlock(g.world, d); emit(g, 'door', { x: d.x, y: d.y, kind: d.kind }); }
  // The room of a boss shuts behind the ship and opens again when the boss falls. Not that of Bastion IX: it is a gate itself.
  function sealed(g, d, dt) {
    const p = g.player, a = arena(d.lair ?? d.region), foe = p.x > a.x0 + 50 && p.y > a.y0 && p.y < a.y1 && (d.lair || g.bossOf[g.here] === 1) && boss(g);
    if (!d.seal && foe && foe.kind !== 'bastion' && d.open) { lock(g.world, d); d.seal = true; d.shut = 0; emit(g, 'seal', { x: d.x, y: d.y }); }
    if (!d.seal) return false; d.shut = Math.min(1, d.shut + dt / data.DOOR.slam); if (d.shut === 1 && !d.met) { d.met = true; emit(g, 'clank', { x: d.x, y: d.y }); }
    if (!foe) { d.seal = d.met = false; d.gone = 1; unlock(g.world, d); emit(g, 'unseal', { x: d.x, y: d.y }); } return d.seal;
  }
  function stepDoors(g, dt) {
    for (const d of g.world.doors) {
      if (d.region !== g.here) continue; if (d.gone > 0) d.gone = Math.max(0, d.gone - dt / data.DOOR.slide); if ((d.kind === 'arena' || d.lair) && sealed(g, d, dt) || d.lair) continue; if (d.open) { d.u = Math.min(1, d.u + dt / data.DOOR.slide); continue; } const near = away$3(d, g.player) < data.DOOR.near;
      // If the ship is ever inside with the gate shut, it opens: nobody is locked in.
      if (d.kind === 'arena' ? g.beacons[g.here] >= 3 || g.bossOf[g.here] || g.player.x > arena(d.region).x0 + 60 && Math.abs(g.player.y - d.y) < (HALL + 1) * TILE : d.kind === 'guard' ? !g.foes.some(f => f.door === d.id && !f.gone) : d.kind === 'pass' && near && g.pass === g.here) open(g, d);
      else if (near && !(d.told > g.time)) { d.told = g.time + data.DOOR.tell; emit(g, d.kind === 'arena' ? 'locked' : 'shut', { x: d.x, y: d.y, kind: d.kind, left: 3 - g.beacons[g.here], mission: g.missions[g.here] }); }
    }
  }
  // The pass is picked up by touching it. The console needs the ship near it for a while. True when the item is one of them.
  function doorItem(g, o, dt) {
    const d = away$3(o, g.player); if (o.kind === 'pass') { if (d < data.DOOR.touch) { o.gone = true; g.pass = g.here; emit(g, 'pass', { x: o.x, y: o.y }); } return true; }
    if (o.kind !== 'console') return false; if (o.lit) return true; o.near = d < data.DOOR.reach; o.charge = o.near ? (o.charge || 0) + dt / data.DOOR.time : Math.max(0, (o.charge || 0) - dt * .2); if (o.charge >= 1) { o.lit = true; open(g, g.world.doors.find(q => q.id === o.door)); } return true;
  }

  // What has to be done in each region before its boss shows up. Three steps in all of them: `g.beacons[region]` counts them.
  const STEPS = 3, RELAY = { reach: 120, time: 9 }, MAST = { reach: 170, time: 13 }, PROBE = { reach: 200, need: r => 7 + r * 8 };
  const dock = r => ({ x: (r * REGION_W + 150) * TILE, y: MID * TILE }); // Where the shuttle waits and the freighter goes.
  const away$2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  const ROUNDS$1 = 2; // missions in each region
  // Two different missions in each region, never the same one twice in a row. The first of all is a simple one.
  function pickMissions(rng) {
    const all = Object.keys(data.MISSIONS), mix = list => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
    const first = mix(all.filter(id => data.MISSIONS[id].first))[0]; const out = [first]; let bag = mix(all.filter(id => id !== first)); while (out.length < LEGS * ROUNDS$1) { if (!bag.length) bag = mix([...all]); const i = Math.max(0, bag.findIndex(id => id !== out.at(-1) && (out.length !== 1 || data.MISSIONS[id].first))); out.push(bag.splice(i, 1)[0]); } return out;
  }
  // Places what the current mission of a region needs.
  function setMission(g, region) {
    g.missions[region] = g.plan[(region * ROUNDS$1 + g.round[region]) % g.plan.length]; const since = depth(g, region) * data.REGION_TIME, names = g.names.length ? g.names : (g.names = [...data.ACES]); {
      const id = g.missions[region], sites = g.world.marks.filter(m => m.kind === 'beacon' && m.region === region && m.turn === g.round[region]);
      for (const m of sites) {
        const at = { x: m.x, y: m.y, region, t: 0, still: true };
        if (id === 'beacons') g.items.push({ ...at, kind: 'beacon' }); if (id === 'relay') g.items.push({ ...at, kind: 'relay', charge: 0 }); if (id === 'rescue') g.items.push({ ...at, kind: 'capsule' }); if (id === 'escort') g.items.push({ ...at, kind: g.rng() < .5 ? 'repair' : 'pulse' });
        if (id === 'defend') { const hp = 150 * Math.sqrt(data.RISE.hp(since)); g.items.push({ ...at, kind: 'mast', charge: 0, hp, maxHp: hp, lost: 0, flash: 0 }); } if (id === 'harvest') g.items.push({ ...at, kind: 'probe', charge: 0 }); if (id === 'charge') g.items.push({ ...at, kind: 'bomb' });
        if (id === 'courier') spawn(g, 'courier', m.x, m.y, { region, goal: true, plain: true }); if (id === 'rifts') spawn(g, 'rift', m.x, m.y, { region, goal: true, shut: true });
        if (id === 'sabotage') spawn(g, 'generator', m.x, m.y, { region, goal: true });
        if (id === 'hunt') { const f = spawn(g, one(g, heavies(g, region)), m.x, m.y, { region, goal: true, asleep: true }); f.name = names.splice(Math.floor(g.rng() * names.length), 1)[0] || 'As'; f.hp = f.maxHp = data.FOES[f.kind].hp * data.RISE.hp(since + 45) * 1.15 * sturdy(g); }
      }
      // The shuttle waits by the gate; for the unstable charges, in the empty place that is nearest to all of them.
      if (id === 'charge') { const free = g.world.marks.filter(m => m.kind === 'beacon' && m.region === region && m.turn !== g.round[region] && !lockOf(g, m)), far = m => sites.reduce((n, q) => n + away$2(m, q), 0); g.depot = free.length ? free.reduce((a, b) => far(b) < far(a) ? b : a) : dock(region); for (const o of g.items) if (o.lit && away$2(o, g.depot) < 20) o.gone = true; }
      if (id === 'rescue' || id === 'charge') { const { x, y } = id === 'charge' ? g.depot : dock(region); g.items.push({ kind: 'shuttle', x, y, region, t: 0, still: true }); }
    }
  }
  function advance(g, region, x, y) {
    const n = ++g.beacons[region]; g.steps++; for (let i = 0; i < 8; i++) shard(g, x + (g.rng() - .5) * 30, y + (g.rng() - .5) * 20, 1.5 + grade(g, region) * 2); g.credits += 3; earn(g, data.CORES.step, x, y); if (n === STEPS) { earn(g, data.CORES.mission, x, y); emit(g, 'missiondone', { id: g.missions[region] }); } emit(g, 'beacon', { x, y, count: n, mission: g.missions[region] });
    if (n >= STEPS && g.round[region] < ROUNDS$1 - 1) { g.round[region]++; g.beacons[region] = 0; g.hauler = null; setMission(g, region); emit(g, 'mission', { region, id: g.missions[region] }); }
  }
  // Items of the missions. True when the item is one of them.
  function missionItem(g, o, dt) {
    const p = g.player, d = away$2(o, p);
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
  function dropCapsule(g) { if (!g.cargo) return; g.cargo--; g.items.push({ kind: 'capsule', x: g.player.x, y: g.player.y, region: g.here, t: 0, still: true }); emit(g, 'dropped'); }
  // The unstable charge on board: it goes off when its time ends, and another one is waiting where it was.
  function stepLoad(g, dt) { const l = g.load; if (!l) return; if ((l.t += dt) < l.life) return; const p = g.player; g.load = null; g.items.push({ kind: 'bomb', x: l.x, y: l.y, region: l.region, t: 0, still: true }); emit(g, 'boom', { x: p.x, y: p.y, r: 40, kind: 'cargo' }); emit(g, 'burnt'); p.inv = 0; hurt(g, 26, 'charge'); blast(g, p.x, p.y, 130, 120); }
  // What enemies go for instead of the ship: the freighter, or the mast that is being defended.
  const besieged = g => g.items.find(o => o.kind === 'mast' && o.near && !o.lit && !(o.lost > 0)) || null;
  const ward = g => g.tale ? besieged(g) || (g.hauler?.moving && !(g.hauler.lost > 0) ? g.hauler : null) : g.hauler ? g.hauler.lost > 0 ? null : g.hauler : g.missions[g.here] === 'defend' && besieged(g) || null;
  function hitMast(g, o, amount) { o.hp -= amount; o.flash = .1; if (o.hp <= 0) { o.lost = 4; o.charge = 0; emit(g, 'boom', { x: o.x, y: o.y, r: 26, kind: 'cargo' }); emit(g, 'fallen'); } }
  // Whoever dies in the circle of a probe charges it. Those that fall further away, with the ship inside, count less: strong ships let nobody come close.
  function reap(g, f) { if (g.missions[g.here] !== 'harvest' || !data.FOES[f.kind].xp) return; const o = g.items.find(q => q.kind === 'probe' && !q.lit && (q.near || away$2(q, f) < PROBE.reach)); if (!o) return; o.charge += (away$2(o, f) < PROBE.reach ? 1 : .35) * (data.FOES[f.kind].elite ? 6 : f.champ ? 3 : 1) / PROBE.need(grade(g)); emit(g, 'reap', { x: f.x, y: f.y, to: o }); }
  // The freighter of the escort: it follows the open way to the gate while the ship is near.
  function stepHauler(g, dt) {
    const r = g.here, h = g.hauler; if (g.missions[r] !== 'escort' || g.beacons[r] >= STEPS) { if (h && h.region !== r) g.hauler = null; return; }
    if (!h) { const max = 240 * Math.sqrt(data.RISE.hp(clock(g))); const from = g.world.marks.filter(m => m.kind === 'beacon' && m.region === r && m.turn === g.round[r]).reduce((a, m) => m.x < a.x ? m : a); g.hauler = { x: from.x, y: from.y, dir: 1, hp: max, maxHp: max, region: r, t: 0, wait: 0, back: null, version: -1, flash: 0 }; return; }
    h.t += dt; h.flash -= dt; if (h.lost > 0) { if ((h.lost -= dt) <= 0) { h.x = h.back.x; h.y = h.back.y; h.hp = h.maxHp; } return; }
    if (h.version !== g.world.version && (h.wait -= dt) <= 0) { const to = dock(r); h.wait = 1; h.version = g.world.version; h.map = flow(g.world, Math.floor(to.x / TILE), Math.floor(to.y / TILE), REGION_W, MAP_H); h.back ||= { x: h.x, y: h.y }; h.full ||= steps(h); if (!h.full) h.version = -1; }
    if (!h.map || !h.full) return; h.moving = away$2(h, g.player) < 270; if (h.moving) { const d = downhill(h.map, h.x, h.y); if (d) { h.vx = (h.vx || 0) + (d[0] * 56 - (h.vx || 0)) * Math.min(1, 5 * dt); h.vy = (h.vy || 0) + (d[1] * 56 - (h.vy || 0)) * Math.min(1, 5 * dt); slide(g.world, h, h.vx * dt, h.vy * dt, 7, 6); if (Math.abs(h.vx) > 12) h.dir = Math.sign(h.vx); } const now = steps(h); if (now > 0) h.left = now; else if (away$2(h, dock(r)) < 40) h.left = 0; const done = 1 - (h.left ?? h.full) / h.full, next = (g.beacons[r] + 1) / STEPS; if (done >= next - .012) { h.back = { x: h.x, y: h.y }; h.hp = Math.min(h.maxHp, h.hp + h.maxHp * .4); advance(g, r, h.x, h.y); if (!g.hauler) return; } }
  }
  const steps = h => { const x = Math.floor(h.x / TILE) - h.map.x0, y = Math.floor(h.y / TILE) - h.map.y0; return x < 0 || y < 0 || x >= h.map.W || y >= h.map.H ? 0 : Math.max(0, h.map.dist[y * h.map.W + x]); };
  function hitHauler(g, amount) { const h = g.hauler; if (!h || h.lost > 0) return; h.hp -= amount; h.flash = .1; if (h.hp <= 0) { h.lost = 3; emit(g, 'boom', { x: h.x, y: h.y, r: 26, kind: 'cargo' }); emit(g, 'lost'); } }
  // In the story two may be asking for help at once: the arrow shows the nearest.
  const nearest = g => { const all = [{ x: g.hauler.x, y: g.hauler.y, kind: 'escort', of: g.hauler }, ...g.items.filter(o => o.kind === 'mast' && !o.lit).map(o => ({ x: o.x, y: o.y, kind: 'defend', of: o }))]; return all.reduce((a, b) => away$2(b, g.player) < away$2(a, g.player) ? b : a); };
  // Where to go now: the nearest pending step.
  function goalOf(g) {
    if (g.tale) return g.aim || g.hauler && !(g.hauler.lost > 0) && nearest(g) || null; const p = g.player, r = g.here, id = g.missions[r], pick = (list, kind) => { if (!list.length) return null; const hard = o => away$2(o, p) + (lockOf(g, o) ? 1e5 : 0), o = list.reduce((a, b) => hard(b) < hard(a) ? b : a); return { x: o.x, y: o.y, kind, of: o }; };
    const site = { beacons: 'beacon', relay: 'relay', defend: 'mast', harvest: 'probe' }[id]; if (site) return pick(g.items.filter(o => o.kind === site && !o.lit && o.region === r), id);
    if (id === 'charge') { const to = g.items.find(o => o.kind === 'shuttle' && o.region === r) || dock(r); return !g.load && pick(g.items.filter(o => o.kind === 'bomb' && o.region === r && !o.gone), 'bomb') || { x: to.x, y: to.y, kind: 'shuttle' }; }
    if (['sabotage', 'hunt', 'courier', 'rifts'].includes(id)) return pick(g.foes.filter(f => f.goal && f.region === r && !f.gone), id); if (id === 'rescue') return pick(g.items.filter(o => o.kind === 'capsule' && o.region === r && !o.gone), 'capsule') || { ...dock(r), kind: 'shuttle' };
    const h = g.hauler; return h ? { x: h.x, y: h.y, kind: 'escort', of: h } : { ...dock(r), kind: 'shuttle' };
  }

  // Chapter One, One Box: Threshold Station until 14:26, and the inside of the gate, where everything stops.
  // When each call comes: seconds in the region, or how far along it the ship is.
  const HASK = [76, .5], OKORO = [165, .6], SHUTTLE = [66, 18], REPEATER = [66, 110], ROUNDS = 3, QUIET$1 = 10;
  const inside = g => { const a = arena(g.here), p = g.player; return p.x > a.x0 + 60 && p.x < a.x1 && p.y > a.y0 && p.y < a.y1; }, far = g => (g.player.x / TILE - g.here * REGION_W) / REGION_W, due = (g, [secs, share]) => g.stay > secs || far(g) > share;
  // The two that ask for help at the same time: one over and the other under. Who is helped first loses the other.
  function calls(g) {
    const s = at(g, ...SHUTTLE), m = at(g, ...REPEATER), hp = 150 * Math.sqrt(data.RISE.hp(clock(g))), max = 240 * Math.sqrt(data.RISE.hp(clock(g)));
    g.missions[0] = 'escort'; g.hauler = { ...s, dir: 1, hp: max, maxHp: max, region: 0, t: 0, wait: 0, back: null, version: -1, flash: 0, nine: true };
    g.items.push({ ...m, kind: 'mast', region: 0, t: 0, still: true, charge: 0, hp, maxHp: hp, lost: 0, flash: 0, rounds: 0, need: ROUNDS });
  }
  function helped(g, S, what) {
    S.flags.dock = what; for (const o of g.items) if (o.kind === 'mast' && what !== 'repeater') o.gone = true; if (what !== 'shuttle') g.hauler = null; g.beacons[0] = 3; S.at = 'gate';
    const near = story$1.other(S.me); if (what === 'neither') S.rel(near, -1); else { S.rel('hero', what === 'shuttle' ? 1 : -1); S.rel('heroine', what === 'shuttle' ? -1 : 1); } say(g, story$1.ONE[what]);
  }
  // The dock comes apart round the ship.
  function crumble(g, S, dt) { if ((S.boom = (S.boom || 0) - dt) > 0) return; S.boom = .22 + g.rng() * .5; const p = g.player, a = g.rng() * 6.28, d = 90 + g.rng() * 330; emit(g, 'boom', { x: p.x + Math.cos(a) * d * 1.4, y: p.y + Math.sin(a) * d * .8, r: 14 + g.rng() * 26, kind: 'cargo' }); }
  const one$1 = {
    enter(g, S) {
      // Whoever wants to help nobody can find another way in: what is in the deepest of its secret rooms.
      const hidden = g.world.secrets.find(s => s.region === 0); if (hidden) { const q = hidden.rooms.at(-1); g.items.push({ kind: 'clearance', x: (q.x + .5) * TILE, y: (q.y + 2.5) * TILE, region: 0, t: 0, still: true, secret: true }); }
      if (S.at === 'fly') return; S.at = 'dock'; g.pending = []; say(g, story$1.ONE.dock, () => { S.at = 'fly'; S.min = HOUR - 24; S.cap = HOUR - 16; g.pending.push('level'); keep$1(g); });
    },
    back(g, S) { say(g, { ...story$1.ONE['back' + (1 + (S.deaths - 1) % 3)], again: true }); },
    step(g, S, dt) {
      g.goal = ''; g.aim = null; const next = { fly: HASK, wait: OKORO }[S.at]; if (next) { g.goal = lang.tr('Patrol the station until somebody calls'); const left = next[0] - g.stay; if (left > 0) g.count = { label: lang.tr('Next call'), left, runs: true }; } if (S.at === 'ring') g.goal = lang.tr('Answer the call');
      if (S.at === 'fly' && due(g, HASK)) { S.at = 'ring'; S.min = S.cap = HOUR - 16; ring$1(g, 'kryx', yes => { S.at = 'wait'; S.cap = HOUR - 9; if (yes) { S.flags.hask = true; S.met = [...S.met || [], 'kryx']; say(g, story$1.ONE.hask); } else { S.missed = true; S.flags.hask = false; } }); }
      else if (S.at === 'wait' && idle(g) && due(g, OKORO)) { S.at = 'okoro'; S.min = S.cap = HOUR - 8; say(g, story$1.ONE.okoro, () => { S.at = 'calls'; S.cap = HOUR - 2; }); }
      const p = !S.key && g.items.find(o => o.kind === 'clearance'); if (p && away$1(g, p) < data.DOOR.touch) { S.key = p.gone = true; emit(g, 'pass', { x: p.x, y: p.y }); }
      if (S.calls && !g.places.calls) { g.places.calls = true; calls(g); }
      if (S.at === 'okoro' || S.at === 'calls') {
        const m = g.items.find(o => o.kind === 'mast'); if (m) {
          g.goal = lang.tr('Help one of them: fly beside Shuttle Nine {a}/3, or hold at the repeater {b}/3', { a: g.beacons[0], b: m.lit ? 3 : m.rounds }); const h = g.hauler && !(g.hauler.lost > 0) ? g.hauler : null; g.aim = { x: (h || m).x, y: (h || m).y, kind: 'story', ...h && { other: m } };
          if (m.charge && !m.lit) g.count = { label: lang.tr('Repeater'), left: (1 - m.charge) * MAST.time, runs: !!m.near };
        }
        if (S.key && !g.talk && away$1(g, g.world.doors.find(d => d.kind === 'arena' && d.region === 0)) < data.DOOR.near) helped(g, S, 'neither'); else if (m?.lit) { stepDone(g, m.x, m.y, 3); helped(g, S, 'repeater'); } else if (m && g.beacons[0] >= 3) helped(g, S, 'shuttle');
      }
      if (S.at === 'gate') { g.goal = lang.tr('Go to the end of the region'); if (inside(g) && idle(g)) { S.at = 'surrender'; say(g, story$1.ONE.surrender, () => { S.at = 'ready'; }); } }
      if (S.at === 'ready') { g.goal = lang.tr('Go to the end of the region'); if (inside(g) && idle(g)) { g.want = 'bastion'; g.hold = false; S.at = 'boss'; } }
      if (S.at === 'boss' && g.bossOf[0] === 2 && !boss(g)) { S.at = 'fallen'; g.fold = true; S.min = S.cap = HOUR - 1; } else if (S.at === 'fallen' && idle(g)) { S.at = 'falling'; say(g, story$1.ONE.withdrawn); say(g, story$1.ONE.gate, () => { S.at = 'open'; }); }
      if (['fallen', 'falling', 'open'].includes(S.at)) { crumble(g, S, dt); g.noise = .15; g.goal = lang.tr('The station is coming apart: hold on until the gate opens'); if (S.at === 'open' && !g.portals.length) doorway(g, data.STAGE.hour, 0, { call: 'gate' }); if (g.portals.length) g.goal = lang.tr('Enter the gate'); }
      if (g.here === 1) this.dark(g, S, dt);
    },
    // ── 14:27 ──
    inside(g, S) {
      g.foes.length = g.items.length = g.portals.length = 0; g.bossOf[1] = 2; g.beacons[1] = 3; g.still = g.sheathed = true; S.at = 'dark'; S.min = S.cap = HOUR; S.calls = false; g.places = { dark: 0, stills: [] }; keep$1(g); emit(g, 'blackout');
      // Other ships were crossing too. They go still one by one.
      const KIN = [['loco', 21, 74], ['mercy', 33, 87], ['seraph', 36, 88], ['bulwark', 47, 73.5], ['ark', 58, 87.5], ['cryos', 42, 81], ['commerce', 72, 74.5], ['tempest', 66, 82.5]];
      KIN.forEach(([ship, x, y], i) => g.places.stills.push({ ship, ...at(g, x, y), v: 34 + i % 3 * 9, stop: 1.6 + i * 1.02, t: 0, seed: i * 1.7 }));
    },
    dark(g, S, dt) {
      const q = g.places; if (q.dark == null) return; q.dark += dt; g.noise = 0; g.dark = S.at === 'dark' ? 1 : Math.max(0, (g.dark || 0) - dt * .7);
      if (S.at === 'dark' && q.dark > QUIET$1) { S.at = 'after'; emit(g, 'hum'); S.wait = 2.4; } else if (S.at === 'after' && !S.wait) { S.at = 'talk'; say(g, story$1.ONE.after); say(g, story$1.ONE.contact, () => { g.still = g.sheathed = false; S.at = 'choose'; doorway(g, data.STAGE.belt, -7, { chap: 2, way: 'A', call: 'miner' }); doorway(g, data.STAGE.graveyard, 7, { chap: 2, way: 'B', call: 'buoy' }); emit(g, 'open'); }); } else if (S.at === 'choose' && idle(g)) { S.at = 'way'; say(g, story$1.ONE.calls); }
      g.goal = S.at === 'choose' || S.at === 'way' ? lang.tr('Choose a portal') : '';
    },
  };

  // What the crew say about what is going on, in flight (src/story/flight.js). One line now and then, never over a talk, a call or a boss.
  // Three speak in each region: the other of the two, and two more, the last ones to come aboard; whoever has shut themselves away says nothing. Each thing has three lines: the first two take turns, and the third comes once in a chapter from each one, never the first time, and only from who gets on with the player.
  const CHAT = { gap: 30, more: 9, first: 5, close: 28, spree: 26, kills: 11, low: .3, idle: 26, near: 420, trust: 2, silent: -3, again: 95 };
  const DRAMA = ['low', 'secret', 'power', 'hull', 'gain'];
  function voices(S) { const rest = S.aboard.filter(w => !story$1.TWINS.includes(w) && S.flags.away !== w).slice(-2); return [story$1.other(S.me), ...rest].filter(w => (S.ties[w] || 0) > CHAT.silent); }
  // What there is to see in each chapter from the third on, by its name in flight-places.js, and when it is a moment to say it.
  const SIGHTS = {
    '3A': [['hive', (g, S) => ['waking', 'system'].includes(S.at)]], '3B': [['voices', (g, S) => ['waking', 'system'].includes(S.at)]], '4A': [['clock', (g, S) => S.flags.day !== 2 && S.min > 7 * 60 && S.min < 13 * 60], ['again', (g, S) => S.flags.day === 2 && S.min > 7 * 60]],
    '4.5A': [['current', g => g.events.some(e => e.type === 'current')], ['empty', (g, S) => S.flags.meter && S.fuel === 0 && !g.lane?.done]], '5A': [['classified', (g, S) => S.at !== 'arrive']], '5B': [['knock', (g, S) => S.at !== 'arrive']],
    '6A': [['announced', (g, S) => S.at !== 'arrive']], '6B': [['button', (g, S) => S.at !== 'arrive' && !S.flags.capsule]], '7A': [['hushed', (g, S) => !!S.flags.fight], ['inside', (g, S) => !S.flags.fight]], '8A': [['net', () => true], ['parcel', (g, S) => S.at === 'corridor']],
  };
  const table = (S, who) => S.chapter === 1 && who === 'synthetic' ? story$1.FLIGHT.unit : story$1.FLIGHT[who], said = (S, who, key) => story$1.PLACES[key]?.[who] || table(S, who)?.[key];
  // About the place itself, it is the family who speaks, whoever came aboard last; and Lisa, who has days for the first time.
  const speakers = (S, key) => story$1.PLACES[key] ? [story$1.other(S.me), 'synthetic', 'lisa-park'].filter(w => (S.has(w) || w === story$1.other(S.me)) && S.flags.away !== w && (S.ties[w] || 0) > CHAT.silent) : voices(S);
  // Which of its three lines it is this time.
  function choose(S, who, key, roll) {
    const list = said(S, who, key)?.map((l, i, all) => l[2] && !S.has(l[2]) ? all[0] : l); if (!list) return null; const id = `${S.chapter}:${who}`, at = `${id}:${key}`, n = S.used[at] || 0, open = n > 0 && !S.used[id] && (who === story$1.other(S.me) || (S.ties[who] || 0) >= CHAT.trust);
    S.used[at] = n + 1; if (open && (n > 1 || roll < .4)) { S.used[id] = 1; return list[2]; } S.used[at + '?'] ??= +(roll > .55); return list[(S.used[at + '?'] + n) % 2];
  }
  // What has just happened, by its name in the tables.
  function heard(g, C, S) {
    const out = new Set(); for (const e of g.events) { if (e.type === 'hull') out.add('hit'); if (e.type === 'crash') out.add('wall'); if (e.type === 'nova') out.add('power'); if (e.type === 'uncover') out.add('secret'); if (e.type === 'shut') out.add('door'); if (e.type === 'item' && ['chest', 'relic', 'jewel', 'module'].includes(e.kind) || e.type === 'evolve') out.add('gain'); if (e.type === 'item' && e.kind === 'repair') out.add('heal'); }
    for (const [key, when] of S.chapter > 2 && SIGHTS[S.chapter + (S.ways[S.chapter] || 'A')] || []) if (when(g, S)) out.add(key);
    const p = g.player; if (!C.met && g.foes.some(f => !f.gone && f.kind !== 'crate' && Math.hypot(f.x - p.x, f.y - p.y) < CHAT.near)) { C.met = true; out.add('enemy'); }
    if (g.kills >= CHAT.kills && !C.clear) { C.clear = true; if (S.chapter === 1) out.add('clear'); }
    return out;
  }
  function stepChatter(g, dt) {
    const S = g.tale, C = g.chat ||= { quiet: CHAT.first, kills: [], spot: null, close: 0, met: false, last: null, duo: false, said: {} }, p = g.player; C.quiet -= dt; const now = heard(g, C, S);
    // A swarm that falls all at once.
    if ((C.beat = (C.beat || 0) - dt) <= 0) { C.beat = .5; C.kills.unshift(g.kills); if (C.kills.length > 12) C.kills.length = 12; if (C.kills[0] - C.kills.at(-1) > CHAT.spree) { now.add('spree'); C.kills.length = 1; } }
    if (p.hull < stats(g).hull * CHAT.low) { if (!C.low) { C.low = true; now.add('low'); } } else if (p.hull > stats(g).hull * .55) C.low = false;
    // A shot that goes by without touching.
    if (now.has('hit')) C.close = 0; else if (p.inv <= 0 && g.bullets.some(b => Math.hypot(b.x - p.x, b.y - p.y) < CHAT.close)) C.close = .5; else if (C.close > 0 && (C.close -= dt) <= 0) now.add('miss');
    // The ship never stops: going round the same place is what counts.
    if (!C.spot || Math.hypot(p.x - C.spot.x, p.y - C.spot.y) > 330 || g.kills > C.spot.kills + 25) C.spot = { x: p.x, y: p.y, t: 0, kills: g.kills }; else if ((C.spot.t += dt) > CHAT.idle) { C.spot = null; now.add('idle'); }
    if (S.chapter === 2) { const q = g.places; if (S.route === 'belt' && !C.canyon && S.at !== 'debt' && solid(g, p.x, p.y - 74) && solid(g, p.x, p.y + 74) && solid(g, p.x + p.dir * 90, p.y - 82)) { C.canyon = true; now.add('canyon'); } if (S.route === 'graveyard' && !C.named && S.flags.hulls && q.hulls?.some(h => Math.hypot(h.x - p.x, h.y - p.y) < 150)) { C.named = true; now.add('named'); } if (!C.light && q.lamp?.on && !S.flags.heardLamp && ['day', 'crate', 'lamp'].includes(S.at) && Math.hypot(q.lamp.x - p.x, q.lamp.y - p.y) < 1000) { C.light = true; now.add('light'); } }
    const busy = g.talk || g.talks.length || g.ring || g.still || boss(g) || S.chapter < 3 && ['ready', 'fallen', 'falling', 'open', 'dark', 'gate', 'waking', 'dealing', 'surrender', 'before'].includes(S.at) || !!chapter(S).busy?.(S); if (busy) { C.quiet = Math.max(C.quiet, 6); if (busy !== true && boss(g)) C.quiet = CHAT.gap; return; } if (C.quiet > 0) return;
    const keys = [...now].sort((a, b) => (DRAMA.indexOf(b) + 1 || 0) - (DRAMA.indexOf(a) + 1 || 0));
    for (const key of keys) { if (key === 'miss' && g.rng() < .6 || C.said[key] > g.time - CHAT.again) continue; const who = speakers(S, key).filter(w => said(S, w, key)), pool = who.filter(w => w !== C.last), w = (pool.length ? pool : who)[Math.floor(g.rng() * (pool.length || who.length))]; if (!w) continue; const line = choose(S, w, key, g.rng()); if (!line) continue; C.last = w; C.said[key] = g.time; C.quiet = CHAT.gap + g.rng() * CHAT.more; say(g, { chat: true, lines: [[w, ...line]] }); return; }
    // A quiet while, once in each run: the two of them in the first chapter, and from the third on whoever has something to say to somebody else.
    if (C.duo || C.quiet > -14) return; C.duo = true; C.quiet = CHAT.gap;
    if (S.chapter === 1) { const list = story$1.DUOS[story$1.other(S.me)]; say(g, { chat: true, lines: list[(S.deaths + Math.floor(g.rng() * list.length)) % list.length] }); return; }
    if (S.chapter < 3) return; if (S.chapter > 4 && S.chapter !== 4.5 && S.has('lisa-park') && !S.used.star) { S.used.star = 1; say(g, { chat: true, lines: story$1.STAR }); return; }
    const free = story$1.AMONG.filter((l, i) => !S.used['among' + i] && l.every(([w]) => w === 'contact' || S.has(w) && S.flags.away !== w && (S.ties[w] || 0) > CHAT.silent)); if (!free.length) return; const l = free[Math.floor(g.rng() * free.length)]; S.used['among' + story$1.AMONG.indexOf(l)] = 1; say(g, { chat: true, lines: l });
  }

  // The checkpoints of the story: a pylon on the ground, dark until the ship goes to it. The last one that has been touched is where it comes back to (rules/tale-save.js).
  // Where they stand, more or less, in tiles of the region: on the ways that everybody takes, and one before the hall of the boss.
  const USUAL$1 = [[80, 82], [92, 142], [126, 50], [156, 80]], POSTS = { threshold: [[50, 82], [112, 52], [86, 112], [154, 80]], hour: null };
  const POST = { half: 21, wide: 46, tall: 130, far: 190, clear: 100 };
  // A flat piece of ground under a point, that the ship can reach, away from the turrets. The scenery makes room for it.
  function seat(g, map, tx, ty) {
    const w = g.world, X0 = g.here * REGION_W, at = (x, y) => w.tiles[y * MAP_W + X0 + x], guns = w.marks.filter(m => m.region === g.here && !['credit', 'beacon'].includes(m.kind)), doors = w.doors.filter(d => d.region === g.here), stands = Object.values(g.places || {}).filter(o => o?.base);
    for (let i = 0; i < 50; i++) {
      const x = tx + (i % 2 ? 1 : -1) * Math.ceil(i / 2); let y = ty; if (at(x, y)) continue; while (y < MAP_H - 2 && !at(x, y)) y++; const px = (X0 + x + .5) * TILE, py = y * TILE; let good = y - ty < 26;
      for (let k = -1; k < 2 && good; k++) { good = at(x + k, y) === SOLID && at(x + k, y + 1) === SOLID; for (let j = 1; j < 6 && good; j++) good = !at(x + k, y - j); }
      good &&= map.dist[(y - 3 - map.y0) * map.W + X0 + x - map.x0] > 0 && !guns.some(m => Math.hypot(m.x - px, m.y - py) < POST.clear) && !doors.some(d => Math.hypot(d.x - px, d.y - py) < 76) && !stands.some(o => Math.abs(o.x - px) < 74 && Math.abs(o.base - py) < 90) && !w.traps.some(t => Math.abs(t.x - px) < 40 && t.y0 < py && t.y1 > py - 90); if (good) return { x: px, y: py - POST.half };
    } return null;
  }
  function setPosts(g) {
    const { id, room } = data.STAGES[g.route[g.here]], list = id in POSTS ? POSTS[id] : room ? null : USUAL$1; if (!list) return; const p = g.player, map = flow(g.world, Math.floor(p.x / TILE), MID, REGION_W, MAP_H);
    for (const [x, y] of list) { const at = seat(g, map, x, y); if (!at) continue; g.items.push({ ...at, kind: 'post', region: g.here, t: 0, still: true }); g.world.decor[g.here] = g.world.decor[g.here].filter(d => d.far || !d.side || Math.abs(d.x - at.x) > 52 || Math.abs(d.y - at.y) > 90 || d.side < 0 && d.y < at.y - 70); }
  }
  // Touched on the way past, by the pylon or by the light over it. The same one counts again once the ship has been away.
  function stepPosts(g) {
    const p = g.player; if (g.saved?.leg !== g.here) return;
    for (const o of g.items) {
      if (o.kind !== 'post') continue; const dx = Math.abs(p.x - o.x), dy = p.y - o.y; if (dx > POST.far || Math.abs(dy) > POST.far) o.left = true; if (dx > POST.wide || dy > POST.half || dy < -130 || o.on && !o.left) continue;
      const first = !o.lit; for (const q of g.items) if (q.kind === 'post') q.on = q === o; o.lit = true; o.left = false; const now = snap(g); if (!now) { o.on = false; o.lit = !first; continue; } g.saved.check = now; emit(g, 'post', { x: o.x, y: o.y, first }); emit(g, 'saved');
    }
  }

  // The story mode: a run like the others, with its regions, missions and talks written by hand (src/story), that goes on by what the player decides.
  // `g.tale` is what the story remembers, plain data with a few verbs. What is being said, and the things of the place, live in `g`. Saving and coming back are in rules/tale-save.js.
  // Nobody ever says that something will be remembered, nor what a button is for.

  const HOUR = 14 * 60 + 27, PURSE = 7; // the hour at which every clock stops, and the credits they leave the dock with
  const RING = { life: 20, every: 1.08 }, PACE$1 = { base: 1.7, letter: .056, gap: .8, lull: .55 }, TIES = 5;
  const VERBS = {
    has(who) { return this.aboard.includes(who); },
    // Whoever comes aboard is seen in colour from then on, and shows how they get on with the player.
    board(who) { if (!this.has(who)) this.aboard.push(who); this.meet(who); },
    leave(who) { this.aboard = this.aboard.filter(w => w !== who); },
    meet(who) { if (!(who in this.ties)) this.ties[who] = 0; },
    // Everybody but the player, and but those in `but`.
    all(n, but = []) { for (const w of this.aboard) if (w !== this.me && !but.includes(w)) this.rel(w, n); },
    rel(who, n) { if (who === this.me) return; this.ties[who] = clamp((this.ties[who] || 0) + n, -TIES, TIES); },
  };
  // `ways`: by which of its two regions each chapter was taken, 'A' or 'B'. `path`: the regions of the run, one for each leg, with the theme after a colon when it has one. A story kept before 0.68.0 has neither.
  const wake = data => { const S = Object.assign(Object.create(VERBS), JSON.parse(JSON.stringify(data))); S.ways ||= S.route ? { 2: S.route === 'belt' ? 'A' : 'B' } : {}; S.path ||= ['threshold', 'hour', ...S.route ? [S.route] : []]; return S; };
  const newTale = (me, name) => wake({ me, names: { ...story$1.DEFAULT_NAME, [me]: name || story$1.DEFAULT_NAME[me] }, chapter: 1, route: null, at: 'dock', flags: {}, ties: { [story$1.other(me)]: 0 }, aboard: [...story$1.TWINS], heard: [], log: [], missed: false, min: HOUR - 25, cap: HOUR - 16, used: {}, deaths: 0, paid: 0, earned: 0, wait: 0, visits: {}, ways: {}, path: ['threshold'] });

  // ── From nothing, from what was saved, or straight to a chapter ──
  const story = (me, name, how) => Object.assign(unpack({ tale: newTale(me, name) }, how), { credits: PURSE });
  // Any chapter without having played those before it: what a ship would carry by then, and what was done, as if nothing had been left undone (`PAST`). Those before it go by the same way, A or B.
  // `way`: that, or the way of each chapter that has two, by its number. `zone`: the region of the chapter (`PARTS`). `more`: what was decided otherwise.
  function past(n, way, me, name, more = {}, zone = '') {
    const S = newTale(me, name), at = c => forks(c) ? way?.[c] || (way === 'B' ? 'B' : 'A') : 'A', is = c => at(c) !== 'B', part = PARTS[n]?.[zone]; S.path = ['threshold', 'hour'];
    for (const c of Object.keys(PAST).map(Number).sort((a, b) => a - b)) { if (c > n || c === n && !part) break; const q = PAST[c]; S.chapter = c; if (c > 1) { S.ways[c] = at(c); if (c < n) S.path.push(...q.path(is(c))); } q.done(S, is(c)); }
    const list = PAST[n].path(is(n)), i = list.indexOf(part?.at); S.ways[n] = at(n); S.path.push(...!part ? list.slice(0, 1) : i < 0 ? [...list.slice(0, 2), part.at] : list.slice(0, i + 1)); if (part) S.zone = zone;
    Object.assign(S.flags, more); for (const k of part?.open || []) delete S.flags[k]; follow(S, n > 7 || n === 7 && 'CN'.includes(zone || '-')); part?.was?.(S); S.route = S.ways[2] === 'B' ? 'graveyard' : 'belt'; return Object.assign(S, { chapter: n, at: n === 2 ? 'debt' : '', opening: n > 2 && !part, min: HOUR, cap: HOUR });
  }
  const skipTo = (n, way, me, name, how, more, zone) => from(past(n, way, me, name, more, zone), how);
  // What a ship would carry by then.
  const USUAL = S => { const far = S.path.length - 3; return { level: Math.round(16 + far * 6.5), time: 420 + far * 400, credits: 60 + far * 30 }; };
  function from(S, { perks = {}, reach = 0, bench } = {}) {
    const far = S.path.length - 3, { level, time, credits } = USUAL(S), g = unpack({ leg: S.path.length - 1, tale: S }, { perks, reach, bench });
    equip(g, { ...NOTHING(), ...draft({ ...PLAN(), level, depth: 1 + far }, { seed: SEED, perks }) }); Object.assign(g, { level, time, credits, pending: [] }); g.doom += g.time; g.tier = Math.max(g.tier, 2); const s = stats(g); g.player.hull = s.hull; g.player.charges = s.charges; g.threat = threatOf(g); return g;
  }
  // How many minutes behind it comes. Each time that somebody answers it, it is nearer.
  const lead = S => { const F = S.flags, near = [3, 4, 5, 6].reduce((n, c) => n + (F['line' + c] && F['gap' + c] ? 3 : 0), 0) + (F.line7 && F.gap7 ? 2 : 0); return Math.max(3, (F.echo ? 9 : 15) + (F.dock === 'neither' ? 2.5 : 0) - near + (F.crystal === 'broken' ? 5 : 0) - (F.petition === 'went' ? 5 : 0) + (F.lead || 0)); };

  // ── Talks ──
  // What has been said, to be read again on the pause: a page for each talk, { c: chapter, m: minute, p: the region, d: 1 with the lights off, l: [[who, gesture, words, 1 from another ship + 2 the player's own answer]] }. Without anybody it is a silence: ['', 'gap', 'cut' or 'thud']. The comments of the way are not in it.
  const page = g => { const S = g.tale, q = { c: S.chapter, m: Math.floor(S.min), p: data.STAGES[g.route[g.here]].id, ...g.talk?.dim && { d: 1 }, l: [] }; (S.log ||= []).push(q); return q; }, jot = (g, ...line) => { const T = g.talk; if (!T.chat) (T.page ||= page(g)).l.push(line); }, hushed = (T, kind) => T.page?.l.push(['', kind, '']);
  // `then`: what comes after it. A talk with `stop` holds the run (`g.state` is 'talk') and goes on with a button; the others go by while flying.
  function say(g, scene, then) { g.talks.push({ scene, then }); }
  // Whoever slept a hundred years and likes the player best: they are the ones who can say how it was.
  const SLEPT = ['kryx', 'pilot', 'kryllian', 'bloomstrider', 'valerius', 'joric', 'celestiari', 'amaranth', 'kurogane', 'kaelen', 'ethereal', 'volkov', 'rift-spinner']; const friend = S => SLEPT.filter(w => S.has(w)).sort((a, b) => (S.ties[b] || 0) - (S.ties[a] || 0))[0] || 'captain';
  const hang = g => { if (g.talk && !g.talk.stop) end(g, true); };
  // A line in the language of the game, with the names in their place. What is kept (`S.log`, `S.heard`) is the line as it was written, so that it can be read in any language and the Devourer says the very same words.
  // `me` and `box` choose between the forms of a sentence: whether the player is Kai or Juno, and who signed as captain.
  const words = (S, t) => lang.tr(t, { K: S.names.hero, J: S.names.heroine, ME: S.names[S.me], BEST: lang.tr(S.best || ''), showers: S.fuel ?? 0, OTHER: S.names[story$1.other(S.me)], me: S.me, box: S.flags.box, min: lead(S), times: S.deaths + 1 });
  // A talk that has begun is not heard again by whoever is killed: `S.begun` is the ones of this life, with what was answered in each, and `S.over` those of the lives before.
  // The next time it goes by at once, with all that it changes, up to a question that nobody had answered yet. What is said on waking up again (`again`) is always said.
  const opening = list => { for (const l of list) { const q = Array.isArray(l) ? l : l.lines && opening(l.lines); if (q) return q; } return null; };
  const tag = scene => { const l = !scene.chat && !scene.again && opening(scene.lines); return l ? `${l[0]}:${l[2].slice(0, 60)}:${scene.lines.length}` : ''; };
  function heardBefore(g, T, answers) {
    const S = g.tale, own = [...answers]; while (T.left.length) {
      const l = T.left.shift(); if (Array.isArray(l)) { const [w, mood, raw] = l, who = w === 'me' ? S.me : w === 'other' ? story$1.other(S.me) : w === 'friend' ? friend(S) : w; jot(g, who, mood, raw, +(who !== 'note' && !S.has(who))); if (mood) S.heard.push([who, mood, raw]); continue; }
      if (l.when && !l.when(S)) continue; l.act?.(S); if (l.lines) T.left.unshift(...l.lines); if (l.gap) hushed(T, 'gap'); if (l.off) hushed(T, 'cut'); if (l.thud) hushed(T, 'thud'); if (!l.ask && !l.ring) continue;
      if (!own.length) { T.left.unshift(l.ask ? { ask: l.ask } : { ring: l.ring, mine: l.mine }); return false; } const a = own.shift(); if (l.ring) { S.flags[l.ring] = !!a; continue; }
      const o = l.ask(S)[a]; if (!o) continue; jot(g, S.me, o.say ? o.mood : 'neutral', o.say || '…', 2); o.act?.(S); T.left.unshift(...(o.lines || []));
    } while (S.heard.length > 60) S.heard.shift(); return true;
  }
  function begin(g) {
    const { scene, then } = g.talks.shift(), S = g.tale, id = tag(scene), was = id && S.over?.[id], T = g.talk = { stop: !!scene.stop, dim: !!scene.dim, chat: !!scene.chat, left: [...scene.lines], then, line: null, ask: null, ring: null, t: 0, life: 0 };
    if (id) { T.said = (S.begun ||= {})[id] = was ? [...was] : []; if (was && heardBefore(g, T, was)) { g.talk = null; g.fold = true; g.breath = .05; then?.(); S.wait = Math.min(S.wait, .3); return; } }
    if (T.stop) g.state = 'talk'; emit(g, 'visor', { stop: T.stop, chat: T.chat }); next(g);
  }
  function end(g, cut) {
    const T = g.talk; g.talk = null; g.breath = PACE$1.lull; if (!T.chat) g.fold = true; if (T.stop) { g.state = 'play'; g.player.inv = Math.max(g.player.inv, .9); } if (!cut) T.then?.();
    if (T.stop && g.talks[0]?.scene.stop) begin(g); else { if (T.stop && T.far) emit(g, 'unlink'); emit(g, 'visoroff'); }
  }
  const pause = (T, secs) => { T.line = null; T.more = null; T.t = 0; T.life = secs; };
  // One box of the visor. A long line goes in several, and in the log it is one.
  const box = (g, T, l, text) => { T.line = { ...l, text }; T.off = false; T.t = 0; T.life = PACE$1.base + text.length * PACE$1.letter; T.n = (T.n || 0) + 1; emit(g, 'line', { who: l.who }); };
  function next(g) {
    const T = g.talk, S = g.tale; if (!T) return; T.ask = null; if (T.more?.length) { box(g, T, T.line, T.more.shift()); return; }
    while (T.left.length) {
      const l = T.left.shift();
      if (Array.isArray(l)) {
        const [w, mood, raw, mine] = l, who = w === 'me' ? S.me : w === 'other' ? story$1.other(S.me) : w === 'friend' ? friend(S) : w, [text, ...more] = story$1.boxes(words(S, raw)); if (who === 'note' && T.chat) continue; const holo = who !== 'note' && !S.has(who); T.more = more; box(g, T, { who, mood, holo }, text); jot(g, who, mood, raw, +holo + (mine ? 2 : 0));
        if (mood) { S.heard.push([who, mood, raw]); if (S.heard.length > 60) S.heard.shift(); } if (holo && !T.far?.includes(who)) { (T.far ||= []).push(who); emit(g, 'link', { who }); } return;
      }
      if (l.when && !l.when(S)) continue; l.act?.(S); if (l.lines) T.left.unshift(...l.lines);
      if (l.ask) { T.ask = l.ask(S).map(o => ({ ...o, raw: o.say, say: o.say && words(S, o.say) })); return; }
      if (l.gap) { pause(T, PACE$1.gap); hushed(T, 'gap'); return; } if (l.off) { T.off = true; T.far = null; emit(g, 'cut'); pause(T, 1.1); hushed(T, 'cut'); return; } if (l.thud) { emit(g, 'thud'); pause(T, .8); hushed(T, 'thud'); return; }
      if (l.ring) { T.ring = { id: l.ring, t: 0, next: 0, mine: !!l.mine }; return; }
    }
    end(g);
  }
  // A whole scene at once, for the screens that play it out of the game: [who, gesture, words, from another ship], and ['', 'gap', 'cut' or 'thud'] for what is not said. Nothing can be answered in it.
  function reel(S, scene) {
    const out = [], left = [...scene.lines]; while (left.length) {
      const l = left.shift(); if (Array.isArray(l)) { const [w, mood, raw] = l, who = w === 'me' ? S.me : w === 'other' ? story$1.other(S.me) : w === 'friend' ? friend(S) : w; for (const text of story$1.boxes(words(S, raw))) out.push([who, mood, text, who !== 'note' && !S.has(who)]); continue; }
      if (l.when && !l.when(S)) continue; l.act?.(S); if (l.lines) left.unshift(...l.lines); if (l.gap) out.push(['', 'gap', '']); if (l.off) out.push(['', 'cut', '']); if (l.thud) out.push(['', 'thud', '']);
    } return out;
  }
  // The run may be waiting for it, so whoever draws it calls this too.
  function stepTalk(g, dt) {
    const T = g.talk; if (!T || T.ask) return; if (T.ring) { if (sound(g, T.ring, dt)) { T.said?.push(0); g.tale.flags[T.ring.id] = false; T.ring = null; next(g); } return; }
    T.t += dt; if (T.t > T.life && (!T.line || !T.stop)) next(g);
  }
  // A call: it rings for twenty seconds, and stops. True when nobody has answered. One that the player may make (`mine`) does not ring: it waits as long, and that is all.
  function sound(g, r, dt) { r.t += dt; if (r.t >= RING.life) return true; if (!r.mine && r.t >= r.next) { r.next += RING.every; emit(g, 'ring'); } return false; }
  function ring$1(g, who, then) { const was = g.tale.over?.['ring:' + who]; if (was) { (g.tale.begun ||= {})['ring:' + who] = was; then(!!was[0]); return; } g.ring = { who, t: 0, next: 0, then }; }
  const pickUp = (g, yes) => { const r = g.ring; g.ring = null; (g.tale.begun ||= {})['ring:' + r.who] = [+yes]; if (yes) emit(g, 'pickup'); else page(g).l.push([r.who, '', '', 1]); r.then(yes); };
  // The button of the visor: it answers, chooses or goes on. True when there was something to do.
  function press(g, i = 0) {
    const T = g.talk; if (g.ring) { pickUp(g, true); return true; } if (!T) return false;
    if (T.ring) { emit(g, 'pickup'); T.said?.push(1); g.tale.flags[T.ring.id] = true; T.ring = null; next(g); return true; }
    if (T.ask) { const o = T.ask[i]; if (!o) return false; T.said?.push(i); if (!o.say) jot(g, g.tale.me, 'neutral', '…', 2); o.act?.(g.tale); T.left.unshift(...(o.say ? [[g.tale.me, o.mood, o.raw, true]] : []), ...(o.lines || [])); next(g); return true; }
    if (T.line) { next(g); return true; } return false;
  }

  // ── The run ──
  const at = (g, x, y) => ({ x: (g.here * REGION_W + x) * TILE, y: y * TILE }), away$1 = (g, o) => Math.hypot(o.x - g.player.x, o.y - g.player.y);
  // A door to a chapter that is not in the game yet is where it ends for now.
  const inFront = g => { const W = g.world.lane; return Math.min(g.lane.x + g.view.w * .5, W.heart ? W.x0 + W.heart.at - W.heart.wide / 2 - 62 : 1e9); };
  const doorway = (g, to, y, more = {}) => g.portals.push({ to, ...more.chap > last() ? { end: data.STAGES[to].id } : {}, x: g.lane ? inFront(g) : (g.here * REGION_W + (home(g).room ? ROOM.x1 - 7 : END - 9)) * TILE, y: (MID + y) * TILE, leg: g.here, t: 0, ...more });
  // A step of the region is done: the third one opens the hall of its boss.
  function stepDone(g, x, y, n = g.beacons[g.here] + 1) { const whole = n > g.beacons[g.here] + 1; mint(g, whole ? data.TOKENS.mission : data.TOKENS.step, x, y); bank(g, whole ? data.CORES.mission : data.CORES.step, x, y); g.beacons[g.here] = Math.min(3, n); g.credits += 5; g.tale.earned = (g.tale.earned || 0) + 5; emit(g, 'beacon', { x, y, count: n, mission: 'story' }); }
  // A region has just been reached, by a portal of the story (`o`: which chapter it opens, and by which of its two ways), or the run starts there.
  function land(g, leg, o) {
    const S = g.tale; Object.assign(g, { talks: [], talk: null, ring: null, breath: .4, hold: true, hush: 1, still: false, sheathed: false, aim: null, goal: '', count: null, places: {}, slain: true, chat: null, peace: false }); g.round[leg] = 1; g.missions[leg] = null; S.paid = 0; S.path.length = Math.min(S.path.length, leg + (o ? 0 : 1)); if (o) S.path.push(data.STAGES[o.to].id + (o.theme ? ':' + o.theme : ''));
    if (o) { S.begun = {}; S.over = {}; }
    if (o?.door) { S.flags.door = o.door; S.flags.stays = o.door === 'silent' ? S.me : story$1.other(S.me); S.flags.mine = o.door === 'silent'; } if (o?.chap) { S.chapter = o.chap; S.zone = o.zone || ''; if (!o.zone) S.ways[o.chap] = o.way || 'A'; if (o.chap === 2) S.route = data.STAGES[o.to].id; else { if (o.zone === 'L') S.detour = { at: S.at, lit: g.beacons[leg - 1] }; S.at = o.back ? S.detour.at : ''; S.part = 0; S.opening = !o.zone && !o.back; } } if (home(g, leg).lane) enterLane(g); firstLook(g);
    if (leg === 1) { one$1.inside(g, S); return; } S.said = false; chapter(S).enter(g, S); if (o?.back) { g.beacons[leg] = S.detour.lit; S.flags.throat = true; S.flags.lead = (S.flags.lead || 0) + AHEAD; g.doom += AHEAD * 60; keep$1(g); } if (!home(g, leg).lane && !g.peace) setPosts(g);
  }
  // A call lasts what it lasts, and it is seen.
  const calling = g => { const r = g.ring || g.talk?.ring; if (r) g.count = { label: lang.tr('The call ends'), left: Math.max(0, RING.life - r.t), runs: true }; };
  function stepTale(g, dt) {
    if (g.state !== 'play') return; const S = g.tale;
    if (g.ring && sound(g, g.ring, dt)) pickUp(g, false);
    if (g.talk) { if (g.talk.chat && boss(g)) end(g, true); else stepTalk(g, dt); } else if (g.talks.length && !g.ring && (g.breath -= dt) <= 0) begin(g);
    if (g.state !== 'play') return; S.min = Math.min(S.cap, S.min + dt * (S.pace || 1 / 11)); S.wait = Math.max(0, S.wait - dt); g.noise = 1; g.count = null; chapter(S).step(g, S, dt); calling(g); stepPosts(g); turnLeaf(g, dt);
    // While somebody speaks, fewer come.
    g.hush = g.still ? 0 : g.talk && !g.talk.chat || g.ring ? .4 : g.noise; if (g.state === 'play') stepChatter(g, dt);
  }

  // The Devourer: at fifteen minutes, and ten more for each region left behind, it comes for the ship and does not stop. Walls do not hold it and it goes through the
  // portals. Its hide turns almost everything away; it has to be cracked, and killed while it is open. Numbers in data/routes.js.
  // It wakes a minute before, arrives, and follows the ship to the next leg a few seconds later.
  function stepHunt(g, dt) {
    if (g.beast || g.slain) return; const left = g.doom - g.time;
    if (!g.woken && left < data.DEVOURER.warn && g.time > 1) { g.woken = true; emit(g, 'wake', { left: Math.ceil(left) }); } if (left > 0) return;
    g.scent ||= { wait: 0 }; if ((g.scent.wait -= dt) > 0) return; const s = g.scent, p = g.player, first = s.hp == null, x = p.x - p.dir * (g.view.w + 170), f = spawn(g, 'devourer', x, clamp(p.y, 90, MAP_H * TILE - 90), { plain: true, crack: s.crack || 0, open: 0, inhale: 0, wait: 2.4, a: p.dir > 0 ? 0 : Math.PI, dir: p.dir });
    if (!first) { f.hp = s.hp; f.t = s.t; } g.beast = f; g.scent = null; g.event = null; for (const o of g.foes) if (o.kind === 'keeper') o.gone = true; emit(g, first ? 'beast' : 'beastback', { x: f.x, y: f.y });
  }
  // Every region left behind puts it further away, until it has arrived.
  function shake(g) { if (g.beast || g.slain || g.scent) return; const more = data.DEVOURER.extra + data.DEVOURER.perk * (g.perks.trail || 0), lost = g.woken; g.doom += more; g.woken = false; emit(g, 'trail', { more, lost }); }
  // How much of a blow gets through, and what it does to the hide.
  function crack(g, f, crit, id) {
    if (f.open > 0) return 1; const k = g.scale ? data.DEVOURER.scale : 1; f.crack += k * (id === 'dark' ? data.DEVOURER.dark : id === 'reflect' ? data.DEVOURER.bite : crit ? data.DEVOURER.crit : 0);
    if (f.crack >= 1) { f.crack = 0; f.open = data.DEVOURER.open; f.dash = f.mark = f.inhale = 0; emit(g, 'beastopen', { x: f.x, y: f.y }); return 1; } return data.DEVOURER.closed;
  }
  function slay(g, f) {
    g.beast = null; g.slain = true; g.bullets.length = g.lashes.length = g.zones.length = 0; mend(g, 1e6); for (let i = 0; i < 8; i++) drop(g, f.x + Math.cos(i * .785) * 60, f.y + Math.sin(i * .785) * 36, 'core', data.CORES.devourer / 8);
    const p = g.player, inside = within$1(g.here, f.x, f.y, 90), x = inside ? f.x : p.x, y = inside ? f.y : p.y; drop(g, p.x + p.dir * 40, p.y, 'jewel'); tearPortal(g, data.STAGE.maw, x, y); emit(g, 'slain', { x: f.x, y: f.y });
  }
  const THINK$1 = {
    devourer(g, f, dt, v) {
      const p = g.mark || g.player, d = Math.hypot(p.x - f.x, p.y - f.y), rage = f.hp < f.maxHp * .5, deep = 1 + Math.min(.7, f.t / 260), go = (a, k) => { f.x += Math.cos(a) * k * dt; f.y += Math.sin(a) * k * dt; }; f.wait -= dt; f.phase = rage ? 2 : 1;
      if (f.open > 0) { f.open -= dt; f.core = true; go(aim(g, f), v * .3); if (Math.abs(p.x - f.x) > 40) f.dir = Math.sign(p.x - f.x); if (f.open <= 0) { f.core = false; f.wait = .8; emit(g, 'beastshut', { x: f.x, y: f.y }); } if (f.wait < 0) { f.wait = 1.5; for (let i = 0; i < 9; i++) bullet(g, f.x, f.y, aim(g, f) + (i - 4) * .3, 96, 4, 'veil'); } return; }
      f.crack = Math.max(0, f.crack - data.DEVOURER.mend * dt); f.hp = Math.min(f.maxHp, f.hp + f.maxHp * data.DEVOURER.heal * dt);
      if (f.dash > 0) { f.dash -= dt; go(f.a, 380 * deep); return; } if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) { f.dash = .95; emit(g, 'lash'); } return; }
      if (f.inhale > 0) { f.inhale -= dt; f.dir = Math.sign(p.x - f.x) || 1; go(aim(g, f), v * .5); if ((f.puff = (f.puff || 0) - dt) < 0) { f.puff = .3; f.turn = (f.turn || 0) + .5; for (let i = 0; i < 4; i++) bullet(g, f.x, f.y, f.turn + i * 1.5708, 84, 4, 'veil'); } return; }
      // It turns slowly: whoever flies round it gets behind its jaws.
      f.a = turnTo(f.a ?? aim(g, f), aim(g, f), (d > 420 ? 3 : 1.25) * dt); go(f.a, v * deep * (d > 640 ? 2.6 : d > 330 ? 1.5 : 1)); if (Math.abs(Math.cos(f.a)) > .15) f.dir = Math.sign(Math.cos(f.a)); if (f.wait > 0 || d > 620) return;
      const n = f.beat = (f.beat || 0) + 1, act = n % 5, mouth = f.x + f.dir * 190;
      if (act === 1 || act === 3 && rage) { f.mark = rage ? .65 : .85; f.a = aim(g, f); f.dir = Math.sign(Math.cos(f.a)) || 1; f.wait = rage ? 1.1 : 1.8; emit(g, 'warn'); }
      else if (act === 2) { f.dir = Math.sign(p.x - f.x) || 1; for (const q of rage ? [-70, 0, 70] : [0]) g.lashes.push({ y: p.y + q, h: rage ? 16 : 24, t: 0, warn: 1.1, life: 1.9, x: f.x + f.dir * 190, dir: f.dir, look: 'green', dmg: 1.3 }); emit(g, 'warn'); f.wait = 2.6; }
      else if (act === 3) { for (let i = 0; i < 6; i++) spawn(g, i % 2 ? 'spore' : 'parasite', mouth, f.y + (i - 2.5) * 16, { a: aim(g, f) + (i - 2.5) * .4, dir: f.dir, wave: 30, plain: true }); f.wait = 1.7; }
      else if (act === 4) { f.inhale = 3; emit(g, 'gravity'); f.wait = 1; }
      else { const m = 30, hole = Math.floor(g.rng() * m); for (const w of rage ? [0, 1] : [0]) for (let i = 0; i < m; i++) if ((i - hole + w * 9 + m) % m > 4) bullet(g, f.x, f.y, i / m * 6.2832, 104 - w * 26, 4, 'veil'); f.wait = 1.5; }
    },
  };

  // The way of the run: which two portals open after each boss, and what happens on going through one.
  // `g.route[leg]` is the region of each leg, and `g.depths[leg]` its step: how hard it is. The way back does not exist.
  // `hold`: seconds inside before it takes the ship, so that whoever flies past at full speed does not go in by accident.
  const PORTAL = { w: 34, h: 58, wait: 1.1, hold: .45 };
  const MAIN = [0, 1, 2, 3]; // The way a test or a tool takes when it does not say.
  const home = (g, leg = g.here) => data.STAGES[g.route[leg]];
  const depth = (g, leg = g.here) => g.depths[leg], grade = (g, leg = g.here) => data.gradeAt(g.depths[leg]), crowdOf = g => home(g).room ? [0, 0] : data.crowdAt(depth(g));
  const bossLife = (kind, d) => data.FOES[kind].hp * data.bossAt(d) / data.BOSS_HP[Math.min(data.FOES[kind].at, 3)];
  // Half way between what the clock asks and what the level asks; if they are far apart, nearer the greater.
  const blend = (a, b) => { const top = Math.max(a, b), low = Math.min(a, b), [from, to] = data.RIVAL.apart, far = Math.max(0, Math.min(1, (top / low - from) / (to - from))), mean = (top + low) / 2; return mean + (top - mean) / 2 * far; };
  const levelLife = (kind, life, level) => blend(life, data.FOES[kind].hp / data.BOSS_HP[Math.min(data.FOES[kind].at, 3)] * data.RIVAL.life * level ** 3);
  const levelBlow = level => blend(1, Math.min(data.RIVAL.most, 1 + data.RIVAL.blow * Math.max(0, level - data.RIVAL.calm)));
  // Secret rooms and the Slipstream are extras: they take no step of the run.
  const extra = k => !!(data.STAGES[k].room || data.STAGES[k].lane), regions = route => route.filter(k => !extra(k));
  const depthsOf = route => route.map((_, i) => extra(route[i]) ? regions(route.slice(0, i)).length : regions(route.slice(0, i + 1)).length - 1);
  const dice = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // The secret way that the regions taken so far have opened, if there is one that has not been used.
  function secretOf(route) { const names = regions(route).map(k => data.STAGES[k].id), hit = data.SECRETS.find(s => !route.includes(data.STAGE[s.to]) && s.path.length <= names.length && s.path.every((id, i) => names[names.length - s.path.length + i] === id)); return hit && !data.STAGES[route.at(-1)].room ? data.STAGE[hit.to] : null; }
  // Where the two portals of this leg lead: { to: region or 'win', secret }.
  function choices(g) {
    const route = g.route, next = regions(route).length, r = dice(g.seed * 97 + next * 13 + 5), last = regions(route).slice(-2), fits = s => s.at && (next < data.WAY ? s.at.includes(next) : s.at.some(n => n > 0)) || s.needs && g.known[s.needs] && next > data.WAY;
    if (route.length >= LEGS - 2) return [{ to: 'win' }]; let pool = data.STAGES.map((s, i) => i).filter(i => !extra(i) && fits(data.STAGES[i])), fresh = pool.filter(i => !last.includes(i)); if (fresh.length >= data.OPTIONS) pool = fresh; for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    // The secret region comes first of all once it is open. If a step had a single region, any other one fills the gap.
    pool.sort((a, b) => !!data.STAGES[b].needs && !route.includes(b) ? 1 : !!data.STAGES[a].needs && !route.includes(a) ? -1 : 0); if (pool.length < data.OPTIONS) pool.push(...data.STAGES.map((s, i) => i).filter(i => data.STAGES[i].at && !data.STAGES[i].at.includes(0) && !pool.includes(i)));
    const out = next < data.WAY ? pool.slice(0, data.OPTIONS).map(to => ({ to })) : [{ to: 'win' }, { to: pool[0] }], hidden = secretOf(route); if (hidden != null) out[1] = { to: hidden, secret: true }; return r() < .5 ? out : out.reverse();
  }
  // The Slipstream opens as a third portal, between the other two.
  const drifts = g => { const n = regions(g.route).length; return n >= data.DRIFT.first && (n - data.DRIFT.first) % data.DRIFT.every === 0 && !extra(g.route.at(-1)) && g.route.length < LEGS - 3; };
  // At the end of the long throat there is only one: to the Slipstream, by its hardest way.
  function openPortals(g, leg = g.here) { if (g.tale) return; if (home(g, leg).tunnel) { g.portals.push({ to: data.STAGE.slipstream, theme: data.DEEP.id, secret: true, ...wayOut$1(leg), leg, t: 0 }); return; } const x = (leg * REGION_W + (home(g, leg).room ? ROOM.x1 - 7 : END - 9)) * TILE, all = choices(g), gap = home(g, leg).room ? 7 : 13; all.forEach((o, i) => g.portals.push({ ...o, x, y: (MID + (all.length > 1 ? (i ? gap : -gap) : 0)) * TILE, leg, t: 0 })); if (drifts(g)) g.portals.push({ to: data.STAGE.slipstream, lane: true, x: x + 34, y: MID * TILE, leg, t: 0 }); }
  // A portal in the open, near a point the ship can reach.
  function tearPortal(g, to, x, y) { if (g.tale) return; const p = g.player, m = g.flow; let best = null; for (let i = 0; i < 90; i++) { const a = i * 2.4, d = 60 + i * 3, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .8, tx = Math.floor(px / TILE) - m.x0, ty = Math.floor(py / TILE) - m.y0, k = tx >= 0 && ty >= 0 && tx < m.W && ty < m.H ? m.dist[ty * m.W + tx] : -1; if (k < 0 || solid(g, px, py - 40) || solid(g, px, py + 40) || Math.hypot(px - p.x, py - p.y) < 90) continue; best = [px, py]; break; } best ||= [p.x + p.dir * 100, p.y]; g.portals.push({ to, secret: false, torn: true, x: best[0], y: best[1], leg: g.here, t: 0 }); }
  function stepPortals(g, dt) { const p = g.player; for (const o of g.portals) { o.t += dt; if (o.mute) continue; const inside = o.t > PORTAL.wait && ((p.x - o.x) / PORTAL.w) ** 2 + ((p.y - o.y) / PORTAL.h) ** 2 < .9; o.held = inside ? (o.held || 0) + dt : Math.max(0, (o.held || 0) - dt * 2); if (o.held > PORTAL.hold) { cross(g, o); return; } } }
  // Everything of the leg that is left behind disappears, and the next one is built.
  function cross(g, o) {
    const p = g.player; if (o.to === 'win') { g.state = 'win'; emit(g, 'win'); return; } if (o.end) { g.state = 'told'; g.tale.next = o.end; emit(g, 'told'); return; } if (!extra(g.route[g.here])) shake(g); wake$3(g); if (g.classic) pack$1(g, o); g.lane = null; const old = g.here, leg = old + 1, beast = g.beast; g.route.push(o.to); g.depths = depthsOf(g.route); const s = data.STAGES[o.to];
    const usual = g.world.theme; g.world.theme = o.theme || usual; buildRegion(g.world, leg, o.to); g.world.theme = usual; wipe(g.world, old); g.here = leg; g.stage = leg; g.pass = null; g.portals.length = 0; g.foes.length = g.shots.length = g.bullets.length = g.items.length = g.lines.length = g.beams.length = g.lashes.length = g.snares.near.length = g.snares.drops.length = g.rays.length = g.zones.length = g.darks.length = 0;
    g.cover = g.snares.front = null; p.x = (leg * REGION_W + (s.room ? ROOM.x0 + 4 : 12)) * TILE; p.y = MID * TILE; p.dir = 1; p.vx = 27; p.kx = p.ky = 0; p.vy = 0; p.inv = Math.max(p.inv, 1.4); p.trail.length = 0; g.past = []; for (const q of [...g.options, ...g.allies]) { q.x = p.x - 20; q.y = p.y; } g.shards = g.shards.filter(q => q.pulled); for (const q of g.shards) { q.x = p.x - 60 - g.rng() * 60; q.y = p.y + (g.rng() - .5) * 90; }
    Object.assign(g, { stay: 0, eventWait: 16, event: null, dark: 0, cargo: 0, load: null, hauler: null, depot: null, decoy: null, pull: 0, warned: false, note: 0, spawnWait: 1.2 }); g.round[leg] = g.beacons[leg] = g.bossOf[leg] = 0; g.flow = flow(g.world, Math.floor(p.x / TILE), MID, 46, 34); g.flowWait = .22;
    if (beast && !beast.gone) { g.beast = null; g.scent = { hp: beast.hp, t: beast.t, crack: beast.crack, wait: 6 }; }
    settle(g, leg); emit(g, 'cross', { x: p.x, y: p.y, to: o.to, secret: !!o.secret }); emit(g, 'stage', { index: leg, kind: o.to, depth: g.depths[leg] }); arrive(g, leg, o);
  }
  // What a leg starts with: its first mission, or in a secret room the portals at its end.
  function arrive(g, leg, o) { if (g.tale) { land(g, leg, o); return; } if (home(g, leg).lane) { enterLane(g); return; } if (home(g, leg).room) { g.bossOf[leg] = 2; g.beacons[leg] = STEPS; openPortals(g, leg); } else setMission(g, leg); }
  const nextPortal = g => g.portals.filter(o => !o.lane && !o.hid).reduce((a, b) => !a || Math.hypot(b.x - g.player.x, b.y - g.player.y) < Math.hypot(a.x - g.player.x, a.y - g.player.y) ? b : a, null);

  // The cannon that aims: it turns after the ship, draws its line, stops turning, and fires a beam. The one of the Slipstream (lane-machines.js) and the small one of the regions go by the same rule. Numbers: AIMER and LANCER, in data/lane.js.
  const PI = Math.PI, clamp$1 = (v, a, b) => Math.max(a, Math.min(b, v)), away = side => side > 0 ? PI * 1.12 : PI * .88;
  // Where it looks before it has seen anybody, and its drawings.
  const fresh = side => ({ side, a: away(side), look: 0, phase: 0 }), look$1 = g => data.LANCER.look[home(g).id] || '01';
  // How far its axis is from the ground.
  const height = (rig, k) => (rig.base[1] - rig.base[3] - 7) * k;
  function mouth(f, rig, k) { const [, , px, py, mx, my] = rig.barrel, d = Math.hypot(mx - px, my - py) * k; return [f.x + Math.cos(f.a) * d, f.y + Math.sin(f.a) * d]; }
  // `q`: the ship, or its decoy. `armed`: it has it within reach. `say`: what it tells as it warns and as it fires. True while its beam touches the ship.
  function aimAt(g, f, dt, A, rig, q, armed, say) {
    const p = g.player, dx = q.x - f.x, dy = q.y - f.y, end = A.cycle + (A.rest || 0); let goal = away(f.side); f.look += ((armed ? 1 : 0) - f.look) * Math.min(1, dt * 7); f.armed = armed;
    if (armed) { goal = Math.atan2(dy, dx); if (f.side > 0) { goal = goal > 0 ? goal < PI / 2 ? PI * 2 : PI : goal + PI * 2; goal = clamp$1(goal, PI + .05, PI * 2 - .05); } else { goal = goal < 0 ? goal < -PI / 2 ? PI : 0 : goal; goal = clamp$1(goal, .05, PI - .05); } }
    const d = goal - f.a; if (f.phase < A.lock) f.a += clamp$1(d, -A.turn * dt, A.turn * dt); const was = f.phase; f.phase = !armed && f.phase < A.warn || Math.abs(d) > .4 && f.phase < A.warn ? 0 : (f.phase + dt) % end; f.warn = f.phase > A.warn && f.phase < A.fire ? (f.phase - A.warn) / (A.fire - A.warn) : 0; f.hot = f.phase >= A.fire && f.phase < A.stop;
    if (was < A.warn && f.warn) emit(g, say[0], { x: f.x, y: f.y }); if (was < A.fire && f.hot) emit(g, say[1], { x: f.x, y: f.y }); f.ray = null; if (!f.warn && !f.hot) return false;
    const [x, y] = mouth(f, rig, A.scale), c = Math.cos(f.a), s = Math.sin(f.a); let len = 4; while (len < A.reach && !solidAt(g.world, x + c * len, y + s * len)) len += 8; f.ray = [x, y, len];
    if (!f.hot) return false; const u = clamp$1((p.x - x) * c + (p.y - y) * s, 0, len); return Math.hypot(x + c * u - p.x, (y + s * u - p.y) * 1.4) < A.r + 9;
  }
  // ── In the regions ── It goes at the pace of the ship, as everything there that must be dodged (tempo.js).
  function lancer(g, f, dt) {
    const q = g.mark || g.player, L = data.LANCER, d = Math.hypot(q.x - f.x, q.y - f.y), rig = data.RIGS[look$1(g)]; f.dir = Math.sign(q.x - f.x) || 1;
    const armed = d < L.sees && (q.y - f.y) * f.side < 34 && sight(g.world, f.x, f.y - f.side * 6, q.x, q.y); if (aimAt(g, f, dt * tempo(stats(g).speed, data.SNARE.pace.full, data.SNARE.pace.least), L, rig, q, armed, ['lancewarn', 'lance'])) hurt(g, L.dmg[0] + grade(g) * L.dmg[1], 'lash');
  }
  // Which turrets of a map are one of these: those with the longest line in front of them, away from one another. None in the first region of the run. It throws no dice, so nothing else of the map moves.
  function lancers(g, leg, marks) {
    const L = data.LANCER, step = depth(g, leg), out = new Set(); if (step < 1 || !L.look[home(g, leg).id]) return out; const many = Math.min(L.many[2], L.many[0] + L.many[1] * (step - 1));
    const free = m => { const y = m.y - m.side * 12; let best = 0; for (let i = 1; i < 8; i++) { const a = -m.side * i * PI / 8, c = Math.cos(a) * 8, s = Math.sin(a) * 8; let n = 1; while (n < 45 && !solidAt(g.world, m.x + c * n, y + s * n)) n++; best += Math.min(n * 8, L.sees); } return best / 7; };
    const list = marks.filter(m => (m.kind === 'floorgun' || m.kind === 'ceilgun') && !solidAt(g.world, m.x, m.y - m.side * TILE)).map(m => [free(m), m]).filter(([n]) => n > L.room).sort((a, b) => b[0] - a[0]);
    for (const [, m] of list) { if (out.size >= many) break; if (![...out].some(o => Math.hypot(o.x - m.x, o.y - m.y) < L.apart)) out.add(m); } return out;
  }

  // The obstacles of the Slipstream in the normal maps: the same rules (lane-teeth.js, lane-stalks.js, lane-ice.js, lane-columns.js), for a ship that comes from any side. They are not enemies: no weapon looks for them and they count for nothing. To be caught by one is a heavy blow; to brush against one that is still hurts as the beams of the map do.
  // They go at the pace of the ship, and do not always act (SNARE.pace and SNARE.wake). Where they stand, in snares-map.js. `g.snares.drops`: the honey in the air.
  const MOVE = { tooth: moveTooth, stalk: moveStalk, icicle: moveIce, column: (g, v) => { const s = columnAt(g, v), now = !s ? 0 : s.thick ? 2 : 1; if (now && now !== v.was) emit(g, now === 1 ? 'columnwarn' : 'column', { x: v.x, y: v.y, side: v.side }); v.was = now; } };
  const TOUCH$1 = { tooth: (g, f, x, y, w, h) => !!f.s && touchesTooth(f, x, y, w, h), stalk: (g, f, x, y, w, h) => !!f.bend && grazes(f, x, y, w, h), icicle: (g, f, x, y, w, h) => !!f.s && touchesIce(f, x, y, w, h), column: scorches };
  const HIT = { tooth: hitTooth, stalk: (g, f, dmg, q) => sever(g, f, q), icicle: hitIce };
  // Whether it is catching the ship, or only there: a mouth that shuts, a tentacle that goes for it, what falls, a column alight.
  const CATCH = { tooth: f => f.s === 'snap' || f.s === 'up' && f.old < data.SNARE.shut, stalk: f => !!f.hunt, icicle: f => f.s === 'fall' || f.s === 'apart', column: () => true };
  // Those near the ship.
  const snaresNear = (g, m = data.SNARE.far) => { const p = g.player; return (g.world.snares || []).filter(f => f.region === g.here && Math.abs(f.x0 - p.x) < g.view.w + m && Math.abs(f.y0 - p.y) < g.view.h + m); };
  // Whether a mouth or a tentacle is in the mood this time: all the teeth of a mouth together. `off`: seconds without the ship near.
  function minds(g, dt) {
    const B = g.snares, p = g.player, W = data.SNARE.wake, seen = new Set(); for (const f of g.world.snares) {
      if (f.region !== g.here || f.firm || f.role !== 'stalk' && !(f.role === 'tooth' && f.trap)) continue; const key = `${f.region} ${f.role === 'tooth' ? 'mouth' + f.mouth : f.x0}`, near = Math.hypot(f.x0 - p.x, f.y0 - p.y) < W.away[f.role]; let m = B.moods[key];
      if (near && !m) { B.dice ||= rng(g.seed * 7331 + 41); const bag = B.bags[f.role]?.length ? B.bags[f.role] : B.bags[f.role] = shuffle(Array.from({ length: W.bag }, (_, i) => i < W.bag * W.share), B.dice); m = B.moods[key] = { on: bag.pop(), off: 0 }; } if (!m) { f.calm = false; continue; } f.calm = !m.on; if (near) m.off = 0, seen.add(key); }
    for (const key in B.moods) if (!seen.has(key) && (B.moods[key].off += dt) > W.secs) delete B.moods[key];
  }
  function stepSnares(g, dt) {
    if (!g.world.snares?.length) return; const p = g.player, B = g.snares, pace = tempo(stats(g).speed, data.SNARE.pace.full, data.SNARE.pace.least); B.t += dt * pace; chase$2(g, dt, home(g).tunnel, stats(g).speed, pace); minds(g, dt); stepDrops(g, dt); B.near = snaresNear(g); B.rest = Math.max(0, (B.rest || 0) - dt);
    for (const f of B.near) {
      f.t += dt; f.flash = Math.max(0, f.flash - dt); f.away = 0; if (!g.lane) f.free = true; f.pace = pace; MOVE[f.role](g, f, dt * pace); if (!B.rest && p.inv <= 0 && g.state === 'play' && TOUCH$1[f.role](g, f, p.x, p.y, 12, 4)) if (CATCH[f.role](f)) { if (maul(g, data.SNARE.grab, 'snare')) B.rest = data.SNARE.rest; } else hurt(g, data.SNARE.dmg[0] + grade(g) * data.SNARE.dmg[1], 'trap');
    }
    // What fell hangs again after a while, out of sight.
    for (const f of g.world.snares) if (f.role === 'icicle' && f.s === 'bare' && !B.near.includes(f) && (f.away += dt) > data.SNARE.heal) { Object.assign(f, { s: 'hang', drop: 0, v: 0, hp: f.maxHp, bits: null, away: 0, stay: f.fate === 'stay' }); }
  }
  // Whether a blow does something to it. Teeth that are down let it through, as the ground does not; and inside a boss there are none.
  const solid$1 = f => HIT[f.role] && (f.role !== 'tooth' || f.s === 'up'), all = g => g.den ? [] : g.snares.near.filter(solid$1);
  // A shot. True when it stops there.
  function stopsShot(g, q) { if (g.den) return false; for (const f of g.snares.near) if (solid$1(f) && TOUCH$1[f.role](g, f, q.x, q.y, q.r, q.r) && HIT[f.role](g, f, q.dmg, q)) return true; return false; }
  // An explosion, a pulse: everything it reaches.
  function rattle(g, x, y, r, dmg) { for (const f of all(g)) if (TOUCH$1[f.role](g, f, x, y, r, r)) HIT[f.role](g, f, dmg, { x, y, r }); }
  // A beam of light: each one it crosses, once.
  function rake(g, x, y, len, r, dmg) { for (const f of all(g)) for (let d = 0; d <= Math.abs(len); d += 8) { const u = x + Math.sign(len) * d; if (TOUCH$1[f.role](g, f, u, y, r, r)) { HIT[f.role](g, f, dmg, { x: u, y, r }); break; } } }
  // What turns round the ship: now and then.
  function graze(g, x, y, r, dmg) { for (const f of all(g)) if (!(f.t < f.pearled) && TOUCH$1[f.role](g, f, x, y, r, r)) { f.pearled = f.t + .4; HIT[f.role](g, f, dmg, { x, y, r }); } }

  // How the enemies of each place attack. All of them give a warning: a pause, a line or a light that grows.
  const nose = f => f.x + f.dir * data.FOES[f.kind].size[0] * .42, look = f => data.FOES[f.kind].look === 'veil' ? 'veil' : 'ember', quick = g => data.RISE.swift(g.threat);
  const ready = (g, f, dt) => (f.wait -= dt) < 0 && f.clear && seen(g, f, -50);
  const face = (g, f) => { f.dir = Math.sign(g.mark.x - f.x) || 1; };
  // The large ones leave room to each other, so that each can be told apart.
  function spread(g, f, dt) { const [w, h] = data.FOES[f.kind].size; if (w < 60) return; for (const o of g.foes) { const s = data.FOES[o.kind].size; if (o === f || o.gone || !s || s[0] < 60) continue; const dx = f.x - o.x, dy = f.y - o.y, X = (w + s[0]) * .45, Y = (h + s[1]) * .55; if (Math.abs(dx) < X && Math.abs(dy) < Y) walk(g, f, (Math.sign(dx) || 1) * 16 * dt, (Math.sign(dy) || (f.id > o.id ? 1 : -1)) * 52 * dt); } }
  // Goes near the ship and stays at `gap` from it, on its height.
  function hover(g, f, dt, v, far) { const gap = far * data.paceOf('gap', g.threat); spread(g, f, dt); const d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (d > gap || !f.clear) { chase(g, f, v, dt); return; } face(g, f); heading(g, f); walk(g, f, d < gap * .7 ? -f.dir * v * dt : 0, Math.sign(g.mark.y - f.y) * v * .45 * dt); }
  // Those that shoot. `wind`: seconds of warning; then `n` rounds, one every `beat`; then it rests.
  const shoot = (g, f, a, v, r, y = 0, back = 0) => bullet(g, nose(f) - f.dir * back, f.y + y, a, v * quick(g), r, look(f));
  const GUNS = {
    pulse: { gap: 135, wind: .5, n: 1, beat: 0, rest: 3.8, round: (g, f) => shoot(g, f, aim(g, f), 150, 4) },
    // Two at a time, over and under its axis: between them there is room.
    twin: { gap: 165, wind: .45, n: 2, beat: .28, rest: 3, round: (g, f) => { for (const y of [-1, 1]) shoot(g, f, f.a, 128, 3.5, y * data.FOES[f.kind].size[1] * .36); } },
    fan: { gap: 185, wind: .8, n: 1, beat: 0, rest: 3.3, round: (g, f) => { for (let i = -2; i < 3; i++) shoot(g, f, aim(g, f) + i * .22, 112, 4); } },
    sway: { gap: 170, wind: .5, n: 3, beat: .3, rest: 3.2, round: (g, f) => { const b = shoot(g, f, f.a, 98, 4.5); if (b) b.sway = 95; } },
    barrage: { gap: 200, wind: .6, n: 3, beat: .2, rest: 3.2, round: (g, f, i) => shoot(g, f, aim(g, f), 145, 5, -14, i * 18) },
    burst: { gap: 95, wind: .6, n: 1, beat: 0, rest: 3.6, round: (g, f) => { for (let i = 0; i < 8; i++) bullet(g, f.x, f.y, i * Math.PI / 4 + f.seed, 86 * quick(g), 3, look(f)); } },
    // They stop in the air and stay there for a while.
    mines: { gap: 160, wind: .4, n: 3, beat: .25, rest: 4.6, round: (g, f, i) => { const b = bullet(g, f.x, f.y + 10, aim(g, f) + (i - 1) * .55, 190, 5.5, look(f)); if (b) b.brake = 1.7; } },
  };
  const gunner = k => (g, f, dt, v) => {
    if (f.wind > 0) { face(g, f); if ((f.wind -= dt) <= 0) { f.a = aim(g, f); f.left = k.n; f.beat = 0; } return; }
    if (f.left > 0) { if ((f.beat -= dt) <= 0) { f.beat = k.beat; k.round(g, f, k.n - f.left); f.left--; } return; }
    hover(g, f, dt, v, k.gap); if (ready(g, f, dt)) { f.wait = k.rest; f.wind = f.full = k.wind; }
  };
  // Those that throw themselves at the ship: a line shows the way, they step back and go.
  const rusher = ({ mark, back, speed, time, rest }) => (g, f, dt, v) => {
    if (f.dash > 0) { f.dash -= dt; if (walk(g, f, Math.cos(f.a) * speed * dt, Math.sin(f.a) * speed * dt)) f.dash = 0; return; }
    if (f.mark > 0) { walk(g, f, -Math.cos(f.a) * back * dt, -Math.sin(f.a) * back * dt); if ((f.mark -= dt) <= 0) f.dash = time; return; }
    chase(g, f, v, dt, .2); if (ready(g, f, dt)) { f.wait = rest; f.mark = mark; f.a = aim(g, f); face(g, f); }
  };
  // Of the common ones of every place, as the author asked: each kind has its own way of coming.
  const PASS = { fast: 4.4, over: 170, stay: 1.9, n: 3, rest: 1.3 };
  const HABITS = {
    // In wide curves, like a snake, or by fits: almost still, and all at once forward.
    weave(g, f, dt, v) { chase(g, f, v * 1.12, dt, 1.25); }, spurt(g, f, dt, v) { const u = (f.t + f.seed) % 1.5; chase(g, f, v * (u < .8 ? .3 : 2), dt, u < .8 ? .9 : .12); },
    // Round the ship, nearer and further, never still, and it fires from there.
    flutter(g, f, dt, v) {
      const m = g.mark, d = Math.hypot(m.x - f.x, m.y - f.y), { gun } = data.FOES[f.kind], far = 112 * data.paceOf('gap', g.threat); heading(g, f); if (d > far * 2.1 || !f.clear) { chase(g, f, v * 1.15, dt, .5); return; }
      const way = f.seed > Math.PI ? 1 : -1, a = Math.atan2(f.y - m.y, f.x - m.x) + way * (.55 + Math.sin(f.t * 2.3 + f.seed) * .35), r = far + Math.sin(f.t * 1.7 + f.seed * 2) * 34, x = m.x + Math.cos(a) * r - f.x, y = m.y + Math.sin(a) * r + Math.sin(f.t * 8 + f.seed) * 10 - f.y, l = Math.hypot(x, y) || 1; walk(g, f, x / l * v * 1.5 * dt, y / l * v * 1.5 * dt); face(g, f);
      if (ready(g, f, dt)) { f.wait = gun.wait; bullet(g, f.x + f.dir * 10, f.y, aim(g, f), gun.v * 1.12 * quick(g), 3, gun.look); }
    },
    // Past the ship at full speed, some shots from behind it, and it goes away to come again.
    pass(g, f, dt, v) {
      const m = g.mark, dx = m.x - f.x, { gun } = data.FOES[f.kind]; heading(g, f); if (f.dash > 0) { f.dash -= dt; const past = Math.sign(dx) !== f.dir && Math.abs(dx) > PASS.over; if (walk(g, f, f.dir * v * PASS.fast * dt, Math.sin(f.t * 3) * 30 * dt) & 1 || past || f.dash <= 0) { f.dash = 0; f.stay = PASS.stay; f.left = PASS.n; f.beat = .35; face(g, f); } return; }
      if (f.stay > 0) { f.stay -= dt; face(g, f); walk(g, f, -f.dir * v * .35 * dt, Math.sign(m.y - f.y) * v * .5 * dt); if (f.left > 0 && f.clear && (f.beat -= dt) <= 0) { f.beat = .42; f.left--; for (let i = 0; i < gun.n; i++) bullet(g, f.x + f.dir * 14, f.y, aim(g, f) + (i - (gun.n - 1) / 2) * gun.fan, gun.v * 1.12 * quick(g), 3, gun.look); } return; }
      if (Math.abs(dx) > 250 || !f.clear) { chase(g, f, v * 1.2, dt); f.rest = Math.max(f.rest || 0, .3); return; } face(g, f); const off = f.y - m.y; walk(g, f, -f.dir * v * .25 * dt, ((Math.abs(off) < 46 ? Math.sign(off) || 1 : Math.abs(off) > 90 ? -Math.sign(off) : 0) * v * 1.1 + Math.sin(f.t * 5 + f.seed) * 26) * dt); if ((f.rest = (f.rest ?? .4) - dt) <= 0) { f.rest = PASS.rest; f.dash = 2.6; }
    },
    ...Object.fromEntries(Object.entries(GUNS).map(([id, k]) => [id, gunner(k)])),
    charge: rusher({ mark: .6, back: 42, speed: 265, time: .62, rest: 3.1 }), ram: rusher({ mark: .7, back: 0, speed: 205, time: 1.5, rest: 3.8 }),
    // Crosses the screen in wide curves and comes back.
    wave(g, f, dt, v) { heading(g, f); if (!f.clear) { chase(g, f, v, dt); return; } const d = g.mark.x - f.x; if (Math.sign(d) !== f.dir && Math.abs(d) > 170) f.dir *= -1; if (walk(g, f, f.dir * v * dt, (Math.cos(f.t * 3.1 + f.seed) * 105 + Math.max(-1, Math.min(1, (g.mark.y - f.y) / 40)) * 34) * dt) & 1) f.dir *= -1; },
    // Gives birth to three, and not for ever.
    mother(g, f, dt, v) { if (f.wind > 0) { if ((f.wind -= dt) <= 0 && g.foes.length < 400) for (let i = -1; i < 2; i++) spawn(g, data.FOES[f.kind].lays, f.x, f.y + i * 13, { dir: f.dir, wait: .8 + i * .3, plain: true, child: true }); return; } hover(g, f, dt, v, 190); if (ready(g, f, dt) && (f.born || 0) < 4) { f.wait = 5.4; f.wind = f.full = .7; f.born = (f.born || 0) + 1; } },
    // A thin line first, and then the beam. The walls stop it, and to destroy it in time puts it out.
    ray(g, f, dt, v) { if (f.wind > 0) { f.wind -= dt; return; } hover(g, f, dt, v, 230); if (Math.abs(g.mark.y - f.y) < 26 && g.lashes.length < 5 && ready(g, f, dt)) { const x = nose(f), len = rayLength(g.world, x, f.y, f.dir, 620); if (len < 60) return; f.wait = 4.6; f.wind = f.full = 1.2; g.lashes.push({ x, y: f.y, h: 6, dir: f.dir, len, by: f, t: 0, warn: .85, life: 1.25, dmg: .6, look: data.FOES[f.kind].look }); } },
  };
  // Those with a single weak point: it goes round them, and only what comes from its side does something. `from`: where the blow comes from.
  const spotAngle = f => f.t * .55 + f.seed;
  const guarded = (f, from) => { const a = Math.atan2(from.y - f.y, from.x - f.x) - spotAngle(f); return Math.cos(a) < .3; };

  // The surprises of the way: one at a time, with a pause between them. All the numbers are in src/datos.
  const zone$1 = (g, x, y, r, warn, look, dmg) => g.zones.push({ x, y, r, warn, t: 0, life: warn + .4, look, dmg });
  const START = {
    // A wall of fast ones that crosses the whole screen, with a gap.
    swarm(g) { const p = g.player, dir = g.rng() < .6 ? -p.dir : p.dir, rows = Math.floor(g.view.h * 2 / 26), gap = 2 + Math.floor(g.rng() * (rows - 6)), kind = home(g).rush; for (let wave = 0; wave < 3; wave++) for (let i = 0; i < rows; i++) { if (Math.abs(i - gap - wave * 2) < 3) continue; const x = p.x - dir * (g.view.w + 50 + wave * 70 + g.rng() * 20), y = p.y - g.view.h + 13 + i * 26; if (within$1(g.here, x, y, 30) && !boxHits(g.world, x, y, 7, 7)) spawn(g, kind, x, y, { dir, wave: 8, phase: i, rush: true, plain: true }); } },
    // A closed ring that shrinks towards the ship.
    ring(g) { const p = g.player, n = 26 + Math.round(grade(g) * 5), R = Math.min(g.view.w, g.view.h) * .98, kind = home(g).veil ? 'swarmer' : 'scout'; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, x = p.x + Math.cos(a) * R * 1.15, y = p.y + Math.sin(a) * R; if (within$1(g.here, x, y, 30) && !boxHits(g.world, x, y, 7, 7)) { const f = spawn(g, kind, x, y, { plain: true }); f.hp *= 1.8; f.maxHp = f.hp; } } },
    convoy(g) { const p = g.player; g.event.left = 3; for (let i = 0; i < 3; i++) for (let k = 0; k < 20; k++) { const x = p.x + p.dir * (g.view.w * .55 + i * 80), y = p.y + (g.rng() - .5) * g.view.h * 1.2; if (within$1(g.here, x, y, 60) && !boxHits(g.world, x, y, 14, 10)) { const f = spawn(g, 'cargo', x, y, { dir: p.dir, convoy: true }); f.hp *= 1.6; f.maxHp = f.hp; break; } if (k === 19) g.event.left--; } },
    // It stands ahead of the ship, where there is room.
    well(g) { const p = g.player; g.event.x = p.x + p.dir * 210; g.event.y = p.y; for (let i = 0; i < 40; i++) { const x = p.x + p.dir * (170 + g.rng() * 160), y = p.y + (g.rng() - .5) * 260; if (within$1(g.here, x, y, 90) && !boxHits(g.world, x, y, 26, 26)) { g.event.x = x; g.event.y = y; break; } } },
    ace(g) { const p = g.player, f = spawn(g, 'ace', p.x - p.dir * (g.view.w + 60), p.y - 60, { plain: true, a: p.dir > 0 ? 0 : Math.PI, dir: p.dir }); g.event.foe = f; },
    drop(g) { const p = g.player, m = g.flow; let n = 0; for (let i = 0; i < 160 && n < 3; i++) { const a = i * 2.4, d = 230 + n * 130 + i, x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d * .7, tx = Math.floor(x / 16) - (m?.x0 || 0), ty = Math.floor(y / 16) - (m?.y0 || 0); if (!within$1(g.here, x, y, 60) || boxHits(g.world, x, y, 12, 12) || m && !(tx >= 0 && ty >= 0 && tx < m.W && ty < m.H && m.dist[ty * m.W + tx] > 0)) continue; n++; g.items.push({ kind: n === 3 ? 'module' : 'repair', x, y, t: 0, still: true, pod: 13 + n * 3, region: g.here }); } if (!n) g.event.t = 99; },
    allies(g) { const p = g.player; g.allies = [0, 1].map(i => ({ x: p.x - p.dir * (g.view.w + 40), y: p.y + (i ? 60 : -60), dir: p.dir, side: i ? 1 : -1, wait: i * .2, t: 0 })); },
  };
  const RUN = {
    meteors(g, e) { const p = g.player; if (e.beat(.3)) { const near = g.rng() < .4; zone$1(g, p.x + (near ? p.vx * .8 + (g.rng() - .5) * 90 : (g.rng() - .5) * g.view.w * 1.7), p.y + (near ? p.vy * .6 + (g.rng() - .5) * 70 : (g.rng() - .5) * g.view.h * 1.7), 24 + g.rng() * 20, 1.05, 'rock', 20); } },
    acid(g, e) { const p = g.player; if (e.beat(.42)) { zone$1(g, p.x + p.vx * (.4 + g.rng() * .8), p.y + (g.rng() - .5) * 120, 34 + g.rng() * 14, 1, 'acid', 18); zone$1(g, p.x + (g.rng() - .5) * g.view.w * 1.6, p.y + (g.rng() - .5) * g.view.h * 1.6, 40, 1.2, 'acid', 18); } },
    storm(g, e) { const p = g.player; if (e.beat(.9)) for (let i = 0; i < 4; i++) zone$1(g, p.x + p.vx * i * .45, p.y + p.vy * i * .45 + (g.rng() - .5) * 26 * i, 26, .7 + i * .14, 'bolt', 19); },
    barrage(g, e) { const p = g.player; if (e.beat(1.9)) { const dir = g.rng() < .5 ? 1 : -1, n = 3 + Math.floor(g.rng() * 2), first = g.rng() * 60 - 30; for (let i = 0; i < n; i++) { const y = p.y + first + (i - (n - 1) / 2) * 74; g.lashes.push({ y, h: 11, t: 0, warn: 1.05 + i * .12, life: 1.6 + i * .12, x: p.x - dir * (g.view.w + 40), dir, look: 'gold' }); } emit(g, 'warn'); } },
    blackout(g, e) { g.dark = 1; if (e.beat(3.4)) for (let i = 0; i < 3; i++) { const p = g.player, a = g.rng() * 6.28, x = p.x + Math.cos(a) * g.view.w * .8, y = p.y + Math.sin(a) * g.view.h * .9; if (!solid(g, x, y)) spawn(g, home(g).veil ? 'spore' : 'seeker', x, y, { a: a + 3.14, plain: true }); } },
    well(g, e, dt) {
      const p = g.player, R = 330, grow = Math.min(1, e.t / 2); const tug = (o, k, least) => { const dx = e.x - o.x, dy = e.y - o.y, d = Math.hypot(dx, dy) || 1; if (d > R || d < least) return null; const v = k * grow * (1 - d / R * .7) * dt; return [dx / d * v, dy / d * v]; };
      const t = tug(p, 105, 8); if (t) slide(g.world, p, t[0], t[1], 15, 7); for (const f of g.foes) { const i = data.FOES[f.kind]; if (f.gone || i.fixed || i.boss || i.lone || i.elite) continue; const q = tug(f, 190, 4); if (q) { f.x += q[0]; f.y += q[1]; } } for (const s of g.shards) if (!s.pulled) { const q = tug(s, 150, 14); if (q) { s.x += q[0]; s.y += q[1]; } }
      if (e.beat(.25)) { if (Math.hypot(p.x - e.x, p.y - e.y) < 34) hurt(g, 14 + grade(g) * 4, 'well'); for (const f of g.foes) if (!f.gone && !data.FOES[f.kind].boss && Math.hypot(f.x - e.x, f.y - e.y) < 46) strike(g, f, 30 + grade(g) * 40, 'trap', true); }
      if (!e.blown && e.life - e.t < 1.2) { e.blown = true; zone$1(g, e.x, e.y, 150, 1, 'bolt', 26); emit(g, 'warn'); }
    },
    ace(g, e) { const f = e.foe; if (f.gone) { if (!e.paid) { e.paid = true; if (f.hp <= 0) g.items.push({ x: f.x, y: f.y, kind: 'chest', value: 1, t: 0 }); } e.t = e.life; } else if (e.t > e.life - 1) f.leaving = true; },
    drop(g, e) { const all = g.items.filter(o => o.pod); for (const o of all) if (o.t > o.pod) { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 9, kind: 'crate' }); } if (!all.length) e.t = e.life; },
    fever(g) { g.fever = .2; g.heat = Math.max(g.heat, 1.35); },
  };
  function startEvent(g, id) { const beats = { n: 0 }; g.event = { id, t: 0, life: data.EVENTS[id].life, beat: gap => { if (g.event.t < beats.n) return false; beats.n = g.event.t + gap; return true; } }; g.recent = [id, ...g.recent].slice(0, 3); emit(g, 'event', { id }); START[id]?.(g); }
  function stepEvents(g, dt, busy) {
    g.dark = Math.max(0, (g.dark || 0) - dt * .8); g.fever = Math.max(0, (g.fever || 0) - dt); const e = g.event;
    if (e) { e.t += dt; if (e.id === 'convoy') { const left = g.foes.filter(f => f.convoy && !f.gone).length; if (!left) e.t = e.life; } if (e.t < e.life && !busy) { RUN[e.id]?.(g, e, dt); return; } if (e.foe) e.foe.leaving = true; for (const o of g.items) if (o.pod) o.gone = true; g.event = null; g.eventWait = 30 + g.rng() * 22; emit(g, 'calm', { id: e.id }); }
    if (busy) return; if ((g.eventWait -= dt) <= 0) { const list = Object.entries(data.EVENTS).filter(([id]) => !g.recent.includes(id)); let n = g.rng() * list.reduce((s, [, v]) => s + v.odds[home(g).sky], 0); for (const [id, v] of list) if ((n -= v.odds[home(g).sky]) <= 0) { startEvent(g, id); break; } }
  }
  function stepAllies(g, dt, fire) { const p = g.player; for (const a of g.allies) { a.t += dt; a.dir = p.dir; const leaving = a.t > (a.life || data.EVENTS.allies.life), tx = leaving ? a.x + 400 * a.dir : p.x - p.dir * (a.back || 34), ty = p.y + a.side * 52, k = 1 - Math.exp(-3.4 * dt); a.x += (tx - a.x) * k; a.y += (ty - a.y) * k; if (Math.abs(a.x - p.x) > g.view.w + 80 && leaving) a.gone = true; if (!leaving && (a.wait -= dt) <= 0) { a.wait = .3; fire(a); } } if (g.allies.some(a => a.gone)) g.allies = g.allies.filter(a => !a.gone); }
  // The rival flies like the player: it never stops, comes round for another pass and dodges to one side when it is hit.
  const RIVAL = { ace(g, f, dt, v) {
    const p = g.mark || g.player, d = Math.hypot(p.x - f.x, p.y - f.y); if (f.leaving) { f.x += f.dir * 330 * dt; f.y -= 40 * dt; if (Math.abs(f.x - p.x) > g.view.w + 120) f.gone = true; return; }
    if (f.flash > 0 && !(f.roll > 0) && g.time > (f.ready || 0)) { f.roll = .34; f.side = g.rng() < .5 ? -1 : 1; f.ready = g.time + 1.8; } const past = d < 110 || f.away > 0; if (d < 110) f.away = .9; f.away = (f.away || 0) - dt;
    const goal = past ? f.a : aim(g, f); f.a = turnTo(f.a, goal, 3.1 * dt); const k = v * (d > 380 ? 1.7 : 1), roll = (f.roll = (f.roll || 0) - dt) > 0 ? f.side * 230 : 0; if (walk(g, f, (Math.cos(f.a) * k - Math.sin(f.a) * roll) * dt, (Math.sin(f.a) * k + Math.cos(f.a) * roll) * dt)) f.a = turnTo(f.a, aim(g, f) + 1.2, 8 * dt); if (Math.abs(Math.cos(f.a)) > .15) f.dir = Math.sign(Math.cos(f.a));
    const { gun } = data.FOES.ace, off = Math.abs(Math.atan2(Math.sin(aim(g, f) - f.a), Math.cos(aim(g, f) - f.a))); if (f.burst > 0 && (f.tick = (f.tick || 0) - dt) <= 0) { f.tick = .1; f.burst--; for (let i = 0; i < 2; i++) bullet(g, f.x + f.dir * 18, f.y + (i ? 4 : -4), f.a, gun.v, 3); } if ((f.wait -= dt) <= 0 && d < 400 && off < .4) { f.wait = gun.wait; f.burst = 4; }
  } };

  // The bosses of the other ways. Those of the first way are in game.js, next to the rest of the enemies.
  const lane = (g, f, y, warn, h = 10, look = 'veil', from = 170, dir = f.dir) => g.lashes.push({ y, h, t: 0, warn, life: warn + .5, x: f.x + dir * from, dir, look }), zone = (g, x, y, r, warn, look, dmg) => g.zones.push({ x, y, r, warn, t: 0, life: warn + .4, look, dmg });
  const ring = (g, x, y, n, v, look, gap = 0, turn = 0, extra) => { const hole = Math.floor(g.rng() * n); for (let i = 0; i < n; i++) { if (gap && (i - hole + n) % n < gap) continue; const b = bullet(g, x, y, turn + i / n * 6.2832, v, 4, look); if (b && extra) Object.assign(b, extra); } };
  const ENGINES = {
    // Throws the wrecks it is made of; then turns its magnet on; at the end it fires on both sides and drops hulls.
    colossus(g, f, dt) {
      const step = phase(g, f); g.pull = step > 1 && f.t % 8 < 3.6 ? 60 : 0; if (!keep(g, f, dt, 260, 42)) return; const n = f.beat = (f.beat || 0) + 1, m = g.mark, nose = f.x + f.dir * 165;
      if (n % 5 === 0) { for (let i = 0; i < 5 + step * 2; i++) zone(g, m.x + (g.rng() - .5) * 340 + (i ? 0 : m.vx || 0), m.y + (i ? (g.rng() - .5) * 240 : 0), 26 + g.rng() * 14, 1 + i * .12, 'rock', 20); f.wait = 1.5; }
      else if (step > 1 && n % 5 === 2) { emit(g, 'gravity'); ring(g, f.x, f.y, 22, 84, 'ember', 4, f.t); f.wait = 1; }
      else if (step > 2 && n % 5 === 3) { for (const d of [-46, 46]) { lane(g, f, m.y + d, 1, 11, 'gold'); lane(g, f, m.y + d, 1, 11, 'gold', 170, -f.dir); } emit(g, 'warn'); for (let i = 0; i < 2; i++) spawn(g, 'boulder', f.x, f.y + (i ? 110 : -110), { plain: true, vx: f.dir * 60, vy: (i ? 1 : -1) * 26 }); f.wait = 1.7; }
      else { const c = 5 + step; for (let i = 0; i < c; i++) bullet(g, nose, f.y + (i % 2 ? 14 : -14), aim(g, f) + (i - (c - 1) / 2) * .13, 108 + (i % 3) * 16, 4); f.wait = .8; }
    },
    // Fans of shards; then it jumps to the other side of the ship; at the end its light goes through the whole hall.
    quartz(g, f, dt) {
      const step = phase(g, f); if (!keep(g, f, dt, 260, 50)) return; const n = f.beat = (f.beat || 0) + 1, m = g.mark, a = arena(f.region);
      if (step > 1 && n % 6 === 0) { emit(g, 'jump', { x: f.x, y: f.y }); const x = clamp(m.x + f.dir * 310, a.x0 + 205, a.x1 - 205); f.x = Math.abs(x - m.x) < 230 ? clamp(m.x - f.dir * 310, a.x0 + 205, a.x1 - 205) : x; f.y = clamp(m.y, a.y0 + 105, a.y1 - 105); f.dir = Math.sign(m.x - f.x) || 1; f.turning = 0; emit(g, 'jump', { x: f.x, y: f.y }); f.wait = .75; }
      else if (n % 6 === 3) { const y = m.y; (step > 2 ? [-90, -45, 0, 45, 90] : [-50, 0, 50]).forEach((d, i) => lane(g, f, y + d, .95 + i * .13, 8)); emit(g, 'warn'); f.wait = 1.7; }
      else if (step > 2 && n % 6 === 5) { ring(g, f.x, f.y, 24, 112, 'veil', 0, f.t, { warp: 1.4 }); f.wait = 1.2; }
      else if (n % 6 === 4) { for (let i = 0; i < 1 + step; i++) spawn(g, 'hunter', f.x + f.dir * 130, f.y + (i - step / 2) * 40, { a: aim(g, f) + (i - step / 2) * .7, plain: true }); f.wait = .8; }
      else { for (let i = 0; i < 7; i++) bullet(g, f.x + f.dir * 180, f.y, aim(g, f) + (i - 3) * .17, i % 2 ? 128 : 100, 4, 'veil'); f.wait = .85; }
    },
    // Its spheres throw shots that curve; then the bolts go round the ship; at the end it turns both ways at once.
    engine(g, f, dt) {
      const step = phase(g, f); f.core = step > 1; if (!keep(g, f, dt, 275, 38)) return; const n = f.beat = (f.beat || 0) + 1, m = g.mark; f.turn = (f.turn || 0) + .27;
      if (step === 1) { if (n % 6 === 5) { for (const d of [-36, 36]) lane(g, f, m.y + d, 1, 10, 'gold'); emit(g, 'warn'); f.wait = 1.6; } else { ring(g, f.x, f.y, 10, 104, 'ember', 0, f.turn, { curve: n % 2 ? .9 : -0.9 }); f.wait = .72; } }
      if (step === 2) { if (n % 5 === 0) { for (let i = 0; i < 9; i++) { const a = f.t + i * .698; zone(g, m.x + Math.cos(a) * 78, m.y + Math.sin(a) * 78, 27, .75 + i * .13, 'bolt', 20); } f.wait = 1.6; } else { for (let i = 0; i < 6; i++) { const b = bullet(g, f.x, f.y, f.turn + i * 1.0472, 92, 4); if (b) b.curve = .7; } f.wait = .42; } }
      if (step === 3) { if (n % 7 === 0) { const y = m.y; [-84, -28, 28, 84].forEach((d, i) => lane(g, f, y + d, .85 + i * .15, 10, 'gold')); emit(g, 'warn'); f.wait = 1.7; } else if (n % 7 === 4) { for (let i = 0; i < 4; i++) spawn(g, 'escort', f.x + (i - 1.5) * 60, f.y + (i % 2 ? 120 : -120), { a: aim(g, f), plain: true }); f.wait = .7; } else { for (let i = 0; i < 12; i++) { const b = bullet(g, f.x, f.y, f.turn + i * .5236, i % 2 ? 108 : 86, 4); if (b) b.curve = i % 2 ? .8 : -0.8; } f.wait = .78; } }
    },
    // It does not move: every beat of the heart is a ring. Then the walls answer, and at the end it lashes to both sides.
    heart(g, f, dt) {
      const step = phase(g, f), a = arena(f.region), m = g.mark; f.x += ((a.x0 + a.x1) / 2 - f.x) * Math.min(1, dt * 3); f.y += ((a.y0 + a.y1) / 2 - f.y) * Math.min(1, dt * 3); f.core = step > 1; g.pull = step > 1 && f.t % 10 < 3 ? 48 : 0; if (Math.abs(m.x - f.x) > 60) f.dir = Math.sign(m.x - f.x); f.wait -= dt; if (f.wait > 0 || Math.abs(m.x - f.x) > 620) return;
      const n = f.beat = (f.beat || 0) + 1; f.thump = f.t; if (n % 3 === 1) ring(g, f.x, f.y, 26 + step * 3, 96, 'veil', 5, f.t);
      if (n % 6 === 3) { for (let i = 0; i < 4 + step; i++) spawn(g, i % 2 ? 'spore' : 'parasite', f.x + (i % 2 ? 95 : -95), f.y + (i - 2) * 30, { a: aim(g, f) + (i - 2) * .5, dir: Math.sign(m.x - f.x) || 1, wave: 30, plain: true }); f.wait = 1; return; }
      if (step > 1 && n % 6 === 5) { for (let i = 0; i < 7; i++) zone(g, m.x + (m.vx || 0) * i * .22, m.y + (g.rng() - .5) * 150, 34, .9 + i * .12, 'acid', 20); f.wait = 1.4; return; }
      if (step > 2 && n % 6 === 0) { for (const d of [-60, 0, 60]) for (const q of [-1, 1]) lane(g, f, m.y + d, 1, 12, 'veil', 95, q); emit(g, 'warn'); f.wait = 1.6; return; }
      if (n % 3 === 2) for (let i = 0; i < 9; i++) bullet(g, f.x, f.y, aim(g, f) + (i - 4) * .16, 116, 4, 'veil'); f.wait = step > 2 ? .7 : .9;
    },
  };

  // The Echo Sounder (data/amps.js): what a region hides is marked when the ship passes near it, and it stays marked. It marks the wall that breaks, not what is behind,
  // and the whole wall even if it does not show its cracks. Drawn in draw/sounder-show.js.
  // The middle of the wall that leads to a room.
  const wallOf = q => { let x = 0, y = 0; for (const i of q.plug) { x += i % MAP_W + .5; y += Math.floor(i / MAP_W) + .5; } return { x: x / q.plug.length * TILE, y: y / q.plug.length * TILE }; };
  // The walls that can be broken now: the first one of each secret, and the next one as soon as its room is open.
  const walls = g => g.world.secrets.flatMap(s => s.region === g.here ? s.rooms.filter((q, n) => !q.open && (!n || s.rooms[n - 1].open)) : []);
  function stepSounder(g) {
    const reach = data.echoReach(g.amps.amp_echo || 0); if (!reach || g.lane || g.den) return; const p = g.player, hears = (o, x, y) => { if (o.sounded || Math.hypot(x - p.x, y - p.y) > reach) return; o.sounded = true; emit(g, 'sounded', { x, y }); };
    for (const q of walls(g)) { const { x, y } = wallOf(q); hears(q, x, y); } for (const o of g.items) if (o.secret && !o.gone && o.region === g.here) hears(o, o.x, o.y);
  }

  // What the weapon of the ship does from its tenth level on, more and more often and stronger. Its numbers are in data/own.js.
  // It goes on when the weapon has evolved: what is inside an evolution keeps its level and goes up with it.
  const ownLevel = g => g.weapons[data.ownOf(g.ship)] || 0;
  // The levels that only the weapon of the ship has, also once it has evolved; and those of any other weapon that has evolved.
  const lift = (g, id, w) => { const n = id === data.ownOf(g.ship) ? g.weapons[id] - data.MAX_LEVEL : 0; if (n > 0) return { ...w, dmg: w.dmg * (1 + data.OWN_RISE.more * n) }; const e = id !== data.ownOf(g.ship) && Number(g.evolved[id]); return e > 1 ? { ...w, dmg: w.dmg * data.EVO_RISE ** (e - 1) } : w; };

  const TOUCH = {
    cyan: (g, f, k) => chill(f, 1 + k * .2), violet: (g, f, k) => silence(f, 1 + k * .3, true), orange: (g, f, k, force) => ignite(g, f, 2.5, 8 * force), green: (g, f, k, force) => poison(g, f, 1 + (k >> 1), 4, 2.5 * force), rose: (g, f, k) => stun(f, .35 + k * .08),
    gold(g, f, k, force, dmg, id) { const i = data.FOES[f.kind]; if (!f.gone && (i.elite || i.boss || i.lone)) strike(g, f, dmg * .5, id, true); },
  }, BEAM = { cyan: 'rift', violet: 'rose', orange: 'red', gold: 'gold', rose: 'rose', green: 'green' };
  // `k`: 1 at the tenth level, 6 at the last one.
  const DO = {
    cannon(g, k, o) { const p = g.player; fan(g, 2 + k, .13, a => shot(g, { ...o, x: p.x + p.dir * 14, y: p.y, ...throwAt(ahead(g) + a, 430), r: 6, pierce: 1 + k })); emit(g, 'shot'); },
    laser(g, k, o) { const p = g.player, n = 1 + (k + 1 >> 1); for (let i = 1; i <= n; i++) for (const s of [1, -1]) ray$1(g, { ...o, x: p.x + p.dir * 10, y: p.y, a: ahead(g) + s * i * .3, len: 460, w: 5 + k, tone: BEAM[o.tone], life: .24 }); emit(g, 'laser'); },
    missile(g, k, o) { const p = g.player; fan(g, 2 + k, .5, a => shot(g, { ...o, x: p.x, y: p.y, ...throwAt(ahead(g) + Math.PI + a, 260), turn: 7, r: 5, blast: 24 + k * 2 })); emit(g, 'missile'); },
    field(g, k, o) { put$2(g, 'wave', { ...o, with: g.player, x: g.player.x, y: g.player.y, look: 'own', reach: (100 + k * 20) * stats(g).area, life: .5, quiet: true }); emit(g, 'laser'); },
    arc(g, k, o) { const p = g.player, skip = new Set(); for (let i = 0; i < 1 + (k >> 1); i++) for (const f of leap(g, p.x, p.y, 3 + k, 230 * stats(g).area, o.dmg, o.id, skip)) o.then(f); emit(g, 'arc'); },
    option(g, k, o) { for (const q of g.options) fan(g, 1 + (k > 2) + (k > 5), .5, a => shot(g, { ...o, x: q.x, y: q.y, ...throwAt(toward(g, q.x, q.y) + a, 330), turn: 6, r: 5, ghost: false })); emit(g, 'shot'); },
    pearl(g, k, o) { const p = g.player; for (const q of g.pearls) fan(g, 1 + (k > 3), .6, a => shot(g, { ...o, x: q.x, y: q.y, ...throwAt(Math.atan2(q.y - p.y, q.x - p.x) + a, 300), turn: 6, r: 5 })); emit(g, 'shot'); },
    mines(g, k, o) { const p = g.player; for (const f of thick(g, 1 + k)) shot(g, { ...o, x: p.x, y: p.y, ...throwAt(Math.atan2(f.y - p.y, f.x - p.x), 300), prey: f, turn: 9, r: 6, blast: 40 + k * 4 }); emit(g, 'missile'); },
  };
  function stepOwn(g, dt) {
    const id = data.ownOf(g.ship), u = 1 + (Math.min(data.OWN_TOP, ownLevel(g)) - data.MAX_LEVEL) * (data.OWN_RISE.force.length - 1) / (data.OWN_TOP - data.MAX_LEVEL), k = Math.floor(u + 1e-9); if (k < 1) return; g.timers.own = (g.timers.own ?? 1) - dt; if (g.timers.own > 0) return;
    if (!closest(g, g.player.x, g.player.y, 420)) { g.timers.own = .2; return; }
    const [slow, fast] = data.OWN_RISE.wait, low = data.OWN_RISE.force[k - 1], force = low + ((data.OWN_RISE.force[k] ?? low) - low) * (u - k), dmg = data.OWN[id].dmg * force, tone = data.SHIPS[g.ship].tone; g.timers.own = (slow + (fast - slow) * (u - 1) / (data.OWN_RISE.force.length - 1)) * stats(g).cooldown;
    DO[id](g, k, { id, tone, dmg, look: 'own', own: true, then: f => TOUCH[tone](g, f, k, force, dmg, id) });
  }

  // The rules, without drawing or sound, so tests and the balance pilot run them in Node.
  // World units are pixels; y grows downwards. The ship always moves forward, in the direction `player.dir`.
  const STEP = 1 / 60, HOPE_MAX = 100, FEAR_MAX = 100, BEACONS = 3, PULL = .5, CALM = 3, CRUISE = 27, SPEED = 108, PACE = 1.14, TRAP = 4.4;

  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const mulberry = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const needFor = level => Math.round(2 + level * 8.4 + level * level * 1.24);
  const emit = (g, type, data = {}) => g.events.push({ type, ...data });
  const one = (g, list) => Array.isArray(list) ? list[Math.floor(g.rng() * list.length)] : list;
  const turnTo = (a, to, most) => { const d = Math.atan2(Math.sin(to - a), Math.cos(to - a)); return a + clamp(d, -most, most); };

  const solid = (g, x, y) => solidAt(g.world, x, y);
  // `dare`: how hard, over DARES. `classic`: the side stages in a row (rules/classic.js). `route`: the regions taken so far, one for each leg. `stage`: how many legs are already behind. `known`: what was done in other games.
  function newGame({ seed = 7, stage = 0, ship = 'vanguard', missions, perks = {}, found = [], route, known = {}, theme, dare = 0, classic = false, tale = null } = {}) {
    if (classic) { route = [data.STAGE.slipstream]; theme = data.CLASSIC.order[0]; perks = {}; dare = 0; }
    const way = route ? [...route] : Array.from({ length: stage + 1 }, (_, i) => MAIN[i] ?? 1 + i % 3); stage = way.length - 1; const depths = depthsOf(way), step = depths[stage], world = createWorld(seed, way, stage, theme), none = () => Array(LEGS).fill(0), g = {
      seed, world, ship, tale, dare, hard: data.DARES[dare].walls, classic: classic ? record() : null, healed: 0, perks, found, known, route: way, depths, portals: [], rng: mulberry(seed), time: 0, away: 0, head: step * data.REGION_TIME, threat: 1, sweep: 0, stage, here: stage, stay: 0, state: 'play', ids: 0, events: [], view: { w: 480, h: 270 },
      player: { x: (stage * REGION_W + 9) * TILE, y: MID * TILE, vx: CRUISE, vy: 0, dir: 1, turn: 0, hull: data.SHIPS[ship].hull, inv: 1, charges: 0, calm: 0, kx: 0, ky: 0, trail: [] },
      weapons: { ...data.SHIPS[ship].start }, evolved: {}, power: {}, modules: {}, fused: {}, amps: {}, spent: {}, gulp: 0, gulpWait: 0, darks: [], lastDark: -9, surge: 0, salvo: 0, salvoWait: 1, turret: null, run: 0, stuck: 0, timers: {}, orbit: 0, over: 0,
      lane: null, foes: [], shots: [], bullets: [], shards: [], items: [], lines: [], beams: [], lashes: [], rays: [], cover: null, pearls: [], options: [], zones: [], allies: [],
      plan: missions || pickMissions(mulberry(seed * 31 + 5)), missions: [], round: none(), names: [], event: null, eventWait: 24, recent: [], dark: 0, fever: 0, heat: 1, cargo: 0, load: null, hauler: null, cores: 0, dust: 0, tokens: 0, grit: 0, opened: [], due: [], free: perks.reroll || 0, revived: false, steam: 0, steps: 0, special: null, decoy: null, mark: null, meal: 0,
      level: 1, xp: 0, pending: ['level'], credits: 0, hope: 0, fear: 0, kills: 0, spawnWait: 1, crateWait: 16, pull: 0, offers: null, shop: null, rerolls: 0, extras: 0, taken: false, beast: null, scent: null, woken: false, doom: data.DEVOURER.at, slain: false, scale: false,
      fx: [], snares: { near: [], drops: [], t: 0, moods: {}, bags: {} }, kit: kit(), from: step, tier: Math.max(1, data.tierOf(known.reach || 0)), beacons: none(), bossOf: none(), pass: null, secrets: 0, secretTotal: 0, note: 0, flow: null, flowWait: 0,
    };
    if (classic) g.pending = []; const born = data.SHIPS[ship].evolved; if (born) { g.weapons[born] = data.MAX_LEVEL; g.evolved[born] = 1; g.spent[born] = 'evo_' + born; }
    for (let i = 0; i < stage; i++) { g.bossOf[i] = 2; g.beacons[i] = BEACONS; } for (let i = 0; i < step * 7; i++) g.pending.push('level'); g.level += step * 7; settle(g, stage); arrive(g, stage);
    g.player.charges = stats(g).charges; g.player.hull = stats(g).hull; emit(g, 'stage', { index: stage, kind: way[stage], depth: step }); g.fresh = true; return g;
  }
  // Puts in a leg what its map asks for. Turrets drawn inside structures stand on the floor or hang from the ceiling when there is one.
  // The elites of a region. The ships of the middle (midboss.js) never come two at a time by surprise, nor by chance into the story, whose encounters are written.
  const heavies = (g, leg, alone) => { const { elites } = home(g, leg); return alone || g.tale ? (elites || []).filter(k => !data.FOES[k].mid) : elites; };
  function settle(g, leg) {
    const { world } = g, { guns } = home(g, leg), elites = heavies(g, leg), GUN = { floorgun: 0, ceilgun: 1, mine: 2, barrel: 3 }, seat = (kind, x, y, side) => spawn(g, kind, x, y - side * (data.FOES[kind].seat || 0)), rays = guns ? lancers(g, leg, world.marks.filter(m => m.region === leg)) : new Set(), rig = data.RIGS[data.LANCER.look[home(g, leg).id]];
    for (const m of world.marks) {
      if (m.region !== leg || m.kind === 'beacon') continue; if (m.secret) g.secretTotal++;
      if (m.kind === 'turret') { if (!guns || g.foes.some(f => Math.abs(f.x - m.x) < 40 && Math.abs(f.y - m.y) < 24)) continue; if (solidAt(world, m.x, m.y + TILE)) seat(one(g, guns[0]), m.x, m.y + TILE / 2, 1); else if (solidAt(world, m.x, m.y - TILE)) seat(guns[1], m.x, m.y - TILE / 2, -1); else spawn(g, 'turret', m.x, m.y); }
      else if (m.kind in GUN) { const kind = one(g, guns[GUN[m.kind]]); if (rays.has(m)) spawn(g, 'lancer', m.x, m.y - m.side * height(rig, data.LANCER.scale), fresh(m.side)); else seat(kind, m.x, m.y, m.side || 0); } else if (m.kind === 'nest') seat('spores', m.x, m.y, 1); else if (m.kind === 'sleeper') spawn(g, m.who, m.x, m.y, { asleep: true, region: leg, plain: true }); else if (m.kind === 'guard') { const f = spawn(g, one(g, elites), m.x, m.y, { asleep: true, region: leg, door: m.door }); f.hp = f.maxHp = data.FOES[f.kind].hp * data.RISE.hp(depth(g, leg) * data.REGION_TIME) * 1.2 * sturdy(g); }
      else if (m.kind === 'hulk') { const id = Object.keys(data.SHIPS).find(k => data.SHIPS[k].found === g.route[leg] && !g.found.includes(k)); g.items.push(id ? { ...m, t: 0, still: true, ship: id } : { ...m, kind: 'core', t: 0, still: true, value: data.CORES.wreck }); } else g.items.push({ ...m, t: 0, still: true, value: 5 });
    }
  }

  // ── What the ship is made of ───────────────────────────────────────────────────────────────
  // Every module is written for five steps and has ten levels: each one is worth half a step.
  const mod = (g, id) => (g.modules[id] || 0) / 2, step5 = (list, n) => { const i = Math.floor(n); return list[i] + ((list[i + 1] ?? list[i]) - list[i]) * (n - i); };
  // What each level of the ship itself gives, more with the workshop. Its speed stops somewhere: a ship too fast to steer is no gift.
  const grown = (g, what) => (g.level - 1) * (data.RAISE.each + .01 * (g.perks['rise_' + what] || 0));
  // The class of ship, its modules, and what was bought in the workshop (`perks`).
  const stats = g => { const c = data.SHIPS[g.ship], own = id => g.ship === id, perk = id => g.perks[id] || 0, low = own('legion') && g.player.hull < c.hull / 2; return {
    damage: amp(g, 'damage') * might(g) * seasoned$1(g) * seasoned(g) * told(g) * g.kit.mul.damage * c.damage * (1 + grown(g, 'damage')) * (1 + (own('loco') ? g.steam : own('obelisk') ? .025 * g.steps : 0)) * (own('devourer') ? 1.5 - .5 * Math.min(1, g.player.hull / data.SHIPS.devourer.hull) : 1) * (1 + .1 * mod(g, 'damage')) * (1 + .06 * perk('damage')) * (g.special?.id === 'phantom' ? 2 : 1), cooldown: 1 / amp(g, 'haste') * pace$1(g) * pace(g) * (1 - .07 * mod(g, 'haste')) / (1 + g.surge) / g.kit.mul.rate * (1 - .04 * perk('haste')) * (g.over > 0 ? .5 : 1) * (own('racer') ? 1 - .05 * mod(g, 'speed') : own('helios') && g.player.hull >= data.SHIPS.helios.hull ? .85 : own('legion') && low ? .8 : 1), area: Math.sqrt(amp(g, 'area')) * ((own('solaris') ? 1.2 : 1) + .1 * mod(g, 'area') + .05 * perk('area')) * (1 + g.surge), speed: SPEED * c.speed * (1 + Math.min(data.RAISE.fastest, grown(g, 'speed'))) * (g.special?.id === 'racer' ? 2 : 1) * (1 + (own('loco') ? g.steam : own('legion') && low ? .25 : 0)) * (1 + .09 * mod(g, 'speed')) * (1 + .04 * perk('speed')),
    resist: 1 + grown(g, 'armour'), hull: g.kit.mul.hull + c.hull + data.RAISE.hull * (g.level - 1) + 25 * mod(g, 'hull') + 10 * perk('hull'), armour: c.armour + 1.5 * mod(g, 'armour') + perk('armour'), reach: 52 * (1 + .6 * mod(g, 'magnet')) * (1 + .25 * perk('magnet')) * (own('ouroboros') ? 1.6 : 1), sweep: data.SWEEP[g.modules.magnet || 0], learn: (own('vanguard') ? 1.1 : 1) + .1 * mod(g, 'learn') + .05 * perk('learn'), crit: g.kit.mul.sure ? 1 : (own('skarrh') ? .14 : own('prismatic') ? .16 : own('eagle') ? .06 + Math.min(.2, .01 * g.level) : .06) + keen(g) + .05 * mod(g, 'crit') + .03 * perk('crit'), critical: (own('ronin') ? 3 : 2) + .2 * perk('critical'),
    charges: c.shield + 3 * mod(g, 'shield') / 5 + perk('shield'), recharge: step5([14, 9, 6.5, 5.9, 5.3, 4.8], mod(g, 'shield')) / c.mend, safe: own('phantom') ? 1.3 : .65, regen: (g.kit.mul.regen + .1 * perk('regen') + (own('bloom') ? .25 : 0) + (g.amps.amp_regen ? data.AMP_REPAIR : 0)) * amp(g, 'regen'), greed: 1 + .15 * perk('greed') + (own('scrap') ? .4 : 0), hope: 1 + .12 * mod(g, 'hope') + .1 * perk('hope') + (own('chronos') ? .25 : 0), slots: data.MODULE_SLOTS + own('bulwark'),
  }; };
  // Repairs, never beyond the whole hull. What was really repaired is counted: a ship of the hangar asks for it.
  function mend(g, n) { const p = g.player, got = Math.min(stats(g).hull, p.hull + n) - p.hull; p.hull += got; if (got > 0) g.healed += got; }
  // Cores: what the workshop is paid with. Whole ones are told to the game, which keeps them at once.
  // The story gives them too, for that same workshop, and besides it gives gate tokens, for the bench of Tikka (rules/bench.js).
  const pay = (g, what, rest, type, n, x = g.player.x, y = g.player.y) => { const sum = (g[rest] || 0) + n * stats(g).greed, whole = Math.floor(sum + 1e-6); g[rest] = sum - whole; if (whole > 0) { g[what] += whole; emit(g, type, { n: whole, x, y }); } };
  const bank = (g, n, x, y) => pay(g, 'cores', 'dust', 'cores', n, x, y), mint = (g, n, x, y) => pay(g, 'tokens', 'grit', 'token', n, x, y);
  const earn = (g, n, x, y) => { bank(g, n, x, y); if (g.tale) mint(g, n, x, y); };
  const weaponStats = (g, id) => refit$1(g, id, lift(g, id, g.evolved[id] ? data.WEAPONS[id].evolution : data.WEAPONS[id].levels[Math.min(data.MAX_LEVEL, g.weapons[id]) - 1]));

  // ── Offers ─────────────────────────────────────────────────────────────────────────────────
  // { kind: 'weapon' | 'module' | 'evolution' of a weapon | 'fusion' of two upgrades, id, tier, from, to, power }. Rarity says how many draws may follow it.
  function rollTier(g, least = 0, boost = 1) { const odds = data.TIERS.map((t, i) => i < least ? 0 : t.odds * (i ? (1 + Math.min(4, grade(g)) * .3) * (g.ship === 'prism' ? 2 : 1) * (1 + .2 * (g.perks.luck || 0)) * (1 + .15 * mod(g, 'luck')) * amp(g, 'luck') * boost : 1) * (least && i === 3 ? 8 : 1)); let n = g.rng() * odds.reduce((a, b) => a + b, 0); for (let i = 0; i < 4; i++) if ((n -= odds[i]) <= 0 && odds[i]) return i; return least; }
  function makeOffers(g, count = 3, least = 0, boost = 1) {
    // What has opened on the way comes on top of the first lists, but the chance of finding something new stays the same as before: it is shared
    // out, and what goes well with the pieces on board has twice the share.
    const pool = [], open = (list, id) => (list[id].tier || 1) <= g.tier || g.opened.includes(id), suits = id => mates(id).some(([, m]) => levelOf(g, m) && !g.spent[m]) || data.WEAPONS[id] && fitted(g).includes(data.WEAPONS[id].needs), share = (list, base) => { const all = Object.keys(list).filter(id => open(list, id)), sum = all.reduce((n, id) => n + (list[id].tier && suits(id) ? 2 : 1), 0); return id => base / sum * (list[id].tier && suits(id) ? 2 : 1); }, gun = share(data.WEAPONS, 7.5), part = share(data.MODULES, 12);
    // The places bought in the workshop serve for either of the two.
    const owned = armed(g), fitted$1 = fitted(g), bay = stats(g).slots, spare = Math.max(0, owned.length - data.WEAPON_SLOTS) + Math.max(0, fitted$1.length - bay) < (g.perks.slots || 0);
    for (const [id, w] of Object.entries(data.WEAPONS)) { const level = g.weapons[id] || 0; if (level >= data.MAX_LEVEL && !g.evolved[id] && !g.spent[id] && g.modules[w.needs] && free$1(g, w.needs, 'evo_' + id)) pool.push([{ kind: 'evolution', id }, 40]); else if (level) { if (g.evolved[id] ? levelOf(g, 'evo_' + id) < data.TOP_RANK && !g.spent['evo_' + id] : !g.spent[id] && level < data.topOf(g.ship, id)) pool.push([{ kind: 'weapon', id }, g.evolved[id] ? 2.4 : 3.2]); } else if ((owned.length < data.WEAPON_SLOTS || spare) && open(data.WEAPONS, id)) pool.push([{ kind: 'weapon', id }, (owned.length < 3 ? 2.4 : 1.2) * gun(id)]); }
    for (const id of Object.keys(data.MODULES)) { const level = g.modules[id] || 0, wanted = owned.some(w => data.WEAPONS[w].needs === id); if (level && level < data.MAX_LEVEL && !g.spent[id]) pool.push([{ kind: 'module', id }, mates(id).some(([, m]) => levelOf(g, m) && !g.spent[m]) ? 2.3 : 1.7]); else if (!level && (fitted$1.length < bay || spare) && open(data.MODULES, id)) pool.push([{ kind: 'module', id }, (wanted ? 2.2 : id === 'magnet' ? 1.8 : 1) * part(id)]); }
    for (const id of Object.keys(data.FUSIONS)) if (ready$2(g, id)) pool.push([{ kind: 'fusion', id }, 40]); else if (g.fused[id] < data.TOP_RANK && !g.spent[id]) pool.push([{ kind: 'fusion', id }, g.fused[id] < data.MAX_LEVEL ? 2.4 : 1.6]);
    // The amplifiers are always there, in the background: they take no place.
    for (const id of Object.keys(data.AMPS)) if ((g.amps[id] || 0) < data.AMP_TOP) pool.push([{ kind: 'amp', id }, g.amps[id] ? 1.1 : .5]);
    // What has just been bought at the bench of the story is among the first cards that have a place for it.
    if (g.due.length) { const e = pool.find(([o]) => o.kind === 'weapon' && !g.weapons[o.id] && g.due.includes(o.id)); if (e) e[1] = 1e9; }
    const out = [];
    while (out.length < count && pool.length) {
      let pick = g.rng() * pool.reduce((s, e) => s + e[1], 0), i = 0; while (i < pool.length - 1 && (pick -= pool[i][1]) > 0) i++; const o = pool.splice(i, 1)[0][0]; if (o.kind === 'evolution') { out.push({ ...o, tier: 2, from: 0, to: 1, power: 0 }); continue; } if (o.kind === 'fusion' && !g.fused[o.id]) { out.push({ ...o, tier: 2, from: 0, to: 1, power: 0 }); continue; }
      // An evolved weapon goes on to the last level: each one is more damage.
      const [from, top] = reach(g, o); // A rarity that there is no room to enjoy goes down.
      let tier = rollTier(g, least, boost); while (tier > 0 && top - from <= tier) tier--; out.push(offer(g, o, tier));
    }
    return out;
  }
  // How far that thing has got, how far it can go, and the card that takes it higher. A level that brings nothing by itself is given together with the next one.
  const reach = (g, o) => { const evo = o.kind === 'weapon' && !!g.evolved[o.id]; return [evo ? levelOf(g, 'evo_' + o.id) : (o.kind === 'weapon' ? g.weapons : o.kind === 'fusion' ? g.fused : o.kind === 'amp' ? g.amps : g.modules)[o.id] || 0, evo || o.kind === 'fusion' ? data.TOP_RANK : o.kind === 'amp' ? data.AMP_TOP : o.kind === 'weapon' ? data.topOf(g.ship, o.id) : data.MAX_LEVEL, evo]; };
  function offer(g, { kind, id }, tier) {
    const [from, top, evo] = reach(g, { kind, id }), values = kind === 'fusion' ? data.FUSIONS[id].ranks : kind === 'weapon' && !evo ? data.WEAPONS[id].levels : null; let to = Math.min(top, from + data.TIERS[tier].gain); if (values && from) while (to < Math.min(top, values.length) && data.same(values[to - 1], values[from - 1])) to++;
    return { kind, id, tier, from, to, power: evo ? to - from : 0 };
  }
  const rerollCost = g => g.shop === 'elite' ? Infinity : g.free > 0 ? 0 : 5 + 5 * g.rerolls, extraCost = g => g.shop === 'elite' ? Infinity : 25 + 20 * g.extras;
  const LEAST = { level: 0, chest: 1, relic: 2, jewel: 1, elite: 2 };
  // When nothing is left to improve, hull or credits take the empty places. What each quality gives: a part of the hull, and credits.
  const AID = { repair: [.35, .6, 1, 1], credit: [15, 30, 60, 120] };
  // The prize of the Slipstream: a weapon already evolved, of any Mark, that takes no place. First those that are still far away.
  const elites = g => { const all = Object.keys(data.WEAPONS).filter(id => data.WEAPONS[id].evolution && !g.evolved[id] && !g.spent[id]), late = all.filter(id => (data.WEAPONS[id].tier || 1) > g.tier), out = []; for (const list of [late, all]) while (out.length < 3 && list.some(id => !out.includes(id))) { const id = one(g, list.filter(q => !out.includes(q))); out.push(id); } return out.map(id => ({ kind: 'evolution', id, elite: true, tier: 3, from: 0, to: 1, power: 0 })); };
  const deal = g => { if (g.shop === 'elite') { const list = elites(g); if (list.length) return list; } const count = Math.min(5, (g.rich ? data.RICH.offers : g.ship === 'orrery' ? 4 : 3) + (g.shop === 'level' && g.rng() < (rank(g, 'archive')?.odds || 0) ? 1 : 0)), least = LEAST[g.shop], boost = g.rich ? data.RICH.boost : 1, list = makeOffers(g, count, least, boost); for (const id of g.due.filter(id => g.weapons[id] || list.some(o => o.id === id))) { g.due = g.due.filter(q => q !== id); emit(g, 'due', { id }); } for (const id of Object.keys(AID)) if (list.length < Math.min(3, count)) list.push({ kind: 'aid', id, tier: rollTier(g, least, boost), from: 0, to: 0, power: 0 }); return list; };
  function openShop(g) { g.state = 'shop'; g.taken = false; g.chain = null; g.shop = g.pending[0]; g.rich = g.shop === 'jewel' || g.shop !== 'elite' && g.rng() < data.RICH.chance * (g.ship === 'diamond' ? 10 : 1); g.offers = deal(g);
    // With nothing left to improve, the player may have said to take always the same supplies: then the run does not stop. A full hull takes credits.
    if (g.offers.every(o => o.kind === 'aid')) { g.auto ??= ''; if (g.auto) { const id = g.auto === 'repair' && g.player.hull >= stats(g).hull - .5 ? 'credit' : g.auto, o = g.offers.find(q => q.id === id); apply(g, o); g.offers = null; g.state = 'play'; g.pending.shift(); emit(g, 'supplies', { id, n: id === 'repair' ? Math.round(stats(g).hull * AID.repair[o.tier]) : AID.credit[o.tier], x: g.player.x, y: g.player.y }); return; } }
    emit(g, 'levelup', { kind: g.shop, rich: g.rich, tier: Math.max(...g.offers.map(o => o.tier)) }); }
  function apply(g, o) {
    const before = stats(g);
    if (o.kind === 'aid') { const n = AID[o.id][o.tier]; g.player; const full = stats(g).hull; if (o.id === 'repair') mend(g, full * n); else g.credits += n; return; }
    if (o.kind === 'evolution' || o.elite) did(g, 'evolved'); if (o.kind === 'fusion') { if (!o.from) did(g, 'fused'); g.fused[o.id] = o.to; if (o.from) raise(g, o.id, o.to - o.from); else spend(g, o.id); emit(g, 'fusion', { id: o.id, rank: o.to, x: g.player.x, y: g.player.y }); }
    if (o.elite) { g.weapons[o.id] = Math.max(data.MAX_LEVEL, g.weapons[o.id] || 0); g.evolved[o.id] = 1; g.spent[o.id] ??= 'evo_' + o.id; emit(g, 'evolve', { id: o.id }); return; } if (o.kind === 'evolution') { g.evolved[o.id] = 1; spend(g, 'evo_' + o.id); emit(g, 'evolve', { id: o.id }); } if (o.kind === 'weapon') { if (g.evolved[o.id]) { g.evolved[o.id] = o.to; raise(g, 'evo_' + o.id, o.to - o.from); } else g.weapons[o.id] = o.to; g.power[o.id] = (g.power[o.id] || 0) + o.power; }
    if (o.kind === 'amp') g.amps[o.id] = o.to;
    if (o.kind === 'module') g.modules[o.id] = o.to;
    if (o.kind !== 'amp') { const now = stats(g); g.player.hull += Math.max(0, now.hull - before.hull); g.player.charges += Math.max(0, now.charges - before.charges); }
  }
  // A rare upgrade draws again, for that same thing alone: with luck, one rarity lower; without it, a common one, which ends the chain. `g.chain.rest` keeps the other cards.
  function link(g, o) {
    const first = !o.from && (o.kind === 'fusion' || o.kind === 'evolution'); if (!o.tier || first || o.elite || o.kind === 'aid') return false; const [from, top] = reach(g, o); if (from >= top) return false;
    const tier = g.rng() < data.TIERS[o.tier].again ? o.tier - 1 : 0; g.chain = { rest: g.chain?.rest || g.offers, from: o.tier, n: (g.chain?.n || 0) + 1 }; g.offers = [offer(g, o, tier)]; return true;
  }
  // The first choice is free, and so is what it draws. Any other in the same visit is paid with credits.
  function buy(g, index) { const o = g.offers?.[index], after = g.chain; if (!o || o.sold || g.taken && o.kind === 'aid') return false; if (g.taken && !after) { if (g.credits < extraCost(g)) return false; g.credits -= extraCost(g); g.extras++; } apply(g, o); o.sold = true; g.taken = true; if (link(g, o)) return true; if (after) { g.offers = after.rest; g.chain = null; } if (g.offers.every(x => x.sold || x.kind === 'aid') || g.credits < extraCost(g)) leaveShop(g); return true; }
  function reroll(g) { if (g.state !== 'shop' || g.taken || g.chain || g.offers.every(o => o.kind === 'aid') || g.credits < rerollCost(g)) return false; if (g.free > 0) g.free--; else { g.credits -= rerollCost(g); g.rerolls++; } g.offers = deal(g); return true; }
  function leaveShop(g) { if (!g.taken || g.chain) return; g.offers = null; g.state = 'play'; g.pending.shift(); g.player.inv = Math.max(g.player.inv, .8); }

  // ── Damage ─────────────────────────────────────────────────────────────────────────────────
  const clock = g => { const t = g.time - g.away; return ((t * data.DRAG + data.SURGE.k * Math.max(0, t - data.SURGE.from) ** 2) * data.DARES[g.dare].threat + depth(g) * data.STRIDE + g.head) * (g.tale?.test?.threat ?? 1); }; // `away`: seconds in the Slipstream, which do not count. `test`: rules/tale-trial.js. // A region tried again keeps the strength its enemies had.
  // How much harder the enemies hit, and how much they hold, for the difficulty of the run. The Classic mode has a ladder of its own.
  const rough = g => data.DARES[g.dare].foes, sturdy = g => g.classic ? 1 : data.DARES[g.dare].hold;
  function spawn(g, kind, x, y, extra = {}) {
    // Fixed ones are born with the map, so they grow by step. A boss is stronger the later the ship reaches it.
    const f = data.FOES[kind], late = depth(g), champ = !f.boss && !f.elite && !f.fixed && f.dmg > 0 && f.xp > 0 && !f.lone && !extra.plain && g.rng() < Math.min(data.RISE.most, data.RISE.champion * (g.threat - 2)), hp = (f.boss ? levelLife(kind, bossLife(kind, late) * (1 + data.RISE.boss * late) * (1 + clamp((clock(g) - data.REGION_TIME * (late + 1)) / 400, -0.15, 1.2)), g.level) : f.lone ? f.hp : f.hp * (f.fixed ? f.blast ? 1 : data.RISE.hp(late * data.REGION_TIME) : data.RISE.hp(clock(g)))) * (champ ? 3 : 1) * (f.dmg > 0 && !f.blast ? sturdy(g) : 1);
    const foe = { id: ++g.ids, kind, x, y, hp, maxHp: hp, t: 0, dir: x > (g.player?.x || 0) ? -1 : 1, wait: 1 + g.rng() * 1.5, flash: 0, seed: g.rng() * 6.28, slow: 0, pearl: 0, champ, ...extra }; if (f.boss) foe.since = g.time; g.foes.push(foe); return foe;
  }
  // How much faster a weapon is because of an evolution of its own.
  const hurry = (g, id) => { const v = id === 'turret' && rank(g, 'vulcan'), x = id === 'option' && rank(g, 'crossfire'); return (v ? 1 + v.most * Math.min(1, g.kit.calm / 12) : 1) * (x ? 1 + x.rate : 1); };
  const boss = g => g.foes.find(f => data.FOES[f.kind].boss) || null;
  // How much harder everything hits while a boss is fought. Not in the Slipstream, where the ship carries other arms.
  const fury = g => !g.lane && boss(g) ? levelBlow(g.level) : 1;
  const near = (f, x, y, r) => { const info = data.FOES[f.kind], R = (f.r ?? info.r) + r; if (f.hull) return f.hull.some(h => (h.x - x) ** 2 + (h.y - y) ** 2 < (h.r + r) ** 2); if (!info.parts) return (f.x - x) ** 2 + (f.y - y) ** 2 < R * R; return Math.abs(f.y - y) < R && info.parts.some(p => (f.x + p * f.dir - x) ** 2 + (f.y - y) ** 2 < R * R); };
  const seen = (g, f, extra = 24) => Math.abs(f.x - g.player.x) < g.view.w + extra + 40 && Math.abs(f.y - g.player.y) < g.view.h + extra + 40;
  function strike(g, f, amount, id, quiet) {
    if (f.gone) return; if (g.lane) { struck(g, f, amount, id); return; } if (f.kind === 'keeper') { if (g.rng() < .15) emit(g, 'block', { x: f.x, y: f.y }); return; } if (f.shut) { if (g.rng() < .3) emit(g, 'block', { x: f.x, y: f.y }); return; } if (f.asleep) f.asleep = false; if (isRig(f)) { if (g.blow) f.struck = { x: g.blow.x, y: g.blow.y, at: g.blow }; return; } if (data.FOES[f.kind].mid) amount *= felt(f, g.blow); if (f.dull) { amount *= f.dull; if (g.rng() < .3) emit(g, 'block', { x: f.x, y: f.y }); } if (f.shy || f.closed) { if (g.blow) f.struck = true; if (f.closed && g.rng() < .3) emit(g, 'block', { x: f.x, y: f.y }); return; } if (data.FOES[f.kind].spot && !(f.frozen > 0) && !['nova', 'debt', 'dark'].includes(id)) { if (guarded(f, g.blow || g.player)) { if (g.rng() < .25) emit(g, 'block', { x: f.x, y: f.y }); return; } amount *= 2; } const got = data.FOES[f.kind].boss ? soak(g, f) : 1; if (!got) { const q = g.blow || g.player; f.parry = (f.parry || 0) + 1; f.struck = { x: q.x, y: q.y, at: q }; g.rng(); return; } amount *= got * weigh(g, f, id) * sharp(g, f) * aimed$1(g, f) * aimed(g, f) * first(g, f); const s = stats(g), info = data.FOES[f.kind], crit = g.rng() < s.crit, d = amount * s.damage * (g.ship === 'ironbore' && (info.elite || info.boss) || g.ship === 'mantis' && near(f, g.player.x, g.player.y, 130) ? g.ship === 'mantis' ? 1.3 : 1.25 : 1) * (1 + data.POWER * (g.power[id] || 0)) * (crit ? s.critical : 1) * (f.core ? 1.25 : 1) * (f.kind === 'devourer' ? crack(g, f, crit, id) : 1) * (.9 + g.rng() * .2); if (f.debt != null && id !== 'debt') { f.debt += d / s.damage; f.flash = .05; return; } f.hp = info.boss ? Math.max(Math.min(f.hp, floorOf(f)), f.hp - d) : f.hp - d; f.flash = .08; if (crit && g.ship === 'crane') g.hope = Math.min(HOPE_MAX, g.hope + .4); if (g.ship === 'cryos' && !info.lone && g.rng() < .2) f.slow = Math.max(f.slow, .9); if (g.ship === 'leviatan' && f.hp < f.maxHp * .2 && !info.elite && !info.boss && !info.fixed && !info.lone) f.hp = 0;
    if (!quiet || crit) emit(g, 'number', { x: f.x, y: f.y - data.FOES[f.kind].r, value: Math.round(d), crit }); if (crit && id !== 'dark') openDark(g, f); sting$1(g, f, crit); sting(g, f); if (f.hp <= 0) destroy(g, f, id); given(g, f, id, crit, amount);
  }
  // With many crystals about, a new one joins the nearest: a fatter one, that is worth what both were and counts as as many as it holds (`n`). Nothing is lost.
  const GEMS = { many: 120, near: 90, full: 240 };
  function shard(g, x, y, value, dark) {
    if (g.shards.length >= GEMS.many) { let best = null, far = g.shards.length < GEMS.full ? GEMS.near ** 2 : Infinity; for (const q of g.shards) { const d = (q.x - x) ** 2 + (q.y - y) ** 2; if (d < far && !q.pulled && !q.gone) { far = d; best = q; } } if (best) { best.value += value; best.n = (best.n || 1) + 1; if (dark) best.dark = (best.dark || 0) + 1; best.t = Math.min(best.t, 1.2); return; } }
    const q = { x, y, value, t: 0, vx: 0, vy: 0 }; if (dark) q.dark = 1; if (solidAt(g.world, x, y)) q.pulled = true; else { q.vx = (g.rng() - .5) * 40; q.vy = (g.rng() - .5) * 40; } g.shards.push(q);
  }
  // A boss in pieces falls when its rule says so.
  const fell = (g, f) => destroy(g, f, 'rig');
  function destroy(g, f, id) {
    const info = data.FOES[f.kind]; f.gone = true; g.kills++; g.streak = (g.streak || 0) + 1; if (g.ship === 'bubble' && info.xp && g.rng() < 1 / 12) for (let i = 0; i < 4; i++) shard(g, f.x + (g.rng() - .5) * 30, f.y + (g.rng() - .5) * 30, info.xp); if (f.kind === 'devourer') slay(g, f); g.hope = Math.min(HOPE_MAX, g.hope + (info.elite || info.boss ? 22 : .62) * stats(g).hope); if (g.ship === 'weaver' && ++g.meal % 12 === 0) mend(g, 1); if (g.ship === 'singularity' && !info.blast && g.rng() < .1) { g.implode = (g.implode || 0) + 1; if (g.implode < 4) blast(g, f.x, f.y, 46, 26 * (1 + g.level * .085)); g.implode--; } if (g.ship === 'ark' && info.xp && g.rng() < .008) drop(g, f.x, f.y - 6, 'repair'); if (f.goal) advance(g, f.region, f.x, f.y); reap(g, f); fallen$1(g, f); fallen(g, f); if (info.elite) did(g, 'elites'); if (info.boss) { clean(g, f); emit(g, 'beaten', { kind: f.kind, hidden: f.region % 1 > 0 }); } if (info.boss || info.elite) drop(g, f.x + 18, f.y, 'core', (info.boss ? data.CORES.boss : data.CORES.elite) * (g.ship === 'corsair' ? 2 : 1)); else if (f.champ && g.rng() < data.CORES.champ) drop(g, f.x, f.y - 8, 'core', 1); else if (g.tale && info.xp && g.rng() < data.TOKENS.odds) drop(g, f.x, f.y - 8, 'token', 1); if (f.convoy && g.event?.id === 'convoy') { for (let i = 0; i < 3; i++) drop(g, f.x + (i - 1) * 14, f.y, 'credit'); if (--g.event.left <= 0) drop(g, f.x, f.y - 16, 'chest'); } if (f.kind === 'generator') for (let i = 0; i < 4; i++) drop(g, f.x + (g.rng() - .5) * 40, f.y + (g.rng() - .5) * 26, 'credit'); if (info.boss || f.kind === 'devourer') { fall(g, f); if (!f.hushes) emit(g, 'boom', { x: f.x, y: f.y, r: 28, kind: 'plate' }); } else emit(g, 'boom', { x: f.x, y: f.y, r: info.r, kind: f.kind, ...(info.mid && { foe: f }) }); felled(g, f, id);
    if (info.xp >= 20) for (let i = 0; i < 10; i++) shard(g, f.x + (g.rng() - .5) * 50, f.y + (g.rng() - .5) * 40, info.xp / 10); else if (info.xp) shard(g, f.x, f.y, info.xp * (f.champ ? 5 : 1)); if (info.splits) for (let i = -1; i < 2; i++) spawn(g, info.splits, f.x, f.y + i * 12, { dir: f.dir, wave: 40 + i * 30, plain: true }); if (info.blast) blast(g, f.x, f.y, info.blast, 55 * data.RISE.hp(clock(g)) / stats(g).damage);
    if (f.kind === 'crate') drop(g, f.x, f.y, pickItem(g)); else if (info.elite || info.boss) drop(g, f.x, f.y, 'chest'); else if (f.champ || g.rng() < (info.xp ? .08 : 0)) drop(g, f.x, f.y, 'credit');
    if (info.boss) { endAct(g, f); for (let i = 0; i < 8; i++) shard(g, f.x + (g.rng() - .5) * 60, f.y + (g.rng() - .5) * 60, needFor(g.level) * 1.2 / 8); // what its fight has not let gather
      g.bullets.length = g.lashes.length = 0; g.pull = 0; const hidden = f.region % 1 > 0; if (hidden) { g.secrets++; g.secretTotal++; drop(g, f.x - 18, f.y, data.SECRET.spoils); } else g.bossOf[f.region] = 2; for (const o of g.foes) if (!o.gone && !data.FOES[o.kind].fixed && seen(g, o) && o.kind !== 'devourer') { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 6, kind: o.kind }); } for (const q of g.shards) q.pulled = true; mend(g, 40); g.zones.length = 0; if (!hidden) { openPortals(g, f.region); emit(g, 'gate', { region: f.region, kind: g.route[f.region] }); } }
  }
  function pickItem(g) { const list = Object.entries(data.ITEMS); let n = g.rng() * list.reduce((s, [, i]) => s + i.weight, 0); for (const [id, i] of list) if ((n -= i.weight) <= 0) return id; return 'repair'; }
  // In the story a core falls with its tokens beside it: each one is picked up on its own.
  const drop = (g, x, y, kind, value = 1) => { const both = kind === 'core' && g.tale; if (both) g.items.push({ x: x - 13, y, kind: 'token', value, t: .4 }); g.items.push({ x: both ? x + 13 : x, y, kind, value, t: 0, ...(both && { paid: true }) }); };
  function hitTile(g, x, y, dmg) { if (g.den) return; if (g.lane) return chip(g, x, y, dmg); const i = Math.floor(y / TILE) * MAP_W + Math.floor(x / TILE), hp = g.world.hp.get(i); if (hp == null) return; if (reveal(g.world, i)) emit(g, 'fissure', { x: (i % MAP_W + .5) * TILE, y: (Math.floor(i / MAP_W) + .5) * TILE }); if (hp > dmg) { g.world.hp.set(i, hp - dmg); g.world.changed.push(i); return; } const panel = g.world.tiles[i] === PANEL; clearTile(g.world, i); emit(g, 'crumble', { x: (i % MAP_W + .5) * TILE, y: (Math.floor(i / MAP_W) + .5) * TILE, panel }); if (panel && g.rng() < .12) drop(g, (i % MAP_W + .5) * TILE, (Math.floor(i / MAP_W) + .5) * TILE, 'credit'); }
  const FLIES = /^(bullet|shot)/;
  function hurt(g, amount, why = '') {
    const p = g.player; if (p.inv > 0 || g.state !== 'play' || dodge(g) || slips(g) || phased(g)) return false; g.fear = Math.min(FEAR_MAX, g.fear + 4 * g.kit.mul.fear); dropCapsule(g);
    if (why !== 'wall') amount *= data.BLOW * rough(g) * fury(g) / stats(g).resist; if (g.weapons.field && FLIES.test(why)) amount *= 1 - (weaponStats(g, 'field').guard || 0); if (p.charges > 0) { const left = wear(g, amount * (why.startsWith('bullet') ? 1 - data.SHIPS[g.ship].screen : 1)); if (left <= 1) { const n = amount * data.LEAK * Math.max(1 - data.PLATED, 1 - stats(g).armour / amount); p.hull = Math.max(1, p.hull - n); emit(g, 'number', { x: p.x, y: p.y - 22, value: Math.max(1, Math.round(n)), hurt: true }); p.inv = stats(g).safe + .2; wounded(g, amount, true); return true; } amount = left; }
    lose(g, amount, why); return true;
  }
  // A blow wears the shield down, and only what the shield cannot hold goes on to the hull. It gives back that part.
  const cell = g => data.CELL * data.RISE.blow(g.threat) ** .5;
  function wear(g, amount) { const p = g.player, need = amount / cell(g), took = Math.min(p.charges, need), out = took >= p.charges - .03; p.charges = out ? 0 : p.charges - took; p.calm = 0; emit(g, 'shield', { x: p.x, y: p.y, out }); stung(g, true, out); touched(g, true, out); if (out) { broken(g); scar(g); } return amount * (1 - took / need); }
  // It comes back by itself, little by little, once nothing has hit the ship for a while.
  function mendShield(g, cells) { const p = g.player, top = stats(g).charges, was = p.charges; if (was >= top) return; p.charges = Math.min(top, was + cells); if (p.charges === top) emit(g, 'recharge'); }
  // The blow of a boss whose rule has not been played. The shield does not stop it: a cell takes off a part. Nor does the moment of safety after a smaller hit; that of a power does.
  function maul(g, share, why = '', more = fury(g) / stats(g).resist) {
    const p = g.player, s = stats(g); if (g.state !== 'play' || p.mauled > 0 || p.inv > (p.sore || 0) + .05) return false; let n = Math.min(.85, share * data.BLOW * rough(g) * more); if (p.charges > 0) { const part = Math.min(1, p.charges); wear(g, part * cell(g)); n *= 1 - .4 * part; } p.mauled = 1.5; emit(g, 'maul', { x: p.x, y: p.y, why }); lose(g, s.hull * n + s.armour, why); return true;
  }
  // Caught inside something that shuts: half of the hull, whatever it had to protect it.
  function caught(g, why) { const p = g.player; p.inv = p.mauled = 0; p.charges = 0; return maul(g, data.TRAPPED / data.BLOW, why, 1); }
  function lose(g, amount, why) {
    const p = g.player; p.calm = 0; p.hull -= reflect(g, Math.max(2, amount * (1 - data.PLATED), amount - stats(g).armour)); p.inv = p.sore = stats(g).safe; g.steam = 0; stung(g); scar(g); touched(g); if (g.ship === 'nautilus') { for (const f of g.foes) if (near(f, p.x, p.y, 210)) f.slow = Math.max(f.slow, 2.5); for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 32400) b.gone = true; emit(g, 'ink', { x: p.x, y: p.y }); } emit(g, 'hull', { x: p.x, y: p.y, why, amount }); wounded(g, amount); if (p.hull <= 0 && g.safe) p.hull = stats(g).hull; if (p.hull <= 0) deadly(g); if (p.hull <= 0 && g.spare) { p.hull = stats(g).hull * g.spare; g.spare = 0; p.inv = 3; g.bullets.length = 0; emit(g, 'revive', { x: p.x, y: p.y }); } if (p.hull <= 0) stubborn(g); if (p.hull <= 0 && g.perks.revive && !g.revived) { g.revived = true; p.hull = stats(g).hull / 2; p.inv = 3; g.bullets.length = 0; blast(g, p.x, p.y, 150, 200 * data.RISE.hp(clock(g)) / stats(g).damage); emit(g, 'revive', { x: p.x, y: p.y }); } if (p.hull <= 0) { p.hull = 0; g.state = 'over'; did(g, 'falls'); emit(g, 'boom', { x: p.x, y: p.y, r: 24, kind: 'player' }); emit(g, 'over'); }
  }
  // Touching a wall throws the ship back and scratches it: next to nothing in normal, a tenth of its hull in hard. Not to the one that drills them, nor while it breaks into a shelter.
  function crash(g, hit, dx, dy) {
    const p = g.player; if (g.ship === 'ironbore' || g.cover || g.special?.id === 'phantom') return; const s = stats(g), sx = hit & 1 ? Math.sign(dx) || p.dir : 0, sy = hit & 2 ? Math.sign(dy) || 1 : 0; p.kx = -sx * data.WALL.back; p.ky = -sy * data.WALL.side; if (sx) p.vx = 0; if (sy) p.vy = 0;
    if (p.scraped > 0) return; p.scraped = data.WALL.every; const n = s.hull * (g.hard ? data.WALL.hard : data.WALL.normal); if (p.inv <= 0 || !g.hard) { p.hull -= n; if (!g.hard) p.hull = Math.max(1, p.hull); emit(g, 'number', { x: p.x, y: p.y - 22, value: Math.max(1, Math.round(n)), hurt: true }); if (g.hard) g.steam = 0; } emit(g, 'crash', { x: p.x + sx * 16, y: p.y + sy * 8, soft: !g.hard });
  }
  const bullet = (g, x, y, a, speed, r = 3, look = 'ember') => { const v = speed * data.paceOf('shot', g.threat) * (g.ship === 'eclipse' ? .85 : 1); if (g.bullets.length < 340) { const b = { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r, look, t: 0, from: g.shooter, dmg: (6 + grade(g) * 2.4) * data.RISE.blow(g.threat) }; g.bullets.push(b); return b; } };
  const aim = (g, f) => { const m = g.mark || g.player; return Math.atan2(m.y - f.y, m.x - f.x); };
  const closest = (g, x, y, reach, skip) => { let best = null, d = reach * reach; among(g, x, y, reach, f => { const e = (f.x - x) ** 2 + (f.y - y) ** 2; if (e >= d || f.gone || f.shy || skip?.has(f) || isRig(f) && f.nodes || !seen(g, f, -20)) return; d = e; best = f; }); return best; };
  function blast(g, x, y, r, dmg, id) { let n = 0; [r, dmg] = swell(g, x, y, r, dmg, id); if (g.ship === 'arsenal') dmg *= 1.15; emit(g, 'blast', { x, y, r, small: id === 'micro' }); among(g, x, y, r, f => { if (!f.gone && near(f, x, y, r)) { n++; strike(g, f, dmg, id); if (!f.gone) inBlast(g, f, id); } }, true); if (!g.lane) rattle(g, x, y, r, dmg); several(g, n); for (let a = -r; a <= r; a += TILE * .7) for (let b = -r; b <= r; b += TILE * .7) if (a * a + b * b < r * r) hitTile(g, x + a, y + b, dmg * .5); return n; }
  // A missile that reaches something. Those of a cluster leave smaller ones behind.
  function explode(g, q, s) { q.gone = true; g.golden = q.golden; const n = blast(g, q.x, q.y, q.blast * s.area, q.dmg, q.id); g.golden = false; if (q.left && n) split(g, q); else if (q.id === 'micro' && n) lastBranch(g, q); }
  // The barrier vessel stops what comes from the front.
  const shielded = (f, dir) => (data.FOES[f.kind].guard || f.guard) && dir === -f.dir;

  // ── Weapons: all fire on their own ─────────────────────────────────────────────────────────
  const FIRE = {
    ...ARMS,
    cannon(g, w) { const p = g.player, d = p.dir; for (let i = 0; i < w.shots; i++) { const k = i - (w.shots - 1) / 2, a = w.fan ? k * w.fan / (w.shots - 1) : 0; g.shots.push({ id: 'cannon', kind: 'pulse', x: p.x + d * 16, y: p.y + k * 5, vx: Math.cos(a) * 400 * d, vy: Math.sin(a) * 400, r: 3, dmg: w.dmg, pierce: (w.pierce || 0) + (g.ship === 'railgun'), gold: !!w.fan }); } emit(g, 'shot'); },
    laser(g, w, s) { const p = g.player, width = w.width * s.area; for (const back of w.rear ? [1, -1] : [1]) { const dir = p.dir * back, len = rayLength(g.world, p.x + dir * 14, p.y, dir, Math.min(560, g.view.w + 60)); hitTile(g, p.x + dir * (16 + len), p.y, w.dmg); if (!g.lane) rake(g, p.x + dir * 14, p.y, dir * len, width / 2, w.dmg); g.beams.push({ back, len, width, t: 0, life: w.steady ? .15 : .22, steady: w.steady }); let n = 0; for (const f of g.foes) { if (f.head != null) { if (f.hull?.some(h => (h.x - p.x) * dir > -h.r && (h.x - p.x) * dir < len + 14 + h.r && Math.abs(h.y - p.y) < h.r + width / 2)) { n++; strike(g, f, w.dmg, 'laser', w.steady); } continue; } const e = (f.x - p.x) * dir, r = data.FOES[f.kind].r; if (!f.gone && e > -r && e < len + 14 + (data.FOES[f.kind].parts ? 60 : r) && Math.abs(f.y - p.y) < r + width / 2) { n++; strike(g, f, w.dmg * (shielded(f, dir) ? .4 : 1), 'laser', w.steady); } } several(g, n); } if (!w.steady) emit(g, 'laser'); },
    // The turret has gone to the side of the hull that looks where the ship is heading.
    turret(g, w) { for (const t of w.second ? [g.turret, g.turret.twin] : [g.turret]) if (t) this.round(g, w, t); const since = g.time - (g.turret.at ?? -9); g.turret.at = g.time; emit(g, 'rattle', { every: since < .3 ? since : 0 }); },
    round(g, w, t) { const c = Math.cos(t.a), s = Math.sin(t.a); t.kick = 1; t.side = -(t.side || 1); if (solidAt(g.world, t.x, t.y)) return; for (let i = 0; i < w.barrels; i++) { const k = w.barrels > 1 ? (i - .5) * 5 : 0, a = t.a + (g.rng() - .5) * .09; g.shots.push({ id: 'turret', kind: 'round', x: t.x + c * 9 - s * k, y: t.y + s * 9 + c * k, vx: Math.cos(a) * 540, vy: Math.sin(a) * 540, r: 2.5, dmg: w.dmg, pierce: +(g.ship === 'railgun') }); } },
    missile(g, w) { const p = g.player; for (let i = 0; i < w.shots; i++) g.shots.push({ id: 'missile', kind: 'missile', x: p.x - p.dir * 4, y: p.y, a: (p.dir > 0 ? 0 : Math.PI) + (i % 2 ? 1 : -1) * (.7 + (i >> 1) * .35), speed: 90, vx: 0, vy: 0, r: 4, dmg: w.dmg, blast: w.blast, life: 3.2 }); emit(g, 'missile'); },
    option(g, w) { for (const o of g.options) { let a = g.player.dir > 0 ? 0 : Math.PI; if (g.turret && rank(g, 'crossfire')) a = g.turret.a; else if (w.aim) { const f = closest(g, o.x, o.y, 360); if (f) a = Math.atan2(f.y - o.y, f.x - o.x); } if (!solidAt(g.world, o.x, o.y)) g.shots.push({ id: 'option', kind: 'dot', x: o.x, y: o.y, vx: Math.cos(a) * 370, vy: Math.sin(a) * 370, r: 3, dmg: w.dmg, pierce: (w.pierce || 0) + (g.ship === 'railgun'), gold: !!w.aim }); } },
    field(g, w, s) { const p = g.player, r = w.radius * s.area; let n = 0; for (const f of g.foes) if (!f.gone && near(f, p.x, p.y, r)) { n++; strike(g, f, w.dmg, 'field', true); if (w.slow) f.slow = .5; } several(g, n); },
    arc(g, w, s) { const done = new Set(), reach = w.reach * s.area; let x = g.player.x, y = g.player.y; const path = [[x, y]]; for (let i = 0; i < w.jumps + (g.ship === 'tempest' ? 2 : 0); i++) { const f = closest(g, x, y, i ? reach * .75 : reach, done); if (!f) break; done.add(f); x = f.x; y = f.y; path.push([x, y]); } for (const f of done) strike(g, f, w.dmg, 'arc'); several(g, done.size); if (path.length > 1) { g.lines.push({ path, t: 0, life: .2 }); emit(g, 'arc'); } else g.timers.arc = .15; },
  };
  // The most dangerous one in sight: bosses and elites first, then whoever is closest.
  const menace = g => { let best = null, most = -1e9; for (const f of g.foes) { if (f.gone || f.kind === 'keeper' || f.shy || isRig(f) || !seen(g, f, -20)) continue; const i = data.FOES[f.kind], n = (i.boss || f.kind === 'node' || i.lone ? 900 : i.elite ? 600 : f.champ ? 200 : 0) - Math.hypot(f.x - g.player.x, f.y - g.player.y); if (n > most) { most = n; best = f; } } return best; };
  // `open`: false while a weapon only reloads. In the Slipstream it fires with the button (rules/lane.js); what turns round the ship never stops.
  function stepWeapons(g, dt, open = true) {
    const s = stats(g), p = g.player; g.over = Math.max(0, g.over - dt); p.trail.unshift([p.x, p.y]); if (p.trail.length > 90) p.trail.length = 90;
    for (const id of Object.keys(g.weapons)) {
      const w = weaponStats(g, id);
      if (id === 'option' && !g.lane) { while (g.options.length < w.count) g.options.push({ x: p.x, y: p.y }); g.options.forEach((o, i) => { const back = p.trail[Math.min(p.trail.length - 1, (i + 1) * 10)], side = (i % 2 ? 1 : -1) * (20 + 9 * (i >> 1)), k = 1 - Math.exp(-14 * dt); o.x += (back[0] - p.dir * (6 + (i >> 1) * 10) - o.x) * k; o.y += (back[1] + side - o.y) * k; }); }
      if (id === 'turret') { const t = g.turret ||= { a: p.dir > 0 ? 0 : Math.PI, kick: 0 }; t.a = turnTo(t.a, Math.atan2(p.vy, p.vx), 9 * dt); t.kick = Math.max(0, t.kick - dt * 12); t.x = p.x + Math.cos(t.a) * 19; t.y = p.y + Math.sin(t.a) * 13; if (w.second) { const q = t.twin ||= { a: t.a, kick: 0 }, f = menace(g); q.a = turnTo(q.a, f ? Math.atan2(f.y - p.y, f.x - p.x) : t.a + Math.PI, 12 * dt); q.kick = Math.max(0, q.kick - dt * 12); q.x = p.x + Math.cos(q.a) * 21; q.y = p.y + Math.sin(q.a) * 14; } }
      if (id === 'field') g.kit.field = w.radius;
      if (id === 'pearl') {
        const halo = crown(g);
        g.orbit += w.spin * dt * (g.over > 0 ? 1.6 : 1); g.pearls.length = 0;
        for (let i = 0; i < w.count; i++) { const outer = w.double && i % 2, n = w.double ? Math.ceil(w.count / 2) : w.count, a = (outer ? -1 : 1) * g.orbit + (w.double ? i >> 1 : i) / n * 6.2832, r = w.radius * s.area * (outer ? 1.6 : 1) * halo; g.pearls.push({ x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r }); }
        for (const q of g.pearls) { if (!g.lane) graze(g, q.x, q.y, 6, w.dmg); among(g, q.x, q.y, 6, f => { if (!f.gone && f.pearl <= 0 && near(f, q.x, q.y, 6)) { f.pearl = .4; strike(g, f, w.dmg, 'pearl'); } }, true); for (const b of g.bullets) if ((b.x - q.x) ** 2 + (b.y - q.y) ** 2 < 100) { b.gone = true; emit(g, 'block', { x: b.x, y: b.y }); onPearl(g, b, q); } } continue;
      }
      g.timers[id] = (g.timers[id] ?? .3) - dt; if (g.timers[id] <= 0 && (open || id === 'field')) { g.timers[id] = w.cd * s.cooldown * (id === 'option' && g.ship === 'hive' ? .75 : 1) / hurry(g, id); FIRE[id](g, w, s); if (!g.lane) onFire(g, id, w, s); const again = gear(g, 'recycler'); if (again && w.cd > .15 && g.rng() < again) { g.timers[id] = .06; const m = rank(g, 'magazine'); if (m) { g.kit.quick = g.time < (g.kit.loaded || 0) ? Math.min(m.most, g.kit.quick + 1) : 1; g.kit.loaded = g.time + m.life; } } }
    }
    carry(g, dt, Object.assign(id => g.weapons[id] && weaponStats(g, id), { area: s.area })); if (!g.lane) { stepEvolutions(g, dt); stepOwn(g, dt); }
    const chief = boss(g), dome = chief && !(chief.hid > 0) && !(chief.enter > 0) && !(chief.morph > 0) && !chief.sleeps && !isRig(chief) && !soak(g, chief) ? chief : null, rig = chief && isRig(chief) ? chief : null;
    for (const q of g.shots) {
      if (!q.set) ready$1(g, q); if (q.kind === 'missile') { q.life -= dt; q.arm -= dt; q.speed = Math.min(250 * (q.fast || 1), q.speed + 260 * dt); if (!q.target || q.target.gone) q.target = closest(g, q.x, q.y, q.id === 'micro' ? 240 : 420, q.skip); if (q.target) q.a = turnTo(q.a, Math.atan2(q.target.y - q.y, q.target.x - q.x), 7 * dt); q.vx = Math.cos(q.a) * q.speed; q.vy = Math.sin(q.a) * q.speed; }
      const rock = q.blast || q.kind === 'missile'; if (rock || !g.lane) { q.x += q.vx * dt; q.y += q.vy * dt; } else { if (sent(g, q, dt, 0) && !q.twice) { q.twice = true; q.dmg *= data.MIRROR.own; } if (stings(g, q)) { q.gone = true; continue; } } let wall = solidAt(g.world, q.x, q.y); const glass = wall && g.lane && g.world.lane.mirrors && inMirror(g.world.lane, q.x, q.y); if (glass) { if (rock) shattered(g, q, glass); else wall = false; } if (q.blast && (wall || q.life <= 0)) { explode(g, q, s); continue; } if (wall) { q.gone = true; hitTile(g, q.x, q.y, q.dmg); emit(g, 'spark', { x: q.x - q.vx * dt, y: q.y, wall: true }); continue; } if (Math.abs(q.x - p.x) > g.view.w + 40 || Math.abs(q.y - p.y) > g.view.h + 40) { q.gone = true; continue; }
      if (!g.lane && g.snares.near.length && !(q.arm > 0) && stopsShot(g, q)) { if (q.blast) explode(g, q, s); q.gone = true; emit(g, 'spark', { x: q.x, y: q.y }); continue; }
      if (dome && breaks(g, dome, q, dt)) { dome.parry = (dome.parry || 0) + 1; dome.struck = { x: q.x, y: q.y, at: q }; if (q.blast) explode(g, q, s); q.gone = true; continue; }
      // A boss in pieces: its doors stop everything, and its body, whatever is not on its way to a weak point.
      if (rig && !(rig.enter > 0) && (walled(rig, q) || near(rig, q.x, q.y, q.r) && !heads(rig, q))) { rig.struck = { x: q.x, y: q.y, at: q }; emit(g, 'block', { x: q.x, y: q.y }); if (q.blast) explode(g, q, s); q.gone = true; continue; }
      if (q.arm > 0) continue; among(g, q.x, q.y, q.r, f => { if (f.gone || f === rig || q.hit?.has(f.id) || !(g.lane ? touches(g, f, q) : near(f, q.x, q.y, q.r))) return false; if (q.blast) { explode(g, q, s); return true; } const stopped = shielded(f, Math.sign(q.vx)); g.blow = q; strike(g, f, q.dmg * (stopped ? data.FOES[f.kind].boss ? .35 : .15 : 1), q.id, stopped); g.blow = null; emit(g, stopped ? 'block' : 'spark', { x: q.x, y: q.y }); if (stopped || f.struck?.at === q) return q.gone = true; if (q.pierce-- > 0) (q.hit ||= new Set()).add(f.id); else return q.gone = true; }, true);
    }
    for (const list of [g.beams, g.lines]) for (const b of list) if ((b.t += dt) > b.life) b.gone = true;
  }

  // In the Slipstream: the ship power and what each ship does by itself. Rules/lane.js moves the rest.
  function stepAboard(g, dt, open) {
    const own = g.shots.filter(q => q.id === 'lane'), n = g.shards.length, p = g.player; g.shots = g.shots.filter(q => q.id !== 'lane'); stepWeapons(g, dt, open);
    // What stands on something stays where it is, whatever pulls at it.
    const held = g.foes.filter(f => f.way === 'ground' || f.way === 'hatch' || f.way === 'mid' || MACHINE[f.way]).map(f => [f, f.x, f.y]); habits(g, dt); stepPower(g, dt); escort(g, dt); ail(g, dt); for (const [f, x, y] of held) { f.x = x; f.y = y; }
    g.shards.length = Math.min(n, g.shards.length); g.shots = [...own, ...g.shots]; p.dir = 1; p.turn = 0;
  }
  // ── Enemies ────────────────────────────────────────────────────────────────────────────────
  function walk(g, f, dx, dy) { if (data.FOES[f.kind].boss) { f.x += dx; f.y += dy; return 0; } const r = Math.min(7, data.FOES[f.kind].r * .7); if (boxHits(g.world, f.x, f.y, r, r)) { f.x += dx; f.y += dy; return 0; } return slide(g.world, f, dx, dy, r, r); }
  // Straight to the ship when it can see it; round the walls when it cannot.
  function heading(g, f) { if ((f.look = (f.look || 0) - 1) <= 0) { f.look = 14; f.clear = sight(g.world, f.x, f.y, g.mark.x, g.mark.y); } if (!f.clear && g.flow) { const d = downhill(g.flow, f.x, f.y); if (d) return Math.atan2(d[1], d[0]); } return aim(g, f); }
  function chase(g, f, speed, dt, wobble = 0) { const a = heading(g, f) + Math.sin(f.t * 5 + f.seed) * wobble; if (Math.abs(Math.cos(a)) > .2) f.dir = Math.sign(Math.cos(a)); return walk(g, f, Math.cos(a) * speed * dt, Math.sin(a) * speed * dt); }
  const volley = (g, f, gun, x, y, r = gun.r || 3) => { for (let i = 0; i < gun.n; i++) { const b = bullet(g, x, y, aim(g, f) + (i - (gun.n - 1) / 2) * gun.fan, gun.v * 1.12 * data.RISE.swift(g.threat), r, gun.look); if (gun.way) ways(g, b, gun.way); } };
  const THINK = {
    brood(g, f, dt, v) { chase(g, f, v, dt, .35); },
    dart(g, f, dt, v) { const hit = walk(g, f, f.dir * v * (f.rush ? 1.7 : 1) * dt, Math.cos(f.t * 2.6 + (f.phase || 0)) * (f.wave ?? 40) * dt); if (f.rush) { if (Math.sign(f.x - g.mark.x) === f.dir && Math.abs(f.x - g.mark.x) > g.view.w + 80) f.gone = true; if (hit & 1) f.y += (f.phase % 2 ? 1 : -1) * 60 * dt; } else if (hit & 1 || (Math.abs(f.x - g.mark.x) > g.view.w + 60 && Math.sign(f.x - g.mark.x) === f.dir)) f.dir *= -1; },
    // Comes close, keeps its distance and fires its gun.
    gunship(g, f, dt, v) { const { gun } = data.FOES[f.kind], d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); const gap = gun.gap * data.paceOf('gap', g.threat); if (d > gap || !f.clear) chase(g, f, v, dt); else { f.dir = Math.sign(g.mark.x - f.x) || 1; heading(g, f); walk(g, f, d < gap * .7 ? -f.dir * v * dt : 0, Math.sign(g.mark.y - f.y) * v * .35 * dt); } if ((f.wait -= dt) < 0 && f.clear && seen(g, f, -50)) { f.wait = gun.wait; volley(g, f, gun, f.x + f.dir * 16, f.y + 3); } },
    // Lays small mines that follow the ship.
    layer(g, f, dt, v) { const d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (d > 150 || !f.clear) chase(g, f, v, dt); else { heading(g, f); f.dir = Math.sign(g.mark.x - f.x) || 1; walk(g, f, -f.dir * v * dt, Math.sin(f.t + f.seed) * v * .5 * dt); } if ((f.wait -= dt) < 0 && seen(g, f, -50)) { f.wait = 4.2; for (let i = 0; i < data.FOES[f.kind].drops; i++) spawn(g, data.FOES[f.kind].lays, f.x + f.dir * 8, f.y + 6, { a: aim(g, f) + (i - 1) * .9 }); } },
    hunter(g, f, dt, v) { f.a = turnTo(f.a ?? aim(g, f), heading(g, f), 2.2 * dt); if (walk(g, f, Math.cos(f.a) * v * dt, Math.sin(f.a) * v * dt)) f.a = turnTo(f.a, heading(g, f), 9 * dt); if (Math.abs(Math.cos(f.a)) > .15) f.dir = Math.sign(Math.cos(f.a)); },
    // Stops, marks its line and charges.
    xiphos(g, f, dt, v) { f.wait -= dt; if (f.dash > 0) { f.dash -= dt; if (walk(g, f, Math.cos(f.a) * 240 * dt, Math.sin(f.a) * 240 * dt)) f.dash = 0; } else if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) f.dash = .7; } else { chase(g, f, v, dt); if (f.wait < 0 && f.clear && seen(g, f, -60)) { f.wait = 3; f.mark = .6; f.a = aim(g, f); f.dir = Math.sign(Math.cos(f.a)) || 1; } } },
    krill(g, f, dt, v) { chase(g, f, v, dt); if ((f.wait -= dt) < 0 && seen(g, f, -40)) { f.wait = 3.2; for (let i = 0; i < 8; i++) bullet(g, f.x, f.y, i * Math.PI / 4 + f.t, 60, 3, 'veil'); } },
    turret(g, f, dt) { const { gun } = data.FOES[f.kind]; f.dir = Math.sign(g.mark.x - f.x) || 1; if ((f.wait -= dt) < 0) { f.wait = gun.wait; if (Math.hypot(g.mark.x - f.x, g.mark.y - f.y) < 330 && sight(g.world, f.x, f.y, g.mark.x, g.mark.y)) volley(g, f, gun, f.x + f.dir * 8, f.y - 3); } },
    lancer,
    // Wakes up when the ship is near, and bursts.
    mine(g, f, dt) { const d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) { f.gone = true; emit(g, 'boom', { x: f.x, y: f.y, r: 16, kind: f.kind }); for (let i = 0; i < 12; i++) bullet(g, f.x, f.y, i * .5236, 92, 3, data.FOES[f.kind].look); } } else if (d < 84) { f.mark = .7; f.a = 0; } },
    nest(g, f, dt) { if ((f.wait -= dt) < 0) { f.wait = 3.4; if (Math.hypot(g.mark.x - f.x, g.mark.y - f.y) < 360 && g.foes.length < 420) for (let i = 0; i < 2; i++) spawn(g, 'swarmer', f.x + (i ? 8 : -8), f.y - 14); } },
    still() {},
    // Sabotage: rings of fire while the ship is near.
    generator(g, f, dt) { const { gun } = data.FOES[f.kind]; if ((f.wait -= dt) < 0) { f.wait = gun.wait; if (Math.hypot(g.mark.x - f.x, g.mark.y - f.y) < 330) { f.turn = (f.turn || 0) + .31; for (let i = 0; i < gun.n; i++) bullet(g, f.x, f.y, f.turn + i * gun.fan, gun.v, 3.5, home(g).veil ? 'veil' : 'ember'); } } },
    // Waits, and runs away from the ship by the longest way. It stops for breath from time to time.
    courier(g, f, dt, v) {
      const d = Math.hypot(g.player.x - f.x, g.player.y - f.y); if (!f.run && d > 250) { walk(g, f, 0, Math.sin(f.t * 2 + f.seed) * 14 * dt); return; } if (!f.run) { f.run = 1; f.puff = 5; emit(g, 'courier', { x: f.x, y: f.y }); } if (d > 640) { f.run = 0; return; }
      if ((f.puff -= dt) < -1.6) f.puff = 5; if (f.puff < 0) { f.dir = Math.sign(g.player.x - f.x) || 1; return; } const m = g.flow, x0 = f.region * REGION_W * TILE + 90, x1 = x0 + 150 * TILE;
      if ((f.think = (f.think || 0) - dt) <= 0) { f.think = .16; let best = -1e9; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832, x = f.x + Math.cos(a) * 52, y = f.y + Math.sin(a) * 52, tx = Math.floor(x / TILE) - m.x0, ty = Math.floor(y / TILE) - m.y0; if (x < x0 || x > x1 || y < 50 || y > WORLD_H - 50 || boxHits(g.world, x, y, 8, 8) || !sight(g.world, f.x, f.y, x, y)) continue; const far = tx >= 0 && ty >= 0 && tx < m.W && ty < m.H ? m.dist[ty * m.W + tx] : 60, k = (far < 0 ? 0 : far) + Math.hypot(x - g.player.x, y - g.player.y) / 26 + Math.cos(a - (f.a ?? a)) * 1.6; if (k > best) { best = k; f.a = a; } } if ((f.wait -= .16) < 0) { f.wait = 2.4; spawn(g, home(g).veil ? 'spore' : 'seeker', f.x, f.y, { a: aim(g, f), plain: true }); } }
      if (Math.abs(Math.cos(f.a || 0)) > .2) f.dir = Math.sign(Math.cos(f.a)); walk(g, f, Math.cos(f.a || 0) * v * dt, Math.sin(f.a || 0) * v * dt);
    },
    // A crack in the Veil: shut it cannot be hurt; open it lets enemies in.
    rift(g, f, dt) { const d = Math.hypot(g.player.x - f.x, g.player.y - f.y); if (d > 420) { f.shut = true; f.wait = .8; return; } if ((f.wait -= dt) < 0) { f.shut = !f.shut; f.wait = f.shut ? 1.8 : 4.2; if (!f.shut) { emit(g, 'rift', { x: f.x, y: f.y }); const mix = home(g); for (let i = 0; i < 4 + grade(g) * 2; i++) { const a = i * 1.7, x = f.x + Math.cos(a) * 26, y = f.y + Math.sin(a) * 22; if (!solidAt(g.world, x, y)) spawn(g, pickFoe(g, mix), x, y, { plain: true }); } } } },
    cargo(g, f, dt, v) { const hit = walk(g, f, f.dir * v * dt, Math.sin(f.t * 1.3 + f.seed) * 16 * dt); if (hit & 1) { f.up ||= f.y > MID * TILE ? -1 : 1; walk(g, f, 0, f.up * v * dt); } else f.up = 0; if (g.event?.id !== 'convoy') { f.convoy = false; if (!seen(g, f)) f.gone = true; } },
    // It comes when the ship stays too long. Nothing stops it, and it is faster every second.
    keeper(g, f, dt, v) { const rush = 1 + f.t / 38, a = f.a = turnTo(f.a ?? aim(g, f), aim(g, f), 1.6 * rush * dt), k = v * Math.min(6, rush); f.dir = Math.cos(a) < 0 ? -1 : 1; f.x += Math.cos(a) * k * dt; f.y += Math.sin(a) * k * dt; },
    rock(g, f, dt, v) { f.vx ??= Math.cos(f.seed) * v; f.vy ??= Math.sin(f.seed) * v; const hit = walk(g, f, f.vx * dt, f.vy * dt); if (hit & 1) f.vx *= -1; if (hit & 2) f.vy *= -1; },
    elite(g, f, dt, v) { const info = data.FOES[f.kind], { gun } = info, d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (d > 150 || !f.clear || info.parts == null) chase(g, f, v, dt); else { heading(g, f); f.dir = Math.sign(g.mark.x - f.x) || 1; walk(g, f, d < 110 ? -f.dir * v * dt : 0, Math.sign(g.mark.y - f.y) * v * .6 * dt); } if ((f.wait -= dt) < 0 && seen(g, f, -40)) { f.wait = gun.wait; volley(g, f, gun, f.x + f.dir * (info.parts ? 44 : 0), f.y, 4); if (info.brings && (f.beat = (f.beat || 0) + 1) % 2) for (let i = 0; i < 3; i++) spawn(g, info.brings, f.x - f.dir * 20, f.y + (i - 1) * 18); } },
    kryx: stepMantis,
    // Broadside: marks lanes and fires along them. Then it opens its hangar, and at the end it raises a shield in front.
    goliath(g, f, dt) {
      const step = phase(g, f); f.guard = step > 2 && f.t % 10 < 5; if (!keep(g, f, dt, 265, 46)) return; const n = f.beat = (f.beat || 0) + 1, lane = (y, warn) => g.lashes.push({ y, h: 10, t: 0, warn, life: warn + .5, x: f.x + f.dir * 190, dir: f.dir, look: 'gold' });
      if (n % 5 === 0) { const y = g.mark.y; for (const d of step > 1 ? [-60, 60] : [-44, 44]) lane(y + d, 1); lane(y, 1.5); emit(g, 'warn'); f.wait = 2.2; } else if (step > 1 && n % 5 === 2) { for (let i = 0; i < 3; i++) spawn(g, 'escort', f.x - f.dir * 40, f.y + 60 + i * 14, { a: aim(g, f) + (i - 1) * .7, plain: true }); f.wait = .9; } else { for (let i = 0; i < 6; i++) bullet(g, f.x + f.dir * (150 - i * 50), f.y - 20, aim(g, f) + (i - 2.5) * .1, 112); f.wait = step > 2 ? .6 : .85; }
    },
    // Fires plasma, then opens its ribs (more damage reaches it), and at the end lashes with its tentacles.
    titan(g, f, dt) {
      const step = phase(g, f); f.core = step > 1; if (!keep(g, f, dt, 275, 42)) return; const n = f.beat = (f.beat || 0) + 1, mouth = f.x + f.dir * 180, my = f.y + 16, lash = (y, h, warn) => g.lashes.push({ y, h, t: 0, warn, life: warn + .5, x: mouth, dir: f.dir, look: 'veil' }), spores = c => { for (let i = 0; i < c; i++) spawn(g, 'spore', f.x - f.dir * 20, f.y - 40 + i * 22, { a: aim(g, f) + (i - (c - 1) / 2) * .6, plain: true }); };
      if (step === 1) { if (n % 6 === 4) { lash(g.mark.y, 17, 1.1); emit(g, 'warn'); f.wait = 1.8; } else if (n % 6 === 5) { spores(3); f.wait = 1.1; } else { for (let i = 0; i < 9; i++) bullet(g, mouth, my, aim(g, f) + (i - 4) * .15, 108, 4, 'veil'); f.wait = .95; } }
      if (step === 2) { if (n % 12 === 0) { lash(g.mark.y, 17, 1); emit(g, 'warn'); f.wait = 1.2; } else if (n % 12 === 6) { spores(4); f.wait = .6; } else { f.turn = (f.turn || 0) + .37; for (let i = 0; i < 6; i++) bullet(g, f.x, f.y, f.turn + i * 1.0472, 78, 4, 'veil'); f.wait = .4; } }
      if (step === 3) { if (n % 4 < 2) { const y = g.mark.y; for (const d of n % 8 < 4 ? [-64, 0, 64] : [-34, 34]) lash(y + d, 11, .9); emit(g, 'warn'); f.wait = 1.25; } else if (n % 4 === 2) { spores(4); f.wait = .8; } else { for (let i = 0; i < 13; i++) bullet(g, mouth, my, aim(g, f) + (i - 6) * .16, 112, 4, 'veil'); f.wait = .9; } }
    },
    // Prism beams; then its core pulls the ship in; then rings of shots that stop in time and set off again.
    sentinel(g, f, dt) {
      const step = phase(g, f); g.pull = step === 2 && f.t % 9 < 5 ? 52 : 0; f.core = step > 1; if (!keep(g, f, dt, 275, 40)) return; const n = f.beat = (f.beat || 0) + 1, head = f.x + f.dir * 124, lane = (y, warn) => g.lashes.push({ y, h: 9, t: 0, warn, life: warn + .5, x: head, dir: f.dir, look: 'veil' }), ring = (c, v, warp) => { for (let i = 0; i < c; i++) { const b = bullet(g, f.x, f.y, f.t + i / c * 6.2832, v, 4, 'veil'); if (b && warp) b.warp = warp; } };
      if (step === 1) { if (n % 5 === 0) { const y = g.mark.y; [-72, -24, 24, 72].forEach((d, i) => lane(y + d, .9 + i * .16)); emit(g, 'warn'); f.wait = 2; } else { for (let i = 0; i < 7; i++) bullet(g, head, f.y, aim(g, f) + (i - 3) * .19, 112, 4, 'veil'); f.wait = .85; } }
      if (step === 2) { if (n % 10 === 0) { emit(g, 'gravity'); f.wait = .6; } else { f.turn = (f.turn || 0) + .29; for (let i = 0; i < 6; i++) bullet(g, f.x, f.y, f.turn + i * 1.0472, 80, 4, 'veil'); f.wait = .36; } }
      if (step === 3) { if (n % 5 === 0) { for (let i = 0; i < 4; i++) spawn(g, 'hunter', f.x + (i - 1.5) * 70, f.y + (i % 2 ? 110 : -110), { plain: true }); f.wait = .8; } else if (n % 5 === 3) { lane(g.mark.y - 30, .9); lane(g.mark.y + 30, 1.1); emit(g, 'warn'); f.wait = 1.2; } else { ring(20, 120, 1.35); f.wait = 1.05; } }
    },
    kraken(g, f, dt) {
      g.pull = 0; const step = phase(g, f), ready = keep(g, f, dt, 255, 44), rage = step > 1, act = Math.floor(f.t / 5.5) % 3; if (step > 2 && (f.ink = (f.ink || 0) - dt) <= 0) { f.ink = 2.1; const m = g.mark; for (let i = 0; i < 5; i++) g.zones.push({ x: m.x + Math.cos(i * 1.2566 + f.t) * 74, y: m.y + Math.sin(i * 1.2566 + f.t) * 74, r: 30, t: 0, warn: 1, life: 1.4, look: 'bolt', dmg: 22 }); } if (act !== f.turn) { f.turn = act; f.wait = .7; if (act === 1) emit(g, 'gravity'); } if (act === 1) g.pull = rage ? 70 : 56; if (!ready) return; const mouth = f.x + f.dir * 40;
      if (act === 0) { const c = rage ? 9 : 7; for (let i = 0; i < c; i++) bullet(g, mouth, f.y, aim(g, f) + (i / (c - 1) - .5) * 1.3, 98, 4, 'veil'); f.wait = 1; } if (act === 1) { f.turn = (f.turn || 0) + .4; for (let i = 0; i < 5; i++) bullet(g, mouth, f.y, f.turn + i * 1.2566, 66, 4, 'veil'); f.wait = .38; }
      if (act === 2) { g.lashes.push({ y: g.mark.y, h: 12, t: 0, warn: .85, life: 1.3, x: mouth, dir: f.dir, look: 'veil' }); emit(g, 'warn'); f.wait = rage ? .8 : 1.15; for (let i = 0; i < 2; i++) spawn(g, 'swarmer', mouth, f.y + (i ? 24 : -24), { called: f.id }); }
    },
  };
  // Thirds of its life. Each change is announced.
  function phase(g, f) { const now = Math.max(f.phase || 1, f.hp > f.maxHp * .66 ? 1 : f.hp > f.maxHp * .33 ? 2 : 3); if (now !== (f.phase || 1)) { f.phase = now; f.wait = 1.2; g.bullets.length = 0; g.fear = Math.min(FEAR_MAX - 1, g.fear + 10); emit(g, 'phase', { kind: f.kind, level: now, x: f.x, y: f.y }); } return now; }
  // A boss keeps its distance in front of the ship, inside its arena, and turns when passed. True when it may attack.
  function keep(g, f, dt, gap, speed) {
    const p = g.mark || g.player, a = arena(f.region), d = p.x - f.x, w = 205; if (Math.abs(d) > 36 && Math.sign(d) !== f.dir && (f.turning = (f.turning || 0) + dt) > (f.kind === 'goliath' ? 1.7 : .5)) { f.dir = Math.sign(d); f.turning = 0; } else if (Math.sign(d) === f.dir) f.turning = 0;
    // Every few seconds it chooses another place: nearer, farther, over or under the ship. It moves with weight.
    if ((f.drift = (f.drift || 0) - dt) <= 0) { f.drift = 1.8 + g.rng() * 2.4; f.far = .8 + g.rng() * .75; f.off = (g.rng() - .5) * 190; } go(f, clamp(p.x - f.dir * gap * 1.25 * f.far, a.x0 + w, a.x1 - w), clamp(p.y + f.off + Math.sin(f.t * 1.7) * 14, a.y0 + 105, a.y1 - 105), speed * 2.5, dt); f.x = clamp(f.x, a.x0 + w, a.x1 - w); f.wait -= dt; return f.wait <= 0 && Math.abs(d) < 620;
  }
  function edge(g, kind) { // A free place just outside the screen, from which the ship can be reached. More of them come from ahead.
    const p = g.player, W = g.view.w + 26, H = g.view.h + 24, m = g.flow, joined = (x, y) => { if (!m) return true; const tx = Math.floor(x / TILE) - m.x0, ty = Math.floor(y / TILE) - m.y0; return tx < 0 || ty < 0 || tx >= m.W || ty >= m.H ? null : m.dist[ty * m.W + tx] > 0; }; let spare = null;
    for (let i = 0; i < 26; i++) { const k = g.rng(), ahead = k < (kind === 'hunter' ? .2 : .55), top = k > .78; const x = top ? p.x + (g.rng() * 2 - 1) * W : p.x + (ahead ? p.dir : -p.dir) * (W + g.rng() * 20), y = top ? p.y + (g.rng() < .5 ? -1 : 1) * (H + g.rng() * 16) : p.y + (g.rng() * 2 - 1) * H; if (within$1(g.here, x, y) && !boxHits(g.world, x, y, 9, 9)) { const q = joined(x, y); if (q) return [x, y]; if (q == null) spare ||= [x, y]; } }
    // In a narrow place: any point of the way that is out of sight.
    for (let i = 0; m && i < 60; i++) { const n = Math.floor(g.rng() * m.dist.length); if (m.dist[n] < 12) continue; const x = (m.x0 + n % m.W + .5) * TILE, y = (m.y0 + Math.floor(n / m.W) + .5) * TILE; if ((Math.abs(x - p.x) > W - 20 || Math.abs(y - p.y) > H - 20) && within$1(g.here, x, y, 20) && !boxHits(g.world, x, y, 9, 9)) return [x, y]; } return spare;
  }
  // How many should be alive now. Like a tide: it climbs with the minutes, swells in waves of 45 s and gives a short rest after each one.
  // A narrow place holds fewer of them: ROOMY is how open the ground round the ship has to be for all of them to come.
  const ROOMY = .62;
  function quota(g) {
    const [few, many] = crowdOf(g), k = Math.min(1, g.stay / data.LENGTH), beat = g.stay % 45, fit = g.flow ? clamp(g.flow.room / ROOMY, .4, 1) : 1, over = Math.max(0, g.stay - data.LENGTH) / 60, base = few + (many - few) * k ** 1.15;
    if (g.beast) return many * data.DEVOURER.crowd;
    return base * (g.hush ?? 1) * (1 + over * .35) * (beat > 38 && g.stay > 30 ? .45 : .78 + beat / 38 * .5) * g.heat * fit * data.paceOf('crowd', g.threat);
  }
  function pickFoe(g, s, fight) { const all = Object.entries(s.mix).filter(([, [, from]]) => g.threat >= from), mix = fight ? all.slice(0, 1) : all; let n = g.rng() * mix.reduce((q, m) => q + m[1][0], 0); for (const [id, [w]] of mix) if ((n -= w) <= 0) return id; return mix[0][0]; }
  // A boss comes to its hall, always from the right (rules/entrance.js). `region`: that of the hall, which may be a secret one.
  function awake(g, kind, a, region) {
    const p = g.player; for (const f of g.foes) if (f.kind === 'keeper') f.gone = true; const f = spawn(g, kind, a.x1, data.BOSSES[kind]?.sleeps ? (a.y0 + a.y1) / 2 : clamp(p.y, a.y0 + 150, a.y1 - 150), { region, wait: 2.2 }); comeIn(g, f, a); clearField(g, f);
    emit(g, 'boss', { kind: f.kind });
  }
  function direct(g, dt) {
    const fight = boss(g), p = g.player, here = g.here, s = home(g), a = arena(here), inside = p.x > a.x0 + 60 && p.x < a.x1 && p.y > a.y0 && p.y < a.y1; g.stay += dt; g.note -= dt;
    if (inside && !g.bossOf[here] && !g.hold) { if (g.beacons[here] >= BEACONS) { g.bossOf[here] = 1; awake(g, g.want || (data.FOES[s.boss[0]]?.rig && g.rng() < .7 ? s.boss[0] : one(g, s.boss)), a, here); } else if (g.note <= 0) { g.note = 9; emit(g, 'locked', { left: BEACONS - g.beacons[here], mission: g.missions[here] }); } }
    stepPortals(g, dt); if (g.state !== 'play' || g.here !== here) return; stepDoors(g, dt); stepSecrets(g); stepSounder(g); stepHunt(g, dt); if (s.room) { reaper(g, s.late || 80); return; }
    if ((g.spawnWait -= dt) <= 0 && fight) g.spawnWait = .45; // During the fight only the waves of the boss come.
    if (g.spawnWait <= 0) {
      g.spawnWait = .45; const alive = g.foes.reduce((n, f) => n + (!data.FOES[f.kind].fixed && !f.asleep), 0), want = quota(g) * (g.beast ? .4 : 1) * (g.bossOf[here] === 2 ? .7 : 1); let n = alive < want ? Math.min(13, Math.ceil((want - alive) * .2)) : g.rng() < .3 && alive < want * 1.35 ? 1 : 0;
      while (n-- > 0) {
        let kind = pickFoe(g, s, fight); if (data.FOES[kind].most && g.foes.filter(f => f.kind === kind && !f.child).length >= data.FOES[kind].most) kind = pickFoe(g, s, true); const at = edge(g, kind); if (!at) continue; const { group } = data.FOES[kind], prey = ward(g) && g.rng() < (g.hauler ? .4 : .6);
        if (group) { const dir = at[0] > p.x ? -1 : 1, wave = 20 + g.rng() * 40; for (let i = 0; i < group; i++) { const x = at[0] - dir * i * 30; if (!boxHits(g.world, x, at[1], 8, 8)) spawn(g, kind, x, at[1], { wave, dir, phase: i * .45 }); } n -= group - 1; } else spawn(g, kind, ...at, prey ? { prey } : {});
      }
    }
    if (!g.peace && (g.crateWait -= dt) <= 0) { g.crateWait = 18 + g.rng() * 7; const at = edge(g, 'crate'); if (at) spawn(g, 'crate', at[0] + Math.sign(p.x - at[0]) * 60, at[1]); }
    const now = 1 + Math.floor(clock(g) / data.THREAT); if (now > g.threat) { if (g.time > 1) emit(g, 'threat', { level: now }); g.threat = now; }
    // Fear grows with time and with every hit. Full, an elite of this region comes with a chest.
    g.fear = Math.min(FEAR_MAX, g.fear + dt * .95 * g.kit.mul.fear); if (g.fear >= FEAR_MAX && !fight && !g.beast) { const at = edge(g, 'eater'); if (at) { g.fear = 0; const busy = g.foes.some(f => data.FOES[f.kind].mid && !f.asleep), kind = one(g, heavies(g, here, busy)); spawn(g, kind, ...at); emit(g, 'ambush', { kind }); } }
    if (g.spawnWait < 1e6 && !fight && g.bossOf[here] < 2) reaper(g, data.LATE);
    if (!(g.hush < 1)) stepEvents(g, dt, !!fight || !!g.beast);
  }
  // A ship adrift that has been touched: the light that shows what it is, and its way to the hangar. A wreck stays where it is.
  function unveil(g, o, dt) { const was = o.shown; o.shown += dt; if (was < data.UNVEIL.at && o.shown >= data.UNVEIL.at) emit(g, 'unveil', { ship: o.ship, x: o.x, y: o.y }); if (o.ship && o.shown > data.UNVEIL.leave) { o.gone = true; emit(g, 'depart', { x: o.x, y: o.y }); } }
  const unveiling = g => g.items.some(o => o.shown < data.UNVEIL.at);
  // Whoever stays too long in one place is found by the Reaper. The Devourer leaves nothing for it.
  function reaper(g, late) { if (g.beast || g.tale) return; if (g.stay > late - 30 && !g.warned) { g.warned = true; emit(g, 'late', { left: 30 }); } if (g.stay > late && !g.foes.some(f => f.kind === 'keeper')) { const at = edge(g, 'hunter'); if (at) { spawn(g, 'keeper', ...at); emit(g, 'late', { left: 0 }); } } }
  // Beams that go on and off, and circles that burst: both hurt everybody.
  const trapState = (g, t) => { const u = (g.time + t.phase * TRAP) % TRAP; return u < 2.2 ? [0, u / 2.2] : u < 3 ? [1, (u - 2.2) / .8] : [2, (u - 3) / 1.4]; };
  function hazards(g, dt) {
    const p = g.player; g.burn = (g.burn || 0) - dt; const tick = g.burn <= 0; if (tick) g.burn = .2;
    for (const t of g.world.traps) { if (Math.abs(t.x - p.x) > g.view.w + 60) continue; const [on] = trapState(g, t); if (on < 2) continue; if (Math.abs(p.x - t.x) < 16 && p.y > t.y0 - 4 && p.y < t.y1 + 4) hurt(g, 15 + grade(g) * 4, 'trap'); if (tick) for (const f of g.foes) if (!f.gone && !data.FOES[f.kind].fixed && !data.FOES[f.kind].boss && Math.abs(f.x - t.x) < 14 && f.y > t.y0 && f.y < t.y1) strike(g, f, 14 + grade(g) * 10, 'trap', true); }
    for (const z of g.zones) { z.t += dt * (g.tempo ?? 1); if (!z.hit && z.t > z.warn) { z.hit = true; emit(g, 'burst', { x: z.x, y: z.y, r: z.r, look: z.look }); if (Math.hypot(p.x - z.x, p.y - z.y) < z.r + 7) hurt(g, z.dmg + grade(g) * 3, 'zone'); for (const f of g.foes) if (!f.gone && !data.FOES[f.kind].boss && near(f, z.x, z.y, z.r)) strike(g, f, 40 + grade(g) * 45, 'trap', true); } if (z.t > z.life) z.gone = true; }
  }
  const CROWD = new Set(['brood', 'xiphos', 'gunship', 'layer', ...Object.keys(HABITS)]);
  function crowd(g) { const cells = new Map(); for (const f of g.foes) { if (!CROWD.has(data.FOES[f.kind].mind || f.kind)) continue; const key = (f.x >> 4) * 1000 + (f.y >> 4), list = cells.get(key); if (list) { for (const o of list) { const dx = f.x - o.x, dy = f.y - o.y, d = dx * dx + dy * dy; if (d < 190 && d > .01) { const k = .7 / Math.sqrt(d); walk(g, f, dx * k, dy * k); } } list.push(f); } else cells.set(key, [f]); } }

  // One step. Whatever moved the ship at once, it cannot leave it where it could not have flown to.
  function step(g, input, dt = STEP) {
    const p = g.player, { here, lane } = g, { x, y } = p; g.pressing = !!input.hold; tick(g, input, dt);
    if (!lane && !g.lane && !g.den && g.here === here && Math.hypot(p.x - x, p.y - y) > TILE * 2 && !boxHits(g.world, x, y, 15, 7) && !arrives(flow(g.world, Math.floor(x / TILE), Math.floor(y / TILE), 70, 60), p.x, p.y)) { p.x = x; p.y = y; p.vx = p.vy = 0; }
    if (g.tale) stepTale(g, dt); return g;
  }
  function tick(g, input, dt) {
    if (g.fresh) g.fresh = false; else g.events.length = 0; const p = g.player, s = stats(g); if (g.state !== 'play') return g; g.time += dt; stepWreck(g, dt); if (g.lane) { stepLane(g, input, dt); if (g.tale) stepTale(g, dt); return g; } if (g.den) { if ((input.nova || input.power) && g.den.s === 'in' && usePower(g)) onPower(g); g.kit.top = s.hull; tune(g, dt); stepDen(g, input, dt); return g; } g.heat = 1; if ((input.nova || input.power) && !g.sheathed && usePower(g)) onPower(g); g.kit.top = s.hull; tune(g, dt); if (g.kit.stasis > 0) g.kit.stasis -= dt; const still = frozen(g) || g.kit.stasis > 0, way = home(g).room ? 0 : data.tierOf(depth(g) - g.from + 1); if (way > g.tier) { g.tier = way; emit(g, 'arsenal', { tier: way }); }
    // With the engines off (`adrift`, story mode) nobody steers: it goes on with what it had.
    let ix = g.adrift ? 0 : input.x || 0, iy = g.adrift ? 0 : input.y || 0; const len = Math.hypot(ix, iy); if (len > 1) { ix /= len; iy /= len; }
    // The ship never stops. Steering against its course turns it round.
    if (p.turn > 0) p.turn -= dt; else if (ix * p.dir < -0.35) { p.turn = .15; p.dir *= -1; p.vx = p.dir * CRUISE; emit(g, 'turn'); }
    g.steer = [ix, iy]; const mired = (p.mire = Math.max(0, (p.mire || 0) - dt)) > 0 ? data.QUEEN.honey.slow : 1; p.mauled = Math.max(0, (p.mauled || 0) - dt); p.sore = Math.max(0, (p.sore || 0) - dt); const goal = g.adrift ? p.dir * CRUISE * .16 : p.dir * Math.max(CRUISE, ix * p.dir * s.speed) * mired, k = 1 - Math.exp((g.adrift ? -0.5 : -13) * dt); if (s.regen && p.hull < s.hull) mend(g, s.regen * dt); p.vx += (goal - p.vx) * k; p.vy += (iy * s.speed * mired - p.vy) * k; const fight = boss(g), beat = g.tempo = fight || g.beast ? tempo(s.speed, data.FAIR.map) : 1, late = dt * beat, pull = beat * (fight && g.pull ? Math.sign(fight.x - p.x) * g.pull : g.beast?.inhale > 0 ? Math.sign(g.beast.x - p.x) * 78 : 0); const [wasX, wasY] = [p.x, p.y, p.clear || 0]; const drag = fight?.drag || [0, 0], fade = Math.exp(-7 * dt); p.kx *= fade; p.ky *= fade; const mx = p.vx + (pull + drag[0] * beat) * PULL + p.kx, my = p.vy + drag[1] * beat * PULL + p.ky; p.hitWall = slide(g.world, p, mx * dt, my * dt, 15, 7); p.clear = p.hitWall ? 0 : (p.clear || 0) + dt; p.scraped = Math.max(0, (p.scraped || 0) - dt); if (p.hitWall) crash(g, p.hitWall, mx, my); travel(g, Math.hypot(p.x - wasX, p.y - wasY) * 2, dt); p.inv = Math.max(0, p.inv - dt); if (g.ship === 'ironbore' && p.hitWall) for (const [a, b] of [[24, 0], [24, -9], [24, 9], [0, 15], [0, -15], [-20, 0]]) hitTile(g, p.x + a * p.dir, p.y + b, 99);
    if ((p.calm += dt) > CALM && p.charges < s.charges && g.event?.id !== 'storm') mendShield(g, dt * flight(g) / s.recharge);
    if ((g.flowWait -= dt) <= 0) { g.flowWait = .22; g.flow = flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), 46, 34, g.flow); } const leg = g.here; direct(g, dt); if (g.state !== 'play' || g.here !== leg) return g; gatherCrowd(g); if (!g.sheathed) stepWeapons(g, dt); partCrowd(); habits(g, dt); stepPower(g, dt); stepFusions(g, dt); ail(g, dt); if (!still) { hazards(g, dt); stepSnares(g, dt); } stepHauler(g, dt); stepLoad(g, dt); escort(g, dt);
    for (const f of [...g.foes]) { const info = data.FOES[f.kind], far = Math.abs(f.x - p.x) > g.view.w * 1.7 + 90 || Math.abs(f.y - p.y) > g.view.h * 1.7 + 110; if (f.gone || ((info.fixed || f.asleep || f.goal && !info.elite) && far)) continue; f.flash -= dt; f.pearl -= dt; if (still && !info.lone) continue; if (f.frozen > 0 || f.snag > 0) { f.frozen -= dt; f.snag -= dt; f.wait = Math.max(f.wait, .3); continue; } f.t += late; f.slow -= dt; g.shooter = f.kind; g.mark = g.decoy || (f.prey && ward(g) || p); if (f.asleep) { if (Math.hypot(f.x - p.x, f.y - p.y) > 300) continue; f.asleep = false; if (info.elite) emit(g, 'ambush', { kind: f.kind, name: f.name }); } if (!info.boss && !info.fixed) f.wait += dt * (1 - 1 / data.paceOf('rest', g.threat)); if (!info.boss) f.wait -= dt * Math.min(.5, data.RISE.haste * (g.threat - 1)); if (info.life && f.t > info.life) { destroy(g, f); continue; } const mind = info.mid ? midMind : THINK[info.elite ? 'elite' : info.mind || f.kind] || HABITS[info.mind] || THINK$1[f.kind] || PARTS$1[f.kind] || RIVAL[f.kind] || ENGINES[f.kind], v = info.speed * PACE * (1 + Math.min(.36, data.RISE.speed * (g.threat - 1))) * (info.lone ? .7 : info.boss ? 1 : f.kind === 'courier' ? .55 : data.paceOf('fly', g.threat)) * (f.slow > 0 && !info.lone ? .5 : 1); if (isRig(f)) stepRig(g, f, late); else if (info.boss) stepBoss(g, f, late, () => mind(g, f, late, v)); else mind(g, f, late, v); if (info.boss && !f.sleeps && !(f.enter > 0)) tend(g, f, late); if (f.prey) bite(g, f, dt); if (far && !info.boss && !info.lone) { if (info.elite) { const at = edge(g, 'eater'); if (at) [f.x, f.y] = at; } else f.gone = true; } } g.mark = null; crowd(g);
    if (!still) intercept(g); const veiled = !still && veil(g); if (!still) for (const b of g.bullets) { if (b.gone) continue; b.t += late; if (b.way) steer(g, b, p, late); if (b.warp && b.t > .75) { if (b.t < b.warp) continue; const a = Math.atan2(p.y - b.y, p.x - b.x) + (g.rng() - .5) * .5; b.warp = 0; b.vx = Math.cos(a) * 165; b.vy = Math.sin(a) * 165; } if (b.curve) { const co = Math.cos(b.curve * late), si = Math.sin(b.curve * late), v = b.vx; b.vx = v * co - b.vy * si; b.vy = v * si + b.vy * co; b.curve *= 1 - .35 * late; } if (b.brake) { const k = Math.exp(-b.brake * late); b.vx *= k; b.vy *= k; } if (b.sway) { const l = Math.hypot(b.vx, b.vy) || 1, k = Math.cos(b.t * 6.5) * b.sway * late / l; b.x -= b.vy * k; b.y += b.vx * k; } b.x += b.vx * late; b.y += b.vy * late; if (b.t > 7 || solidAt(g.world, b.x, b.y)) fizzle(g, b); else if (veiled && veiled(b)) b.gone = true; else if (Math.abs(b.x - p.x) < b.r + 9 && Math.abs(b.y - p.y) < b.r + 4 && hurt(g, b.dmg, 'bullet:' + (b.from || ''))) b.gone = true; }
    if (p.inv <= 0) for (const f of g.foes) if (!f.gone && data.FOES[f.kind].dmg && !(still && !data.FOES[f.kind].fixed) && !(f.enter > 0) && !(f.gape > 0) && !(f.bay > 0) && near(f, p.x, p.y, 4)) { if (runOver(g, f)) continue; if (f.rush > 0 && maul(g, data.FIGHT.maul.rush, f.kind)) break; hurt(g, data.FOES[f.kind].dmg * data.RISE.blow(g.threat) * (f.champ ? 1.4 : 1) * (g.ship === 'grappler' ? .6 : 1), f.kind); if (!data.FOES[f.kind].boss && !data.FOES[f.kind].lone) strike(g, f, g.ship === 'grappler' ? 150 * (1 + g.level * .085) : 15); touched$1(g, f); break; }
    if (!still) stepRays(g, late);
    if (!still) for (const l of g.lashes) { l.t += late; if (l.by?.gone && l.t < l.warn) { l.gone = true; continue; } if (!l.hit && l.t > l.warn) { l.hit = true; emit(g, l.len ? 'ray' : 'lash'); } if (l.t > l.warn && (p.x - l.x) * l.dir > 0 && (p.x - l.x) * l.dir < (l.len || 1e9) && Math.abs(p.y - l.y) < l.h + 4) hurt(g, (22 + grade(g) * 4) * (l.dmg || 1), 'lash'); if (l.t > l.life) l.gone = true; }
    // From level 6 the magnet also empties the whole screen from time to time.
    if (s.sweep && (g.sweep -= dt) <= 0) { g.sweep = s.sweep; let n = 0; for (const q of g.shards) if (!q.pulled && Math.abs(q.x - p.x) < g.view.w && Math.abs(q.y - p.y) < g.view.h) { q.pulled = true; n++; } if (n) emit(g, 'sweep', { x: p.x, y: p.y }); }
    for (const q of g.shards) {
      q.t += dt; const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy) || 1; if (d < s.reach || q.pulled) { q.pulled = true; q.v = Math.min(520, (q.v || 60) + 700 * dt); q.x += dx / d * q.v * dt; q.y += dy / d * q.v * dt; } else if (q.t < 1.2) { q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= .93; q.vy *= .93; } else if (q.t > 60 && d > 700) q.gone = true;
      if (d < 13) { q.gone = true; g.xp += q.value * s.learn * (g.fever > 0 ? 2 : 1); emit(g, 'xp'); for (let i = 0; i < (q.n || 1); i++) { gather$1(g); onCrystal(g, i < q.dark); } while (g.xp >= needFor(g.level)) { g.xp -= needFor(g.level); g.level++; g.pending.push('level'); mend(g, (g.ship === 'seraph' ? 20 : 6)); } }
    }
    for (const o of g.items) {
      o.t += dt; const dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy) || 1; if (missionItem(g, o, dt) || doorItem(g, o, dt)) continue; if (o.kind === 'hulk' && !o.heard && o.shown == null && d < 520 && g.stay > 5) { o.heard = true; emit(g, 'signal', { x: o.x, y: o.y }); }
      if (o.shown != null) { unveil(g, o, dt); continue; }
      if (!o.still && d < s.reach * 1.2) { o.x += dx / d * 190 * dt; o.y += dy / d * 190 * dt; } if (d > (o.kind === 'hulk' ? 34 : o.still ? 19 : 15)) continue; let gain = null; if (o.kind === 'hulk') { o.shown = 0; if (o.ship) g.found = [...g.found, o.ship]; else earn(g, data.CORES.wreck, o.x, o.y); } else o.gone = true;
      if (o.secret) g.secrets++; const had = [p.hull, g.hope]; let idle = false; if (o.kind === 'credit') { const n = g.ship === 'claw' ? 2 : 1; g.credits += n; did(g, 'credits', n); } if (o.kind === 'core') (o.paid ? bank : earn)(g, o.value, o.x, o.y); if (o.kind === 'token') mint(g, o.value, o.x, o.y); if (o.kind === 'hulk') emit(g, 'found', { ship: o.ship, x: o.x, y: o.y }); if (o.kind === 'repair') { mend(g, (g.ship === 'mercy' ? 50 : 30)); if (g.ship === 'biodome') g.hope = Math.min(HOPE_MAX, g.hope + 25); idle = p.hull <= had[0] && g.hope <= had[1]; } if (o.kind === 'pulse') { idle = true; for (const q of g.shards) if (Math.hypot(q.x - p.x, q.y - p.y) < 900) { q.pulled = true; idle = false; } } if (o.kind === 'overdrive') g.over = 9; if (o.kind === 'chest' || o.kind === 'relic' || o.kind === 'jewel') g.pending.unshift(o.kind); if (o.kind === 'chest') { did(g, 'chests'); if (g.ship === 'commerce') mend(g, 25); } if (o.kind === 'scale') g.scale = true; if (o.kind === 'log') g.credits += 12;
      if (o.kind === 'module') { const list = makeOffers(g, 30).filter(q => q.from > 0 || q.kind === 'evolution' || q.kind === 'fusion'), grand = q => q.kind === 'evolution' || q.kind === 'fusion' && !q.from; gain = list.find(grand) || list[Math.floor(g.rng() * list.length)] || null; if (gain) apply(g, gain); else g.credits += AID.credit[0]; } emit(g, 'item', { kind: o.kind, x: o.x, y: o.y, gain, idle, secret: o.secret, text: o.kind === 'log' ? data.LOGS[g.route[o.region]] : null });
    }
    for (const key of ['foes', 'shots', 'bullets', 'shards', 'items', 'lines', 'beams', 'lashes', 'zones']) if (g[key].some(o => o.gone)) g[key] = g[key].filter(o => !o.gone);
    stepGuide(g);
    if (g.pending.length && g.state === 'play') openShop(g); return g;
  }
  // The ships that come to help.
  const escort = (g, dt) => stepAllies(g, dt, a => { const f = closest(g, a.x, a.y, 380), q = f ? Math.atan2(f.y - a.y, f.x - a.x) : a.dir > 0 ? 0 : Math.PI; g.shots.push({ id: 'cannon', kind: 'dot', x: a.x + Math.cos(q) * 16, y: a.y, vx: Math.cos(q) * 400, vy: Math.sin(q) * 400, r: 3.5, dmg: 15 * Math.sqrt(data.RISE.hp(clock(g))), pierce: 1, gold: true }); });
  // One that goes for what the ship protects, and touches it.
  function bite(g, f, dt) { const h = ward(g); if (!h || Math.abs(f.x - h.x) > 34 || Math.abs(f.y - h.y) > 20) return; f.bite = (f.bite || 0) - dt; if (f.bite > 0) return; f.bite = .8; const n = data.FOES[f.kind].dmg * .8 * data.BLOW; if (h === g.hauler) hitHauler(g, n); else hitMast(g, h, n); }
  // Where to go next: the pending step of the mission, the boss, or the way out.
  function target(g) {
    if (g.tale && g.aim) return keyTo(g, g.aim) || g.aim;
    if (g.beacons[g.here] < BEACONS && g.bossOf[g.here] < 2) { const o = goalOf(g); if (o) return keyTo(g, o) || o; }
    if (g.bossOf[g.here] < 2) return boss(g) || { x: arena(g.here).x0 + 200, y: MID * TILE, kind: 'arena' }; const o = nextPortal(g); return o ? { x: o.x, y: o.y, kind: 'gate' } : { x: arena(g.here).x0 + 200, y: MID * TILE, kind: 'arena' };
  }

  // What is remembered between games: totals of all of them, which ships they open, the cores and what was bought with them.
  // Who can be woken along the story: not all of them can in one run, and whoever has been counts from then on.
  const WOKEN = ['synthetic', 'kryx', 'kryllian', 'pilot', 'rift-spinner', 'bloomstrider', 'valerius', 'joric', 'celestiari', 'lisa-park', 'amaranth', 'kurogane', 'ethereal', 'kaelen', 'solari', 'volkov', 'nyx', 'celestia', 'captain'];
  const themesOf = list => list.flatMap(s => [data.PLACES[s.id], data.DUELS[[s.boss].flat()[0]]]);
  function createLog(read, write) {
    const log = { kills: 0, secrets: 0, wins: 0, runs: 0, devourer: 0, rooms: 0, drifts: 0, deepest: 0, reach: 0, missions: 0, kinds: 0, bosses: 0, diamonds: 0, code: 0, cores: 0, healed: 0 }; for (const id of [...TOTALS, ...Object.keys(BESTS)]) log[id] = 0; for (const id in data.PRIZES) log['beat_' + data.PRIZES[id]] = 0; for (const id in data.ENDINGS) log['end_' + data.ENDINGS[id]] = 0; data.STAGES.forEach((s, i) => { log['boss' + i] = log['hard' + i] = log['extreme' + i] = 0; }); for (const id of Object.keys(data.MISSIONS)) log['done_' + id] = 0; for (const [id, s] of Object.entries(data.SHIPS)) if (s.found != null) log['ship_' + id] = 0; for (const id of Object.keys(data.HIDDEN)) log['ship_' + id] = 0; for (const id of Object.keys(data.PERKS)) log['perk_' + id] = 0;
    // The best level reached with each upgrade of the runs: what was never carried stays hidden in the collection.
    for (const id of Object.keys(data.WEAPONS)) log['weapon_' + id] = log['evolution_' + id] = 0; for (const id of Object.keys(data.MODULES)) log['module_' + id] = 0; for (const id of Object.keys(data.FUSIONS)) log['fusion_' + id] = 0; for (const id of Object.keys(data.AMPS)) log[id] = 0; for (const k of BENCH_KEYS) log[k] = 0; for (const w of WOKEN) log['woke_' + w] = 0; for (const t of story$1.TRACKS) log['song_' + t.id] = 0;
    try { const old = JSON.parse(read() || '{}'); for (const [k, v] of Object.entries(old)) if (k in log) log[k] = Math.max(0, Number(v) || 0); for (const [now, was] of Object.entries(data.HEIRS)) if (!('beat_' + now in old)) log['beat_' + now] = Math.max(log['beat_' + now], Number(old['beat_' + was]) || 0); if (!('healed' in old)) for (const [id, [stat, n]] of Object.entries(data.BEFORE)) if (old[stat] >= n) log[data.SHIPS[id].unlock.stat] = data.SHIPS[id].unlock.need; for (const [id, n] of Object.entries(data.HIDDEN)) if (!('ship_' + id in old) && old.secrets >= n) log['ship_' + id] = 1; } catch { /* a broken record starts again */ }
    if (log.runs && !story$1.TRACKS.some(t => log['song_' + t.id])) for (const id of themesOf(data.STAGES.filter((_, i) => log['boss' + i]))) if (log['song_' + id] === 0) log['song_' + id] = 1; // from before the themes were noted: those of the regions beaten
    if (!log.reach) log.reach = log.deepest; // records from before the arsenal had tiers
    for (const [id, p] of Object.entries(data.PERKS)) log['perk_' + id] = Math.min(p.max, Math.floor(log['perk_' + id])); log.cores = Math.floor(log.cores);
    const open = id => { const u = data.SHIPS[id].unlock; return !u || log[u.stat] >= u.need; }, keep = () => { if (!apart) write(JSON.stringify(log)); }, level = id => log['perk_' + id], cost = id => level(id) < data.PERKS[id].max ? data.perkCost(id, level(id)) : 0;
    let trial = false, apart = null; // While the author tries something out, nothing of it is written down.
    return {
      get trial() { return trial; }, set trial(v) { trial = !!v; },
      // A test of the story can earn, buy and finish like the story itself. When it ends, everything is as it was.
      get apart() { return !!apart; }, set apart(v) { if (v) apart ||= { ...log }; else if (apart) { Object.assign(log, apart); apart = null; } },
      totals: log, bench: createBench(log, keep), open, progress: id => { const u = data.SHIPS[id].unlock; return u ? [Math.min(u.need, log[u.stat]), u.need] : [1, 1]; },
      // Adds to a total and returns the ships that this has just opened.
      add(stat, n = 1) { if (trial) return []; const before = Object.keys(data.SHIPS).filter(open); log[stat] += n; const now = Object.keys(data.SHIPS).filter(id => open(id) && !before.includes(id)); keep(); return now; },
      // The cores of the story, that count for the workshop although nothing else of it is written down.
      bank(n) { log.cores += n; keep(); },
      // Nor are its endings and those aboard forgotten. The first one returns the ship that comes with it, the first time.
      finish(which) { const before = Object.keys(data.SHIPS).filter(open); log['end_' + which]++; keep(); return Object.keys(data.SHIPS).filter(id => open(id) && !before.includes(id)); }, woke(list) { let n = 0; for (const w of list) if (log['woke_' + w] === 0) { log['woke_' + w] = 1; n++; } if (n) keep(); }, get everybody() { return WOKEN.every(w => log['woke_' + w]); },
      // A theme that has just been heard for the first time. From then on it can be listened to again whenever one wants. `place`: where (rules/songs.js).
      heard(id, place = 1) { if (log['song_' + id] !== 0) return false; log['song_' + id] = place; keep(); return true; },
      // Notes the special things done in a run since the last time, and returns the ships that they open.
      deeds(g) { if (trial) return []; const d = g.deeds || {}, more = []; for (const k of TOTALS) if (d[k]) { more.push([k, d[k]]); d[k] = 0; } for (const [k, f] of Object.entries(BESTS)) if (f(g) > log[k]) more.push([k, f(g) - log[k]]); if (!more.length) return []; const before = Object.keys(data.SHIPS).filter(open); for (const [k, n] of more) log[k] += n; keep(); return Object.keys(data.SHIPS).filter(id => open(id) && !before.includes(id)); },
      // Notes what the ship of a run carries, and returns what had never been carried before.
      meet(g) { if (trial) return []; const first = []; let changed = false; const note = (kind, id, n) => { const k = `${kind}_${id}`; if (n > log[k]) { if (!log[k]) first.push([kind, id]); log[k] = n; changed = true; } }; for (const [id, n] of Object.entries(g.weapons)) note('weapon', id, n); for (const id of Object.keys(g.evolved)) note('evolution', id, levelOf(g, 'evo_' + id)); for (const [id, n] of Object.entries(g.modules)) note('module', id, n); for (const [id, n] of Object.entries(g.fused)) note('fusion', id, n); for (const [id, n] of Object.entries(g.amps)) note('amp', id.slice(4), n); if (changed) keep(); return first; },
      // How far a region has been beaten: 0 never, 1 on Normal, 2 on Hard, 3 on Extreme. Where a run can start: in the first one, and in those beaten; each difficulty asks for the one before.
      beaten(i) { return log['extreme' + i] ? 3 : log['hard' + i] ? 2 : log['boss' + i] ? 1 : 0; }, starts(i, dare) { return !dare && !i || this.beaten(i) >= Math.max(1, dare); },
      level, cost, get perks() { return Object.fromEntries(Object.keys(data.PERKS).map(id => [id, level(id)])); }, get found() { return Object.keys(data.SHIPS).filter(id => (data.SHIPS[id].found != null || data.HIDDEN[id]) && open(id)); },
      buy(id) { const c = cost(id); if (!c || log.cores < c) return false; log.cores -= c; log['perk_' + id]++; keep(); return true; },
      // Everything spent so far, and a way to have it back.
      get spent() { let n = 0; for (const id of Object.keys(data.PERKS)) for (let i = 0; i < level(id); i++) n += data.perkCost(id, i); return n; },
      refund() { log.cores += this.spent; for (const id of Object.keys(data.PERKS)) log['perk_' + id] = 0; keep(); },
      // For testing, while the game is being balanced: everything achieved, found and bought goes back to nothing. It will be taken out later.
      wipe() { for (const k of Object.keys(log)) log[k] = 0; keep(); },
    };
  }

  // What should be sounding now: a theme, or none, and the seconds it takes to change. Nothing here touches the sound.
  const dread = g => g.woken && !g.beast && !g.slain && !(g.lane && !g.lane.done) && g.state !== 'over' && g.state !== 'win' ? Math.max(0, g.doom - g.time) : null;
  // `screen`: what is in front of the run, if there is something, or the theme that it asks for: `menu`, the ones before it; `bench`, the ones that open in the middle of it; `credits`; `hush`, a page that wants silence.
  const SCREENS = { menu: () => ({ id: data.MENU, fade: 1.6, back: true }), bench: () => ({ id: data.INTERLUDE, fade: 1.6, back: true }), credits: g => ({ id: g?.tale?.me === 'heroine' ? data.CREDITS_JUNO : data.CREDITS_KAI, fade: .4 }), hush: () => ({ id: null, fade: .8 }) };
  // The moments of the last chapter in which nothing sounds.
  const QUIET = new Set(['still', 'waiting', 'burning', 'dock', 'captain', 'supper', 'goodnight', 'passing', 'relief', 'halves', 'field', 'cushion', 'over']);
  function score(g, screen) {
    if (screen) return screen.id ? screen : SCREENS[screen](g); if (g.state === 'over') return { id: null, fade: .5 }; if (g.state === 'win') return { id: data.INTERLUDE, fade: 4 };
    if (g.tale) { if (g.tale.at === 'drift') return { id: null, fade: 1.6 }; if (g.tale.done || QUIET.has(g.tale.at)) return { id: null, fade: 2.4 }; if (g.state === 'told') return { id: data.INTERLUDE, fade: 3 }; if (g.here === 1 && !['choose', 'way'].includes(g.tale.at)) return { id: null, fade: g.tale.at === 'dark' ? .05 : 1 }; }
    const b = boss(g), L = g.lane && !g.lane.done ? g.lane : null; if (L) return { id: b ? data.DUELS[b.kind] : data.CURRENTS[L.theme.boss], fade: 1.2, back: !b };
    if (g.beast || g.scent) return { id: data.HUNT, fade: .8 };
    const left = dread(g); if (left != null) return left <= data.DREAD.theme ? { id: data.HUNT, fade: .25 } : left <= data.DREAD.clock ? { id: data.CLOCK, fade: .3 } : { id: null, fade: data.DREAD.fade - data.DREAD.silence };
    return b && !b.sleeps && data.DUELS[b.kind] ? { id: data.DUELS[b.kind], fade: 1.2 } : { id: data.PLACES[data.STAGES[g.route[g.here]].id], fade: 2, back: true };
  }

  // Where each theme sounds, and which place is being heard now, for the section where the ones already found are listened to again (screens/songs.js).
  // Nothing but the theme says that one has been found, so what is written down is the place where it was heard first: its number in this list, from 1.
  const keys = (o, id, head) => Object.keys(o).filter(k => o[k] === id).map(k => head + k);
  const placesOf = id => [...id === data.MENU ? ['menu'] : [], ...id === data.CREDITS_KAI || id === data.CREDITS_JUNO ? ['credits'] : [], ...id === data.INTERLUDE ? ['bench'] : [], ...id === data.HUNT ? ['hunt'] : [], ...keys(data.PLACES, id, 'place:'), ...keys(data.CURRENTS, id, 'lane:'), ...keys(data.DUELS, id, 'duel:')];
  // The place of this moment, by the same names.
  function placeNow(g, screen) {
    if (screen) return screen === 'hush' ? '' : screen; if (g.state === 'win' || g.state === 'told') return 'bench'; const b = boss(g), L = g.lane && !g.lane.done ? g.lane : null;
    if (L) return b ? 'duel:' + b.kind : 'lane:' + L.theme.boss; if (g.beast || g.scent) return 'hunt'; return b && !b.sleeps && data.DUELS[b.kind] ? 'duel:' + b.kind : 'place:' + data.STAGES[g.route[g.here]].id;
  }
  const shipOf = Object.fromEntries(Object.entries(data.PRIZES).map(([ship, kind]) => [kind, ship])), themeOf = kind => data.THEMES.find(t => t.boss === kind), homeOf = kind => data.STAGES.find(s => [s.boss].flat().includes(kind));
  const nameOfPlace = key => { const [kind, id] = key.split(':'); return kind === 'menu' ? lang.tr('Main screen') : kind === 'credits' ? lang.tr('The credits') : kind === 'bench' ? lang.tr('Workshop') : kind === 'hunt' ? data.FOES.devourer.name : kind === 'place' ? data.STAGES.find(s => s.id === id).name : kind === 'lane' ? themeOf(id)?.name || lang.tr('Slipstream') : data.FOES[id].boss || data.FOES[id].name; };
  // Its picture: [where it is from, which]. That of a boss is its own ship; the few that have none show their region.
  const faceOfPlace = key => { const [kind, id] = key.split(':'); if (kind === 'menu') return ['interface', 'paint-galaxy.webp']; if (kind === 'credits') return ['interface', 'paint-expedition.webp']; if (kind === 'bench') return ['interface', 'workshop.webp']; if (kind === 'place') return ['previews', 'region-' + id]; if (kind === 'hunt') return ['ship', 'devourer']; if (kind === 'duel' && shipOf[id]) return ['ship', shipOf[id]]; const t = themeOf(id), s = homeOf(id); return t ? ['previews', 'lane-' + t.id] : ['previews', 'region-' + (s?.id || 'threshold')]; };

  // For the author: the story from any of its regions, with what was decided before it, how everybody gets on and how hard it is. It is played like the story itself, and nothing of it is written down.
  // The plan goes with the run (`g.tale.test`), so that whoever falls goes back to the same test. `threat` multiplies the clock of the enemies (`clock`, in game.js) here and nowhere else.
  // `twin`, `rest`: how you get on with the other one of the two, and with everybody else; null is what the story itself would bring. `picks`: what was decided, by its name in story/paths.js.
  const TEST = () => ({ n: 1, way: 'A', zone: '', me: 'hero', threat: .5, safe: 0, twin: null, rest: null, picks: {} });
  const THREATS = [.25, .5, .75, 1, 1.25, 1.5], BONDS = [-5, -3, -1, null, 0, 2, 4, 5];
  // Where it can start: each chapter, by each of its ways, and each of the regions that come after the first.
  const spots = () => story$1.chapters().flatMap(n => [...(n > 1 && forks(n) ? ['A', 'B'] : ['A']).map(way => ({ n, way, zone: '' })), ...Object.keys(PARTS[n] || {}).map(zone => ({ n, way: 'A', zone }))]);
  // The choice of a portal is the way of the chapter behind it. The one that leads to where the test starts is not asked: it is chosen with the region.
  const FORK = { route: 2, next: 3, fifth: 5, sixth: 6 }, KEY = { signed: 'signature' };
  function before(plan, name) {
    const { n, me, zone, twin, rest, picks } = plan, way = { [n]: plan.way }, more = {}; for (const [id, v] of Object.entries(picks)) if (FORK[id]) { if (FORK[id] < n) way[FORK[id]] = id === 'route' ? v === 'graveyard' ? 'B' : 'A' : v; } else more[KEY[id] || id] = v;
    const S = n > 1 ? past(n, way, me, name, more, zone) : newTale(me, name), twice = story$1.other(me); for (const w of Object.keys(S.ties)) { const to = w === twice ? twin : rest; if (to != null) S.ties[w] = Math.min(to, story$1.HEARTS.some(q => q.who === w) ? 5 : 4); } PARTS[n]?.[zone]?.was?.(S); S.test = plan; return S;
  }
  // What can be decided otherwise before that region.
  const decided = (plan, name) => plan.n > 1 ? story$1.choices(before(plan, name)).filter(q => FORK[q.id] !== plan.n) : [];
  // One branch more, or the first one again.
  function decide(plan, id, name) { const q = decided(plan, name).find(q => q.id === id); if (!q) return; const i = q.ways.findIndex(([v]) => v === q.took); plan.picks[id] = q.ways[(i + 1) % q.ways.length][0]; }
  function startTest(plan, name, how) { const S = before(JSON.parse(JSON.stringify(plan)), name); if (plan.n > 1) return from(S, how); const g = story(plan.me, name, how); g.tale.test = S.test; g.safe = !!plan.safe; return g; }
  // The threat that it starts with, to show it before.
  const threatThen = (plan, name) => { const S = before(plan, name), here = S.path.length - 1; return plan.n > 1 ? threatOf({ time: USUAL(S).time, away: 0, head: 0, dare: 0, here, depths: depthsOf(S.path.map(id => data.STAGE[id.split(':')[0]])), tale: S }) : 1; };

  exports.AID = AID;
  exports.BEACON = BEACON;
  exports.BEACONS = BEACONS;
  exports.BONDS = BONDS;
  exports.CRACKED = CRACKED;
  exports.CURLED = CURLED;
  exports.CY = CY;
  exports.DAY = DAY;
  exports.GATE = GATE;
  exports.HALF = HALF$1;
  exports.HUNTS = HUNTS;
  exports.LANE_X = LANE_X;
  exports.LAST = LAST;
  exports.MAP_H = MAP_H;
  exports.MAP_W = MAP_W;
  exports.MARK = MARK;
  exports.MAST = MAST;
  exports.MID = MID;
  exports.MIDDLES = MIDDLES;
  exports.NOTHING = NOTHING;
  exports.PACE = PACE$1;
  exports.PANEL = PANEL;
  exports.PHASES = PHASES;
  exports.PLAN = PLAN;
  exports.PORTAL = PORTAL;
  exports.POST = POST;
  exports.PROBE = PROBE;
  exports.REGION_W = REGION_W;
  exports.RELAY = RELAY;
  exports.RIVALS = RIVALS;
  exports.SOLID = SOLID;
  exports.STARTS = STARTS;
  exports.STEP = STEP;
  exports.TEST = TEST;
  exports.THREATS = THREATS;
  exports.TILE = TILE;
  exports.WAKING = WAKING;
  exports.WAY = WAY$1;
  exports.WHERE = WHERE;
  exports.WORKS = WORKS;
  exports.WORLD_H = WORLD_H;
  exports.acidAt = acidAt;
  exports.along = along;
  exports.arch = arch;
  exports.arena = arena;
  exports.armed = armed;
  exports.beamsOf = beamsOf;
  exports.biting = biting;
  exports.boss = boss;
  exports.buy = buy;
  exports.cell = cell;
  exports.chargedOf = chargedOf;
  exports.clockOf = clockOf;
  exports.columnAt = columnAt;
  exports.copy = copy;
  exports.coreOf = coreOf;
  exports.cracksOf = cracksOf;
  exports.createLog = createLog;
  exports.crest = crest;
  exports.decide = decide;
  exports.decided = decided;
  exports.depthOf = depthOf;
  exports.domeOf = domeOf;
  exports.down = down$2;
  exports.draft = draft;
  exports.dread = dread;
  exports.drifts = drifts$1;
  exports.edge = edge$1;
  exports.engaged = engaged;
  exports.extraCost = extraCost;
  exports.eyeOf = eyeOf$1;
  exports.eyeOf$1 = eyeOf;
  exports.faceOfPlace = faceOfPlace;
  exports.fallBack = fallBack;
  exports.fangNow = fangNow;
  exports.fitted = fitted;
  exports.flame = flame;
  exports.floorAt = floorAt;
  exports.flows = flows;
  exports.forks = forks;
  exports.free = free$1;
  exports.gapOf = gapOf;
  exports.gear = gear;
  exports.goOn = goOn;
  exports.ground = ground$1;
  exports.grown = grown$1;
  exports.grown$1 = grown$2;
  exports.home = home;
  exports.inside = inside$3;
  exports.isPart = isPart;
  exports.isRig = isRig;
  exports.jaw = jaw;
  exports.jetAt = jetAt;
  exports.joints = joints;
  exports.leaveShop = leaveShop;
  exports.levelOf = levelOf;
  exports.limbs = limbs;
  exports.links = links;
  exports.look = look$1;
  exports.lost = lost;
  exports.lowered = lowered;
  exports.magnetAt = magnetAt;
  exports.mates = mates;
  exports.morrow = morrow;
  exports.mouth = mouth;
  exports.mouthOf = mouthOf;
  exports.nameOfPlace = nameOfPlace;
  exports.needFor = needFor;
  exports.newGame = newGame;
  exports.nose = nose$1;
  exports.pack = pack;
  exports.placeNow = placeNow;
  exports.placeOf = placeOf;
  exports.placesOf = placesOf;
  exports.poseOf = poseOf;
  exports.poseOf$1 = poseOf$3;
  exports.press = press;
  exports.pressAt = pressAt;
  exports.pressEdges = pressEdges;
  exports.progress = progress;
  exports.pulse = pulse$1;
  exports.rank = rank;
  exports.rayLength = rayLength;
  exports.rayWay = rayWay;
  exports.reach = reach$1;
  exports.reachOf = reachOf;
  exports.reel = reel;
  exports.refit = refit;
  exports.reroll = reroll;
  exports.rerollCost = rerollCost;
  exports.rig = rig;
  exports.rigOf = rigOf;
  exports.rival = rival;
  exports.roofAt = roofAt;
  exports.route = route;
  exports.rowsOf = rowsOf;
  exports.score = score;
  exports.siteOf = siteOf;
  exports.skipTo = skipTo;
  exports.snap = snap;
  exports.snaresNear = snaresNear;
  exports.soak = soak;
  exports.solidAt = solidAt;
  exports.spawn = spawn;
  exports.spotAngle = spotAngle;
  exports.spotOf = spotOf$1;
  exports.spots = spots;
  exports.stagesOf = stagesOf;
  exports.startEvent = startEvent;
  exports.startTest = startTest;
  exports.stats = stats;
  exports.step = step;
  exports.stepTalk = stepTalk;
  exports.story = story;
  exports.summon = summon;
  exports.swing = swing;
  exports.tall = tall$2;
  exports.tall$1 = tall$1;
  exports.target = target;
  exports.themeFor = themeFor;
  exports.threatAt = threatAt;
  exports.threatThen = threatThen;
  exports.tipOf = tipOf$1;
  exports.toll = toll;
  exports.tongue = tongue;
  exports.toothOf = toothOf;
  exports.trapState = trapState;
  exports.treasure = treasure;
  exports.trial = trial;
  exports.unveiling = unveiling;
  exports.wallOf = wallOf;
  exports.walls = walls;
  exports.weaponStats = weaponStats;
  exports.words = words;
  exports.worldOf = worldOf;
  exports.worth = worth;

}));
