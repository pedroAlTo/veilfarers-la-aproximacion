// The stage of the crystal desert on the screen, as in the viewer of its author (Mar de Vidrio): his two skies, that turn from the day to the night, his colossi behind the haze, the far dunes; then his crystals, with their light, on his sand, and a shore in front of all.
// What is behind has the size of his viewer and is laid out with its own numbers, so all of it is counted in its pixels; the sand and the crystals, that are what the ship meets, are at 60 % (rules/glass.js).
import { GLASS as G, GLASS_MAP as M, LANE } from '../data/index.js';
import { LANE_X, TILE, MID } from '../rules/world.js';
import { canvas, GLOWS } from './pictures.js';
import { empty, free } from './shelf.js';
const L0 = LANE_X * TILE, TOP = (MID - LANE.half) * TILE, HIGH = LANE.half * TILE * 2, S = G.view, K = G.k, DEEP = G.deep, STEP = G.step, END = STEP * (M.route.length - 1), WIDE = STEP * K, { sin, cos, min, max, floor, ceil, round, abs, random, atan2, hypot } = Math, mod = (v, n) => (v % n + n) % n, sat = v => max(0, min(1, v)), smooth = v => sat(v) ** 2 * (3 - 2 * sat(v));
// How much slower than the ground each plane goes, and how clear it is.
const PACE = { far: .23, middle: .54, cresta: .72, orilla: 1.21 }, CLEAR = { far: .64, middle: .91 };
// The colossi never pass the size of their own picture on the largest screen.
const LARGEST = 1080 / HIGH, size = (n, h) => min(h * S, M.pieces[n].h / LARGEST) / S;
// The air between the planes: from where to where, and its two colours. By night, others over them.
const AIR = {
  far: () => [[341, 980, '#ffc39700', '#ed906278']],
  middle: n => [[62, 943, '#481e3a00', '#78333841'], [535, 940, '#ffd67800', '#ffc281ab'], [-20, 980, '#30153934', '#30153934', n], [435, 960, '#66347000', '#6e2d5185', n]],
  cresta: n => [[694, 960, '#ffc09c00', `rgba(${round(229 - 146 * n)},${round(142 - 120 * n)},${round(74 - 20 * n)},${.33 - .02 * n})`], [730, 980, '#43183c00', '#371632b2', n]],
};
export function createGlass({ A, Nn, E, energy, lamp, puff, X, Y, window: window_, scale }) {
  const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']]; let R = 0, from = null, of = null, cam = 0, wide = 0, night = 0, sand = null, shore = null; const small = new Map(), gems = new Map(), airs = {};
  const enter = k => { const { X0, Y0 } = window_(); k.save(); k.translate(L0 - X0, TOP - Y0); k.imageSmoothingQuality = 'high'; }, near = v => round(v * R) / R, drop = c => { for (const q of [c].flat()) if (q) q.width = q.height = 0; };
  const bulbs = {}, bulb = c => bulbs[c] ||= (() => { const q = canvas(128, 128), k = q.getContext('2d'), z = k.createRadialGradient(64, 64, 0, 64, 64, 64); z.addColorStop(0, c); z.addColorStop(.26, c + '77'); z.addColorStop(1, c + '00'); k.fillStyle = z; k.fillRect(0, 0, 128, 128); return q; })();
  const shine = (k, x, y, r, c, a = 1, flat = 1) => { if (a < .004) return; k.globalCompositeOperation = 'lighter'; k.globalAlpha = min(1, a); k.drawImage(bulb(c), x - r, y - r * flat, r * 2, r * 2 * flat); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; };
  // ── What is behind ── In the pixels of the viewer, from the left edge of the screen.
  const lesser = (P, n, w) => { const id = n + round(w * S * R); let c = small.get(id); if (!c) { const i = P.bare[n]; c = canvas(w * S * R, w * S * R * i.height / i.width); const k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(i, 0, 0, c.width, c.height); small.set(id, c); } return c; };
  // The air of a plane, painted once for each moment of the day as a strip that is stretched from side to side.
  function air(id, W) { const key = round(night * 48), n = key / 48; let q = airs[id]; if (q?.key !== key) { q ||= airs[id] = { c: canvas(4, 250) }; q.key = key; const k = q.c.getContext('2d'); k.setTransform(1, 0, 0, 1, 0, 0); k.clearRect(0, 0, 4, 250); k.scale(1, .25); k.translate(0, 20); for (const [a, b, c, d, u = 1] of AIR[id](n)) { const g = k.createLinearGradient(0, a, 0, b); g.addColorStop(0, c); g.addColorStop(1, d); k.globalAlpha = u; k.fillStyle = g; k.fillRect(0, a, 4, 980 - a); } } A.drawImage(q.c, 0, 1, 4, 248, -20, -16, W + 40, 992); }
  function sky(P, u, back, W) {
    const i = P.bare.mar, z = max(1.03, (W + 60) * i.height / i.width / DEEP), h = DEEP * z, w = h * i.width / i.height, more = w - W - 24, put = (n, v) => A.drawImage(P.bare[n], -12 - more * sat(v), (DEEP - h) / 2, w, h);
    if (night < 1) put('mar', back ? u * .8 : u * 2.15); if (night > 0) { A.globalAlpha = night; put('noche', back ? u * .5 : max(0, (u - .32) * .37)); A.globalAlpha = 1; }
  }
  // His colossi, his rocks and his trees, each stretch after the other; in the way back, the other way round.
  function crowd(P, C, plane, back, W) {
    const v = PACE[plane], n = M.route.length; A.globalAlpha = CLEAR[plane]; for (let i = -1; i <= n; i++) { const x0 = (STEP * i - C) * v; if (x0 > W + 900 || x0 < -STEP - 900) continue; for (const o of M.sections[M.route[mod(back ? n - 1 - i : i, n)]][plane]) { const h = size(o.n, o.h), w = h * M.pieces[o.n].w / M.pieces[o.n].h, x = x0 + o.x; if (x < -w / 2 || x - w / 2 > W) continue; A.drawImage(lesser(P, o.n, w), x - w / 2, o.base - h, w, h); } } A.globalAlpha = 1;
  }
  function band(P, n, shift, W) { const { w, h, y } = M.bands[n], c = lesser(P, n, w); for (let x = -mod(round(shift), w); x < W + 20; x += w) A.drawImage(c, x, y, w + .6, h); }
  // The heat over the dunes, and the dust that the wind carries.
  function haze(C, t, W) {
    for (let n = 0; n < 34; n++) shine(A, mod(n * 597 - C * .83 + t * (21 + n % 18), W + 500) - 250, 708 + 101 * sin(n * 6.92 + t * .19) + n % 5 * 21, 145 + 104 * sin(n * 9.15), '#ffb56f', .09 + .046 * sin(n * 1.65 + t * .31), .125);
    for (let j = 1; j <= 68; j++) { A.fillStyle = j % 3 ? '#ffe9b563' : '#fff4c18b'; A.fillRect(mod(j * 975.8 - C * .79 + t * (10 + j % 17), W + 60) - 30, 300 + mod(176 * j, 612) + 13 * sin(t * .61 + j * .7), 1 + j % 3, 1 + j % 2); }
  }
  // ── The ground ── `a`: as it is; `n`: flat, because it has its light already; `e`: what is brightest in it.
  function three(w, h, paint, glows = true) { const pic = (z, f) => { const c = canvas(w * R * z, h * R * z), k = c.getContext('2d'), all = () => { k.setTransform(R * z, 0, 0, R * z, 0, 0); k.imageSmoothingQuality = 'high'; paint(k); }; all(); k.setTransform(1, 0, 0, 1, 0, 0); f?.(k, c, all); return c; }, a = pic(1); return { w: a.width / R, h: a.height / R, a, n: pic(.5, (k, c) => { k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, c.width, c.height); }), e: pic(.5, (k, c, all) => { k.globalCompositeOperation = 'multiply'; for (let i = 0; i < 3; i++) all(); k.setTransform(1, 0, 0, 1, 0, 0); k.fillStyle = glows ? GLOWS['14'] : '#000'; k.fillRect(0, 0, c.width, c.height); k.globalCompositeOperation = 'destination-in'; k.drawImage(a, 0, 0, c.width, c.height); }) }; }
  // The sand of a stretch, as it is and as in a mirror, in the shade at its foot.
  const shade = (k, w, h, y, list) => { k.globalCompositeOperation = 'source-atop'; for (const [a, b, c, d] of list) { const g = k.createLinearGradient(0, (a - y) * K, 0, (b - y) * K); g.addColorStop(0, c); g.addColorStop(1, d); k.fillStyle = g; k.fillRect(0, 0, w, h); } k.globalCompositeOperation = 'source-over'; };
  const strip = (P, n, flip, list) => { const { w, h, y } = M.bands[n]; return three(w * K, h * K, k => { k.save(); if (flip) { k.translate(w * K, 0); k.scale(-1, 1); } k.drawImage(P.bare[n], 0, 0, w * K, h * K); k.restore(); shade(k, w * K, h * K, y, list); }, false); };
  const gem = (P, m, i) => { let q = gems.get(i); if (!q) { q = three(m.w, m.h, k => { if (m.flip) { k.translate(m.w, 0); k.scale(-1, 1); } k.drawImage(P.bare[m.n], 0, 0, m.w, m.h); }); q.tip = m.poly.reduce((a, b) => b[1] < a[1] ? b : a); gems.set(i, q); } return q; };
  const hear = (x, y, c, n, v) => { for (let i = 0; i < n; i++) { const a = random() * 6.3, q = v * (.3 + random()); puff({ look: 'spark', x, y, vx: cos(a) * q, vy: sin(a) * q, life: .22 + random() * .35, c: i % 3 ? c : '#ffffff' }); } };
  return {
    // The stage is left.
    rest() { empty(gems); empty(small); free([sand, shore]); sand = shore = from = of = null; },
    // A crystal that is hit throws sparks of its own colour. A torpedo makes a second burst against it, brighter than its own.
    event(e) {
      const c = G.tones[e.of], hue = G.hues[e.of]; if (e.type === 'glint') { hear(e.x, e.y, c, 7, 150); puff({ look: 'flash', c: hue, x: e.x, y: e.y, r: 15, life: .14, a: random() * 6 }); return 0; }
      for (const [r, life, late] of [[1.7, .42, .05], [1.05, .3, .12]]) puff({ look: 'flash', c: hue, x: e.x, y: e.y, r: e.r * r, life, delay: late, a: random() * 6 }); puff({ look: 'flash', c: 'cyan', x: e.x, y: e.y, r: e.r * 1.2, life: .2, delay: .05, a: 1 }); hear(e.x, e.y, c, 34, 340); return 5;
    }, grip() {}, bales() {},
    back(g, P, time) {
      const { X0, W } = window_(), L = g.world.lane, z = scale(), back = !!L.theme.back; if (from !== P || R !== z || of !== L) { empty(gems); if (from !== P || R !== z) { empty(small); for (const q of [sand, shore].flat()) if (q) drop([q.a, q.n, q.e]); sand = shore = null; } of = L; from = P; R = z; }
      cam = X0 - L0; wide = W; const u = sat(cam / (LANE.stop * TILE - W / 2)), C = u * END, w = W / S; night = smooth(((back ? 1 - u : u) - .391) / .275);
      enter(A); A.translate(cam, 0); A.scale(S, S); sky(P, u, back, w); crowd(P, C, 'far', back, w); air('far', w); crowd(P, C, 'middle', back, w); air('middle', w); band(P, 'cresta', C * PACE.cresta + 326, w); air('cresta', w); haze(C, time, w); A.restore();
    },
    walls(g, P, time, moving, veil) {
      const L = g.world.lane, t = g.lane.t; sand ||= [false, true].map(f => strip(P, 'suelo', f, [[796, 960, '#48183000', '#2910285f'], [848, 960, '#1f163100', '#140e228d']])); for (const [k] of LAYERS) enter(k);
      for (const [i, m] of L.mirrors.entries()) {
        const x = m.x - L0, y = m.y - TOP; if (x > cam + wide + 70 || x + m.w < cam - 70) { if (gems.has(i) && abs(x - cam) > wide * 2) { const q = gems.get(i); drop([q.a, q.n, q.e]); gems.delete(i); } continue; }
        const q = gem(P, m, i), [tx, ty] = [q.tip[0] - L0, q.tip[1] - TOP], pulse = sin(time * 1.5 + m.x / 45) ** 14 * (sin(time * 1.5 + m.x / 45) > 0 ? 1 : 0); shine(E, x + m.w / 2, y + m.h * .71, m.h * .67, m.tone, .2); for (const [k, l] of LAYERS) k.drawImage(q[l], near(x), near(y), q.w, q.h);
        shine(E, tx, ty, (19 + 23 * pulse) * .6, m.tone, .5 + pulse * .3); if (pulse > .16) { shine(E, tx, ty, 44, '#fffada', pulse * .9, .07); shine(E, tx, ty, 3, '#ffffdd', pulse, 6); } const [r, v, b] = [1, 3, 5].map(n => parseInt(m.tone.slice(n, n + 2), 16) / 150); lamp(x + L0 + m.w / 2, y + TOP + m.h * .6, 60 + m.h * .8, [r, v, b], .5 + .2 * pulse);
        const hit = 1 - (t - m.lit) / .27; if (hit > 0 && hit <= 1 && m.at) { const [hx, hy] = [m.at[0] - L0, m.at[1] - TOP]; E.save(); E.beginPath(); for (const [a, c] of m.poly) E.lineTo(a - L0, c - TOP); E.closePath(); E.clip(); shine(E, hx, hy, 105, m.tone, .92 * hit); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .6 * hit; E.strokeStyle = '#ffffff'; E.lineWidth = 1.6; E.beginPath(); E.moveTo(hx, hy); E.lineTo(tx, ty); E.stroke(); E.restore(); shine(E, hx, hy, 28, m.tone, .75 * hit); lamp(m.at[0], m.at[1], 150, [r, v, b], hit); }
      }
      const y = HIGH - (DEEP - M.bands.suelo.y) * K; for (let j = floor((cam - 14) / WIDE); j * WIDE < cam + wide + 14; j++) { const q = sand[mod(j, 2)]; for (const [k, l] of LAYERS) k.drawImage(q[l], near(j * WIDE), near(y), q.w + .5 / R, q.h); }
      for (const [k, l] of LAYERS) { k.fillStyle = { a: '#2c1430', n: '#8080ff', e: '#000' }[l]; k.fillRect(cam - 14, HIGH - .5, wide + 28, 30); k.restore(); } veil?.();
      // What a crystal has sent back flies on with a green trail.
      for (const list of [g.shots, g.bullets, g.fx]) for (const q of list) { if (!q.echo || q.gone || q.look === 'none') continue; const v = hypot(q.vx, q.vy) || 1; energy.comet('green', X(q.x), Y(q.y), q.vx / v, q.vy / v, .55 + min(1.6, (q.r || 4) / 14)); lamp(q.x, q.y, 60, [.5, 1.8, 1], .8); }
    },
    fore(g, P) { shore ||= strip(P, 'orilla', false, [[848, 960, '#1f163100', '#140e228d']]); const { y } = M.bands.orilla, at = HIGH - (DEEP - y) * K, off = cam * PACE.orilla + 99 * K; for (const [k, l] of LAYERS) { enter(k); for (let x = cam - mod(off, shore.w); x < cam + wide + 14; x += shore.w) k.drawImage(shore[l], near(x), near(at), shore.w + .5 / R, shore.h); k.restore(); } },
  };
}
