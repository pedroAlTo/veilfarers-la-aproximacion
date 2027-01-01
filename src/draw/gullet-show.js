// The stage of the flesh on the screen, as in the viewer of its author (garganta.js): his three backdrops, one melting into the next, the threads and the blood behind, his pieces in the order in which he put them, what sways and what beats, his eyes, that follow the ship and blink, and the heart with what holds it.
// The pieces and where each one is come from rules/gullet.js. Each one is painted once at its size and in its place in the pixels of this screen, and then only copied.
import { FLESH as F, GULLET as G, LANE, HEART, SCRAPS } from '../data/index.js';
import { swing, grown, pulse, tall } from '../rules/gullet.js';
import { LANE_X, TILE, MID } from '../rules/world.js';
import { ground } from '../rules/lane-map.js';
import { canvas, GLOWS } from './pictures.js';
import { empty, free } from './shelf.js';
const L0 = LANE_X * TILE, TOP = (MID - LANE.half) * TILE, HIGH = LANE.half * TILE * 2, U = F.hall, RAD = Math.PI / 180, TAU = 6.2832, { sin, cos, hypot, atan2, sqrt, min, max, abs, floor } = Math, sat = v => max(0, min(1, v)), ease = u => { u = sat(u); return u * u * (3 - 2 * u); }, mod = (v, n) => (v % n + n) % n;
// The backdrops: where in the way the second and the third come in, and how long it takes, in parts of the way. Over them, what makes the pieces stand out, down to the dark of the floor.
const COMES = [[-1, .01], [.207, .16], [.575, .155]], SHADE = [[0, 'rgba(12,1,21,.58)'], [.46, 'rgba(25,1,21,.36)'], [.895, 'rgba(19,1,14,.32)'], [.94, '#2b0310'], [1, '#13050a']];
// The eyes: how large the iris is, how far it turns, how much of the eye its lids leave open, and how much less the narrow one can look over its lid.
const LOOK = { abierto: [.616, .665, .8], oblicuo: [.493, .508, .4], oseo: [.493, .508, .44], rasgado: [.395, .508, .17] }, SOCKETS = [.45, 3.8, 1.74];
// What passes in front of all, in the shade, as in the other stages (strip.js, FORE), as large as the pictures allow. `show`: how much of it is seen over the lower edge.
const FORE = { every: 640, pace: 1.5, show: [34, 96], tone: '#33070f', shade: .76, veil: 0, low: 130, of: ['cresta', 'costillas', 'pliegue', 'espina', 'sacro', 'laguna', 'haz'] };
// What falls from the ceiling, in pieces too small to be drawn, and what is left where it falls.
const CHIPS = { bone: ['#e8cfa8', '#c59a70', '#8f6a4c'], flesh: ['#a01c2c', '#6a0f1e', '#c9404a'] }, any = v => (Math.random() - .5) * v;
export function createGullet({ A, Nn, E, lamp, puff, window: window_, scale }) {
  const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']]; let of = null, R = 0, cam = 0, wide = 0, made = new Map(), from = null;
  const enter = k => { const { X0, Y0 } = window_(); k.save(); k.translate(L0 - X0, TOP - Y0); k.imageSmoothingQuality = 'high'; };
  // ── A piece, painted once ── `a` as it is; `n`, flat, for it has its light already; `e`, what is brightest in it. What never moves is painted already turned.
  function paint(P, n, w, tilt) {
    const key = `${n}:${Math.round(w * R)}:${tilt.toFixed(3)}`; let q = made.get(key); if (q) return q; const p = G.pieces[n], h = w * p.h / p.w, x = -p.at[0] * w, y = -p.at[1] * h, c = cos(tilt), s = sin(tilt), pts = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map(([u, v]) => [u * c - v * s, u * s + v * c]), x0 = floor(min(...pts.map(q => q[0])) * R) / R, y0 = floor(min(...pts.map(q => q[1])) * R) / R, W = Math.ceil((max(...pts.map(q => q[0])) - x0) * R) + 1, H = Math.ceil((max(...pts.map(q => q[1])) - y0) * R) + 1;
    const pic = (z, f) => { const o = canvas(W * z, H * z), k = o.getContext('2d'), put = () => { k.save(); k.imageSmoothingQuality = 'high'; k.scale(z * R, z * R); k.translate(-x0, -y0); k.rotate(tilt); k.drawImage(P.bare[n], x, y, w, h); k.restore(); }; put(); f?.(k, o, put); return o; };
    q = { x: x0, y: y0, w: W / R, h: H / R, a: pic(1), n: pic(.5, (k, o) => { k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, o.width, o.height); }), e: pic(.5, (k, o, put) => { k.globalCompositeOperation = 'multiply'; for (let i = 0; i < 3; i++) put(); k.fillStyle = GLOWS['03']; k.fillRect(0, 0, o.width, o.height); k.globalCompositeOperation = 'destination-in'; put(); }) }; made.set(key, q); return q;
  }
  // The sheet of what falls, flat and dark: it has its light already, and nothing in it shines.
  let sheets = null; const tinted = (i, l) => { if (sheets?.of !== i) { const flat = tone => { const c = canvas(i.width, i.height), k = c.getContext('2d'); k.drawImage(i, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = tone; k.fillRect(0, 0, c.width, c.height); return c; }; sheets = { of: i, n: flat('#8080ff'), e: flat('#000000') }; } return sheets[l]; };
  const near = v => Math.round(v * R) / R, still = o => !o.way, reach = o => o.reach ??= (o.tilt || o.way === 'sway' ? hypot(o.w / 2, tall(o)) : o.w / 2) + 4;
  // Where a point of a piece is: `m`, how it is now.
  const spot = (o, m, u, v) => { const p = G.pieces[o.n], w = o.w * m.k, h = w * p.h / p.w, x = (u - p.at[0]) * w, y = (v - p.at[1]) * h; return [o.x + cos(m.a) * x - sin(m.a) * y, o.y + sin(m.a) * x + cos(m.a) * y]; };
  function put(P, o, m) {
    const q = paint(P, o.n, o.w, still(o) ? o.tilt : 0); for (const [k, l] of LAYERS) { if (still(o)) { k.drawImage(q[l], near(o.x + q.x), near(o.y + q.y), q.w, q.h); continue; } k.save(); k.translate(o.x, o.y); k.rotate(m.a); k.scale(m.k, m.k); k.drawImage(q[l], q.x, q.y, q.w, q.h); k.restore(); }
  }
  // ── The eyes ── The iris goes over the ball as over a real one, flatter towards its edge; its pupil opens when the ship is far.
  let shut = 0; const disc = (k, x, y, r, tone) => { k.fillStyle = tone; k.beginPath(); k.arc(x, y, r, 0, TAU); k.fill(); };
  function eye(c, P, e, x, y, turn, ship, t) {
    const S = G.skins[e.skin], r = e.d / 2, roll = e.roll + turn, rot = S.turn * RAD, [k, far, dh] = LOOK[e.skin], dx = (ship[0] - x) / U, dy = (ship[1] - y) / U, dist = hypot(dx, dy), way = atan2(dy, dx), sn = far * dist / hypot(275, dist); let off = sn * sqrt(1 - k * k); if (e.skin === 'rasgado') off /= 1 + 2.55 * abs(sin(way - roll - rot));
    const a = way - roll, wideOpen = sat((dist - 150) / 1000), tick = mod(t + e.phase, 5.83 + e.phase * .3), blink = max(ease((tick - .015) / .102) * (1 - ease((tick - .15) / .19)), shut); c.save(); c.translate(x, y); c.rotate(roll); c.scale(r, r); c.save(); c.beginPath(); if (e.socket) c.arc(0, 0, 1.055, 0, TAU); else for (const [u, v] of S.opening) c.lineTo(u * 1.022, v * 1.022); c.closePath(); c.clip();
    c.fillStyle = '#28060e'; c.fillRect(-2, -2, 4, 4); c.save(); c.rotate(-roll); c.drawImage(P.bare.ojo, -1.16, -1.16, 2.32, 2.32); c.restore(); c.save(); c.rotate(a); c.translate(off, 0); c.scale(sqrt(1 - sn * sn), 1); c.rotate(-a - roll); c.drawImage(P.bare['ojo-iris'], -k, -k, 2 * k, 2 * k); disc(c, 0, 0, k * (.416 + .084 * (1 - wideOpen) + .02 * sin(t * 2.8 + e.phase)), '#100307'); c.restore();
    const dark = c.createRadialGradient(-.08, -.08, .22, 0, 0, 1.08); dark.addColorStop(0, 'rgba(63,0,11,.05)'); dark.addColorStop(.55, 'rgba(61,1,7,.14)'); dark.addColorStop(1, 'rgba(33,0,7,.92)'); c.fillStyle = dark; c.fillRect(-1.3, -1.3, 2.6, 2.6);
    c.save(); c.rotate(rot); const lid = c.createLinearGradient(0, -dh * .96, 0, dh); lid.addColorStop(0, 'rgba(33,0,9,.83)'); lid.addColorStop(.25, 'rgba(123,1,12,.06)'); lid.addColorStop(.72, 'rgba(163,20,20,.02)'); lid.addColorStop(1, 'rgba(45,0,6,.68)'); c.fillStyle = lid; c.fillRect(-1.5, -1.5, 3, 3); c.restore();
    c.save(); c.rotate(-roll); const hy = -min(.31, dh * .52); c.fillStyle = 'rgba(255,244,227,.8)'; c.beginPath(); c.ellipse(-.306, hy, .13, .048, -.6, 0, TAU); c.fill(); disc(c, -.172, hy + .038, .044, 'rgba(255,254,247,.93)'); disc(c, .42, .18, .022, 'rgba(255,220,199,.8)'); c.restore();
    if (blink > 0) {
      c.save(); c.rotate(rot); for (const i of [-1, 1]) { const at = -(1.4 * dh + .39) * (1 - blink) + .02 + i * .08, flesh = P.bare.pliegue; c.save(); c.scale(1, -i); c.beginPath(); c.moveTo(-1.36, -1.5); c.lineTo(-1.36, .1); c.quadraticCurveTo(0, 2 * at, 1.36, .1); c.lineTo(1.36, -1.5); c.closePath(); c.clip(); c.fillStyle = '#380510'; c.fillRect(-2, -2, 4, 4); c.drawImage(flesh, -3.18 + i * .12, at - 2.61, 8.32, 8.32 * flesh.height / flesh.width); const s = c.createLinearGradient(0, at - .97, 0, at + .02); s.addColorStop(0, 'rgba(38,1,7,.4)'); s.addColorStop(.71, 'rgba(78,2,12,.14)'); s.addColorStop(1, 'rgba(27,0,7,.85)'); c.fillStyle = s; c.fillRect(-2, -2, 4, 4); c.restore(); }
      if (blink > .98) { c.strokeStyle = 'rgba(31,0,5,.95)'; c.lineWidth = .041; c.beginPath(); c.moveTo(-1.36, 0); c.quadraticCurveTo(0, -.16, 1.36, 0); c.stroke(); } c.restore();
    }
    c.restore(); if (!e.socket) c.drawImage(P.bare['parpado-' + e.skin], -S.at[0] * S.w / S.r, -S.at[1] * S.h / S.r, S.w / S.r, S.h / S.r); c.restore();
  }
  // One that is on a piece never goes out of it: what falls out of its outline is cut. Its light is its own: the one of the flesh under it goes.
  let patch = null; function mounted(P, o, m, e, ship, t) {
    const [x, y] = spot(o, m, e.u, e.v), side = e.d * 3.1, px = min(512, Math.ceil(side * R)), z = px / side; if (!patch) patch = canvas(512, 512); const c = patch.getContext('2d'), q = paint(P, o.n, o.w, 0); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, 512, 512); c.imageSmoothingQuality = 'high'; c.scale(z, z); c.translate(side / 2 - x, side / 2 - y); eye(c, P, e, x, y, m.a, ship, t);
    c.globalCompositeOperation = 'destination-in'; c.translate(o.x, o.y); c.rotate(m.a); c.scale(m.k, m.k); c.drawImage(q.a, q.x, q.y, q.w, q.h); A.drawImage(patch, 0, 0, px, px, x - side / 2, y - side / 2, side, side); E.save(); E.globalCompositeOperation = 'destination-out'; E.drawImage(patch, 0, 0, px, px, x - side / 2, y - side / 2, side, side); E.restore(); lamp(x + L0, y + TOP, e.d * 2.4, [.9, .7, .6], .45);
  }
  function sockets(P, o, m, ship, t) { const p = G.pieces[o.n]; for (const [j, [x, y, r]] of p.orbits.entries()) { const [u, v] = spot(o, m, x / p.w, y / p.h), e = { skin: 'abierto', socket: true, d: 2.08 * r * o.w * m.k / p.w, roll: 0, phase: SOCKETS[j] }; eye(A, P, e, u, v, m.a, ship, t); disc(Nn, u, v, e.d * .52, '#8080ff'); disc(E, u, v, e.d * .52, '#000'); } }
  // ── What is behind ──
  const glow = (() => { const c = canvas(32, 32), k = c.getContext('2d'), g = k.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, 'rgba(255,66,34,.5)'); g.addColorStop(1, 'rgba(63,5,16,0)'); k.fillStyle = g; k.fillRect(0, 0, 32, 32); return c; })();
  // It goes with the ship, so when the screen shakes it has to be told, or it would stay still behind all the rest.
  function panorama(P, L, time) {
    const u = cam / max(1, LANE.length * TILE - wide), all = COMES.map(([a, w]) => ease((u - a) / w)); A.fillStyle = '#230714'; A.fillRect(cam - 20, -20, wide + 40, HIGH + 40);
    for (let j = 0; j < 3; j++) { if (all[j] < .002 || all[j + 1] === 1) continue; const i = P.bare[G.far[L.theme.far?.[j] ?? j]], h = max(HIGH + 24, (wide + 40) * i.height / i.width), w = h * i.width / i.height; A.globalAlpha = all[j]; A.drawImage(i, cam - 12 - (w - wide - 24) * sat((u - .3 * j) * 2.6), (HIGH - h) / 2, w, h); } A.globalAlpha = 1;
    const g = A.createLinearGradient(0, 0, 0, HIGH); for (const [v, c] of SHADE) g.addColorStop(v, c); A.fillStyle = g; A.fillRect(cam - 20, -20, wide + 40, HIGH + 40);
    // The red haze, the pollen and the small drops.
    A.fillStyle = '#ffb893'; const loop = wide + 40; for (let i = 0; i < 137; i++) { const l = i % 6, x = cam + mod(i * 164.83 * U + 19 * cos(i * 2.5 + time * .34) - cam * (.11 + .095 * l), loop) - 20, y = mod(i * 179.34 * U - time * (4 + l * 1.8) * U + 9 * cos(time * .62 + i * 7), HIGH), z = .5 + .5 * sin(i * 1.17 + time * .95); A.globalAlpha = .085 + z * .43; A.beginPath(); A.arc(x, y, (.81 + .21 * l) * U, 0, TAU); A.fill(); if (l === 5 && z > .77) { A.globalAlpha = 1; A.drawImage(glow, x - 4.6, y - 4.6, 9.2, 9.2); } } A.globalAlpha = 1;
  }
  // The threads that hold what floats, and the blood that drips from what hangs.
  function threads(list, t) {
    for (const o of list) {
      if (o.s === 2) { const k = o.w / G.pieces[o.n].w; A.save(); A.translate(o.x, o.y); A.scale(k, k); A.strokeStyle = 'rgba(54,4,23,.5)'; for (let i = 0; i < 8; i++) { A.lineWidth = (i % 3 + 1) * 1.8; A.beginPath(); A.moveTo(-168 + i * 48, 0); A.bezierCurveTo(190 - i * 60, -95, 350 - i * 89, -220, 350 - i * 104, -HIGH / 2 / k - 20); A.stroke(); } A.restore(); }
      if (o.way !== 'sway') continue; const [x, y] = spot(o, { a: swing(o, t), k: 1 }, o.n === 'intestino' ? .43 : .5, .963), u = mod(t * .396 + o.phase * .35, 1), v = y + u * u * 764 * U; if (v >= HIGH) continue; A.save(); A.translate(x, v); A.scale(U, U * (1.2 + u * .88)); disc(A, 0, 0, 2.7, 'rgba(159,12,24,.8)'); disc(A, -.95, -.91, .73, '#ffd3b8'); A.restore();
    }
  }
  // What holds the heart: from the walls of its hall to the heart, that pulls from them.
  function vessels(P, heart, x0, t) { const m = { a: 0, k: beating(heart, t) }; A.save(); A.globalAlpha = .67; for (const l of G.arena.links) { const x = x0 + l.from[0] * U, y = l.from[1] * U, [u, v] = spot(heart, m, ...l.to), i = P.bare[l.n], d = hypot(u - x, v - y), w = d * i.width / i.height; A.save(); A.translate(x, y); A.rotate(atan2(v - y, u - x) - Math.PI / 2); A.drawImage(i, -w / 2, 0, w, d); A.restore(); } A.restore(); }
  // When the screen shakes hard, what is beyond the way would be seen over its ceiling and under its floor: there, their own edge is repeated, as in a mirror.
  const hem = () => { const { Y0, W, H } = window_(), up = TOP - Y0, down = Y0 + H - TOP - HIGH; for (const [s, at, from] of [[up, 0, up], [down, H - down, H - down * 2]]) if (s > 0 && s < 24) for (const [k] of LAYERS) { k.save(); k.translate(0, at * 2 + s); k.scale(1, -1); k.drawImage(k.canvas, 0, from * R, W * R, s * R, 0, at, W, s); k.restore(); } };
  // The heart goes at the pace of its keeper, and at its own when it is left alone (rules/lane-heart.js). As it dies all the eyes close and the light goes: `shut`, from 0 to 1.
  let keeper = null, own = null; const beating = (o, t) => grown(o, o.heart && ((own || keeper)?.clock) || t);
  const seen = {}, shades = new Map();
  return {
    // The stage is left.
    rest() { empty(made); empty(shades); free([sheets?.n, sheets?.e]); sheets = from = of = null; },
    event(e) {
      if (e.type === 'throb') return HEART.shake[0] + (HEART.shake[1] - HEART.shake[0]) * e.k; if (e.type !== 'scrapfall') return 0; const tones = CHIPS[e.kind], n = e.big ? 16 : 3;
      for (let i = 0; i < n; i++) puff({ look: 'chip', x: e.x + any(e.r * 1.6), y: e.y + any(e.r), vx: any(e.big ? 200 : 90), vy: -30 - Math.random() * (e.big ? 130 : 60), g: 330, life: .5 + Math.random() * .5, r: 1 + Math.random() * (e.big ? 2.8 : 1.3), c: tones[i % 3] });
      if (e.big) for (let i = 0; i < 12; i++) puff({ look: 'chip', x: e.x + any(e.r), y: e.y, vx: any(260), vy: -40 - Math.random() * 170, g: 420, life: .4 + Math.random() * .4, r: .8 + Math.random() * 1.4, c: '#8c0f1c' }); return e.big ? 3 : 0;
    }, grip() {}, bales() {},
    // The bones and the lumps that come loose: behind the ceiling while they come out of it, and then in front of all.
    scraps(g, P, moving, out) {
      const i = P.bare.escombros, list = g.lane.scraps; if (!i || !list?.length) return; for (const [k] of LAYERS) enter(k);
      for (const o of list) {
        const x = o.x - L0, y = o.y - TOP; if (abs(x - cam - wide / 2) > wide / 2 + 40) continue; const top = ground(g.world, o.x, -1), clear = o.y - o.r > top - 2 || o.v < 0; if (clear !== out) continue; const [sx, sy, w, h] = SCRAPS[o.kind][o.n], z = o.r * 2.3 / max(w, h), wait = o.wait > 0 && o.big;
        if (wait && moving && Math.random() < .5) puff({ look: 'chip', x: o.x + any(o.r * 1.8), y: top + 3, vx: any(26), vy: 40 + Math.random() * 90, g: 260, life: .7, r: .8 + Math.random() * 1.6, c: CHIPS[o.kind][floor(Math.random() * 3)] });
        for (const [k, l] of LAYERS) { k.save(); k.translate(x + (wait ? any(3) : 0), y); k.rotate(o.a); k.scale(o.flip ? -z : z, z); k.imageSmoothingQuality = 'high'; k.drawImage(l === 'a' ? i : tinted(i, l), sx, sy, w, h, -w / 2, -h / 2, w, h); k.restore(); } if (o.big) lamp(o.x, o.y, 74, [1.1, .7, .6], .5);
      }
      for (const [k] of LAYERS) k.restore();
    },
    back(g, P, time) {
      const { X0, W } = window_(), L = g.world.lane, z = scale(); if (from !== P || R !== z) { empty(made); empty(shades); from = P; R = z; } if (of !== L) { of = L; for (const k in seen) delete seen[k]; } cam = X0 - L0; wide = W; keeper = L.heart ? g.lane.boss : null; own = L.heart ? g.lane.heart : null; shut = 1 - (L.life ?? 1); const t = L.t || 0;
      enter(A); A.save(); A.translate(-max(-11, min(11, window_().jolt || 0)), 0); panorama(P, L, time); A.restore(); const list = L.items.filter(o => abs(o.x - cam - wide / 2) < wide / 2 + reach(o) + 60); threads(list, t); const heart = L.heart && !own?.gone && list.find(o => o.heart); if (heart) vessels(P, heart, L.heart.x, t); A.restore();
    },
    walls(g, P, time, moving, veil) {
      const L = g.world.lane, t = L.t || 0, ship = [g.player.x - L0, g.player.y - TOP]; for (const [k] of LAYERS) enter(k); let ahead = 0;
      for (const o of L.items) { if (o.heart && own?.gone) continue; const d = abs(o.x - cam - wide / 2) - wide / 2 - reach(o); if (d > 0) { if (!ahead && d < 420 && o.x > cam) { const n = made.size; paint(P, o.n, o.w, still(o) ? o.tilt : 0); ahead += made.size - n; } continue; } const m = { a: swing(o, t), k: beating(o, t) }; if (o.n === 'triada') sockets(P, o, m, ship, time); put(P, o, m); for (const e of o.eyes) mounted(P, o, m, e, ship, time); }
      const heart = keeper && !own?.gone && L.items.find(o => o.heart); if (heart) { const c = (own || keeper).clock || t; if (own?.flash > 0) { const q = paint(P, heart.n, heart.w, 0), k = grown(heart, c); E.save(); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .34; E.translate(heart.x, heart.y); E.scale(k, k); E.drawImage(q.a, q.x, q.y, q.w, q.h); E.restore(); } lamp(heart.x + L0, HIGH - tall(heart) * .55 + TOP, 210, own?.flash > 0 ? [2.2, .9, .7] : [1.5, .5, .4], (.35 + .6 * min(1, pulse(c + heart.phase))) * (1 - shut)); }
      if (shut > 0) for (const [k, tone, most] of [[A, '#0b0209', .42], [E, '#000', .7]]) { k.save(); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = most * shut; k.fillStyle = tone; k.fillRect(cam - 20, -20, wide + 40, HIGH + 40); k.restore(); }
      for (const [k] of LAYERS) k.restore(); hem(); veil?.();
    },
    fore(g, P) {
      const L = g.world.lane, far = cam * FORE.pace, stop = (LANE.stop * TILE - g.view.w * 2) * FORE.pace, under = L.top + L.high * 5 - FORE.low, risks = [g.player, ...g.foes, ...[...g.world.mounts, ...g.world.claws].filter(o => o.side > 0)].filter(o => o.y > under).map(o => o.x - L0);
      for (let j = floor((far - 700) / FORE.every); j * FORE.every < far + wide; j++) {
        const at = j * FORE.every + 300 * mod(sin(j * 12.9898 + L.seed) * 43758.5453, 1); if (j < 1 || at > stop) continue; const n = FORE.of[mod(j * 3 + L.seed, FORE.of.length)], p = G.pieces[n], w = p.w * F.most, h = p.h * F.most, x = cam + at - far; if (x > cam + wide || x + w < cam) continue; let i = shades.get(n); if (!i) { const flat = (tone, a) => { const c = canvas(w * R, h * R), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.drawImage(P.bare[n], 0, 0, c.width, c.height); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = a; k.fillStyle = tone; k.fillRect(0, 0, c.width, c.height); return c; }; shades.set(n, i = { a: flat(FORE.tone, FORE.shade), n: flat('#8080ff', 1) }); }
        const y = HIGH - FORE.show[0] - (FORE.show[1] - FORE.show[0]) * mod(j * .618, 1), gap = min(999, ...risks.map(q => abs(q - x - w / 2) - w / 2)), goal = FORE.veil + (1 - FORE.veil) * sat((gap - 10) / 70), u = seen[j] = (seen[j] ?? goal) + (goal - (seen[j] ?? goal)) * .09; for (const [k, way, c] of [[A, 'source-over', i.a], [Nn, 'source-over', i.n], [E, 'destination-out', i.a]]) { enter(k); k.globalAlpha = u; k.globalCompositeOperation = way; k.drawImage(c, x, y, w, h); k.restore(); }
      }
    },
  };
}
