// The pieces that the bosses call to protect themselves, and what ties them to their owner. Their rules are in rules/weakness.js.
import { INK } from './pixel.js';
const LOOK = { pylon: ['obelisk', 'violet', '#c65cff', [1.1, .5, 1.7]], tentacle: ['tentacles', 'rose', '#ff5fd0', [1.3, .4, 1.1]], hourglass: ['spiral', 'cyan', '#5fdcff', [.4, 1.3, 1.7]], artery: ['tumour', 'rose', '#ff5a6a', [1.7, .4, .4]] };
export function createBossShow({ A, Nn, E, S, energy, ring, line, block, lamp, sprite, puff, X, Y }) {
  const cord = (x, y, u, v, c, time, thick = 1) => { for (const [w, col, a] of [[5 * thick, c, .28], [1.6 * thick, '#ffffff', .75]]) { E.globalAlpha = a; E.strokeStyle = col; E.lineWidth = w; E.beginPath(); for (let i = 0; i <= 12; i++) { const k = i / 12, s = Math.sin(k * 3.14) * Math.sin(k * 9 - time * 9) * 7; E.lineTo(x + (u - x) * k + s * .5, y + (v - y) * k + s); } E.stroke(); } E.globalAlpha = 1; };
  const life = (f, x, y, c) => { block(x - 21, y, 42, 5, INK); block(x - 20, y + 1, 40 * Math.max(0, f.hp / f.maxHp), 3, c); };
  const still = (id, f, x, y, time, z) => { const s = S.decor[id].frames, q = s[Math.floor(time * (S.decor[id].fps || 7) + f.seed) % s.length], w = q.w * z, h = q.h * z; for (const [k, n] of [[A, 'a'], [E, 'e']]) k.drawImage(q[n], x - w / 2, y - h / 2, w, h); return h; };
  // True when it has drawn it.
  return (g, f, time, moving) => {
    const x = X(f.x), y = Y(f.y), o = g.foes.find(q => q.id === f.of), hit = f.flash > 0;
    if (f.kind === 'mirror') { S.giants.draw({ a: A, n: Nn, e: E }, 'quartz', time, x, y, f.dir, { z: .55, alpha: .9 }); E.globalAlpha = .3; energy.burst('cyan', x, y, 90, time * .4, .3); E.globalAlpha = 1; ring(x, y, 106, hit ? '#ffffff' : '#7fe0ff', 1.6, time * .2 % 1, time * .2 % 1 + .4, .6); life(f, x, y - 86, '#7fe0ff'); lamp(f.x, f.y, 130, [.4, 1, 1.4]); return; }
    if (f.kind === 'plate' || f.kind === 'scrap') { sprite(S.boulder, time * 3 + f.seed, x, y, 1, hit ? .5 : 0, f.kind === 'plate' ? .85 : .62); ring(x, y, f.kind === 'plate' ? 23 : 18, '#ffb23c', 1.8, time * .4 % 1, time * .4 % 1 + .55); if (f.kind === 'scrap' && o) cord(x, y, X(o.x), Y(o.y), '#8dff9a', time, .6); life(f, x, y - 30, '#ffb23c'); lamp(f.x, f.y, 90, [1.4, .9, .3]); return; }
    if (f.kind === 'sphere') { if (o) cord(x, y, X(o.x), Y(o.y), '#ffcf4a', time); energy.burst('gold', x, y, 34 + Math.sin(time * 7 + f.seed) * 3, time, .9); for (const k of [A, E]) { const t = k.createRadialGradient(x - 4, y - 5, 1, x, y, 15); t.addColorStop(0, '#fffbe0'); t.addColorStop(.45, hit ? '#ffffff' : '#ffb347'); t.addColorStop(1, '#7a3408'); k.fillStyle = t; k.beginPath(); k.arc(x, y, 14, 0, 6.2832); k.fill(); } ring(x, y, 20, '#ffe9a0', 1.4, 0, 1, .4); life(f, x, y - 30, '#ffcf4a'); lamp(f.x, f.y, 110, [1.7, 1.2, .4]); return; }
    const [id, tone, c, l] = LOOK[f.kind]; if (o && f.kind !== 'hourglass') cord(x, y, X(o.x), Y(o.y), c, time);
    energy.burst(tone, x, y, 44 + Math.sin(time * 6 + f.seed) * 4, time * .5, hit ? .95 : .55); const shake = f.mark > 0 ? Math.random() * 4 - 2 : 0, h = still(id, f, x + shake, y, time, f.kind === 'tentacle' ? 1.3 : f.kind === 'artery' ? 1.4 : 1);
    if (f.kind === 'tentacle' && f.mark > 0) line(E, x, y, x + Math.cos(f.a) * 120, y + Math.sin(f.a) * 120, Math.floor(time * 14) % 2 ? '#ff4433' : '#ffa64d', 2);
    // The sand that is left, all round it.
    if (f.kind === 'hourglass') { const u = Math.max(0, f.left / 8); ring(x, y, 50, '#0b1c2c', 7); ring(x, y, 50, u < .35 ? '#ff5a4a' : '#5fdcff', 4, 0, u); for (let i = 0; i < 12; i++) { const a = i * .5236 - time * 1.4; line(E, x + Math.cos(a) * 58, y + Math.sin(a) * 58, x + Math.cos(a) * 65, y + Math.sin(a) * 65, c, 1.5); } }
    if (moving && Math.random() < .3) puff({ look: 'spark', x: f.x + (Math.random() - .5) * 34, y: f.y + (Math.random() - .5) * 34, vx: 0, vy: -40, life: .5, c }); life(f, x, y - h / 2 - 9, c); lamp(f.x, f.y, 150, l);
  };
}
// The shell of a boss that cannot be hurt now.
export const shell = ({ E, ring }, f, x, y, w, h, time) => { const k = h / w; E.globalAlpha = .12; E.fillStyle = '#9fc8ff'; E.beginPath(); E.ellipse(x, y, w, h, 0, 0, 6.2832); E.fill(); E.globalAlpha = 1; ring(x, y, w, '#9fc8ff', 2, 0, 1, k, .5); for (let i = 0; i < 3; i++) { const a = (time * (i % 2 ? -.18 : .24) + i / 3) % 1; ring(x, y, w + i * 3, '#ffffff', 1.6, (a + 1) % 1, (a + 1) % 1 + .14, k, .8); } };
