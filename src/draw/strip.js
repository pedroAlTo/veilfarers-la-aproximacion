// The four side stages that are one drawing, put together as in the viewers of their author (data/strip.js, rules/strip.js): the backdrop, the floor and the ceiling, painted in slabs for the detail of this screen,
// and what moves on them: the crusher and its belt, the magnets, the hooks, the nozzles and the wheels of the forge and the saws of the ice. Everything in the pixels of those viewers.
import { STRIP as S, STRIPS, CLAW as C, MAGNET as M, JET as J, SAW, LANE, RIGS, drawnBy } from '../data/index.js';
import { magnetAt, lowered, along, jaw } from '../rules/lane-claws.js';
import { jetAt } from '../rules/lane-jets.js';
import { crest } from '../rules/strip.js';
import { LANE_X, TILE, MID, MAP_W } from '../rules/world.js';
import { canvas, GLOWS } from './pictures.js';
import { empty, free } from './shelf.js';
import { createRigs } from './strip-rigs.js';
import { createAir } from './strip-air.js';
import { createLight } from './strip-light.js';
const L0 = LANE_X * TILE, TOP = (MID - LANE.half) * TILE, K = S.k, HIGH = S.high, W = K * S.wall, TALL = HIGH / S.wall, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), mod = (v, n) => (v % n + n) % n;
// The light of each one: its pictures have their own already. `motes`: what floats in the air: how many, their colours, their size, and how fast they go up (less than 0: down) and across.
const LOOKS = {
  '05': { fog: rgb('#16324a'), amb: [.66, .62, .57], keyc: [.88, .81, .74], motes: { n: 82, tones: ['#dff4ffa6', '#9fd2f49c'], r: [1, 2.6], up: -34, side: 40, pace: [.3, .9] } },
  '06': { fog: rgb('#1c1420'), amb: [.63, .70, .73], keyc: [.84, .94, .95], motes: { n: 54, tones: ['#ec8048a8', '#ffbc82b8'], r: [.9, 2.3], up: 46, side: 8, pace: [.32, .86] } },
  '09': { fog: rgb('#140e1c'), amb: [.59, .68, .67], keyc: [.82, .93, .88], motes: { n: 56, tones: ['#ffcb734a', '#ffcb7370'], r: [.8, 2.1], up: 16, side: 9, pace: [.25, .76] } },
  '01': { fog: rgb('#16303c'), amb: [.65, .69, .72], keyc: [.89, .92, .88], motes: { n: 60, tones: ['#efb46769', '#efb46746'], r: [.8, 1.9], up: 9, side: 12, pace: [.3, .7] } },
  '07': { fog: rgb('#1c4a4c'), amb: [.60, .64, .66], keyc: [.76, .80, .84], motes: { n: 60, tones: ['#d2edad88', '#ffc06788'], r: [.9, 2.2], up: 12, side: 10, pace: [.3, .85] } },
  '10': { fog: rgb('#14203c'), amb: [.66, .63, .62], keyc: [.86, .76, .70], motes: { n: 80, tones: ['#beefff70', '#9dddff60'], r: [.5, 2.2], up: -20, side: -13, pace: [.19, .84] } },
  '11': { fog: rgb('#0a2844'), amb: [.55, .63, .66], keyc: [.68, .80, .82], motes: { n: 110, tones: ['#8bdeff80', '#ddfff170'], r: [.9, 2.4], up: 14, side: -40, pace: [.38, 1.1] } },
  '12': { fog: rgb('#1c1a24'), amb: [.58, .67, .73], keyc: [.74, .90, .90], motes: { n: 110, tones: ['#c9b8a860', '#ffb98a50'], r: [.6, 1.8], up: 6, side: 14, pace: [.3, .9] } },
};
Object.assign(LOOKS, {
  '13': { fog: rgb('#1d3658'), amb: [.72, .73, .76], keyc: [.92, .92, .9] }, // the sky city has its own drawing (zenith-show.js)
  '14': { fog: rgb('#6e3a3c'), amb: [.84, .8, .8], keyc: [.86, .8, .74] }, // and so does the crystal desert (glass-show.js)
  '02': { fog: rgb('#1a1626'), amb: [.66, .70, .74], keyc: [.90, .94, .92], motes: { n: 64, tones: ['#e8b06a70', '#c9a06a58'], r: [.8, 2.1], up: -10, side: 10, pace: [.3, .84] } },
  '03': { fog: rgb('#260a10'), amb: [.64, .62, .64], keyc: [.90, .86, .84], motes: { n: 60, tones: ['#ff9a7a48', '#e8d07a5c'], r: [.9, 2.3], up: 12, side: -14, pace: [.25, .76] } },
  '04': { fog: rgb('#1c1040'), amb: [.62, .60, .66], keyc: [.84, .78, .88], motes: { n: 82, tones: ['#f0c8ffa0', '#b48cff94'], r: [1, 2.5], up: 14, side: -9, pace: [.3, .9] } },
});
export const stripLook = (look, art) => { const { fog, amb, keyc } = LOOKS[art]; return { ...look, fog, amb, keyc }; };
// The refineries, far behind the forge: where each one begins, how wide it is and how much of its foot is out of sight; and then the same ones again.
const CITY = { pace: .41, every: 10130, list: [[-1170, 2800, 52], [1390, 2750, 13], [3830, 3150, 89], [6680, 2380, 42]] };
// Where each piece of the forge shines, and the wheel that turns in its ring: across, down and how large, in parts of its width.
const HOT = { horno: [.385, .676, .16], inyector: [.5, .722, .116], crisol: [.283, .498, .087], anillo: [.5, .501, .116] }, WHEEL = { piece: 'anillo', at: [.5, .501], d: .31, turn: .72 };
// The mouth of the crusher, its two wheels and the belt, in the pixels of its picture (Scrap.json, anclajes.json).
const SPARKS = { destructor: [.61, .66], trituradora: [.66, .63], propulsor: [.58, .42], despiece: [.34, .48] };
const MOUTH = [[96, 228], [176, 150], [314, 150], [330, 168], [365, 168], [385, 150], [515, 150], [596, 227], [596, 258], [544, 317], [446, 317], [399, 367], [299, 367], [252, 317], [152, 317], [96, 263]], ROLLERS = [[615, 555, 32], [708, 528, 20], [1170, 347, 26]];
// The hook: where the pin of each piece is and its scale (gancho.js), in the size at which scripts/yards.py leaves them.
const PIN = Object.fromEntries(Object.entries({ soporte: [271, 19, .226, .5], cabezal: [210, 70, .255, .5], izquierda: [206, 93, .25, .5], derecha: [100, 93, .25, .5], eslabon: [155, 248, .131, .3], canto: [97, 560, .051, .2], frontal: [154, 165, .113, .3] }).map(([id, [x, y, k, cut]]) => [id, [x * cut, y * cut, k / cut]]));
// What passes in front of all, as near as to be seen as large as in the viewers (the walls are smaller, STRIP.wall): pieces of the same place, in the shade, that only look out over the lower edge of the screen (from the upper one they would pass for icicles or fangs).
// `every`: pixels from one to the next; `pace`: how much faster than the walls; `d`: how much of each is seen under its crest, least and most, and what its highest point never goes over: never so much that the cut of its sides is seen; `shade`: how dark. `lean`: only pieces that are not a spire on a low rock. Nothing where the boss waits.
// They never hide a danger: where the ship, a foe or a trap is behind one, less than `low` units over the edge, that one fades to `veil`.
const FORE = { every: 1500, pace: 1.5, d: [14, 50, 150], shade: .72, lean: 130, veil: .1, low: 130 };
const JOINT = { of: ['raices'], wide: .11 };
export function createStrip({ A, Nn, E, lamp, puff, energy, window: window_, scale, on }) {
  const slabs = new Map(); let of = null, sharp = 0, cam = 0, wide = 0, from = 0, span = 0, art = '', drawn = '', D = null, parts = null;
  // `z`: K for what stands on the walls and what is behind them, W for the walls. `cam`, `wide`: what is seen, in the pixels of the first; `from`, `span`: in those of the walls.
  const enter = (k, z = K) => { const { X0, Y0 } = window_(); k.save(); k.translate(L0 - X0, TOP - Y0); k.scale(z, z); k.imageSmoothingQuality = 'high'; };
  const seen = (p, more = 0) => p.u - more < from + span && p.u + p.w + more > from;
  // Where a point of a piece is, in parts of its width and of its height.
  const spot = (p, u, v, side) => { const q = STRIPS[art].parts[p.n], h = p.w * q.h / q.w; return [p.u + p.w * (p.rev ? 1 - u : u), (side ? TALL - p.d : p.d - h) + h * v]; };
  // ── The walls ──
  // A picture that is cut at its sides (JOINT) comes in little by little over the one before it, or its edge would be seen.
  const soft = new Map(), melted = (i, rev) => { let all = soft.get(i); if (!all) soft.set(i, all = {}); return all[rev] ||= (() => { const c = canvas(i.width, i.height), k = c.getContext('2d'), far = i.width * JOINT.wide, g = rev ? k.createLinearGradient(i.width, 0, i.width - far, 0) : k.createLinearGradient(0, 0, far, 0); for (const [u, a] of [[0, 0], [.25, .16], [.5, .5], [.75, .84], [1, 1]]) g.addColorStop(u, `rgba(0,0,0,${a})`); k.drawImage(i, 0, 0); k.globalCompositeOperation = 'destination-in'; k.fillStyle = g; k.fillRect(0, 0, i.width, i.height); return c; })(); };
  function piece(k, P, p, side) {
    const q = STRIPS[art].parts[p.n], h = p.w * q.h / q.w, y = side ? TALL - p.d : p.d - h, raw = P.bare[p.n], i = JOINT.of.includes(p.n) ? melted(raw, !!p.rev) : raw; if (!p.rev && !p.flip) { k.drawImage(i, p.u, y, p.w, h); return; }
    k.save(); k.translate(p.u + (p.rev ? p.w : 0), y + (p.flip ? h : 0)); k.scale(p.rev ? -1 : 1, p.flip ? -1 : 1); k.drawImage(i, 0, 0, p.w, h); k.restore();
  }
  // One stretch of the way, in three pictures. It is made in two turns, so that no image waits for all of it.
  const SLAB = 1024, MORE = 4, PAD = 10;
  function begin(P, n) {
    const a = n * SLAB - PAD, b = a + SLAB + MORE + PAD * 2, c = canvas((b - a) * sharp, TALL * sharp), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.scale(sharp, sharp); k.translate(-a, 0);
    for (const side of [0, 1]) { k.fillStyle = D.fill[0]; k.fillRect(a, side ? TALL - D.fill[1] : 0, b - a, D.fill[1]); for (const p of parts[side]) if (p.u < b && p.u + p.w > a) piece(k, P, p, side); }
    return { raw: c, x: n * SLAB, hot: drawn === '06' ? light.veins(P, n * SLAB, SLAB + MORE, TALL, [0, 1].flatMap(side => parts[side].filter(p => p.u < b && p.u + p.w > a).map(p => [p, side])), piece) : null };
  }
  function finish(q) {
    const w = (SLAB + MORE) * sharp, h = TALL * sharp, make = (f, z = 1) => { const c = canvas(w * z, h * z), k = c.getContext('2d'); k.scale(z, z); f(k, () => k.drawImage(q.raw, -PAD * sharp, 0)); return c; };
    q.a = make((k, put) => put()); q.n = make((k, put) => { put(); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, w, h); }, .5);
    q.e = make((k, put) => { put(); k.globalCompositeOperation = 'multiply'; for (let i = 0; i < 3; i++) put(); k.fillStyle = GLOWS[art]; k.fillRect(0, 0, w, h); k.globalCompositeOperation = 'destination-in'; put(); }, .5); q.raw.width = q.raw.height = 0; q.raw = null;
  }
  const drop = n => { const q = slabs.get(n); free(q); slabs.delete(n); };
  function walls(P) {
    const { X0, Y0 } = window_(), first = Math.floor(from / SLAB), last = Math.floor((from + span) / SLAB), R = sharp / W, at = v => Math.round(v * R) / R; for (const n of [...slabs.keys()]) if (n < first - 1 || n > last + 1) drop(n);
    let made = 0; for (let n = first; n <= last; n++) { let q = slabs.get(n); if (!q) slabs.set(n, q = begin(P, n)), made++; if (!q.a) finish(q), made++; for (const [k, c] of [[A, q.a], [Nn, q.n], [E, q.e]]) k.drawImage(c, at(q.x * W + L0 - X0), at(TOP - Y0), q.a.width / R, q.a.height / R); }
    if (!made && (last + 1) * SLAB < LANE.length * TILE / W) { const q = slabs.get(last + 1); if (!q) slabs.set(last + 1, begin(P, last + 1)); else if (!q.a) finish(q); } // the next one, a little before it is needed
  }
  // ── The crusher ──
  function crusher(P, o, time) {
    const k = A, z = o.w / 2172, saw = P.cuchilla.a; k.save(); k.translate(o.u + (o.rev ? o.w : 0), TALL - o.d); k.scale(o.rev ? -z : z, z);
    k.save(); k.translate(1100, 300); k.beginPath(); for (const [x, y] of MOUTH) k.lineTo(x, y); k.closePath(); k.clip(); for (const i of [0, 1]) { k.save(); k.translate(i ? 477 : 220, 290); if (i) k.scale(-1, 1); k.rotate(time * 1.35 + (i ? Math.PI / 16 : 0)); k.drawImage(saw, -132.3, -133.2, 266, 266); k.restore(); }
    const sh = k.createLinearGradient(0, 149, 0, 368); for (const [u, v] of [[0, '#10050035'], [.18, '#ffb13c12'], [.39, '#230a0000'], [.76, '#0e060532'], [1, '#080204cb']]) sh.addColorStop(u, v); k.fillStyle = sh; k.fillRect(0, 0, 700, 424); k.restore();
    const run = time * 123 + (o.o.j + 24) * 97; for (const [x, y, r] of ROLLERS) { k.save(); k.translate(x, y); k.rotate(run / r); k.drawImage(P.rodillo.a, -r, -r, r * 2, r * 2); k.restore(); }
    k.translate(588, 502); k.rotate(Math.atan2(-214, 552)); k.save(); k.beginPath(); k.rect(-12, -19, 619, 39); k.clip(); k.fillStyle = '#181518'; k.fillRect(-12, -19, 619, 39); for (let i = -2; i < 18; i++) k.drawImage(P.eslabon.a, i * 38 + run % 38, -18, 38, 35); k.restore();
    for (let i = 0; i < 3; i++) { const d = (run + 222 * i) % 666 - 30, f = Math.max(0, Math.min(1, d / 65, (600 - d) / 65)); if (!f) continue; k.save(); k.translate(d, -15); k.globalAlpha = f; k.scale(1, .74 + .26 * f); if (i === 1) k.drawImage(P.bala.a, -80, -88, 160, 107); else k.drawImage(P.recurso.a, -120, -100, 240, 120); k.restore(); } k.restore();
  }
  // ── The magnets ──
  const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], CABLE = [[-25, 8, '#0c1016'], [25, 8, '#0c1016'], [0, 26, '#10151d'], [0, 18, '#706156'], [-4, 5, '#edd3aa'], [5, 3, '#291e16']];
  function magnet(g, P, o, time, moving) {
    const x = (o.x - L0) / K, top = (o.y - TOP) / K - 15, bot = (magnetAt(g, o) - TOP) / K, q = (g.lane.t + o.phase) % M.cycle, lit = q > M.light[0] && q < M.light[1];
    for (const [k, l] of LAYERS) { enter(k); for (const [dx, w, c] of CABLE) { k.fillStyle = l === 'a' ? c : l === 'n' ? '#8080ff' : '#000'; k.fillRect(x + dx - w / 2, top, w, bot - top + 22); } for (let j = 0; j < 3; j++) { k.fillStyle = l === 'a' ? ['#090e13', '#aa6837', '#322720'][j] : l === 'n' ? '#8080ff' : '#000'; k.fillRect(x - 45 + j * 6, top + j * 6, 90 - j * 12, 7); } k.drawImage(P.iman[l], x - 95, bot - 14, 190, 122); k.restore(); }
    const y = o.y + lowered(g, o) * o.low; if (lit) { lamp(o.x, y + 21, 130, [2, 1.25, .5], .55 + .25 * Math.sin(time * 23)); energy.burst('orange', ...at_(o.x, y + 26), 15 + Math.sin(time * 23) * 3, time * 3, .55); } else lamp(o.x, y + 10, 70, [1.1, .8, .6], .5);
    if (moving && q > 2.65 && q < 3.9) for (let i = 0; i < 2; i++) puff({ look: 'spark', x: o.x + (Math.random() - .5) * 60, y: y + 47, vx: (Math.random() - .5) * 150, vy: 20 + Math.random() * 70, life: .5, c: Math.random() < .3 ? '#ffeea1' : '#ffa23b' });
  }
  const at_ = (x, y) => { const { X0, Y0 } = window_(); return [x - X0, y - Y0]; };
  // ── The hooks ── Its chain goes from the support to the head; `over`: only the claws that close in front of what they hold.
  const pin = (k, P, l, id, x, y, a = 0, tall = 1) => { const [px, py, z] = PIN[id]; k.save(); k.translate(x, y); if (a) k.rotate(a); k.scale(z, z * tall); k.drawImage(P['gancho-' + id][l], -px, -py); k.restore(); };
  function claw(P, o, time, over) {
    const [hx, hy] = along(o, (C.base * C.k) + o.len), n = Math.ceil(Math.max(0, o.len / C.link / C.k - .3)), v = Math.max(0, Math.min(1, o.open)), tug = o.s === 'hold' ? Math.sin(time * 60) * (1 + 2 * (o.strain || 0)) : 0;
    for (const [k, l] of LAYERS) {
      const { X0, Y0 } = window_(); k.save(); k.imageSmoothingQuality = 'high'; k.save(); k.translate(hx - X0, hy - Y0); k.scale(C.k, -o.side * C.k); k.rotate(-o.a); k.translate(tug, 0); const link = (id, i) => pin(k, P, l, id, 0, -C.link * (i + .5)); if (!over) { for (let i = 1; i < n; i += 2) link('eslabon', i); pin(k, P, l, 'cabezal', 0, 0); }
      const a = -.196 + v * .8; if (!over || o.s === 'hold') { pin(k, P, l, 'izquierda', -40, 106, a); if (!over) pin(k, P, l, 'derecha', 40, 106, -a); pin(k, P, l, 'frontal', 0, 99, 0, (.114 - .038 * v) / .113); } if (!over) for (let i = 0; i < n; i += 2) link('canto', i); k.restore(); if (!over) { k.translate(o.x - X0, o.y - Y0); k.rotate(o.tilt || 0); k.scale(C.k, -o.side * C.k); pin(k, P, l, 'soporte', 0, 0); } k.restore();
    }
  }
  // Its lamp says what it is about to do: it shines and turns red while it aims.
  function hook(g, P, o, time, moving) {
    claw(P, o, time); const [x, y] = jaw(o), [u, v] = along(o, 0); if (o.s === 'aim') { const w = Math.min(1, o.t / C.aim), blink = Math.floor(o.t * (6 + w * 14)) % 2; energy.burst('red', ...at_(u, v), 9 + w * 12, time * 6, blink ? 1 : .35); lamp(u, v, 90 + w * 60, [2.2, .5, .3], blink ? 1 : .4); lamp(x, y, 70, [1.4, .8, .5], w); }
    else if (o.s === 'hold') { lamp(x, y, 110, [2, 1, .4], .6 + .4 * Math.sin(time * 30)); if (moving && Math.random() < .3 + o.strain * .7) puff({ look: 'spark', x: x + (Math.random() - .5) * 34, y: y + (Math.random() - .5) * 26, vx: (Math.random() - .5) * 200, vy: (Math.random() - .5) * 200, life: .35, c: '#ffcf6a' }); if (moving && Math.random() < .4) puff({ look: 'spark', x: u, y: v, vx: (Math.random() - .5) * 90, vy: -o.side * 60, life: .3, c: '#ffa23b' }); } else lamp(u, v, 60, [1.2, .8, .5], .5);
  }
  // ── The nozzles and the saws ── A light that grows from a point, in the pixels of the viewer: only of what shines.
  const lights = {}, bulb = c => lights[c] ||= (() => { const q = canvas(64, 64), k = q.getContext('2d'), z = k.createRadialGradient(32, 32, 0, 32, 32, 32); z.addColorStop(0, c); z.addColorStop(1, c + '00'); k.fillStyle = z; k.fillRect(0, 0, 64, 64); return q; })();
  const shine = (x, y, r, a, c = '#ff690e', flat = 1) => { if (a < .01) return; E.save(); E.globalCompositeOperation = 'lighter'; E.globalAlpha = Math.min(1, a); E.drawImage(bulb(c), x - r, y - r * flat, r * 2, r * 2 * flat); E.restore(); };
  // The flame: the four drawings of the author and their reflections, one melting into the next. It always begins in the same point.
  function flame(P, time, long) { const u = mod(time * 14, 8), n = Math.floor(u); for (const [k, way] of [[A, 'source-over'], [E, 'lighter']]) for (const f of [0, 1]) { const i = (n + f) % 8, a = f ? u - n : 1 - u + n, w = long * 443 / 887; if (a < .01) continue; k.save(); if (i > 3) k.scale(-1, 1); k.globalAlpha = a * (k === E ? .62 : 1); k.globalCompositeOperation = f ? 'lighter' : way; k.drawImage(P.bare['plasma' + i % 4], -w / 2, -long * .982, w, long); k.restore(); } }
  function jet(g, P, o, time, moving) {
    const s = jetAt(g, o), w = o.wide / K, x = (o.x - L0) / K, y = (o.y - TOP) / K, long = o.long / K * s.out * (.987 + .013 * Math.sin(21 * time)); for (const [k] of LAYERS) { k.save(); k.translate(x, y); k.scale(1, o.side); } LAYERS.forEach(([k, l]) => k.drawImage(P.boca[l], -w / 2, -w * .053, w, w / 2));
    shine(0, 0, w * .79, s.hot * .55, '#ff440b'); if (s.warn && long < 3) { shine(0, -6, 32, s.hot * .8, '#ff9b37'); flame(P, time + o.phase, 15 + s.warn * (31 + 13 * s.hot)); } if (long > 2) { shine(0, -.17 * long, long * .34, .2, '#ff530c', 2.1); shine(0, -long * .19, w * .76, .37); flame(P, time + o.phase, long); shine(0, -7, w * .34, .86, '#fff2a1'); }
    for (const [k] of LAYERS) k.restore(); if (s.hot) lamp(o.x, o.y - o.side * 14, 60 + s.hot * 50, [1.9, .8, .25], s.hot * .7); if (s.out > .1) for (const u of [.3, .7]) lamp(o.x, o.y - o.side * o.long * s.out * u, 120, [2.1, .95, .35], s.out);
    if (moving && s.hot > .2 && Math.random() < s.hot * (s.out ? .9 : .25)) puff({ look: 'spark', x: o.x + (Math.random() - .5) * o.wide * .4, y: o.y - o.side * Math.random() * (10 + o.long * s.out * .8), vx: (Math.random() - .5) * 70, vy: -o.side * (30 + Math.random() * 90), life: .35 + Math.random() * .4, c: Math.random() < .3 ? '#ffce87' : '#ff8b38' });
  }
  // The saw of the ice; in a stage in other colours, its own one, on the support of its cannons.
  const SAWS = { '02': ['#ffb33a', [1.3, .85, .35]], '04': ['#e06cff', [1.15, .55, 1.4]], '05': ['#49e4ff', [.5, .95, 1.2]] };
  function saw(P, o, time) {
    const x = (o.x - L0) / K, y = (o.y - TOP) / K, r = SAW.r, b = SAW.base * r, [c, tone] = SAWS[art] || SAWS['05'], own = !P.sierra, [bw, bh, bx, by] = RIGS[art].base, z = r * 2.5 / bw;
    for (const [k, l] of LAYERS) { k.save(); k.translate(x, y); if (own) k.drawImage(P.base[l], -bx * z, -by * z, bw * z, bh * z); else k.drawImage(P.soporte[l], -b / 2, -b * 375 / 1774, b, b / 2); k.rotate(o.turn * SAW.turn * time); if (own) k.drawImage(P.rotor[l], -r, -r, r * 2, r * 2); else k.drawImage(P.sierra[l], -r, -r * 1240 / 1254, r * 2, r * 2); k.restore(); }
    shine(0 + x, y, r * .42, .23 + .08 * Math.sin(time * 5), c); lamp(o.x, o.y, 90, tone, .6);
  }
  // A piece in the shade of what is too near to have light.
  let veils = {}; const near = {}, shades = new Map(), shady = (P, n) => { let all = shades.get(P); if (!all) shades.set(P, all = {}); return all[art + n] ||= (() => { const i = P.bare[n], z = Math.min(1, STRIPS[art].parts[n].w / i.width), flat = (tone, a) => { const c = canvas(i.width * z, i.height * z), k = c.getContext('2d'); k.drawImage(i, 0, 0, c.width, c.height); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = a; k.fillStyle = tone; k.fillRect(0, 0, c.width, c.height); return c; }; return { a: flat(D.fill[0], FORE.shade), n: flat('#8080ff', 1) }; })(); };
  const spray = (x, y, n, v, side = 0, c = '#ffcf6a') => { for (let i = 0; i < n; i++) puff({ look: 'spark', x: x + (Math.random() - .5) * 26, y: y + (Math.random() - .5) * 12, vx: (Math.random() - .5) * v * 2, vy: side ? -side * Math.random() * v : (Math.random() - .5) * v * 2, life: .25 + Math.random() * .35, c: i % 3 ? c : '#fff1c4' }); };
  // What is behind the walls of the forge: its refineries, and the wheels that turn in the rings.
  function forge(P, time) {
    const far = cam * CITY.pace, i = P.bare.ciudad; A.save(); A.globalAlpha = .6; for (let n = Math.floor((far - 2000) / CITY.every); n * CITY.every < far + wide + 1200; n++) for (const [x, w, low] of CITY.list) { const at = x + n * CITY.every - far; if (at < wide && at + w > 0) A.drawImage(i, cam + at, HIGH - w * i.height / i.width + low, w, w * i.height / i.width); } A.restore();
    for (const p of parts[1]) if (p.n === WHEEL.piece && seen(p)) { const [x, y] = spot(p, ...WHEEL.at, 1), d = p.w * WHEEL.d; A.save(); A.scale(S.wall, S.wall); A.translate(x, y); A.beginPath(); A.arc(0, 0, d * .464, 0, 7); A.clip(); A.rotate((p.rev ? -1 : 1) * time * WHEEL.turn); A.drawImage(P.bare.aspas, -d * .486, -d * .497, d, d); A.restore(); }
  }
  const light = createLight({ A, E, shine, lamp }), toWorld = (x, y) => [L0 + x * W, TOP + y * W], sparkle = q => { const [x, y] = q.at ? toWorld(...q.at) : [q.x, q.y]; puff({ ...q, x, y }); };
  const rigs = createRigs({ A, Nn, E, lamp, puff, shine, on, origin: (x, y) => [(x - L0) / K, (y - TOP) / K] }), air = createAir({ A, E, shine, puff: sparkle, spot });
  const api = {
    // The stage is left.
    rest() { empty(slabs); empty(soft); empty(shades); air.rest(); api.of = of = null; },
    // What the hooks, the bales and the blocks do, with its sparks. It says how much the screen shakes.
    event(e) {
      if (e.type === 'blockfall') return rigs.fall(e); if (e.type === 'rigfall') return rigs.undone(e); if (e.type === 'sprout') { for (let i = 0; i < 14; i++) puff({ look: 'chip', x: e.x + (Math.random() - .5) * 40, y: e.y - 6, vx: (Math.random() - .5) * 120, vy: -40 - Math.random() * 90, g: 220, life: .7, r: 1 + Math.random() * 2, c: ['#4a3a22', '#6fae2f', '#2f5a2a'][i % 3] }); return 1; } if (e.type === 'clamp') { spray(e.x, e.y, 10, 150); return 2; }
      if (e.type === 'clawshot') { spray(e.x, e.y - e.side * 26, 12, 130, e.side); for (let i = 0; i < 4; i++) puff({ look: 'smoke', x: e.x + (Math.random() - .5) * 22, y: e.y - e.side * 22, r: 6 + Math.random() * 5, vx: (Math.random() - .5) * 40, vy: -e.side * 20, life: .5 }); return 2; }
      if (e.type === 'clawgrab') { spray(e.x, e.y, 26, 210); return 5; } if (e.type === 'clawmiss') { spray(e.x, e.y, 14, 170); return 2; } if (e.type === 'clawslip') { spray(e.x, e.y, 20, 190); return 2; } if (e.type === 'clawslam') { spray(e.x, e.y + e.side * 12, 22, 230, e.side); return 7; }
      if (e.type !== 'bale') return 0; spray(e.x, e.y, 9, 170); for (let i = 0; i < 16; i++) puff({ look: 'chip', x: e.x + (Math.random() - .5) * 58, y: e.y + (Math.random() - .5) * 26, vx: (Math.random() - .5) * 130, vy: (Math.random() - .7) * 110, g: 260, life: .9, r: 1.2 + Math.random() * 2.4, c: ['#8d2f24', '#6d6a68', '#c0562f', '#3b3a3d'][i % 4] }); for (let i = 0; i < 3; i++) puff({ look: 'smoke', x: e.x + (i - 1) * 20, y: e.y, r: 9 + Math.random() * 6, vx: -20, life: .6 }); return 2;
    },
    
    // Behind everything: the backdrop, that goes once from end to end in the whole way, what is between it and the walls, and what floats in the air.
    back(g, P, time) {
      const { X0, W: across } = window_(), L = g.world.lane, z = scale(); art = L.theme.art; drawn = drawnBy(art); D = S[art]; parts = L.parts; if (of !== L || sharp !== z * W || P !== api.of) { for (const n of [...slabs.keys()]) drop(n); of = L; sharp = z * W; api.of = P; } cam = (X0 - L0) / K; wide = across / K; from = cam / S.wall; span = wide / S.wall;
      enter(A); const sky = P.bare.cielo, k = HIGH / sky.height, long = sky.width * k, u = Math.max(0, Math.min(1, cam / (LANE.length * TILE / K - wide))), part = Math.min(wide, long); A.drawImage(sky, u * (long - part) / k, 0, part / k, sky.height, cam - 20, -20, wide + 40, HIGH + 40);
      if (drawn === '06') forge(P, time); air.back(g, P, art, cam, wide, time);
      const q = LOOKS[art].motes, loop = wide + 60; for (let j = 0; j < q.n; j++) { const f = mod(j * 3.754, 1), x = mod(j * 743.39 - cam * (q.pace[0] + (q.pace[1] - q.pace[0]) * f) + q.side * time * (.5 + f) + 17 * Math.sin(time * 1.1 + j), loop) - 30, y = mod(j * 138.13 - q.up * (.45 + f) * time, HIGH + 20) - 10, r = q.r[0] + (q.r[1] - q.r[0]) * f; A.fillStyle = q.tones[j % 2]; A.beginPath(); A.arc(cam + x, y, r, 0, 7); A.fill(); } A.restore();
    },
    // `veil`: what goes over the ground and behind all that moves (mist.js).
    walls(g, P, time, moving, veil) {
      walls(P); if (drawn === '06') { enter(A, W); enter(E, W); for (const q of slabs.values()) if (q.hot && q.x < from + span && q.x + SLAB > from) light.run(q.hot, q.x, time); A.restore(); E.restore(); }
      if (drawn === '05') { enter(E, W); light.ice(P, art, time, moving, { parts, seen, spot, high: TALL, world: toWorld, put: piece, slab: (u, w, f) => { for (const q of slabs.values()) if (q.a && q.x < u + w && q.x + SLAB > u) f(q.a, q.x, SLAB + MORE); } }); E.restore(); }
      veil?.();
      if (art === '07' || art === '10' || art === '11' || art === '12') { for (const [k] of LAYERS) enter(k, W); air.front(parts, art, seen, time, moving, (x, y, r, tone, k) => lamp(...toWorld(x, y), r, tone, k)); for (const [k] of LAYERS) { k.restore(); enter(k); } rigs.show(g, P, art, time, moving); for (const [k] of LAYERS) k.restore(); } if (art === '01') { enter(A, W); for (const p of parts[1]) if (p.n === 'trituradora' && seen(p)) crusher(P, p, time); A.restore(); }
      if (art === '01' && moving) for (const p of parts[1]) { if (!p.o || !SPARKS[p.n]) continue; const q = (time + p.o.j * 2.35 + 40) % 4, [x, y] = spot(p, ...SPARKS[p.n], 1), [X, Y] = toWorld(x, y); if (q < .3 && on(X, Y, 60)) for (let i = 0; i < 3; i++) puff({ look: 'spark', x: X, y: Y, vx: (Math.random() - .5) * 170, vy: -40 - Math.random() * 120, life: .3 + Math.random() * .4, c: i % 3 ? '#ffa23b' : '#ffeea1' }); }
      if (drawn === '06') { enter(E, W); for (const side of [0, 1]) for (const p of parts[side]) { const h = !p.back && HOT[p.n]; if (!h || !seen(p)) continue; const [x, y] = spot(p, h[0], h[1], side), r = h[2] * p.w, a = .44 + .16 * Math.sin(3 * time + x) + .09 * Math.sin(7 * time + y); if (p.n === 'horno' || p.n === 'anillo') shine(x, y, r, a, '#fb360b'); else shine(x, y, r * 1.38, a, '#fb360b', .26); if (p.n === 'anillo') shine(x, y, r * .39, a * .87, '#ff8d48'); lamp(...toWorld(x, y), 60, [1.7, .6, .25], a); } E.restore(); }
      const near = (o, more) => Math.abs(o.x - g.lane.x) < g.view.w + more, w = g.world; for (const [list, show] of [[w.jets, jet], [w.wheels, (g, P, o, time) => saw(P, o, time)]]) { const all = list.filter(o => near(o, 120)); if (!all.length) continue; for (const [k] of LAYERS) enter(k); for (const o of all) show(g, P, o, time, moving); for (const [k] of LAYERS) k.restore(); }
      for (const o of w.magnets) if (near(o, 120)) magnet(g, P, o, time, moving); for (const o of w.claws) if (near(o, 420)) hook(g, P, o, time, moving);
    },
    // The bales that shut the way.
    bales(g, P) { const { X0, Y0, W } = window_(), w = g.world; for (const [i, first] of w.bales) { if (i !== first) continue; const x = (i % MAP_W) * TILE, y = Math.floor(i / MAP_W) * TILE; if (x + 64 < X0 || x > X0 + W) continue; const flip = i * 7 % 3 ? 1 : -1, sway = (i * 13 % 7 - 3) * .5; for (const [k, l] of LAYERS) { k.save(); k.translate(x + 32 + sway - X0, y + 16 - Y0); k.scale(flip, 1); k.drawImage(P.bala[l], 15, 40, 289, 136, -34.5, -17, 69, 34); k.restore(); } } },
    fore(g, P) {
      const L = g.world.lane, far = cam * FORE.pace, stop = (LANE.stop * TILE - g.view.w * 2) / K * FORE.pace; if (!L.parts) return; if (veils.of !== L) veils = { of: L, seen: {} };
      const w0 = g.world, { seen } = veils, under = L.top + L.high * 5 - FORE.low, risks = [g.player, ...g.foes, ...w0.wheels, ...[...w0.jets, ...w0.mounts, ...w0.claws].filter(o => o.side > 0)].filter(o => o.y > under).map(o => o.x);
      for (let j = Math.floor((far - 1400) / FORE.every); j * FORE.every < far + wide; j++) {
        const at = j * FORE.every + 700 * mod(Math.sin(j * 12.9898 + L.seed) * 43758.5453, 1); if (j < 1 || at > stop) continue; const list = STRIPS[art].suelo, some = near[art] ||= list.map(p => p[0]).filter(n => { const [peak, third, side] = crest(art, n); return third - peak <= FORE.lean && side - third > 20; }), n = some[mod(j * 5 + L.seed, some.length)], q = STRIPS[art].parts[n], w = q.w, h = q.h, [peak, third, side] = crest(art, n), d = Math.min(third + FORE.d[0] + (FORE.d[1] - FORE.d[0]) * mod(j * .618, 1), peak + FORE.d[2], side + 4), x = cam + at - far; if (x > cam + wide || x + w < cam) continue;
        const i = shady(P, n), y = HIGH - d, a = x * K + w * K / 2 + L.x0, gap = Math.min(999, ...risks.map(q => Math.abs(q - a) - w * K / 2)), goal = FORE.veil + (1 - FORE.veil) * Math.max(0, Math.min(1, (gap - 10) / 70)), u = seen[j] = (seen[j] ?? goal) + (goal - (seen[j] ?? goal)) * .09; for (const [k, way, c] of [[A, 'source-over', i.a], [Nn, 'source-over', i.n], [E, 'destination-out', i.a]]) { enter(k); k.globalAlpha = u; k.globalCompositeOperation = way; if (j % 2) { k.translate(x * 2 + w, 0); k.scale(-1, 1); } k.drawImage(c, x, y, w, h); k.restore(); }
      }
    },
    // In front of the ship: the claws that hold it.
    grip(g, P, time) { const o = g.lane.caught; if (o) claw(P, o, time, true); },
  };
  return api;
}
