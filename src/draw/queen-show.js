// The light of the Hive Queen: the rays of her eyes, her honeycombs open, and the honey: the author's drops, honeycombs and splashes.
import { HONEY, QUEEN, LANE, GROWTH } from '../data/index.js';
import { MAP_W, MID, TILE } from '../rules/world.js';
import { bringAll } from './pictures.js';
import { tr } from '../lang/index.js';
const MOST = .42; // units for each pixel of a piece
export function createQueenShow({ A, Nn, E, energy, line, box, lamp, puff, X, Y }) {
  const dash = (x0, y0, x1, y1, time, c, w = 2) => { const L = Math.hypot(x1 - x0, y1 - y0) || 1, u = (x1 - x0) / L, v = (y1 - y0) / L; for (let d = time * 90 % 16; d < L; d += 16) line(E, x0 + u * d, y0 + v * d, x0 + u * Math.min(L, d + 8), y0 + v * Math.min(L, d + 8), c, w); };
  // Light gathers in the eye, a line shows where the ray will go, and then it burns.
  function ray(q, i, time, moving) {
    const x = X(q.x), y = Y(q.y), c = Math.cos(q.a), s = Math.sin(q.a); if (!q.on) { const u = q.u; energy.burst('orange', x, y, 4 + u * 13 + Math.sin(time * 30) * 1.5 * u, time * 5, .35 + u * .65); if (u > .35) dash(x + c * 14, y + s * 14, x + c * q.len, y + s * q.len, time, q.lock ? '#ff4433' : '#ffa64d', q.lock ? 2.6 : 1.4); lamp(q.x, q.y, 50 + u * 90, [2, .8, .3]); if (moving && Math.random() < u) { const a = Math.random() * 6.28; puff({ look: 'spark', x: q.x + Math.cos(a) * 26, y: q.y + Math.sin(a) * 26, vx: -Math.cos(a) * 110, vy: -Math.sin(a) * 110, life: .2, c: '#ffb347' }); } return; }
    E.save(); E.translate(x, y); E.rotate(q.a); energy.beam('gold', 0, 0, 1, q.len, 25 + Math.sin(time * 40 + i) * 4, time * 1.6); energy.beam('red', 0, 0, 1, q.len, 13, time * 2.3); E.restore(); energy.burst('orange', x, y, 22 + Math.random() * 4, time * 8, 1); for (let d = 40; d < q.len; d += 120) lamp(q.x + c * d, q.y + s * d, 130, [2.1, .9, .3]);
  }
  // The author's pieces (data/honey-frames.js), never enlarged: brought when the ship meets her.
  let pics = null, asked = false; const fetch = () => { asked = true; bringAll('giants/honey').then(p => { pics = p; }, e => { asked = false; console.error(e); }); };
  function piece(id, x, y, kx, a = 0, alpha = 1, ky = kx, flip = 1, lit = false) { const q = pics?.[id], F = HONEY[id]; if (!q || alpha <= .01 || kx <= 0 || ky <= 0) return; for (const [c, l] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) { c.save(); c.globalAlpha = alpha; c.translate(x, y); if (a) c.rotate(a); c.scale(Math.min(MOST, kx) * flip, Math.min(MOST, ky)); c.imageSmoothingQuality = 'high'; c.drawImage(q[l], -F.at[0], -F.at[1]); if (lit && l === 'e') { c.globalAlpha = .7; c.drawImage(q.a, -F.at[0], -F.at[1]); } c.restore(); } }
  const smooth = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  function honey(g, f, time, moving) {
    for (const o of f.bits) if (o.t >= 0) piece(o.id, X(o.x), Y(o.y), o.size / 270, o.a);
    for (const o of f.rocks) { if (o.wait > 0) { if (moving) for (let i = 0; i < 2; i++) puff({ look: Math.random() < .4 ? 'smoke' : 'spark', x: o.x + (Math.random() - .5) * o.r * 2, y: o.y + 4, vx: (Math.random() - .5) * 14, vy: 60 + Math.random() * 90, r: 3 + Math.random() * 3, life: .5, c: '#e8a94a' }); piece(o.id, X(o.x) + Math.sin(time * 60) * 1.5, Y(o.y) + 6, o.r * 2.3 / 270, o.a); continue; } lamp(o.x, o.y, o.r * 4, [2, 1.3, .5]); piece(o.id, X(o.x), Y(o.y), o.r * 2.3 / 270, o.a, 1, o.r * 2.3 / 270, 1, true); }
    for (const o of f.rain) { const x = X(o.x), y = Y(o.y); if (o.wait > 0) { const u = 1 - o.wait / o.delay, z = smooth(u / .5), n = o.r / 55; lamp(o.x, o.y + 10, 40 + u * 50, [1.8, 1.1, .2], u); piece('brote', x, y - 8, .07 + n * .37 * z, 0, 1 - smooth((u - .35) / .42), n * (.32 + .9 * z)); piece('estirada', x, y - 10, n * (.24 + .44 * z), 0, smooth((u - .27) / .23), n * (.12 + .51 * smooth((u - .28) / .72))); continue; }
      const k = o.r / HONEY[o.id].r, tall = 1 + Math.sin(o.t * 16) * .12 * Math.exp(-o.t * 2) + Math.min(.1, o.v / 6000); piece(o.id, x, y, k / Math.sqrt(tall), Math.sin(10 * o.t) * .047, 1, k * tall); lamp(o.x, o.y, 60 + o.r * 2, [1.8, 1.1, .25], .8); }
    for (const o of f.drips) { const u = o.t / o.life; piece(o.id, X(o.x), Y(o.y), o.k * (.63 + .59 * smooth(u * 3)), 0, 1 - u * u); if (o.vx == null) lamp(o.x, o.y, 90, [1.8, 1.1, .25], 1 - u); }
  }
  // The row she is going to take: a strip of warning light across the screen, with its hazard stripes running the way she will fly, and a sign at the side she comes from.
  function sign(x, y, r, alpha, c) { E.globalAlpha = alpha; E.lineJoin = 'round'; E.beginPath(); E.moveTo(x, y - r); E.lineTo(x + r * .98, y + r * .72); E.lineTo(x - r * .98, y + r * .72); E.closePath(); E.fillStyle = '#3a0406'; E.fill(); E.strokeStyle = c; E.lineWidth = r * .17; E.stroke(); E.fillStyle = c; E.beginPath(); E.moveTo(x - r * .13, y - r * .42); E.lineTo(x + r * .13, y - r * .42); E.lineTo(x + r * .07, y + r * .2); E.lineTo(x - r * .07, y + r * .2); E.fill(); E.beginPath(); E.arc(x, y + r * .43, r * .11, 0, 7); E.fill(); E.globalAlpha = 1; }
  function danger(q, time) {
    const y = Y(q.y), W = A.canvas.width, dir = -q.from, far = q.near ? X(q.near) : W, x0 = 0, wide = far - x0, h = 78, u = q.u, beat = .72 + .28 * Math.sin(time * 16), edge = 13, hot = beat > .72 ? '#ff5a48' : '#ff2f28', come = q.from > 0 ? far : x0; if (wide < 4) return;
    E.save(); E.beginPath(); E.rect(x0, y - h - 2, wide, h * 2 + 4); E.clip();
    // The light of the strip, stronger where she comes from.
    const light = E.createLinearGradient(come, 0, come + dir * Math.min(wide, 900), 0); light.addColorStop(0, `rgba(255,30,26,${.13 + u * .08})`); light.addColorStop(.45, `rgba(220,14,18,${.06 + u * .05})`); light.addColorStop(1, `rgba(200,8,14,${.03 + u * .04})`); E.fillStyle = light; E.fillRect(x0, y - h, wide, h * 2);
    // Its two rails of hazard stripes.
    const step = 30, run = time * 150 * dir % step; for (const s of [-1, 1]) { const a = s < 0 ? y - h : y + h - edge; E.globalAlpha = .3; E.fillStyle = '#1c0204'; E.fillRect(x0, a, wide, edge); E.globalAlpha = (.55 + u * .45) * beat; E.fillStyle = hot; E.beginPath(); for (let x = x0 - step * 2 + run; x < far + step; x += step) { E.moveTo(x, a + edge); E.lineTo(x + dir * 13, a); E.lineTo(x + dir * 13 + 15, a); E.lineTo(x + 15, a + edge); E.closePath(); } E.fill(); E.globalAlpha = .9; E.fillRect(x0, s < 0 ? a + edge + 3 : a - 5, wide, 2); }
    // Signs and arrowheads that run along it.
    const gap = 330, go = time * 210 % gap; E.font = '400 21px Michroma,"Smooch Sans",sans-serif'; E.textAlign = 'center'; E.textBaseline = 'middle'; for (let d = go - gap; d < wide + gap; d += gap) { const x = come + dir * d, k = Math.min(1, .55 + u * .45) * (1 - .4 * Math.min(1, Math.max(0, d) / 1100)); sign(x - 88, y + 2, 17, k, hot); E.globalAlpha = k; E.fillStyle = '#ffb0a4'; E.fillText(tr('DANGER'), x + 4, y + 1); for (let i = 0; i < 3; i++) { E.globalAlpha = k * (.35 + .65 * ((time * 5 - i) % 3 + 3) % 3 / 3); const cx = x + 96 + (dir > 0 ? i : 2 - i) * 17; for (const s of [-1, 1]) line(E, cx - dir * 8, y + s * 15, cx + dir * 4, y, hot, 5); } }
    E.restore(); E.globalAlpha = 1; if (q.near) return;
    // Where she comes in.
    const x = come + dir * 62, r = 40 + u * 9 + Math.sin(time * 16) * 3; energy.burst('red', come, y, 60 + u * 90 + Math.sin(time * 26) * 8, time * 4, .2 + u * .25); sign(x, y - 4, r, .95, beat > .72 ? '#ff8a78' : '#ff4a3c');
  }
  return { bee(f, time) { // four pictures of flight, 50 ms each; they look to the left
    if (!asked) fetch(); const x = X(f.x), y = Y(f.y), k = QUEEN.breeds[f.breed].k, id = f.breed + Math.floor(time * 20 + f.seed * 4) % 4, aim = f.rush > 0 && f.rush < .55, a = Math.max(-.35, Math.min(.35, f.vy / 260)) * f.dir;
    if (aim) energy.burst('orange', x + f.dir * 14, y, 8 + 10 * (1 - f.rush / .55), time * 6, .8); if (f.rush < 0) energy.comet('orange', x, y, f.vx / 330, f.vy / 330, 1.1); piece(id, x + (aim ? Math.sin(time * 70) : 0), y, k, a, 1, k, -f.dir, f.flash > 0);
  }, over(g, f, time, moving) {
    if (!asked) fetch();
    // The row she is going to take, and the side she comes from.
    if (f.lane) danger(f.lane, time);
    if (f.dash?.s === 'fly' || f.shoot) lamp(f.x, f.y, 260, [2.2, 1.2, .4]);
    if (f.lasers) for (const [i, q] of f.lasers.entries()) ray(q, i, time, moving);
    for (const q of f.plates || []) if (q.u > 0) { energy.burst('gold', X(q.x), Y(q.y), 10 + q.u * 12, time * 2, .3 + q.u * .5); lamp(q.x, q.y, 70 + q.u * 50, [2, 1.3, .3]); }
    honey(g, f, time, moving);
  }, drops(g, foes, time) { // of the tentacles of the honeycomb stage: the drop that swells at the tip, and those that fly
    if (!asked) fetch(); for (const [x, y, u] of foes) { piece('esfera', X(x), Y(y), .1 * smooth(u), 0, 1); lamp(x, y, 40 + u * 60, [1.8, 1.1, .25], u); }
    for (const o of (g.lane || g.snares).drops || []) { if (o.hit) { const u = o.t / .45; piece(o.hit === 'ship' ? 'impacto' : 'suelo', X(o.x), Y(o.y), .13 * (.6 + .6 * smooth(u * 3)), 0, 1 - u * u); lamp(o.x, o.y, 80, [1.8, 1.1, .25], 1 - u); continue; } piece('hilo', X(o.x), Y(o.y), o.r / 30, Math.atan2(o.vy, o.vx) - 1.5708, 1, o.r / 30 * (.8 + Math.sin(o.t * 18) * .06)); lamp(o.x, o.y, 90, [1.8, 1.1, .25], .9); }
  }, wall(g) { // the walls of the hive are of her honeycombs, one over another: those that are half broken have a piece less
    if (!asked) fetch(); const w = g.world, x0 = X(0), wide = A.canvas.width; for (const [i, hp] of w.hp) { const tx = i % MAP_W, ty = Math.floor(i / MAP_W), x = x0 + (tx + 1) * TILE; if (tx & 1 || (ty - MID + LANE.half) & 1 || x < -40 || x > wide + 40) continue; const n = (tx * 7 + ty * 13) % 6; piece(hp < GROWTH.hp ? 'arco' : 'panal', x, Y((ty + 1) * TILE), .235, n * 1.047 + (ty % 5 - 2) * .06); }
  }, coat(g, time) {
    // Covered in honey: over the hull, with what is left of it under the ship.
    const p = g.player; if (!(p.mire > 0)) return; const x = X(p.x), y = Y(p.y), u = time * 2 % 1, all = Math.min(1, p.mire * 4); piece('cubierta', x - 3, y - 6, .19, 0, all, .15 + .018 * Math.sin(time * 8)); piece('perlas', x - 28 - 20 * u, y + 9, .09, 0, 1 - u); lamp(p.x, p.y, 70, [1.6, 1, .2], all * .7); box(E, x - 30, y + 25, 60, 3.4, '#1d1408'); box(E, x - 30, y + 25, 60 * p.mire / p.mired, 3.4, '#ffc24a');
  } };
}
