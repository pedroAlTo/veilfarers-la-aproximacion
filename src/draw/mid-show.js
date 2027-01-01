// The ships of the middle (rules/midboss.js): the author's pieces, hung as rules/mid-pose.js says and never enlarged, and what they throw. Lights, rays and lines are made here, with the light of the game.
// Its weak point has no mark: it lights up when it is hit.
import { MIDS, MID, FOES } from '../data/index.js';
import { rig } from '../rules/mid-pose.js';
import { spotOf } from '../rules/midboss.js';
import { bringAll } from './pictures.js';
import { free, rack } from './shelf.js';
const { sin, cos, min, max, hypot, atan2, random, floor } = Math, BEHIND = new Set(['guide', 'link', 'target', 'gravity']), clamp = (v, a, b) => max(a, min(b, v));
const TINT = { cyan: '#5fdcff', violet: '#b48bff', orange: '#ffa04a', gold: '#ffcf5a', rose: '#ff7ad8', green: '#8dffa0', red: '#ff6a50' };
// How the tendril of the Bramblemaw is drawn: from its pin to its tip, in parts of its picture.
const TENDRIL = [.09, .77, .78, .06];
export function createMidShow({ A, Nn, E, energy, ring, line, block, lamp, puff, X, Y, INK }) {
  const held = rack(5, s => free(s.pics)), LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], loose = [];
  function get(n) { let s = held.get(n); if (!s) { s = held.set(n, { pics: null }); bringAll('giants/' + MIDS[n].id.replace('mid', 'mid-')).then(p => { if (s.gone) free(p); else s.pics = p; }, e => { console.error(e); held.delete(n); }); } return s.pics; }
  const blink = time => floor(time * 13) % 2 ? '#ff4433' : '#ffa64d';
  function dash(x0, y0, x1, y1, time, c, w, alpha) { const L = hypot(x1 - x0, y1 - y0) || 1, u = (x1 - x0) / L, v = (y1 - y0) / L; E.globalAlpha = alpha; for (let d = time * 90 % 16 - 8; d < L; d += 16) { const a = max(0, d), b = min(L, d + 8); if (b > a) line(E, x0 + u * a, y0 + v * a, x0 + u * b, y0 + v * b, c, w); } E.globalAlpha = 1; }
  // One piece on the three layers. `at`: what places it. `glow`: how lit it is, over its own light.
  function lay(q, at, u, v, w, h, alpha, glow) { for (const [c, l] of LAYERS) { c.save(); at(c); c.globalAlpha = alpha; c.imageSmoothingQuality = 'high'; c.drawImage(q[l], -u * w, -v * h, w, h); if (glow > 0 && l === 'e') { c.globalCompositeOperation = 'lighter'; c.globalAlpha = glow * alpha; c.drawImage(q.a, -u * w, -v * h, w, h); } c.restore(); } }
  function hull(f, pics, b, side, glow) { const x = X(f.x), y = Y(f.y); for (const p of b.stack) { if (p.alpha < .01) continue; lay(pics['p' + p.part], c => { c.translate(x, y); c.scale(side, 1); c.rotate(b.rot); c.scale(b.scale, b.scale); c.translate(p.x, p.y); c.rotate(p.r); c.scale(1, p.side); }, p.pivot[0], p.pivot[1], p.w, p.h, p.alpha, glow); } }
  const segment = (o, h, ray, time) => { const a = atan2(o.y2 - o.y, o.x2 - o.x), L = hypot(o.x2 - o.x, o.y2 - o.y); for (const c of [A, E]) { c.save(); c.translate(X(o.x), Y(o.y)); c.rotate(a); if (c === A) { c.globalAlpha = .5 * o.alpha; c.fillStyle = '#1a1028'; c.fillRect(0, -h * .32, L, h * .64); } else { c.globalAlpha = o.alpha; energy.beam(ray, 0, 0, 1, L, h, time); } c.restore(); } };
  const area = (x, y, r, c, a, b) => { const t = E.createRadialGradient(x, y, 0, x, y, r); t.addColorStop(0, c + a); t.addColorStop(.78, c + b); t.addColorStop(1, c + '00'); E.fillStyle = t; E.beginPath(); E.arc(x, y, r, 0, 7); E.fill(); };
  function thing(o, s, pics, time, moving, b) {
    const x = X(o.x), y = Y(o.y), k = o.alpha ?? 1, L = s.light, tone = s.tone, tint = TINT[tone]; switch (o.kind) {
      case 'sprite': { const [w, h] = s.parts[o.j], W = o.w, H = W * h / w; if (o.glow && k > .05) energy.burst(tone, x, y, W * (o.hit > 0 ? .8 : .55), time * 5 + o.x * .01, k * (o.hit > 0 ? .5 : .22)); lay(pics['p' + o.j], c => { c.translate(x, y); c.scale(o.side, 1); c.rotate(o.r); }, .5, .5, W, H, k, 0); if (o.hit > 0) { lamp(o.x, o.y, W * 1.5, L, k * .8); if (moving && random() < .3) puff({ look: 'spark', x: o.x + (random() - .5) * W * .6, y: o.y + (random() - .5) * H * .6, vx: o.side * (30 + random() * 40), vy: (random() - .5) * 40, life: .35, c: tint }); } break; }
      case 'dot': energy.burst(tone, x, y, o.w * 1.7, time * 8, 1); energy.burst(tone, x, y, o.w * .9, -time * 9, 1); lamp(o.x, o.y, 80, L); break;
      case 'beam': { const h = max(1, o.hit) * (o.thin ? 2.5 : 3.1) * (.94 + .06 * sin(time * 41)); segment(o, h, s.ray, time); energy.burst(tone, x, y, h * 1.5, time * 9, k); if (!o.thin) energy.burst(tone, X(o.x2), Y(o.y2), h * (o.wall ? 1.7 : 1.2), -time * 8, k); const n = min(6, 1 + floor(hypot(o.x2 - o.x, o.y2 - o.y) / 110)); for (let i = 0; i <= n; i++) lamp(o.x + (o.x2 - o.x) * i / n, o.y + (o.y2 - o.y) * i / n, 120, L, k); if (o.wall && moving && random() < .6) puff({ look: 'spark', x: o.x2, y: o.y2, vx: (random() - .5) * 160, vy: (random() - .5) * 160, life: .3, c: tint }); break; }
      case 'guide': dash(x, y, X(o.x2), Y(o.y2), time, blink(time), 2, clamp(k, 0, 1)); break;
      case 'target': { E.globalAlpha = .13 * k; E.fillStyle = tint; E.beginPath(); E.arc(x, y, o.r, 0, 7); E.fill(); E.globalAlpha = 1; for (let i = 0; i < 8; i++) { const a = i / 8 + time * .12; ring(x, y, o.r, blink(time), 2, a % 1, a % 1 + .07, 1, k); } ring(x, y, o.r * (1.9 - b.Q), tint, 1, 0, 1, 1, .5 * k); break; }
      case 'link': { const u = X(o.x2), v = Y(o.y2); line(A, x, y, u, v, INK, o.w + 3); line(A, x, y, u, v, '#7f8896', o.w); line(Nn, x, y, u, v, '#8080ff', o.w + 3); line(E, x, y, u, v, INK, o.w + 3); E.globalAlpha = .35; line(E, x, y, u, v, tint, o.w * .8); E.globalAlpha = 1; break; }
      // Each stretch of the bramble is its own tendril.
      case 'vine': { const [w, h] = s.parts[1], [a, c, d, e] = TENDRIL, L2 = hypot(o.x2 - o.x, o.y2 - o.y), long = hypot((d - a) * w, (e - c) * h), z = L2 / long * 1.12, lean = atan2((e - c) * h, (d - a) * w), q = atan2(o.y2 - o.y, o.x2 - o.x); lay(pics.p1, g => { g.translate(x, y); g.rotate(q - lean); }, a, c, w * z, h * z, 1, 0); break; }
      case 'flare': energy.burst(tone, x, y, o.r * 1.1, time * 4 + o.x, k * .8); break;
      case 'pulse': energy.burst('orange', x, y, o.r * 1.35, time * 5, .85 * k); ring(x, y, o.r, '#ffeecc', 3, 0, 1, 1, k); ring(x, y, o.r * .82, '#ff7953', 5, 0, 1, 1, .7 * k); lamp(o.x, o.y, 210, [2, .9, .5], k); break;
      case 'acid': area(x, y, o.r * 1.15, '#8fe83a', '40', '55'); E.globalAlpha = 1; for (let i = 0; i < 5; i++) { const q = .62 * sin(i * 983 + time), a = i * 4 + time * .8; energy.burst('green', x + q * o.r * cos(a), y + q * o.r * sin(a), o.r * (.5 + .1 * sin(time * 3 + i)), time * (i % 2 ? .7 : -.6), .3 * k); } for (let i = 0; i < 9; i++) { const q = .84 * sin(i * 983 + b.a), a = i * 4 + time; ring(x + q * o.r * cos(a), y + q * o.r * sin(a), 3 + 2 * sin(i * 2 + time * 5), '#dcff8a', 1.4, 0, 1, 1, .7 * k); } lamp(o.x, o.y, o.r * 2, L, k); break;
      case 'honey': area(x, y, o.r, '#ffb52e', '26', '3c'); lamp(o.x, o.y, o.r * 1.6, L, k * .7); break;
      case 'gravity': area(x, y, o.r, '#2fe0b0', '30', '14'); for (let i = 0; i < 4; i++) { const u = ((i / 4 - time * .55) % 1 + 1) % 1, a = time * .7 + i * .3; for (const q of [0, .5]) ring(x, y, max(1, o.r * u), tint, 3.4 - 2.6 * u, (a + q) % 1, (a + q) % 1 + .32, 1, .5 * k * (1 - u * .6)); } lamp(o.x, o.y, o.r, L, k * .7); break;
      case 'edge': if (moving && random() < .4) puff({ look: 'spark', x: o.x, y: o.y, vx: (random() - .3) * 150, vy: (random() - .5) * 120, life: .3, c: tint }); break;
    }
  }
  return {
    warm: list => { for (const id of list) get(FOES[id].mid); },
    draw(g, f, time, moving) {
      const n = FOES[f.kind].mid, s = MIDS[n], pics = get(n), m = f.mid, side = m ? m.side : f.dir < 0 ? 1 : -1, b = m?.pose || rig(s, 5.9, MID.size); if (!pics) return; f.seen = { b, side };
      if (m) for (const o of m.acts) if (BEHIND.has(o.kind)) thing(o, s, pics, time, moving, b); hull(f, pics, b, side, f.flash > .03 ? .14 : 0);
      // The light of its weapons, which grows with the warning, and what lights it.
      const L = s.light, q = b.Q * .92 + b.F * .49, spot = p => { const c = cos(b.rot), z = sin(b.rot), u = p[0] * b.scale, v = p[1] * b.scale; return [f.x + side * (u * c - v * z), f.y + u * z + v * c]; }; if (m && q > .03) for (const p of b.tips) { const [x, y] = spot(p); energy.burst(s.tone, X(x), Y(y), 8 + 13 * q, time * 6, q * .85); lamp(x, y, 70, L, q); }
      lamp(f.x, f.y - 34, 150, [.75, .72, .75]); lamp(f.x - side * 60, f.y + 10, 110, L.map(v => v * .35)); if (m && b.U > .05) { const [x, y] = spotOf(f); lamp(x, y, 64, [1.7, 1.2, .6], b.U * .9); if (m.lit > 0) { const u = min(1, m.lit / .1); energy.burst('gold', X(x), Y(y), 15 + 9 * u, time * 5, .55 + .45 * u); lamp(x, y, 110, [2, 1.7, 1.2], .5 + .5 * u); } }
      if (m) for (const o of m.acts) if (!BEHIND.has(o.kind)) thing(o, s, pics, time, moving, b);
      if (moving && m && f.hp < f.maxHp / 2 && random() < .28) puff({ look: random() < .5 ? 'fire' : 'smoke', x: f.x + (random() - .5) * b.scale * 70, y: f.y + (random() - .5) * b.scale * 26, r: 4 + random() * 6, life: .7, vy: -18 });
      if (f.hp < f.maxHp) { const x = X(f.x), top = Y(f.y) - b.scale * 39 * s.parts[0][1] / s.parts[0][0] - 24; block(x - 27, top, 54, 5, INK); block(x - 26, top + 1, 52 * max(0, f.hp / f.maxHp), 3, '#ff4433'); }
    },
    // When it falls, its pieces come loose, each on its own, and burn on the way down.
    fell(f) { const n = FOES[f.kind].mid, seen = f.seen; if (!n || !seen) return; const { b, side } = seen; for (const p of b.stack) { if (p.alpha < .2) continue; const c = cos(b.rot), z = sin(b.rot), u = p.x * b.scale, v = p.y * b.scale; loose.push({ n, p, side, scale: b.scale, x: f.x + side * (u * c - v * z), y: f.y + u * z + v * c, a: b.rot + p.r, vx: side * p.x * .9 + (random() - .5) * 50, vy: p.y * 1.4 - 46 - random() * 40, spin: (random() - .5) * 3.4, t: 0, life: 1.3 + random() * .5 }); } },
    pieces(dt, moving) {
      for (const q of loose) { if (moving) { q.t += dt; q.vy += 170 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.spin * dt; if (random() < .5) puff({ look: random() < .6 ? 'fire' : 'smoke', x: q.x + (random() - .5) * 20, y: q.y + (random() - .5) * 14, r: 4 + random() * 6, life: .6, vy: -12 }); } const pics = get(q.n); if (!pics || q.t > q.life) continue; const { p } = q; lay(pics['p' + p.part], c => { c.translate(X(q.x), Y(q.y)); c.scale(q.side, 1); c.rotate(q.a); c.scale(q.scale, q.scale * p.side); }, p.pivot[0], p.pivot[1], p.w, p.h, min(1, (q.life - q.t) * 3), .1); lamp(q.x, q.y, 80, [1.6, .8, .3], .7); }
      for (let i = loose.length; i--;) if (loose[i].t > loose[i].life) loose.splice(i, 1);
    },
    clear() { loose.length = 0; },
  };
}
