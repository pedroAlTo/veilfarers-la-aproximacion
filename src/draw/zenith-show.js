// The stage of the sky city on the screen, as in the viewer of its author (cenit.js): his three backdrops, his towers joined by walkways, the rail with its trains and the small traffic, all of it in the haze; then his buildings, at half the size of his viewer (rules/zenith.js), with their lights, and in front of all the walkway.
// Nothing flies behind as if it could be met, as the author asked: a train is either on its rail, far away, or the one that crosses the screen, and that one hurts (rules/lane-trains.js).
import { CITY as C, ZENITH as Z, TRAIN as T, LANE } from '../data/index.js';
import { tall } from '../rules/zenith.js';
import { nose } from '../rules/lane-trains.js';
import { LANE_X, TILE, MID } from '../rules/world.js';
import { canvas, GLOWS } from './pictures.js';
import { empty, free } from './shelf.js';
const L0 = LANE_X * TILE, TOP = (MID - LANE.half) * TILE, HIGH = LANE.half * TILE * 2, K = C.k, F = C.far, WIDE = C.step * K, TAU = 6.2832, { sin, cos, min, max, floor, ceil, round, abs } = Math, mod = (v, n) => (v % n + n) % n, sat = v => max(0, min(1, v));
// The air over each backdrop, from top to bottom, and the haze between the city that is far and the one that is near.
const AIR = { bahia: ['rgba(7,36,65,.045)', 'rgba(17,44,74,.32)'], transbordo: ['rgba(6,23,48,.58)', 'rgba(7,29,55,.54)'], centro: ['rgba(7,36,65,.045)', 'rgba(26,35,75,.32)'] }, LOW = 'rgba(9,24,52,.56)', HAZE = [[0, 'rgba(6,23,47,.04)'], [.26, 'rgba(18,45,73,.27)'], [.5, 'rgba(13,37,58,.2)'], [1, 'rgba(6,26,52,.6)']], MIST = { bahia: 'rgba(23,58,87,.23)', centro: 'rgba(25,41,75,.22)' };
// Which towers are joined, and how high up; the rail of each time of day; how much slower than the walls each plane goes.
const JOINS = [[0, 1, 700], [1, 2, 737], [2, 3, 643], [3, 4, 744], [4, 5, 493], [5, 6, 604], [6, 7, 716], [7, 8, 537], [8, 9, 639], [9, 10, 541], [10, 11, 458], [11, 12, 522], [12, 13, 726], [13, 14, 674], [14, 15, 547]], RAIL = { bahia: 728, transbordo: 754, centro: 689 }, PACE = { towers: .432, rail: .63, cars: .27 };
// Where each building shines, as in the viewer: across, down, how wide, blue or amber, and when.
const SHINES = {
  hexagono: [[.69, .355, .107, 1, .3], [.5, .825, .055, 0, 0]], turbina: [[.424, .78, .08, 1, .77], [.342, .54, .04, 0, 0]], bobina: [[.508, .72, .15, 1, .4], [.443, .956, .04, 0, 0], [.58, .954, .04, 0, .12]], terminal: [[.297, .565, .043, 0, .1]], estacion: [[.221, .9, .1, 1, 0], [.497, .95, .1, 1, .4], [.784, .9, .1, 1, .8]], gemelas: [[.295, .32, .053, 0, .51]], hangar: [[.49, .261, .071, 0, 1.1]],
};
const LAMPS = [.106, .357, .639, .891], SIDE = [[37, 0], [37, 75], [18, 94], [18, 325], [32, 339], [32, 425], [20, 437], [20, 592], [48, 620], [48, 698], [16, 730], [16, 810], [39, 833], [39, 960], [0, 960]], STEEL = [[0, '#091830'], [.11, '#172a46'], [.28, '#55677f'], [.35, '#253d54'], [.47, '#112944'], [.72, '#142d4b'], [.8, '#41576b'], [1, '#0e2032']];
export function createZenith({ A, Nn, E, lamp, puff, window: window_, scale }) {
  const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']]; let R = 0, of = null, from = null, cam = 0, wide = 0; const slabs = new Map(), small = new Map();
  const enter = k => { const { X0, Y0 } = window_(); k.save(); k.translate(L0 - X0, TOP - Y0); k.imageSmoothingQuality = 'high'; };
  const bulbs = {}, bulb = c => bulbs[c] ||= (() => { const q = canvas(64, 64), k = q.getContext('2d'), z = k.createRadialGradient(32, 32, 0, 32, 32, 32); z.addColorStop(0, `rgba(${c},1)`); z.addColorStop(1, `rgba(${c},0)`); k.fillStyle = z; k.fillRect(0, 0, 64, 64); return q; })();
  // A light of the viewer: a flat glow and a thinner one, brighter, over it.
  const shine = (k, x, y, r, t, a = 1, blue = false) => { const n = a * (.63 + .29 * sin(t * 3)); k.save(); k.globalCompositeOperation = 'lighter'; for (const [c, w, h, u] of blue ? [['30,151,248', 1, .48, .8], ['136,234,255', 1.6, .077, 1]] : [['255,91,5', 1, .48, .8], ['255,174,66', 1.6, .077, 1]]) { k.globalAlpha = min(1, n * u); k.drawImage(bulb(c), x - r * w, y - r * w * h, r * w * 2, r * w * h * 2); } k.restore(); };
  // A picture made small once for this screen, for what is far: `w`, in units.
  const lesser = (P, n, w) => { const id = n + ':' + round(w * R); let c = small.get(id); if (!c) { const i = P.bare[n]; c = canvas(w * R, w * R * i.height / i.width); const k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(i, 0, 0, c.width, c.height); small.set(id, c); } return c; };
  const high = (n, w) => w * Z.pieces[n].h / Z.pieces[n].w, put = (P, n, x, y, w) => { if (x < cam + wide && x + w > cam) A.drawImage(lesser(P, n, w), x, y, w, high(n, w)); }, foot = (P, n, x, y, w) => put(P, n, x, y - high(n, w), w);
  const Y = y => HIGH - (C.deep - y) * F; // a height of the viewer, in what is far: it has its foot where the ground is
  // ── What is behind ── Each time of day from where it begins to where it ends, with its own backdrop.
  function panorama(P, q) {
    const i = P.bare[q.mood], h = HIGH * 1.05, w = h * i.width / i.height, u = sat((cam - q.from + wide * .42) / (q.to - q.from - wide * .16)); A.drawImage(i, cam - 12 - max(0, w - wide - 24) * u, -HIGH * .022, max(w, wide + 24), h); const g = A.createLinearGradient(0, 0, 0, HIGH); for (const [v, c] of [[0, AIR[q.mood][0]], [.52, AIR[q.mood][1]], [1, LOW]]) g.addColorStop(v, c); A.fillStyle = g; A.fillRect(cam - 14, -20, wide + 28, HIGH + 40);
  }
  function traffic(P, off, t, level, way, every, list, z) { for (const [i, n] of list.entries()) { const w = z * F * { taxi: 77, bus: 102, coche: 58, carga: 94 }[n], loop = every * list.length * F, x = cam + mod((way * t * (137 + 11 * i) + i * every + sin(i * 81) * 68) * F - off, loop) - 60; put(P, n, x, level + (8 * sin(i * 3 + t * .42) + 18 * (i % 2)) * F, w); if (n === 'taxi' || n === 'coche') shine(A, x + (way < 0 ? w : 0), level + (8 * sin(i * 3 + t * .42) + 18 * (i % 2)) * F + .188 * w, 13 * F * z, t + i, .47, true); } }
  function towers(P, q, t) {
    const n = Z.skyline.every * F, off = cam * PACE.towers + (q.mood === 'centro' ? 708 * F : 0); for (let k = floor(off / n) - 1; k * n - off < wide + 60; k++) {
      const all = Z.skyline.towers.map(([name, x, h]) => ({ name, x: cam + k * n - off + x * F, w: h * F * Z.pieces[name].w / Z.pieces[name].h, h: h * F })); if (all.at(-1).x + 200 < cam) continue;
      for (const [i, j, y] of JOINS) {
        const u = all[i].x, v = all[j].x, d = v - u, dy = Y(y); if (u > cam + wide || v < cam) continue; if (i % 3 === 0) put(P, 'pilon', u + d / 2 - 455 * F, dy + 8 * F, 910 * F); if (i % 4 === 0) put(P, 'autovia', u, dy - .045 * d, d); else put(P, i % 2 ? 'calzada' : 'pasarela', u, dy, d); if (i % 4 === 2) foot(P, 'paseo', u, dy + 2 * F, d);
        if (i % 2 === 1) { A.save(); A.beginPath(); A.rect(u, dy - 46 * F, d, 56 * F); A.clip(); for (let c = 0; c < 7; c++) { const what = c % 4 ? 'coche' : 'bus'; foot(P, what, u + (mod(t * 84 + c * 237, 1505) - 105) * F, dy + F, (c % 4 ? 39 : 78) * F); } A.restore(); }
      }
      for (const [i, o] of all.entries()) { put(P, o.name, o.x - o.w / 2, Y(982) - o.h, o.w); if (o.h < 975 * F) shine(A, o.x, Y(984) - o.h, 10 * F, t + i, .6, o.name === 'plasma'); }
    }
    A.fillStyle = MIST[q.mood]; A.fillRect(cam - 14, -20, wide + 28, HIGH + 40); const g = A.createLinearGradient(0, HIGH * .5, 0, HIGH); g.addColorStop(0, 'rgba(23,65,112,0)'); g.addColorStop(1, 'rgba(13,40,67,.47)'); A.fillStyle = g; A.fillRect(cam - 14, HIGH * .5, wide + 28, HIGH);
  }
  // The rail, with the trains that go on it.
  function rail(P, q, t) {
    const y = Y(RAIL[q.mood]), step = 972 * F, off = cam * PACE.rail; for (let x = cam - mod(off, step) - step; x < cam + wide; x += step) { put(P, 'pilon', x + 125 * F, y + 16 * F, 722 * F); put(P, 'nervio', x - F, y, 974 * F); }
    const w = 1006 * F, loop = w + 2290 * F, x = cam + mod((1560 - t * 338) * F - off, loop) - w; if (x < cam + wide) { foot(P, 'tren', x, y + F, w); shine(A, x + w * .033, y - high('tren', w) * .23, 18 * F, t, .6, true); }
  }
  function city(P, q, t) {
    A.save(); A.beginPath(); A.rect(max(cam - 14, q.from), -20, min(cam + wide + 14, q.to) - max(cam - 14, q.from), HIGH + 40); A.clip(); panorama(P, q); if (q.mood !== 'transbordo') { traffic(P, cam * PACE.cars, t, Y(171) - 60, 1, 513, ['bus', 'coche', 'coche', 'bus', 'coche'], .49); towers(P, q, t); } rail(P, q, t);
    const g = A.createLinearGradient(0, 0, 0, HIGH); for (const [v, c] of HAZE) g.addColorStop(v, c); A.fillStyle = g; A.fillRect(cam - 14, -20, wide + 28, HIGH + 40); A.restore();
  }
  // Between one time of day and the next, a shaft from the floor to the ceiling, with its lift. In the pixels of the viewer, at the size at which it fills the height.
  function shaft(P, x, t) {
    const a = 960 / 801, b = 189 * a, e = b / 2 + 49, z = HIGH / 960; A.save(); A.translate(x, 0); A.scale(z, z); const g = A.createLinearGradient(-e - 17, 0, e + 17, 0); for (const [v, o] of [[0, 0], [.05, .82], [.1, .96], [.9, .96], [.95, .82], [1, 0]]) g.addColorStop(v, `rgba(9,24,44,${o})`); A.fillStyle = g; A.fillRect(-e - 17, -30, 2 * e + 34, 1020);
    for (const n of [-1, 1]) { A.save(); A.scale(-n, 1); A.drawImage(P.bare.torreon, -e + 8, 0, 60 * a, 960); A.restore(); } A.drawImage(P.bare.esclusa, -b / 2, 0, b, 960); const y = 335 + 173 * sin(.715 * t); A.drawImage(P.bare.ascensor, b * .055, y, 46, 46 * 40 / 52); shine(A, b * .134, y + 9, 17, t, .75);
    for (const n of [-1, 1]) {
      A.save(); A.scale(n, 1); const u = e - 15, l = A.createLinearGradient(u, 0, u + 39, 0); for (const [v, c] of STEEL) l.addColorStop(v, c); A.beginPath(); A.moveTo(u, 0); for (const [p, q] of SIDE) A.lineTo(u + p, q); A.closePath(); A.fillStyle = l; A.fill(); for (const y of [125, 241, 453, 546, 788]) { A.fillStyle = '#516981'; A.fillRect(u + 8, y, 6, 2); A.fillStyle = '#25abdc'; A.fillRect(u + 8, y + 5, 3, 18); } A.fillStyle = '#0d2136'; A.fillRect(b / 2 - 4, 0, 10, 960); A.fillStyle = '#445069'; A.fillRect(b / 2, 0, 2, 960); A.restore();
    } A.fillStyle = 'rgba(16,39,65,.61)'; A.fillRect(-e + 9, 0, 2 * e - 18, 960); A.restore();
  }
  // ── The buildings ── Each stretch is painted once, whole, in the pixels of this screen: `a`, as it is; `n`, flat, for it has its light already; `e`, what is brightest in it.
  const flat = (k, c, tone) => { k.globalCompositeOperation = 'source-in'; k.fillStyle = tone; k.fillRect(0, 0, c.width, c.height); }, glow = (k, c, all) => { k.globalCompositeOperation = 'multiply'; for (let i = 0; i < 3; i++) all(); k.setTransform(1, 0, 0, 1, 0, 0); k.fillStyle = GLOWS['13']; k.fillRect(0, 0, c.width, c.height); };
  function slab(P, row) {
    const c = ceil(WIDE * R) + 2, h = ceil(HIGH * R), list = of.items.filter(o => o.j === row.j), pic = (z, f) => { const q = canvas(c * z, h * z), k = q.getContext('2d'), all = () => { k.setTransform(z * R, 0, 0, z * R, -row.x * z * R, 0); k.imageSmoothingQuality = 'high'; for (const o of list) k.drawImage(P.bare[o.n], o.x, o.y, o.w, tall(o)); }; all(); k.setTransform(1, 0, 0, 1, 0, 0); f?.(k, q, all); return q; };
    const a = pic(1); return { a, n: pic(.5, (k, q) => flat(k, q, '#8080ff')), e: pic(.5, (k, q, all) => { glow(k, q, all); k.globalCompositeOperation = 'destination-in'; k.drawImage(a, 0, 0, q.width, q.height); }), w: c / R, h: h / R };
  }
  const drop = j => { const q = slabs.get(j); for (const c of [q.a, q.n, q.e]) c.width = c.height = 0; slabs.delete(j); };
  const near = v => round(v * R) / R;
  function signals(o, t) {
    const w = o.w, h = tall(o), at = (u, v, r, blue, late, y = 0) => { const X = o.x + w * u, Q = o.y + h * v + y; shine(E, X, Q, w * r, t + late, .85, blue); lamp(X + L0, Q + TOP, w * r * 2.6, blue ? [.4, 1.1, 1.6] : [1.6, .9, .4], .32 + .14 * sin((t + late) * 3)); }; for (const q of SHINES[o.n] || []) at(...q);
    if (o.n === 'fusion') for (let i = 0; i < 3; i++) { const p = 1.5 * t + TAU * i / 3; at(.5 + .148 * cos(p), .552 + .067 * sin(p), .077, 1, .8 * i); } if (o.n === 'gemelas') at(.418, .439 + .177 * sin(t * .71), .029, 1, .13); if (o.n === 'mirador') at(.35 + .3 * (.5 + .5 * sin(t)), .891, .065, 1, .5);
  }
  // ── The trains that cross ── The picture of the author, and behind it its own ghost, one step after another: that is its speed.
  let body = null; const trail = [[1, .34], [2, .2], [3, .11]];
  function trainOf(P) { if (body?.of === P && body.R === R) return body; const i = P.bare.tren, w = ceil(T.wide * R), h = ceil(T.high * R), pic = f => { const c = canvas(w, h), k = c.getContext('2d'), all = () => { k.setTransform(1, 0, 0, 1, 0, 0); k.imageSmoothingQuality = 'high'; k.drawImage(i, 0, 0, w, h); }; all(); f?.(k, c, all); return c; }; const a = pic(); return body = { of: P, R, a, n: pic((k, c) => flat(k, c, '#8080ff')), e: pic((k, c, all) => { glow(k, c, all); k.globalCompositeOperation = 'destination-in'; k.drawImage(a, 0, 0); }) }; }
  function trains(g, P, time, moving) {
    for (const o of g.world.trains) {
      if (o.t == null || o.gone) continue; const edge = g.lane.x + g.view.w, q = trainOf(P); for (const y of o.at) {
        if (o.t < T.warn) { sign(edge, y, o.t, time, moving); continue; } const x = nose(g, o) - L0, v = y - TOP - T.high / 2, slow = moving ? T.v / 60 : 0;
        for (const [k, l] of LAYERS) { if (l !== 'n') for (const [n, a] of trail) { k.globalAlpha = a; k.drawImage(q[l], x + n * slow, v, T.wide, T.high); } k.globalAlpha = 1; k.drawImage(q[l], near(x), near(v), T.wide, T.high); }
        shine(E, x + T.wide * .033, v + T.high * .62, 46, time, 1.3, true); lamp(x + L0 + 10, y, 260, [1.2, 1.7, 2], 1); for (let d = 90; d < T.wide; d += 130) lamp(x + L0 + d, y, 120, [.6, 1, 1.4], .7);
        if (moving) for (let i = 0; i < 2; i++) puff({ look: 'smoke', x: x + L0 + T.wide * Math.random(), y: y + (Math.random() - .5) * T.high, r: 5 + Math.random() * 6, vx: -160 - Math.random() * 200, vy: (Math.random() - .5) * 70, life: .35 });
      }
    }
  }
  // The warning, at the right edge and at the height at which it comes: a red sign with its black bands running, as the one of the bosses, red arrows that go inwards faster and faster, and its light growing behind. The band along its line lets everything be seen.
  const CHEVRON = [[0, 0], [13, -13], [23, -13], [10, 0], [23, 13], [13, 13]];
  function sign(edge, y, t, time, moving) {
    const x = edge - L0, v = y - TOP, u = min(1, t / T.warn), h = T.high / 2, into = 1 - (1 - min(1, t / .16)) ** 3, blink = .5 + .5 * sin(t * 13 + t * t * 13), long = 380 * into, tab = 40 * into, high = h + 7, shape = [[x + 14, v - high], [x - tab + 13, v - high], [x - tab, v], [x - tab + 13, v + high], [x + 14, v + high]], trace = k => { k.beginPath(); for (const q of shape) k.lineTo(...q); k.closePath(); };
    shine(E, x + 6, v, 26 + 70 * u * u, time, .35 + .5 * u, true); E.save(); E.globalCompositeOperation = 'lighter'; const band = E.createLinearGradient(x, 0, x - long, 0); band.addColorStop(0, `rgba(255,40,26,${.3 + .16 * u})`); band.addColorStop(.45, `rgba(255,40,26,${.1 + .07 * u})`); band.addColorStop(1, 'rgba(255,40,26,0)'); E.fillStyle = band; E.fillRect(x - long, v - h, long, h * 2); E.restore();
    for (const [k, l] of LAYERS) { k.save(); trace(k); k.fillStyle = { a: '#ff3a28', n: '#8080ff', e: `rgba(255,46,30,${.62 + .38 * blink})` }[l]; k.fill(); if (l !== 'n') { k.clip(); k.fillStyle = l === 'a' ? '#16060a' : '#000'; for (let i = -3; i < 6; i++) { const q = x - 40 + (i + mod(-t * (1.3 + u), 1)) * 17; k.beginPath(); for (const [a, b] of [[0, high], [8, high], [8 + high, -high], [high, -high]]) k.lineTo(q + a - 8, v + b); k.fill(); } } k.restore(); }
    E.save(); trace(E); E.lineWidth = 1.6; E.strokeStyle = `rgba(255,190,160,${.6 + .4 * blink})`; E.stroke(); for (let i = 0; i < 4; i++) { const s = mod(t * (1.1 + 1.3 * u) + i / 4, 1), a = sin(s * Math.PI) ** .7 * (.65 + .35 * blink) * into; for (const [c, z, d] of [['#ff2f1c', 1.12, 0], ['#ffd9c8', .72, 3]]) { E.globalAlpha = a; E.fillStyle = c; E.beginPath(); for (const [q, r] of CHEVRON) E.lineTo(x - 52 - s * 105 + d + q * z, v + r * z); E.fill(); } } E.restore();
    lamp(edge - 10, y, 110 + 130 * u, [2, .5, .35], .5 + .5 * blink); if (moving && Math.random() < .15 + u * .5) puff({ look: 'spark', x: edge - 6, y: y + (Math.random() - .5) * h * 2, vx: -120 - Math.random() * 260 * u, vy: (Math.random() - .5) * 60, life: .3, c: '#bfe9ff' });
  }
  // ── The walkway in front ── It goes a little faster than the buildings, and hides where they stand.
  let deck = null; const D = Z.deck, STEP = D.w * K, RIM = (C.deep - D.y) * K;
  function deckOf(P) { if (deck?.of === P && deck.R === R) return deck; const i = P.bare[D.n], w = round(STEP * R), h = ceil(RIM * R), pic = f => { const c = canvas(w, h), k = c.getContext('2d'), all = () => { k.setTransform(1, 0, 0, 1, 0, 0); k.imageSmoothingQuality = 'high'; k.drawImage(i, 0, 0, w, w * i.height / i.width); }; all(); f?.(k, c, all); return c; }; const a = pic(); return deck = { of: P, R, w: w / R, h: h / R, a, n: pic((k, c) => flat(k, c, '#8080ff')), e: pic((k, c, all) => { glow(k, c, all); k.globalCompositeOperation = 'destination-in'; k.drawImage(a, 0, 0); }) }; }
  return {
    // The stage is left.
    rest() { empty(slabs); empty(small); for (const q of [body, deck]) free([q?.a, q?.n, q?.e]); body = deck = from = of = null; },
    // A train that comes in shakes the screen a little.
    event(e) { return e.type === 'train' ? 5 : 0; }, grip() {}, bales() {},
    back(g, P, time) {
      const { X0, W } = window_(), L = g.world.lane, z = scale(); if (from !== P || R !== z || of !== L) { for (const j of [...slabs.keys()]) drop(j); if (from !== P || R !== z) { empty(small); } of = L; from = P; R = z; } cam = X0 - L0; wide = W;
      enter(A); for (const q of L.zones) if (q.to > cam - 14 && q.from < cam + wide + 14) city(P, q, time); for (const q of L.zones.slice(1)) if (abs(q.from - cam - wide / 2) < wide / 2 + 130) shaft(P, q.from, time); A.restore();
    },
    walls(g, P, time, moving, veil) {
      const L = g.world.lane, a = floor((cam - 14) / WIDE), b = floor((cam + wide + 14) / WIDE); for (const j of [...slabs.keys()]) if (j < a - 1 || j > b + 1) drop(j); for (const [k] of LAYERS) enter(k); let made = 0;
      for (const row of L.rows) { if (row.j < a || row.j > b) continue; let q = slabs.get(row.j); if (!q) slabs.set(row.j, q = slab(P, row)), made++; for (const [k, l] of LAYERS) k.drawImage(q[l], near(row.x), 0, q.w, q.h); } if (!made) { const next = L.rows.find(o => o.j === b + 1); if (next && !slabs.has(b + 1)) slabs.set(b + 1, slab(P, next)); }
      for (const o of L.items) if (o.x + o.w > cam - 20 && o.x < cam + wide + 20) signals(o, time); trains(g, P, time, moving); for (const [k] of LAYERS) k.restore(); veil?.();
    },
    fore(g, P, time) {
      const q = deckOf(P), y = HIGH - RIM, off = cam * D.pace; for (const [k, l] of LAYERS) { enter(k); for (let x = near(cam - mod(off, q.w)) - q.w; x < cam + wide + 14; x += q.w) k.drawImage(q[l], x, near(y), q.w + .5 / R, q.h); k.fillStyle = { a: '#0a1c30', n: '#8080ff', e: '#000' }[l]; k.fillRect(cam - 14, HIGH - .5, wide + 28, 30); if (l === 'e') for (let x = cam - mod(off, q.w) - q.w; x < cam + wide + 14; x += q.w) for (const [j, u] of LAMPS.entries()) shine(E, x + q.w * u, y + 125 / 1162 * STEP * .303, STEP * .032, time + j * .327, .59, true); k.restore(); }
    },
  };
}
