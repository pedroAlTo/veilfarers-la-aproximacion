// What stands on the ground and moves in the last four side stages of the author, with his pieces and as his viewers put them together (rules/lane-mounts.js, data/mounts.js):
// first its foot, then what comes out of it, cut at its lip, and the front of the foot over that. Everything in the pixels of those viewers, measured from the foot: up is away from the ground.
import { STRIP as S, MOUNT as M, SHAPES } from '../data/index.js';
import { clockOf, pressEdges, worldOf, grown } from '../rules/lane-mounts.js';
import { biting } from '../rules/lane.js';
import { trapState } from '../rules/game.js';
const K = S.k, TAU = Math.PI * 2, { sin, cos, min, max, abs } = Math, mod = (v, n) => (v % n + n) % n;
// The pin of each piece, in parts of its size (his «pivotes»). A piece is placed by its height.
const PIN = { soporte: [.5, .345], vastago: [.5, .5], piston: [.5, .5], pinza: [.5, .86], eslabon: [.5, .5], emisor: [.5, .5], bloque: [.5, .5], sifon: [.5, .405], morena: [.5, .855], vertebra: [.5, .5], espina: [.488, .93], zocalo: [.5, .5], dedo: [.623, .902], prensa: [.5, .5], cartucho: [.5, .5], mandibula: [.345, .939], nudo: [.5, .5], roseta: [.5, .79], cepa: [.5, .38], corte: [.5, .37], rama0: [.5, .95], rama1: [.452, .975], rama2: [.414, .976], zarza0: [.5, .5], zarza1: [.5, .5], garfio: [.5, .5] };
const ROTOR = { '07': [.497, .488], '10': [.5, .5], '11': [.496, .49], '12': [.5, .5] };
// The light of each place: of its feet, of what is about to happen and of what burns.
const TONE = { '07': ['#ffae46', '#ff5532', [1.6, 1.1, .4]], '10': ['#ff27a0', '#ffe9fa', [1.8, .4, 1.2]], '11': ['#ff9c31', '#ff5050', [1.8, .9, .35]], '12': ['#ff7b12', '#ff6622', [1.9, .8, .25]] };
export function createRigs({ A, Nn, E, lamp, puff, shine, origin, on }) {
  const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']]; let P = null, art = '', time = 0, moving = false;
  const each = f => { for (const [k, l] of LAYERS) f(k, l); };
  // A picture with its pin at a point. `z`: its height.
  const part = (n, u, v, z, a = 0, face = 1) => { const [px, py] = n === 'rotor' ? ROTOR[art] : PIN[n], i = P[n].a, w = z * i.width / i.height; each((k, l) => { k.save(); k.translate(u, v); if (a) k.rotate(a); if (face < 0) k.scale(-1, 1); k.drawImage(P[n][l], -w * px, -z * py, w, z); k.restore(); }); };
  const clip = (path, f) => { each(k => { k.save(); k.beginPath(); path(k); k.clip(); }); f(); each(k => k.restore()); };
  // Everything that belongs to a foot, with its own axes; and only the foot follows the ground (`lean`).
  const at = (x, y, side, f, tilt = 0) => { const [u, v] = origin(x, y); each(k => { k.save(); k.translate(u, v); k.scale(1, side); if (tilt) k.rotate(tilt); }); f(); each(k => k.restore()); };
  const lean = (a, f) => { each(k => { k.save(); k.rotate(a); }); f(); each(k => k.restore()); };
  const sparks = (o, u, v, n, c, speed = 130) => { if (!moving) return; const [x, y] = worldOf(o, u, v); for (let i = 0; i < n; i++) puff({ look: 'spark', x: x + (Math.random() - .5) * 20, y: y + (Math.random() - .5) * 14, vx: (Math.random() - .5) * speed, vy: -o.side * Math.random() * speed, life: .3 + Math.random() * .3, c: i % 3 ? c : '#fff1c4' }); };
  const lamps = (o, u, v, r, k, tone = TONE[art][2]) => { const [x, y] = worldOf(o, u, v); lamp(x, y, r, tone, k); };
  // The two feet that have a mouth: that of the wreck, with a dark hollow, and that of the reef. `front`: only the lip that goes over what comes out.
  const base = (h, glow) => { each((k, l) => { if (l === 'n') return; k.fillStyle = l === 'a' ? '#160f17' : '#000'; k.beginPath(); k.arc(0, -.273 * h, .232 * h, 0, 7); k.fill(); }); part('soporte', 0, -.273 * h, h); shine(0, -.26 * h, .57 * h, glow, '#ff7b12'); };
  const vent = h => part('sifon', 0, -.22 * h, h), lip = (h, glow) => { const y = -.22 * h; clip(k => { k.moveTo(-2 * h, y - .27 * h); k.lineTo(-.64 * h, y - .11 * h); k.quadraticCurveTo(0, y + .455 * h, .64 * h, y - .11 * h); k.lineTo(2 * h, y - .27 * h); k.lineTo(2 * h, h); k.lineTo(-2 * h, h); k.closePath(); }, () => vent(h)); for (const j of [-1, 1]) shine(j * h * .705, y + h * .24, h * .4, glow, '#ff9c31'); };
  const above = (v, f) => clip(k => k.rect(-700, -1300, 1400, 1300 - v), f);
  // A rod from the ground to `far`: the same length again and again. `z`: height of each piece, `step`: from one to the next.
  const rod = (far, d, z, step, wide, u = 0) => { if (far <= 1) return; clip(k => k.rect(u - wide, -far, wide * 2, far + 1), () => { for (let v = 0; v < far; v += step * d) part('vastago', u, -far + v + z * d * .46, z * d); }); };
  const struck = (f, u, v, r) => { if (f?.flash > 0) shine(u, -v, r * 1.5, .75, '#fff4dc'); };
  // ── One of each ──
  const SHOW = {
    arm(o, p, f) { const h = 91 * o.d; lean(o.tilt, () => base(h, p.warn ? .35 + .6 * abs(sin(p.warn * 9)) : .3 + p.out * .4)); if (p.out < .01) return; above(17 * o.d, () => { for (const [u, v, w, a] of p.links) part('eslabon', u, -v, w, a); const [u, v, a, z] = p.nose; part('pinza', u, -v, z, a); shine(u + sin(a) * z * .294, -v - z * .294, z * .29, .55 * p.out, '#ff6622'); struck(f, p.head?.[0], p.head?.[1], z * .4); }); },
    moray(o, p, f) { const h = 84 * o.d; lean(o.tilt, () => vent(h)); if (p.out > .01) above(.1 * h, () => { for (const [u, v, w, a, j] of p.links) part('vertebra', u, -v, w + 7 * o.d * cos(j * .46), a); const [u, v, a, z] = p.nose; part('morena', u, -v, z, a); shine(u + sin(a) * z * .52, -v - z * .52, z * .29, .4 * p.out, '#ff5050'); struck(f, p.head?.[0], p.head?.[1], z * .4); }); lean(o.tilt, () => lip(h, p.warn ? .25 + .7 * abs(sin(p.warn * 9)) : .15 + p.out * .4)); },
    star(o, p, f) { const h = 84 * o.d; lean(o.tilt, () => vent(h)); above(.1 * h, () => { for (let v = 0; v <= p.far - 18 * o.d; v += 21 * o.d) part('vertebra', 0, -v - 18 * o.d, 52 * o.d); shine(0, -p.far, p.disk * .64, .22, '#ff7925'); part('rotor', 0, -p.far, p.disk, p.turn); shine(0, -p.far, p.disk * .23, .45, '#ffbd55'); struck(f, 0, p.far, p.disk * .4); }); lean(o.tilt, () => lip(h, .3)); },
    orbit(o, p, f) { const [u, v] = p.head; part('rotor', u, -v, o.r * 2, p.turn); shine(u, -v, o.r * .35, .6, '#ff8920'); shine(u, -v, o.r * 1.1, .12, '#ff7b12'); struck(f, u, v, o.r); if (Math.random() < .1) sparks(o, u, v, 1, '#ffa23b'); },
    ram(o, p, f) { const d = o.d, h = 104 * d; above(0, () => { for (const j of [-33, 33]) rod(p.far - h * .5, d * .88, 258, 227, 24 * d, j * d); }); lean(o.tilt, () => base(92 * d, p.warn ? .4 + .6 * abs(sin(p.warn * 9)) : .3)); part('piston', 0, -p.far + .35 * h, h); shine(0, -p.far + .38 * h, 53 * d, p.warn ? .3 + .7 * p.warn : .35 + .4 * p.out, '#ff8920'); struck(f, 0, p.far - h * .4, h * .5); if (p.warn && Math.random() < .5) sparks(o, 0, 90 * d, 1, '#ffa23b'); },
    cell(o, p, f) { const d = o.d, h = 161 * d; rod(p.far - h * .55, d, 204, 183, 52 * d); part('cartucho', 0, -p.far + h * .5, h); lean(o.tilt, () => part('zocalo', 0, -9 * d, 83 * d)); alarm(d, 12 * d, p); shine(0, -p.far + h * .33, h * .47, .14 + .3 * p.extend, '#26c8fa'); struck(f, 0, p.far - h * .45, h * .5); },
    rod(o, p, f) { const d = o.d; rod(p.far, d, 204, 183, 52 * d); lean(o.tilt, () => part('zocalo', 0, -14 * d, 80 * d)); part('rotor', 0, -p.far, 194 * d, o.side > 0 ? -p.turn : p.turn); shine(0, -p.far, 99 * d, .3 * p.charge, '#ff137d'); shine(0, -p.far, 27 * d, .2 + .74 * p.power, '#ff66cd'); alarm(d, 14 * d, p); struck(f, 0, p.far, 97 * d); },
    grip(o, p, f) { const d = o.d, h = 151 * d; rod(p.far, d, 204, 183, 52 * d); lean(o.tilt, () => part('zocalo', 0, -10 * d, 81 * d)); alarm(d, 15 * d, p); part('zocalo', 0, -p.far, 62 * d, Math.PI); for (const i of [-1, 1]) { part('dedo', i * 48 * d, -p.far, h, -i * p.bend, -i); shine(i * 48 * d, -p.far, 20 * d, .36 + p.charge * .45, '#ff46b0'); } struck(f, 0, p.far + h * .4, h * .5); },
    snap(o, p, f) { plant(o, p, (d, hot) => { shine(0, -d * .28, d * .55, hot * .5, '#ff5532'); for (const q of [-1, 1]) part('mandibula', q * d * .105, .008 * d, d, q * p.open, q); part('nudo', 0, .014 * d, .41 * d); shine(0, -d * .11, .31 * d, hot * .7, '#ffae46'); }); struck(f, p.head[0], p.head[1], o.d * .4); },
    thorn(o, p, f) { plant(o, p, (d, hot) => { part('rotor', 0, 0, d * 1.47, p.turn); shine(0, 0, .47 * d, .15 + hot * .7, '#f8ff66'); }); struck(f, p.head[0], p.head[1], o.d * .6); },
  };
  const alarm = (d, v, p) => { const f = (.72 + .28 * cos(21.3 * p.t)) * p.charge; shine(0, -v, 44 * d, .91 * f, '#ff278d'); shine(0, -v, 13 * d, f, '#ffe9fa'); };
  function plant(o, p, head) { const d = o.d; for (const [u, v, w, a] of p.links) part('nudo', u, -v, w, a); lean(o.tilt, () => part('roseta', 0, 2, d * .84)); const [u, v, a] = p.nose; each(k => { k.save(); k.translate(u, -v); k.rotate(a); }); head(d, p.hot); each(k => k.restore()); }
  const LIGHT = { arm: 90, moray: 90, star: 80, orbit: 70, ram: 90, cell: 80, rod: 80, grip: 90, snap: 90, thorn: 90 };
  // Two that press: the double saw of the wreck, on its rods, and the plates of the archive.
  function press(g, o) {
    const [a, b] = pressEdges(g, o), d = o.mount.d, q = o.clap && clockOf(g.lane.t + o.phase); for (const [i, side] of [-1, 1].entries()) {
      const { y, tilt } = o.mount.feet[i], far = abs((i ? b : a) - y) / K, me = { x: o.x, y, side };
      at(o.x, y, side, () => { if (o.clap) { for (const j of [-1, 1]) rod(far - 52 * d, d, 204, 183, 52 * d, j * 44 * d); part('zocalo', 0, -20 * d, 98 * d); part('prensa', 0, -far + 44 * d, 88 * d); for (const j of [-1, 1]) shine(j * 46 * d, -far + 41 * d, 47 * d, .15 + .56 * q.charge, '#ff1387'); return; } const r = min(84 * d, far * .41); above(0, () => rod(far - r, 1.22 * d, 258, 227, 40 * d)); part('rotor', 0, -far + r, r * 2, (i ? -1 : 1) * TAU * 2 * g.lane.t / 5.027); shine(0, -far + r, r * .5, .5, '#ff8920'); });
      if (!o.clap) at(o.x, y, side, () => base(min(96 * d, far * .53), .35), tilt); lamps(me, 0, far, 70, .7);
    }
  }
  // The beam: a thread that says where it will be, and then all of it. Its two ends stand on the walls.
  function beam(g, o) {
    const [s, u] = trapState(g, o), d = o.mount.d, cold = art === '10', [a, b] = o.mount.feet, long = (b.y - a.y) / K, hot = s === 2 ? min(1, u * 8, (1 - u) * 6) : 0, warn = s === 1 ? u : 0, r = o.mount.lens, y1 = cold ? r * .63 : 32 * d;
    at(o.x, a.y, 1, () => {
      if (warn) for (const [k, z] of [[A, .5], [E, 1]]) { k.save(); k.globalAlpha = z * (.35 + .6 * warn) * (.77 + .22 * sin(16 * time)); k.strokeStyle = cold ? '#ffa8ec' : '#ff502f'; k.lineWidth = 2.4 * d; k.setLineDash([10, 14]); k.lineDashOffset = -time * 143; for (const j of cold ? [0] : [0, -1, 1]) { k.beginPath(); k.moveTo(j * 45 * d * (1 - warn), y1); k.lineTo(j * 45 * d * (1 - warn), long - y1); k.stroke(); } k.restore(); }
      if (hot) for (const [k, z] of [[A, .85], [E, 1]]) { const w = (cold ? 60 : 47) * d * (.9 + .1 * sin(time * 40)), t = k.createLinearGradient(-w, 0, w, 0); for (const [q, c] of cold ? [[0, '#ffb2ea'], [.057, '#ff35beec'], [.102, '#fb1098ca'], [.184, '#f408817a'], [.36, '#ed098636'], [1, '#da008900']] : [[0, '#ffd9a0'], [.06, '#ff9a3cee'], [.14, '#ff5a1ccc'], [.3, '#f4300c80'], [.55, '#d81e0a30'], [1, '#c0100000']]) { t.addColorStop(.5 - q / 2, c); if (q) t.addColorStop(.5 + q / 2, c); } k.save(); k.globalAlpha = hot * z; if (k === E) k.globalCompositeOperation = 'lighter'; k.fillStyle = t; k.fillRect(-w, y1, w * 2, long - y1 * 2); k.fillStyle = '#fff6ee'; k.fillRect(-2.6 * d * hot, y1, 5.2 * d * hot, long - y1 * 2); k.globalAlpha = hot * z * .8; k.fillStyle = cold ? '#ffdbff' : '#ffe0b0'; for (let j = 0; j < 20; j++) { const v = mod(j * .3146 + 1.6 * time, 1); k.fillRect((12 + 13 * cos(j * 2.7)) * sin(time * 7 + j * 1.1) * d, y1 + (long - y1 * 2) * v, 1.9 * d, 10); } k.restore(); }
    });
    for (const [f, side] of [[a, -1], [b, 1]]) { at(o.x, f.y, side, () => { if (cold) { part('emisor', 0, -r * .32, r * 1.2); shine(0, -r * .65, 82 * d, .41 * warn + .57 * hot, '#ff178b'); shine(0, -r * .65, 33 * d, hot, '#ffe6ff'); } else { part('emisor', 0, -15 * d, 76 * d); shine(0, -33 * d, 89 * d, .15 + .5 * warn + .6 * hot, '#ff5a1c'); shine(0, -37 * d, 30 * d, warn * .6 + hot, '#ffd9a0'); } }, f.tilt); if (hot > .5 && Math.random() < .6) sparks({ x: o.x, y: f.y, side }, 0, y1, 2, cold ? '#ff9cdc' : '#ffa23b', 190); }
    if (warn || hot) for (let v = 40; v < long; v += 150) lamp(o.x, a.y + v * K, 110, TONE[art][2], warn * .25 + hot);
  }
  // A blade or a spine of a comb, that comes out of its own foot.
  function blade(g, o) {
    const u = biting(g, o), { y, tilt, d } = o.foot, high = o.high / K, v = (abs(o.y - y)) / K + high * u, S_ = SHAPES[o.art], z = high * 1.04, reef = art === '11', h = (reef ? 50 : 57) * d; at(o.x, y, o.side, () => reef ? vent(h) : base(h, .14 + .46 * u), tilt);
    at(o.x, y, o.side, () => above(reef ? .1 * h : 11 * d, () => { const w = z * S_.w / S_.h; each((k, l) => { k.save(); k.scale(o.lean, 1); k.drawImage(P[o.piece][l], -w / 2, -v, w, z); k.restore(); }); if (reef) shine(0, -v + z * .1, 22 * d, .3 * u, '#ff9b43'); })); if (reef) at(o.x, y, o.side, () => lip(h, .14 + .46 * u), tilt); if (u > .5) lamps({ x: o.x, y, side: o.side }, 0, v, 50, u * .5);
  }
  // ── The walls ──
  function blocks(g) {
    const now = g.lane.t; for (const o of g.world.blocks) { if (o.look !== 'block' || !on(o.x, o.y, 60)) continue; const age = o.gone == null ? 0 : now - o.gone; if (age > .1) continue; const [u, v] = origin(o.x, o.y), z = o.size / K, reef = art === '11', hurt = 1 - o.hp / o.most, shake = o.hit && now - o.hit < .12 ? 3 : 0;
      each(k => { k.save(); k.translate(u + (Math.random() - .5) * shake, v); }); part('bloque', reef ? sin(o.seed) * 7 : 0, reef ? cos(o.seed * 3) * 6 : 0, z * (reef ? 1.3 + .05 * cos(o.seed) : 1.13), reef ? sin(o.seed * 14.15) * .64 : 0, reef && o.k % 2 ? -1 : 1); shine(0, 0, z * .42, .3 + .16 * sin(time * 2.4 + o.y * .02) + hurt * .5, '#ff832d'); each(k => k.restore()); if ((o.k + o.col) % 3 === 0) lamp(o.x, o.y, 70, TONE[art][2], .5);
    }
  }
  function branch(b, v) { const [u, y] = origin(b.x, b.y); each(k => { k.save(); k.translate(u, y); k.rotate(b.a); }); clip(k => k.rect(-b.long, -b.long * 1.1 * v, b.long * 2, b.long * 1.1 * v + b.long * .1), () => part(b.pic, 0, 0, b.long * (b.pic === 'rama0' ? 1.1 : 1.02), 0, b.flip)); if (v < 1) shine(0, -b.long * v * .9, min(25, b.long * .26), .65 * sin(v * Math.PI), '#f3d961'); each(k => k.restore()); }
  function vine(g, o) {
    const age = grown(g, o), d = o.d, up = b => age - b.k, live = o.blocks.filter(b => !b.gone && up(b) > 0), last = live.at(-1); if (o.from == null) { at(o.x, o.y, 1, () => part('cepa', 0, -.215 * d, d * .78)); return; }
    // Dark threads that hold what is left over a cut.
    if (last && o.blocks.some(b => b.gone && b.k < last.k)) for (const [k, l] of LAYERS) { if (l !== 'a') continue; k.save(); for (let j = 0; j < 2; j++) { k.beginPath(); k.moveTo(...origin(o.x, o.base)); for (const b of o.blocks) { if (b.k >= last.k) break; const q = (j ? 1 : -1) * cos(b.k * 2.7 + j * .4) * d * .38, [u, v] = origin(b.x, b.y); k.quadraticCurveTo(u + q, v, ...origin(...b.end)); } k.strokeStyle = '#041a24c1'; k.lineWidth = d * (j ? .028 : .049); k.stroke(); k.strokeStyle = '#46979073'; k.lineWidth = d * .012; k.stroke(); } k.restore(); }
    for (const b of live) for (const q of b.branches) { const v = min(1, (age - q.t0) / (q.t1 - q.t0)); if (!q.cut && v > 0) branch(q, v); } at(o.x, o.y, 1, () => part('cepa', 0, -.215 * d, d * .78));
    for (const b of live) {
      const v = min(1, up(b)), long = Math.hypot(b.end[0] - b.from[0], b.end[1] - b.from[1]) / K, [u, y] = origin(...b.from), shake = b.hit && g.lane.t - b.hit < .12 ? 4 : 0; each(k => { k.save(); k.translate(u + (Math.random() - .5) * shake, y); k.rotate(b.a); }); const draw = () => part(b.pic, 0, -long * .5, b.high, 0, b.flip); if (v < 1) clip(k => k.rect(-b.high, -long * v, b.high * 2, long * v + d * .25), draw); else draw();
      if (b.k && o.blocks[b.k - 1].gone) part('corte', 0, -.045 * long, .42 * b.high, Math.PI); if (o.blocks[b.k + 1]?.gone && v === 1) part('corte', 0, -.95 * long, .42 * b.high); if (v < 1) { const z = sin(v * Math.PI); part('nudo', 0, -long * v - .03 * d, d * (.15 + .18 * z), .36 * sin(5 * v)); shine(0, -long * v, .44 * d, .55 * z, '#d7ff70'); } each(k => k.restore());
      if (v > .55) { const [u, y] = origin(...b.sap), z = .43 + .19 * sin(time * 3.8 - .9 * b.k) + (1 - b.hp / b.most) * .5; shine(u, y, d * .26, z, '#ffb229'); shine(u, y, d * .095, z, '#fffada'); lamp(...b.sap, 80, [1.5, 1.2, .4], z); }
    }
  }
  // The pieces of a block that falls, and the branches that it loses.
  const RUBBLE = { '10': ['#7fd8f0', '#3a4660', '#ff46b0', '#8a93b8'], '07': ['#ffcf5a', '#6fae2f', '#c9296a', '#3d7a3a'], '11': ['#ff8a5c', '#7fe3ff', '#c4563a', '#ffdb93'], '12': ['#8d2f24', '#6d6a68', '#ff9a4a', '#3b3a3d'] };
  return {
    show(g, pics, place, now, live) {
      P = pics; art = place; time = now; moving = live; const w = g.world, feet = new Map(); for (const f of g.foes) if (f.mount && !f.gone) feet.set(f.mount, f); blocks(g);
      for (const o of w.vines) if (abs(o.x - g.lane.x) < g.view.w + 230) vine(g, o); for (const o of w.traps) if (o.mount && abs(o.x - g.lane.x) < g.view.w + 70) beam(g, o); for (const o of w.presses) if (o.mount && abs(o.x - g.lane.x) < g.view.w + 90) press(g, o); for (const o of w.jaws) if (o.foot && abs(o.x - g.lane.x) < g.view.w + 70) blade(g, o);
      for (const o of w.mounts) { if (abs(o.x - g.lane.x) > g.view.w + 130) continue; const f = feet.get(o), p = f?.pose; if (!p) { if (o.kind !== 'orbit') at(o.x, o.y, o.side, () => lean(o.tilt, () => o.kind === 'arm' || o.kind === 'ram' ? base(91 * o.d, .1) : o.kind === 'moray' || o.kind === 'star' ? (vent(84 * o.d), lip(84 * o.d, .08)) : o.kind === 'snap' || o.kind === 'thorn' ? part('roseta', 0, 2, o.d * .84) : part('zocalo', 0, -10 * o.d, 81 * o.d))); continue; }
        at(o.x, o.y, o.side, () => SHOW[o.kind](o, p, f)); if (p.head) lamps(o, p.head[0], p.head[1], LIGHT[o.kind], .35 + (p.warn || p.out || 0) * .5); if (f.hp < f.maxHp) { const [u, v] = origin(f.x, f.y), n = 82, y = v - o.side * (p.head?.[2] || 40) - 26 * o.side; for (const [k, l] of LAYERS) { if (l === 'n') continue; k.fillStyle = l === 'a' ? '#0a0c14' : '#000'; k.fillRect(u - n / 2, y - 4, n, 8); k.fillStyle = l === 'a' ? '#ffad65' : '#a05a20'; k.fillRect(u - n / 2 + 2, y - 2, (n - 4) * max(0, f.hp / f.maxHp), 4); } }
      }
    },
    undone(e) { const tones = RUBBLE[art] || RUBBLE['12']; for (const [x, y] of e.at) for (let i = 0; i < 4; i++) puff({ look: i ? 'chip' : 'smoke', x: x + (Math.random() - .5) * 14, y: y + (Math.random() - .5) * 14, vx: (Math.random() - .5) * 120, vy: (Math.random() - .6) * 110, ...i ? { g: 240, life: .7 + Math.random() * .4, r: 1.2 + Math.random() * 2.6, c: tones[i] } : { r: 7, life: .5 } }); return 3; },
    fall(e) { const tones = RUBBLE[art] || RUBBLE['12'], n = e.size > 50 ? 22 : 15; for (let i = 0; i < n; i++) puff({ look: 'chip', x: e.x + (Math.random() - .5) * e.size, y: e.y + (Math.random() - .5) * e.size, vx: (Math.random() - .5) * 190, vy: (Math.random() - .65) * 160, g: 240, life: .8 + Math.random() * .4, r: 1.3 + Math.random() * 2.8, c: tones[i % 4] }); for (let i = 0; i < 8; i++) puff({ look: 'spark', x: e.x + (Math.random() - .5) * 26, y: e.y + (Math.random() - .5) * 26, vx: (Math.random() - .5) * 230, vy: (Math.random() - .5) * 230, life: .3 + Math.random() * .3, c: '#ffcf7a' }); if (e.look === 'block') for (let i = 0; i < 2; i++) puff({ look: 'smoke', x: e.x + (i - .5) * 20, y: e.y, r: 10 + Math.random() * 6, vx: -20, life: .55 }); return 2; },
  };
}
