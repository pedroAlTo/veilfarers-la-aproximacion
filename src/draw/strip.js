// The hive and the scrapyard, put together as in the viewers of the author (data/strip.js, rules/strip.js): the backdrop, the floor and the ceiling in one drawing,
// painted in slabs for the detail of this screen, and what moves on them: the crusher and its belt, the magnets and the hooks. Everything in the pixels of those viewers, two for each unit.
// The pieces of the old set are what is far away among the docks, and what goes by in front of all, in the dark.
import { STRIP as S, CLAW as C, MAGNET as M, LANE } from '../data/index.js';
import { taper, whole } from '../rules/strip.js';
import { magnetAt, lowered, along, jaw } from '../rules/lane-claws.js';
import { LANE_X, TILE, MID, MAP_W } from '../rules/world.js';
import { canvas, GLOWS } from './pictures.js';
const L0 = LANE_X * TILE, TOP = (MID - LANE.half) * TILE, P0 = S.step, HIGH = S.high, BAND = S.band, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
// The light of each one: its pictures have their own already. `glow`: the rim of light round the walls of the hive. `front`: which old pieces go by in front, at the foot and at the top, and their shade.
const LOOKS = {
  '09': { fog: rgb('#140e1c'), amb: [.66, .66, .66], keyc: [.92, .90, .86], glow: '#ffb23fc9', front: { low: ['prop4', 'prop5', 'prop3', 'prop6'], high: ['prop4', 'prop5'], tone: '#0c0610d8' } },
  '12': { fog: rgb('#16303c'), amb: [.68, .69, .71], keyc: [.94, .92, .86], front: { low: ['prop5', 'prop3', 'prop6', 'prop4'], high: [], tone: '#04101cd8' }, wrecks: ['prop0', 'prop2', 'prop1'] },
};
export const stripLook = (look, art) => { const { fog, amb, keyc } = LOOKS[art]; return { ...look, fog, amb, keyc }; };
const SPECK = '#efb46769', FAR = { pace: .3, every: 1500, tone: '#0b2431c6' }, FRONT = { pace: 1.55, every: 1650, show: 124 };
// The mouth of the crusher, its two wheels and the belt, in the pixels of its picture (Scrap.json, anclajes.json).
const MOUTH = [[96, 228], [176, 150], [314, 150], [330, 168], [365, 168], [385, 150], [515, 150], [596, 227], [596, 258], [544, 317], [446, 317], [399, 367], [299, 367], [252, 317], [152, 317], [96, 263]], ROLLERS = [[615, 555, 32], [708, 528, 20], [1170, 347, 26]];
// The hook: where the pin of each piece is and its scale (gancho.js), in the size at which scripts/yards.py leaves them.
const PIN = Object.fromEntries(Object.entries({ soporte: [271, 19, .226, .5], cabezal: [210, 70, .255, .5], izquierda: [206, 93, .25, .5], derecha: [100, 93, .25, .5], eslabon: [155, 248, .131, .3], canto: [97, 560, .051, .2], frontal: [154, 165, .113, .3] }).map(([id, [x, y, k, cut]]) => [id, [x * cut, y * cut, k / cut]]));
export function createStrip({ A, Nn, E, lamp, puff, energy, window: window_, scale, on }) {
  const slabs = new Map(); let of = null, sharp = 0, cam = 0, wide = 0, art = '', D = null, rows = null, shaded = {};
  const enter = k => { const { X0, Y0 } = window_(); k.save(); k.translate(L0 - X0, TOP - Y0); k.scale(.5, .5); k.imageSmoothingQuality = 'high'; };
  // One of the old pieces, in the shade of its plane.
  const dim = (P, name, tone) => shaded[name + tone] ||= (() => { const i = P[name].a, c = canvas(i.width, i.height), k = c.getContext('2d'); k.drawImage(i, 0, 0); k.globalCompositeOperation = 'source-atop'; k.fillStyle = tone; k.fillRect(0, 0, c.width, c.height); return c; })();
  // ── The walls ──
  const drawn = (P, id, side) => P.bare[(side ? 'suelo' : 'techo') + id];
  function piece(k, P, o, side) {
    const id = o.ids[side], h = o.h[side], entire = whole(D, id, side), top = side ? HIGH - BAND : 0; k.save(); k.translate(o.u[side], top); k.beginPath(); const edge = y => entire && y < BAND - h + 365 ? 0 : taper(D, (side ? BAND - y : y) / BAND);
    for (let y = 0; y <= BAND; y += 3) k.lineTo(edge(y), y); k.lineTo(edge(BAND), BAND); for (let y = BAND; y >= 0; y -= 3) k.lineTo(D.wide - edge(y), y); k.closePath(); k.clip();
    if (o.rev[side]) { k.translate(D.wide, 0); k.scale(-1, 1); } const y = D.whole ? side ? BAND - h : h - D.tall - D.sunk[id] : side ? BAND - h + D.out : -D.out; k.drawImage(drawn(P, id, side), 0, y, D.wide, D.whole ? D.tall : h); k.restore();
  }
  // One stretch of the way, in three pictures. It is made in two turns, so that no image waits for all of it.
  const SLAB = 1024, MORE = 4, PAD = 10;
  function begin(P, n) {
    const a = n * SLAB - PAD, b = a + SLAB + MORE + PAD * 2, c = canvas((b - a) * sharp, HIGH * sharp), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; k.scale(sharp, sharp); k.translate(-a, 0);
    if (D.lip) for (const side of [0, 1]) for (let p = Math.floor(a / 648) * 648; p < b; p += 648) k.drawImage(P.bare.suelo1, 0, 662, 2172, 62, p, side ? HIGH - D.lip : 0, 648, D.lip);
    for (const side of [0, 1]) for (const last of [false, true]) for (const o of rows) if (whole(D, o.ids[side], side) === last && o.u[side] < b && o.u[side] + D.wide > a) piece(k, P, o, side);
    return { raw: c, x: n * SLAB };
  }
  function finish(q) {
    const w = (SLAB + MORE) * sharp, h = HIGH * sharp, make = (f, z = 1) => { const c = canvas(w * z, h * z), k = c.getContext('2d'); k.scale(z, z); f(k, () => k.drawImage(q.raw, -PAD * sharp, 0)); return c; }, glow = LOOKS[art].glow;
    q.a = make((k, put) => { if (glow) { k.shadowColor = glow; k.shadowBlur = 6 * sharp; } put(); }); q.n = make((k, put) => { put(); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#8080ff'; k.fillRect(0, 0, w, h); }, .5);
    q.e = make((k, put) => { put(); k.globalCompositeOperation = 'multiply'; for (let i = 0; i < 3; i++) put(); k.fillStyle = GLOWS[art]; k.fillRect(0, 0, w, h); k.globalCompositeOperation = 'destination-in'; put(); }, .5); q.raw.width = q.raw.height = 0; q.raw = null;
  }
  const drop = n => { const q = slabs.get(n); for (const c of [q.raw, q.a, q.n, q.e]) if (c) c.width = c.height = 0; slabs.delete(n); };
  function walls(P) {
    const { X0, Y0 } = window_(), first = Math.floor(cam / SLAB), last = Math.floor((cam + wide) / SLAB), R = sharp * 2, at = v => Math.round(v * R) / R; for (const n of [...slabs.keys()]) if (n < first - 1 || n > last + 1) drop(n);
    let made = 0; for (let n = first; n <= last; n++) { let q = slabs.get(n); if (!q) slabs.set(n, q = begin(P, n)), made++; if (!q.a) finish(q), made++; for (const [k, c] of [[A, q.a], [Nn, q.n], [E, q.e]]) k.drawImage(c, at(q.x / 2 + L0 - X0), at(TOP - Y0), q.a.width / R, q.a.height / R); }
    if (!made && (last + 1) * SLAB < P0 * 27) { const q = slabs.get(last + 1); if (!q) slabs.set(last + 1, begin(P, last + 1)); else if (!q.a) finish(q); } // the next one, a little before it is needed
  }
  // ── The crusher ──
  function crusher(P, o, time) {
    const k = A, z = D.wide / 2172, saw = P.cuchilla.a; k.save(); k.translate(o.u[1] + (o.rev[1] ? D.wide : 0), HIGH - o.h[1]); k.scale(o.rev[1] ? -z : z, z);
    k.save(); k.translate(1100, 300); k.beginPath(); for (const [x, y] of MOUTH) k.lineTo(x, y); k.closePath(); k.clip(); for (const i of [0, 1]) { k.save(); k.translate(i ? 477 : 220, 290); if (i) k.scale(-1, 1); k.rotate(time * 1.35 + (i ? Math.PI / 16 : 0)); k.drawImage(saw, -132.3, -133.2, 266, 266); k.restore(); }
    const sh = k.createLinearGradient(0, 149, 0, 368); for (const [u, v] of [[0, '#10050035'], [.18, '#ffb13c12'], [.39, '#230a0000'], [.76, '#0e060532'], [1, '#080204cb']]) sh.addColorStop(u, v); k.fillStyle = sh; k.fillRect(0, 0, 700, 424); k.restore();
    const run = time * 123 + (o.j + 24) * 97; for (const [x, y, r] of ROLLERS) { k.save(); k.translate(x, y); k.rotate(run / r); k.drawImage(P.rodillo.a, -r, -r, r * 2, r * 2); k.restore(); }
    k.translate(588, 502); k.rotate(Math.atan2(-214, 552)); k.save(); k.beginPath(); k.rect(-12, -19, 619, 39); k.clip(); k.fillStyle = '#181518'; k.fillRect(-12, -19, 619, 39); for (let i = -2; i < 18; i++) k.drawImage(P.eslabon.a, i * 38 + run % 38, -18, 38, 35); k.restore();
    for (let i = 0; i < 3; i++) { const d = (run + 222 * i) % 666 - 30, f = Math.max(0, Math.min(1, d / 65, (600 - d) / 65)); if (!f) continue; k.save(); k.translate(d, -15); k.globalAlpha = f; k.scale(1, .74 + .26 * f); if (i === 1) k.drawImage(P.bala.a, -80, -88, 160, 107); else k.drawImage(P.recurso.a, -120, -100, 240, 120); k.restore(); } k.restore();
  }
  // ── The magnets ──
  const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], CABLE = [[-25, 8, '#0c1016'], [25, 8, '#0c1016'], [0, 26, '#10151d'], [0, 18, '#706156'], [-4, 5, '#edd3aa'], [5, 3, '#291e16']];
  function magnet(g, P, o, time, moving) {
    const x = (o.x - L0) * 2, top = (o.y - TOP) * 2 - 15, bot = (magnetAt(g, o) - TOP) * 2, q = (g.lane.t + o.phase) % M.cycle, lit = q > M.light[0] && q < M.light[1];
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
  const spray = (x, y, n, v, side = 0, c = '#ffcf6a') => { for (let i = 0; i < n; i++) puff({ look: 'spark', x: x + (Math.random() - .5) * 26, y: y + (Math.random() - .5) * 12, vx: (Math.random() - .5) * v * 2, vy: side ? -side * Math.random() * v : (Math.random() - .5) * v * 2, life: .25 + Math.random() * .35, c: i % 3 ? c : '#fff1c4' }); };
  const api = {
    // What the hooks and the bales do, with its sparks. It says how much the screen shakes.
    event(e) {
      if (e.type === 'clawshot') { spray(e.x, e.y - e.side * 26, 12, 130, e.side); for (let i = 0; i < 4; i++) puff({ look: 'smoke', x: e.x + (Math.random() - .5) * 22, y: e.y - e.side * 22, r: 6 + Math.random() * 5, vx: (Math.random() - .5) * 40, vy: -e.side * 20, life: .5 }); return 2; }
      if (e.type === 'clawgrab') { spray(e.x, e.y, 26, 210); return 5; } if (e.type === 'clawmiss') { spray(e.x, e.y, 14, 170); return 2; } if (e.type === 'clawslip') { spray(e.x, e.y, 20, 190); return 2; } if (e.type === 'clawslam') { spray(e.x, e.y + e.side * 12, 22, 230, e.side); return 7; }
      if (e.type !== 'bale') return 0; spray(e.x, e.y, 9, 170); for (let i = 0; i < 16; i++) puff({ look: 'chip', x: e.x + (Math.random() - .5) * 58, y: e.y + (Math.random() - .5) * 26, vx: (Math.random() - .5) * 130, vy: (Math.random() - .7) * 110, g: 260, life: .9, r: 1.2 + Math.random() * 2.4, c: ['#8d2f24', '#6d6a68', '#c0562f', '#3b3a3d'][i % 4] }); for (let i = 0; i < 3; i++) puff({ look: 'smoke', x: e.x + (i - 1) * 20, y: e.y, r: 9 + Math.random() * 6, vx: -20, life: .6 }); return 2;
    },
    
    // Behind everything: the backdrop, that goes once from end to end in the whole way, what floats among the docks and the motes of dust.
    back(g, P, time) {
      const { X0, W } = window_(), L = g.world.lane, z = scale(); art = L.theme.art; D = S[art]; rows = L.rows; if (of !== L || sharp !== z / 2) { for (const n of [...slabs.keys()]) drop(n); of = L; sharp = z / 2; } if (P !== api.of) { shaded = {}; for (const n of [...slabs.keys()]) drop(n); api.of = P; } cam = (X0 - L0) * 2; wide = W * 2;
      enter(A); const sky = P.bare.cielo, k = HIGH / sky.height * (art === '09' ? 3128 / 2062 * 530 / HIGH : 1), long = sky.width * k, u = Math.max(0, Math.min(1, cam / (P0 * 27 - wide))), seen = Math.min(wide, long); A.drawImage(sky, u * (long - seen) / k, 0, seen / k, sky.height, cam - 20, -20, wide + 40, HIGH + 40);
      const { wrecks } = LOOKS[art]; if (wrecks) for (let j = Math.floor((cam * FAR.pace - 700) / FAR.every); j * FAR.every < cam * FAR.pace + wide + 700; j++) { const n = (j % 3 + 3) % 3, i = dim(P, wrecks[n], FAR.tone), x = cam * (1 - FAR.pace) + j * FAR.every + 300 + n * 170, y = 330 + (j * 277 % 380 + 380) % 380 + Math.sin(time * .3 + j) * 9; A.save(); A.translate(x, y); A.rotate(Math.sin(time * .11 + j * 2) * .09 + (n - 1) * .16); A.drawImage(i, -i.width * .36, -i.height * .36, i.width * .72, i.height * .72); A.restore(); }
      A.fillStyle = SPECK; const span = Math.max(8192, wide * 2); for (let j = 0; j < 78; j++) { const x = ((j * 533 - cam * .38 + 12 * Math.sin(time + j)) % span + span) % span, y = ((j * 87 - time * 9) % HIGH + HIGH) % HIGH; if (x < wide) A.fillRect(cam + x, y, 2 + j % 3, 2 + j % 3); } A.restore();
    },
    walls(g, P, time, moving) {
      walls(P); if (D.crusher != null) { enter(A); for (const o of rows) if (o.ids[1] === D.crusher && o.u[1] < cam + wide && o.u[1] + D.wide > cam) crusher(P, o, time); A.restore(); }
      if (art === '12' && moving) for (const o of rows) { const q = (time + o.j * 2.35 + 40) % 4, x = L0 + (o.j + .56) * P0 / 2, c = Math.floor((x - L0) / 5), h = of.line[1][c]; if (q < .3 && on(x, TOP + HIGH / 2 - 60, 60)) for (let i = 0; i < 3; i++) puff({ look: 'spark', x, y: TOP + HIGH / 2 - h - 3, vx: (Math.random() - .5) * 170, vy: -40 - Math.random() * 120, life: .3 + Math.random() * .4, c: i % 3 ? '#ffa23b' : '#ffeea1' }); }
      const near = o => Math.abs(o.x - g.lane.x) < g.view.w + 120; for (const o of g.world.magnets) if (near(o)) magnet(g, P, o, time, moving); for (const o of g.world.claws) if (Math.abs(o.x - g.lane.x) < g.view.w + 420) hook(g, P, o, time, moving);
    },
    // The bales that shut the way.
    bales(g, P) { const { X0, Y0, W } = window_(), w = g.world; for (const [i, first] of w.bales) { if (i !== first) continue; const x = (i % MAP_W) * TILE, y = Math.floor(i / MAP_W) * TILE; if (x + 64 < X0 || x > X0 + W) continue; const flip = i * 7 % 3 ? 1 : -1, sway = (i * 13 % 7 - 3) * .5; for (const [k, l] of LAYERS) { k.save(); k.translate(x + 32 + sway - X0, y + 16 - Y0); k.scale(flip, 1); k.drawImage(P.bala[l], 15, 40, 289, 136, -34.5, -17, 69, 34); k.restore(); } } },
    // In front of the ship: the claws that hold it.
    grip(g, P, time) { const o = g.lane.caught; if (o) claw(P, o, time, true); },
    // What goes by between the ship and us: only its tips are seen, over the edges, and it lets see through itself when the ship is behind.
    front(g, P) {
      const { X0, Y0 } = window_(), F = LOOKS[art].front, p = g.player, run = cam * FRONT.pace; for (const k of [A, Nn, E]) enter(k);
      for (const [side, list] of [[1, F.low], [0, F.high]]) if (list.length) for (let j = Math.floor((run - 700) / FRONT.every); j * FRONT.every < run + wide + 400; j++) {
        const n = (j % list.length + list.length) % list.length, i = dim(P, list[n], F.tone), x = cam + j * FRONT.every - run + (side ? 0 : 860) + (j * 331 % 400), show = Math.min(FRONT.show - (side ? 0 : 26), i.height * .8), y = side ? HIGH - show : show, near = Math.max(0, 1 - Math.abs((p.x - L0) * 2 - x - i.width / 2) / (i.width / 2 + 110)) * Math.max(0, 1 - Math.max(0, side ? y - 40 - (p.y - TOP) * 2 : (p.y - TOP) * 2 - y - 40) / 90), alpha = 1 - .8 * Math.min(1, near * 2.5);
        for (const [k, c] of [[A, i], [E, i]]) { k.save(); k.globalAlpha = alpha; k.translate(x, y); if (!side) k.scale(1, -1); if (k === E) k.filter = 'brightness(0)'; k.drawImage(c, 0, 0); k.restore(); }
      } for (const k of [A, Nn, E]) k.restore();
    },
  };
  return api;
}
