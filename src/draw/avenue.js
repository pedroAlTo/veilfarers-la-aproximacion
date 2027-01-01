// The avenue of the eclipse, put together as in the viewer of the author, in its second version: the sky, two planes of ruined city, what stands out over them and what is
// built on the street, each at its own pace and in its own shade; and in full light only what is solid: the street, its arches and its stairs, under the amber line.
// At its end, the gates of the temple (VeilFarers-Templo-Modular): behind them there is a roof, and the light of its hall. In the pixels of that viewer: two for each unit in what is far, and in the street, with what is built on it, those of AVENUE.size.
import { AVENUE as V, MODULE, LANE } from '../data/index.js';
import { LANE_X, TILE, MID } from '../rules/world.js';
import { down } from '../rules/avenue.js';
import { canvas } from './pictures.js';
import { empty, free } from './shelf.js';
const L0 = LANE_X * TILE, TOP = (MID - LANE.half) * TILE, HIGH = LANE.half * TILE * 4, LOW = V.street, Q = V.size, NEAR = Q * 2, DROP = (HIGH - LOW) * (1 - NEAR), rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const CODES = [...[0, 1, 2, 3].map(i => 'torre' + i), ...[0, 1, 2, 3].map(i => 'templo' + i), 'distrito0', 'distrito1', 'distrito2', ...[0, 1, 2, 3].map(i => 'ruina' + i), 'hito0', 'hito1', 'hito2'];
// The shade of each plane, and the air between one and the next.
const SHADE = [null, '#1b2b47c4', '#061631b1', '#07172bbd', '#091939a7'], AIR = ['#0a16352f', '#405a7628', '#14264c29', '#0c203438'], GATE = { wide: 1075, leg: 26, shade: '#0a203d6b' }, HALL = { pace: .139, wide: 2000, from: 1053 }, RUBBLE = { every: 1290, pace: 1.3 }, SLAB = { wide: 1024, from: 600, more: 4, shade: '#10131f30' };
// The light of the open air and of the temple: what they have painted already has its own.
const LOOK = { out: { fog: rgb('#24384f'), amb: [.65, .70, .78], keyc: [.86, .85, .78] }, in: { fog: rgb('#2a2a3a'), amb: [.72, .72, .76], keyc: [1, .92, .78] } };
export const lookOf = (look, x, city) => { const u = Math.max(0, Math.min(1, (x - L0 - city.end * Q + 480) / 420)), mix = (a, b) => a.map((v, i) => v + (b[i] - v) * u); return { ...look, ...Object.fromEntries(Object.keys(LOOK.out).map(k => [k, mix(LOOK.out[k], LOOK.in[k])])) }; };
export function createAvenue({ A, Nn, E, lamp, window: window_, scale }) {
  let shaded = new Map(), slabs = new Map(), of = null, sharp = 0, cam = 0, wide = 0, from = 0, span = 0; // `cam`, `wide`: what is seen, in the pixels of what is far; `from`, `span`: in those of the street
  // A picture in the shade of its plane, with all the air there is in front of it.
  const dim = (P, name, plane) => { const id = plane + name; let c = shaded.get(id); if (c) return c; const i = P.bare[name], air = name === 'inner' ? ['#070d1c26', '#0c121e45'] : name === 'portal' ? [GATE.shade] : [SHADE[plane], ...AIR.slice(plane)]; c = canvas(i.width, i.height); const k = c.getContext('2d'); k.drawImage(i, 0, 0); k.globalCompositeOperation = 'source-atop'; for (const t of air) if (t) { k.fillStyle = t; k.fillRect(0, 0, c.width, c.height); } shaded.set(id, c); return c; };
  const put = (k, i, x, y, w, h, flip) => { if (!flip) { k.drawImage(i, x, y, w, h); return; } k.save(); k.translate(x + w, y); k.scale(-1, 1); k.drawImage(i, 0, 0, w, h); k.restore(); };
  const seen = (x, w) => x + w > cam && x < cam + wide, along = (x, w) => x + w > from && x < from + span;
  // A building by its foot: as high as it is asked, never wider than `limit`, and never larger than it is.
  const tower = (P, id, plane, cx, base, h, limit, size = 1, there = seen) => { if (id < 0) return; const name = CODES[id], i = P.bare[name], k = Math.min(1, limit / i.width, h * size / i.height), w = i.width * k; if (there(cx - w / 2, w)) A.drawImage(dim(P, name, plane), cx - w / 2, base - i.height * k, w, i.height * k); };
  // Everything is drawn in the pixels of the author, from the beginning of the way; `near`: those of the street.
  const enter = (k, near) => { const { X0, Y0 } = window_(), z = near ? Q : .5; k.save(); k.translate(L0 - X0, TOP - Y0 + (near ? down(0) : 0)); k.scale(z, z); k.imageSmoothingQuality = 'high'; };
  function vista(P, city) {
    const sky = dim(P, 'sky', 0), w = Math.min(wide, sky.width); A.drawImage(sky, Math.max(0, Math.min(1, cam / (city.end * NEAR - wide))) * (sky.width - w), 0, w, HIGH, cam, -10, wide, HIGH + 20); A.save(); A.translate(0, DROP); // the street is lower than in the viewer: so is what is behind it
    for (let j = Math.floor((cam * .23 - 380) / 530); j * 530 < cam * .23 + wide + 820; j++) if (j >= 0) tower(P, [0, 2, 3, 1, 7, 2, 1, 0, 3][j % 9], 1, cam * .77 + j * 530 - 420, 921, 340 + j * 179 % 454, 700);
    for (let j = Math.floor((cam * .44 - 420) / 871); j * 871 < cam * .44 + wide + 850; j++) if (j >= 0) { const u = cam * .56 + j * 871 - 845; if (seen(u, 1450)) A.drawImage(dim(P, 'distrito' + j % 3, 2), u, 545 - j * 93 % 175, 1450, 483); }
    for (const { at: [u, v, w], parts, sizes, n } of city.zones) { const sx = (v + (w - v) * .6) * NEAR + (cam - u * NEAR) * .13; if (!seen(sx - 1300, 2700)) continue; tower(P, parts[2], 3, sx, 1030, 676, 670, sizes[2]); if (n > 8) { tower(P, 2, 3, sx - 840, 930, 530, 600); tower(P, 1, 3, sx + 760, 930, 620, 600); } if (seen(sx - 935, 1581)) A.drawImage(dim(P, 'transito', 3), sx - 935, 690, 1581, 527); } A.restore();
    enter(A, true); for (const { at: [u, , , q, r], parts, sizes, high } of city.zones) { if (!along(u, q + 700 - u)) continue; tower(P, parts[0], 4, u + 200, LOW + 13, 426, 529, sizes[0], along); tower(P, parts[1], 4, q + 326, high + 9, 494, 656, sizes[1], along); if (parts[3] > 12) tower(P, parts[3], 4, r - 105, high - 2, 90, 218, sizes[3], along); else tower(P, parts[3], 4, u + 355, LOW - 1, 78, 157, sizes[3], along); } A.restore();
  }
  // The hall of the temple, mirrored one time out of two, and the light that falls in it.
  function hall(P, city, from, time) {
    const i = dim(P, 'inner', 0), off = Math.max(0, cam - from + wide) * HALL.pace + HALL.from; A.save(); A.beginPath(); A.rect(Math.max(from, cam - 20), -20, wide + 40, HIGH); A.clip(); for (let j = Math.floor(off / HALL.wide); j * HALL.wide - off < wide; j++) put(A, i, cam + j * HALL.wide - off, -10, HALL.wide, HIGH + 20, j % 2 === 0); A.restore();
    for (let j = 0; j < 5; j++) { const mid = ((j * 960 + 470 - (cam - from) * .4) % 4800 + 4800) % 4800 - 500; for (let k = 0; k < 12; k++) { const x = cam + mid + Math.sin(k * 43 + j) * 65; if (x < from + 40 || x > cam + wide) continue; const end = 230 + Math.sin(22 * k + j) * 99, f = (k * .392 + j * .28 + time * .16) % 1; E.globalAlpha = .3; E.drawImage(ray(), x, 0, 1.6, end); E.globalAlpha = .6 * (1 - f); E.fillStyle = '#ffebb9'; E.fillRect(x - 1, f * end, 3, 6); } } E.globalAlpha = 1;
  }
  let beam = null, spot = null; const ray = () => beam ||= (() => { const c = canvas(2, 128), k = c.getContext('2d'), l = k.createLinearGradient(0, 0, 0, 128); l.addColorStop(0, '#ffde8d'); l.addColorStop(1, '#ffde8d00'); k.fillStyle = l; k.fillRect(0, 0, 2, 128); return c; })();
  const glow = () => spot ||= (() => { const c = canvas(64, 64), k = c.getContext('2d'), l = k.createRadialGradient(32, 32, 0, 32, 32, 32); l.addColorStop(0, '#ffdf99'); l.addColorStop(1, '#ffc88700'); k.fillStyle = l; k.fillRect(0, 0, 64, 64); return c; })();
  // ── The street ──
  const facade = (k, P, x, y, w, h, a, b) => { if (x > b || x + w < a) return; k.save(); k.beginPath(); k.rect(x, y, w, h); k.clip(); for (let j = Math.floor(Math.max(x, a) / 900); j * 900 < Math.min(x + w, b); j++) put(k, P.bare.muro, j * 900, 642, 900, 450, j % 2 !== 0); const l = k.createLinearGradient(0, y, 0, Math.max(y + 65, 1090)); for (const [u, c] of [[0, '#1d162446'], [.14, '#29182513'], [1, '#19152c9e']]) l.addColorStop(u, c); k.fillStyle = l; k.fillRect(x - 1, y - 1, w + 3, h + 3); k.restore(); };
  const deck = (k, P, x, y, w) => { k.save(); k.beginPath(); k.rect(x, y, w, 25); k.clip(); for (let j = 0; j < w; j += 280) k.drawImage(P.bare.cornisa, x + j, y, 281, 18.6); k.fillStyle = '#59442a'; k.fillRect(x, y + 15, w, 3); k.fillStyle = '#d9b677'; k.fillRect(x, y + 18, w, 2); k.restore(); };
  const posts = (k, x, y, n, step) => { for (let j = 0; j < n; j++) { const u = x + j * step; for (const [c, ...r] of [['#374053', u - 2, y - 31, 4, 32], ['#857967', u, y - 30, 1, 28], ['#857967', u - 6, y - 32, 12, 4], ['#857967', u - 5, y - 6, 10, 7]]) { k.fillStyle = c; k.fillRect(...r); } if (j % 5 === 1) { k.shadowColor = '#ffd77c'; k.shadowBlur = 10; k.fillStyle = '#d9bf85'; k.fillRect(u - 4, y - 34, 8, 3); k.shadowBlur = 0; } } };
  const lit = city => city.lit ||= [...city.zones.flatMap(({ at: [, v, , q], n, high }) => [...Array.from({ length: n + 1 }, (_, j) => j % 5 === 1 && [v + j * V.bay, LOW]), [q + 172, high]].filter(Boolean)), [city.last + 253, LOW]];
  const trace = (k, line) => { k.beginPath(); k.moveTo(line[0][0], line[0][1] + 1); for (const [x, y] of line.slice(1)) k.lineTo(x, y + 1); }, amber = (k, line, tones) => { k.lineJoin = 'round'; trace(k, line); for (const [w, c] of tones) { k.lineWidth = w; k.strokeStyle = c; k.stroke(); } };
  // One piece of it, `SLAB.wide` long, painted once and for the detail of this screen.
  function slab(P, city, n) {
    const a = n * SLAB.wide, b = a + SLAB.wide + SLAB.more, c = canvas((b - a) * sharp, (HIGH + 8 - SLAB.from) * sharp), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.scale(sharp, sharp); k.translate(-a, -SLAB.from);
    for (const { at: [u, v, w, q, r, e], n: bays, level, high } of city.zones) {
      if (e < a - 40 || u > b + 40) continue; const dh = V.rise[level], arch = 132, flight = V.stairs[level] + 5, step = flight * 724 / 1740;
      facade(k, P, v - 5, LOW + arch - 8, w - v + 10, 134, a, b); deck(k, P, v - 4, LOW + arch - 10, w - v + 8); facade(k, P, u, LOW, V.run, 260, a, b); facade(k, P, w, LOW, e - w, 270, a, b); facade(k, P, q - 1, high, V.plaza + 2, dh + 4, a, b);
      for (let j = 0; j < bays; j++) if (v + j * V.bay < b && v + (j + 1) * V.bay > a) k.drawImage(P.bare.vano, v + j * V.bay, LOW, V.bay, arch); k.drawImage(P.bare.inicio, v - 11, LOW, 11, arch); k.drawImage(P.bare.fin, w, LOW, 11, arch);
      if (dh) { put(k, P.bare.escalera, w - 2, high - 1, flight, step); put(k, P.bare.escalera, r - 3, high - 1, flight, step, true); } else { deck(k, P, w - 1, LOW, e - w + 2); posts(k, w + 55, LOW, 2, 143); posts(k, r + 84, LOW, 2, 150); }
      deck(k, P, u, LOW, w - u + 4); deck(k, P, q - 3, high, V.plaza + 6); posts(k, v, LOW, bays + 1, V.bay); posts(k, q + 21, high, 5, 151);
      for (const [c, ...z] of [['#223441', 182, 34, 36, 35], ['#928066', 178, 38, 44, 4], ...[180, 199, 218].map(x => ['#928066', x, 34, 3, 34])]) { k.fillStyle = c; k.fillRect(u + z[0], LOW - z[1], z[2], z[3]); }
    }
    if (a < 0) { facade(k, P, a, LOW, b - a, 270, a, 0); deck(k, P, a, LOW, 2 - a); }
    // The street up to the gates, and the stairs behind them.
    if (b > city.last) { facade(k, P, city.last, LOW, city.end - city.last, 270, a, b); deck(k, P, city.last, LOW, city.end - city.last + 2); posts(k, city.last + 110, LOW, 3, 143); put(k, P.bare.escalera, city.end - 2, LOW - 1, V.steps + 5, V.floor - LOW + 3, true); }
    k.globalCompositeOperation = 'source-atop'; k.fillStyle = SLAB.shade; k.fillRect(a, 0, b - a, HIGH + 9); k.globalCompositeOperation = 'source-over';
    amber(k, city.line, [[10, '#191925e0'], [6, '#ed9f36'], [3, '#fff6b8']]); for (const { at: [, , w, q, r, e], level, high } of city.zones) if (level) for (const [x, y, d] of [[w, LOW, 1], [q, high, -1], [r, high, 1], [e, LOW, -1]]) { k.fillStyle = '#192439'; k.fillRect(x + d * 11 - 6, y - 13, 12, 16); k.fillStyle = '#ffc85e'; k.fillRect(x + d * 11 - 4, y - 11, 8, 11); }
    return c;
  }
  const api = {
    // The stage is left.
    rest() { empty(slabs); empty(shaded); api.of = of = null; },
    // Behind everything. True while the avenue can be seen.
    back(g, P, time) {
      const { X0, W } = window_(), city = g.world.lane.city, z = scale(); if (of !== city || sharp !== z * Q) { empty(slabs); of = city; sharp = z * Q; } if (P !== api.of) { empty(shaded); api.of = P; } cam = (X0 - L0) * 2; wide = W * 2; from = cam / NEAR; span = wide / NEAR; const end = city.end * NEAR, door = end - GATE.wide + GATE.leg;
      enter(A); enter(E); if (cam < door) { A.save(); if (cam + wide > door) { A.beginPath(); A.rect(cam - 20, -20, door - cam + 20, HIGH); A.clip(); } vista(P, city); A.restore(); }
      if (cam + wide > door) { hall(P, city, door, time); if (cam < end + 40) A.drawImage(dim(P, 'portal', 4), end - GATE.wide + 8, 0, GATE.wide, LOW + DROP + 2); } A.restore(); E.restore(); return from < city.end + V.steps;
    },
    // While it is on, nothing is drawn under the line of the ground: it would be seen through the arches.
    cover(g, on) { for (const k of [A, Nn, E]) { if (!on) { k.restore(); continue; } k.save(); const { X0, Y0 } = window_(), x = v => v * Q + L0 - X0, y = v => down(v) + TOP - Y0, end = from + span + 40; k.beginPath(); k.moveTo(x(from - 40), TOP - Y0 - 30); k.lineTo(x(end), TOP - Y0 - 30); if (end > g.world.lane.city.end + V.steps) k.lineTo(x(end), y(HIGH)); for (const [u, v] of g.world.lane.city.line.toReversed()) k.lineTo(x(u), y(v + 5)); k.closePath(); k.clip(); } },
    street(g, P, time) {
      const { X0, Y0 } = window_(), city = g.world.lane.city, stop = Math.min(from + span, city.end + V.steps + 8); for (const k of slabs.keys()) if ((k + 2) * SLAB.wide < from || k * SLAB.wide > from + span + 2 * SLAB.wide) { free(slabs.get(k)); slabs.delete(k); }
      const R = sharp / Q, at = v => Math.round(v * R) / R; for (let n = Math.max(-1, Math.floor(from / SLAB.wide)); n * SLAB.wide < stop; n++) { let c = slabs.get(n); if (!c) slabs.set(n, c = slab(P, city, n)); A.drawImage(c, at(n * SLAB.wide * Q + L0 - X0), at(down(SLAB.from) + TOP - Y0), c.width / R, c.height / R); }
      { const n = Math.floor((from + span) / SLAB.wide) + 1; if (n * SLAB.wide < city.end + V.steps && !slabs.has(n)) slabs.set(n, slab(P, city, n)); } // the next one, a little before it is needed
      for (const [k, c] of [[Nn, '#8080ff'], [E, '#000000']]) { enter(k, true); trace(k, city.line); k.lineTo(city.end + V.steps, V.floor + 1); k.lineTo(city.end, V.floor + 1); k.lineTo(city.end, HIGH); k.lineTo(-V.before, HIGH); k.closePath(); k.fillStyle = c; k.fill(); if (k === E) { k.globalAlpha = .5 + .06 * Math.sin(time * 1.7); amber(k, city.line, [[5, '#c26a12'], [2, '#ffdf9a']]); k.globalAlpha = 1; } k.restore(); }
      for (const [x, y] of lit(city)) if (along(x - 60, 120)) lamp(L0 + x * Q, TOP + down(y - 34), 46, [1.1, .8, .38], .8);
      // The rubble in front of all, at the foot of the screen: as large as in the viewer and faster than the street, for it is nearer.
      const run = cam * (RUBBLE.pace - 1); enter(A); for (let j = Math.floor((cam + run) / RUBBLE.every) - 1; j * RUBBLE.every < cam + run + wide; j++) { const x = j * RUBBLE.every - 80 - run; if (x + 915 > city.end * NEAR + 6) break; put(A, P.bare[j % 3 ? 'base0' : 'base2'], x, 832 + DROP + (j % 3 + 3) % 3 * 17, 915, 305, j % 2 === 0); } A.restore();
    },
    // The floor at the foot of the stairs, that has no piece on it, and the lights of the inlays, that breathe.
    inlays(g, time) { const { X0, W } = window_(), w = g.world.lane; enter(E, true); for (let i = Math.max(w.city.gate, Math.floor((X0 - L0) / MODULE.step)); i <= Math.min(w.wide - 1, (X0 + W - L0) / MODULE.step); i++) for (const side of [0, 1]) { const r = 15 + 6 * Math.sin(time * 1.6 + i * 2 + side * 3), x = i * 400 + (side ? 150 : 250), y = side ? V.floor + 38 : 36 - down(0) / Q; E.globalAlpha = .75; E.drawImage(glow(), x - r, y - r, r * 2, r * 2); } E.globalAlpha = 1; E.restore(); },
  };
  return api;
}
