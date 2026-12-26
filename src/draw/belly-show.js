// The inside of The Trench. From back to front: the hollow, what holds the organ and the organ, the glands and their drops; then the ship and its shots, drawn by view.js; then the walls, which hide where everything hangs from.
// The acid is light and lens, not a picture: it is made in draw/acid.js over the finished scene. The pictures are the author's, at their own size.
import { BELLY } from '../data/index.js';
import { bringAll } from './pictures.js';
import { roofAt, floorAt, acidAt } from '../rules/belly.js';
const K = BELLY.k, W = BELLY.size[0] * K, H = BELLY.size[1] * K, AT = [50 * K, 15 * K]; // where the hollow goes in the picture (scripts/belly.py)
export const INSIDE = [W, H, 1 / K];
// Past its edges the picture goes on, mirrored: a wide screen sees more of it, not a larger one.
export function mirrored(layers, pic, x, y, w, h, wide, tall) { for (const [c, l] of layers) for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const u = x + i * w, v = y + j * h; if (u > wide || v > tall || u + w < 0 || v + h < 0) continue; c.save(); c.translate(i ? 2 * (i > 0 ? x + w : x) : 0, j ? 2 * (j > 0 ? y + h : y) : 0); c.scale(i ? -1 : 1, j ? -1 : 1); c.drawImage(pic[l], x, y, w, h); c.restore(); } }
export function createBellyShow({ A, Nn, E, energy, line, lamp, puff, X, Y }) {
  // The back wall is painted for the dark: here it has the light of the organ and of the acid.
  let deep = null, pics = null, asked = false, glass = null; const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']];
  const get = () => { if (!asked) { asked = true; bringAll('giants/belly').then(p => { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const k = c.getContext('2d'); k.drawImage(p.walls.a, 0, 0, 1024, 512); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#fff'; k.fillRect(0, 0, 1024, 512); k.globalCompositeOperation = 'destination-over'; k.fillStyle = '#000'; k.fillRect(0, 0, 1024, 512); glass = c; deep = document.createElement('canvas'); deep.width = p.cavity.a.width; deep.height = p.cavity.a.height; const d = deep.getContext('2d'); d.drawImage(p.cavity.a, 0, 0); d.globalCompositeOperation = 'color-dodge'; d.fillStyle = '#7a7278'; d.fillRect(0, 0, deep.width, deep.height); d.globalCompositeOperation = 'destination-in'; d.drawImage(p.cavity.a, 0, 0); pics = p; }, e => { console.error(e); asked = false; }); } return pics; };
  // A piece: where its pivot goes, how wide it is, which part of it is the pivot, its turn.
  function put(key, x, y, w, ax, ay, a = 0, { alpha = 1, h, glow = 0, only } = {}) { const q = pics[key], high = h ?? q.a.height * w / q.a.width; for (const [c, l] of LAYERS) { if (only && l !== only) continue; c.save(); c.globalAlpha = alpha; c.translate(x, y); c.rotate(a); c.imageSmoothingQuality = 'high'; c.drawImage(q[l], -w * ax, -high * ay, w, high); if (glow && l === 'e') { c.globalCompositeOperation = 'lighter'; c.globalAlpha = glow; c.drawImage(q.a, -w * ax, -high * ay, w, high); } c.restore(); } }
  // A curtain of acid: first the lines where its rays will be, and then the rays, from wall to wall.
  function curtain(b, r, time) {
    const R = BELLY.ray, L = 760, fade = r.on ? Math.max(0, 1 - ((r.t - R.warn) / R.burn) ** 3) : 1, c = Math.floor(time * 13) % 2 ? '#ff4433' : '#ffa64d', mx = W / 2, my = H / 2, mid = mx * r.nx + my * r.ny, k0 = Math.floor((mid - 560 - r.c) / R.gap);
    for (let k = k0; k < k0 + 15; k++) {
      const o = r.c + (k + .5) * R.gap - mid, px = mx + r.nx * o, py = my + r.ny * o; for (const l of [A, E]) { l.save(); l.translate(X(b.x + px), Y(b.y + py)); l.rotate(r.a); }
      if (!r.on) { E.globalAlpha = .1 + r.u * .14; E.fillStyle = '#ff4433'; E.fillRect(-L, -R.half, L * 2, R.half * 2); E.globalAlpha = 1; const h = R.half * (1.5 - r.u * .5); E.fillStyle = c; for (let i = -L + time * 60 % 14; i < L; i += 14) { E.fillRect(i, -h, 7, 1.4); E.fillRect(i, h, 7, 1.4); } }
      else { const h = R.half * fade; A.fillStyle = '#1c5a10'; A.fillRect(-L, -h * .9, L * 2, h * 1.8); energy.beam('acid', -L, 0, 1, L * 2, h * 1.7, time + k * .37); energy.beam('green', -L, 0, 1, L * 2, h * .8, time * 1.5 + k); }
      for (const l of [A, E]) l.restore(); if (r.on) for (const s of [-1, 0, 1]) lamp(b.x + px - r.ny * s * 230, b.y + py + r.nx * s * 230, 150, [.6, 1.8, .3], fade);
    }
  }
  return {
    warm: get, get ready() { return !!get(); }, get mask() { return glass; },
    back(b, time, moving) {
      const x = X(b.x), y = Y(b.y), q = pics.cavity; A.fillStyle = '#08030b'; A.fillRect(0, 0, A.canvas.width, A.canvas.height); A.drawImage(deep, x + AT[0], y + AT[1], q.a.width * K, q.a.height * K);
      const [ax, ay] = b.at.map(v => v * K), out = b.s === 'spit' ? Math.min(1, b.out / 1.2) : 0, hot = Math.max(0, b.foe.flash) / .08, beat = 1 + .025 * Math.sin(time * 5) + .035 * Math.min(1, hot), far = b.len - out * 52, wane = b.size * beat, slack = wane * (1 + (1 - b.size) * .22), cord = far - 96.3 * slack, wide = 19 * b.size; // empty, it hangs longer than wide
      // Its organ hangs from a cord, and the cord from a support that the wall hides.
      const ox = x + ax + far * Math.sin(b.a), oy = y + ay + far * Math.cos(b.a);
      if (!(b.won && b.out > .5)) put('organo', ox, oy, 112 * wane, .5, .642, -b.a, { h: 112 * slack * pics.organo.a.height / pics.organo.a.width, glow: hot > 0 ? .3 * Math.min(1, hot) : 0 }); else energy.burst('gold', ox, oy, 120 * (1.5 - b.out), time * 6, Math.max(0, 1.5 - b.out));
      // The cord goes over the far lip of its opening and down into it: only the near lip hides its end.
      for (const [c, l] of LAYERS) { c.save(); c.translate(x + ax, y + ay); c.rotate(-b.a); c.beginPath(); c.rect(-60, -20, 120, cord + 20); c.ellipse(0, cord, 8.7 * wane, 3 * wane, 0, 0, Math.PI); c.clip(); c.imageSmoothingQuality = 'high'; c.drawImage(pics.tendon[l], -wide / 2, -12, wide, cord + 17); c.restore(); } put('anclaje', x + ax, y + ay + 5, 150, .47, .74);
      // About to fire, it swells with light. Hidden, its opening glows.
      if (b.s === 'in') { if (!b.guard && b.gun < .45) energy.burst('green', ox, oy, 26 + (1 - b.gun / .45) * 60, time * 7, 1 - b.gun / .45); if (b.up > .3) { energy.burst('green', x + ax, y + ay + 20, 60 + 16 * Math.sin(time * 14), time * 3, b.up); lamp(b.x + ax, b.y + ay + 30, 260, [.7, 1.8, .3], b.up); } if (b.rays) curtain(b, b.rays, time); }
      const pulse = .85 + .15 * Math.sin(time * 5) + (1 - b.life) * .3 * Math.sin(time * 17); if (!out) { lamp(b.foe.x, b.foe.y, 250, [1.9 * pulse, 1.05 * pulse, .35]); if (hot > 0) lamp(b.foe.x, b.foe.y, 210, [2, 1.6, .9]); } if (moving && b.life < .5 && b.s === 'in' && Math.random() < .25) puff({ look: 'fire', x: b.foe.x + (Math.random() - .5) * 60, y: b.foe.y + (Math.random() - .5) * 60, r: 4 + Math.random() * 5, life: .6, vy: -20 });
      for (const o of b.glands) { const lean = Math.max(-.5, Math.min(.5, Math.atan2(roofAt(o.x + 22) - roofAt(o.x - 22), 44))) * .75, u = o.charge, gx = x + o.x, gy = y + o.y + 14; put('glandula', gx, gy, o.w * (1 + .05 * u), .5, .82, lean); if (u) { put('gota', gx - Math.sin(lean) * 6, gy + 3, 4 + u * 15, .5, .1, 0, { alpha: .92 }); energy.burst('green', gx, gy + 6, 8 + u * 20, time * 3, u * .55); lamp(b.x + o.x, b.y + o.y + 18, 70, [.6 * u, 1.5 * u, .3 * u]); } }
      for (const o of b.drops) { const dx = x + o.x, dy = y + o.y, g = E.createLinearGradient(0, dy - 20 - o.v * .16, 0, dy); g.addColorStop(0, '#a8ff3c00'); g.addColorStop(1, '#c8ff6a90'); E.fillStyle = g; E.fillRect(dx - 1.1, dy - 20 - o.v * .16, 2.2, 20 + o.v * .16); put('gota', dx, dy, o.r * 2.15, .5, .65, 0, { alpha: .94 }); lamp(b.x + o.x, b.y + o.y, 60, [.5, 1.3, .25]); }
    },
    front(b, W_, H_, time) {
      const x = X(b.x), y = Y(b.y); for (const q of b.ripples) { const u = q.t / .42; if (u < 1) put('salpicadura', x + q.x, y + q.y + 3, 26 + 46 * u, .5, .93, 0, { alpha: (1 - u) * .9, h: (12 + 30 * Math.sin(u * 2.6)) }); if (q.t < .6) lamp(b.x + q.x, b.y + q.y, 120, [.5, 1.5, .3], 1 - q.t / .6); }
      const step = 150; for (let i = 60; i < W; i += step) lamp(b.x + i, b.y + acidAt(b, i) + 6, 150, [.16, .62, .16]);
      mirrored(LAYERS, pics.walls, x, y, W, H, W_, H_);
      // The way out opens.
      if (b.s === 'spit') { const u = Math.min(1, b.out / 1.2), ex = x + BELLY.exit[0] * K, ey = y + BELLY.exit[1] * K; energy.burst('gold', ex, ey, 30 + 150 * u, time * 2, u); energy.burst('orange', ex, ey, 60 + 210 * u, -time, u * .6); lamp(b.x + BELLY.exit[0] * K, b.y + BELLY.exit[1] * K, 330 * u, [2, 1.4, .7]); }
    },
    // What the pass of the acid needs. `X0`, `Y0`: corner of the screen in the world.
    acid(b, X0, Y0, wide, tall) {
      let l = 45, r = 908; const y = b.level, inside = v => roofAt(v) < y && y < floorAt(v); while (l < 900 && !inside(l)) l += 4; while (r > l && !inside(r)) r -= 4;
      return { mask: glass, view: [X0 - b.x, Y0 - b.y, wide, tall], level: y, t: b.t, span: [l, r], rip: b.ripples.filter(q => q.wet).slice(-10).map(q => [q.x, q.t, 1]), lamp: [b.foe.x - b.x, b.foe.y - b.y, b.s === 'in' ? 1 : .3] };
    },
  };
}
