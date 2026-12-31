// What each ship of the middle does in its turn, also by the author, number by number (rules/mid-pose.js). It says what there is at an instant; rules/midboss.js puts it in the game.
// Each thing: `kind`, where it is, in the measures of the stage of 1200 × 560, and `hit`, how far it hurts, if it does. `id`: which one it is, from one instant to the next; `of`: the one it depends on. What flies stops at the walls.
//   sprite: a piece (`j`) that flies · dot: a ball of light · beam, vine: from x, y to x2, y2 · edge: a blade of the ship itself · acid, honey, gravity, pulse: a round place · guide, target: only a warning · link, flare: only seen.
import { rig, point, ramp, win, lim, turn, GO, OPEN } from './mid-pose.js';
const { sin, cos, PI, abs, atan2 } = Math, TAU = 2 * PI, BOTH = [-1, 1];
// `pose`: how the ship is at another instant of the same turn. `b.big`: how much larger the ship is than the stage; `b.floor`: where the ground is, for what bounces.
export function events(s, b, pose = t => rig(s, t, 1)) {
  const { n, t, a, x: X, P } = b, all = [], u = t - GO, active = u >= 0 && u < 2.2, warn = win(t, 1.04, 1.37, 2.13, 2.22); if (t < 1.035 || t >= OPEN + .01) return all;
  const add = o => { if (o.alpha == null || o.alpha > .002) all.push({ hit: 0, ...o }); };
  const sprite = (id, j, x, y, w, r = 0, hit = .32 * w, alpha = 1, glow = .34, more) => { if (x < -w || y < -w || y > 560 + w || alpha < .005) return; add({ kind: 'sprite', id, j, x, y, w, r, hit, alpha, glow, fly: hit > 0, ...more }); };
  const orb = (id, x, y, w, r, hit, more) => sprite(id, 2, x, y, w, r, hit, 1, .34, more), star = (id, x, y, w, r, more) => orb(id, x, y, w, r, w * .34, more), beam = (x, y, x2, y2, hit = 7, alpha = 1, more) => add({ kind: 'beam', x, y, x2, y2, hit, alpha, ...more }), guide = (x, y, x2, y2, alpha = 1) => add({ kind: 'guide', x, y, x2, y2, alpha });
  const field = (x, y, r, kind = 'acid', alpha = 1, hit = r, of) => { if (r > 0) add({ kind, x, y, r, hit, alpha, of }); }, flare = (x, y, r, alpha = 1, of) => { if (r > 0) add({ kind: 'flare', x, y, r, alpha, of }); }, link = (x, y, x2, y2, w = 3, of) => add({ kind: 'link', x, y, x2, y2, w, of }), dot = (id, x, y, w) => add({ kind: 'dot', id, x, y, w, hit: w * .65, fly: true }), edge = (x, y, hit) => add({ kind: 'edge', x, y, hit });
  const muzzle = i => b.tips[i] ? point(b, ...b.tips[i]) : point(b, -46, 0), [x, y] = point(b, -44, 0), lane = (yy, r = 32, p = warn) => { r *= b.big || 1; for (const d of BOTH) guide(838, yy + d * r, 35, yy + d * r, p); }, tip = point(b, ...s.weak);
  switch (n) {
    case 1: lane(280, 43); if (active) for (const q of b.tips) edge(...point(b, ...q), 11); break;
    case 2: for (const d of BOTH) {
      const [ex, ey] = point(b, 7 - 42 * P, -d * (28 + 21 * P)); if (warn) guide(ex, ey, -10, ey - d * 41, warn); if (!active) continue; const on = win(u, 0, .07, .45, .65) + win(u, .94, 1.01, 1.48, 1.65); if (on > 0) beam(ex, ey, -10, ey - d * 41, 8 * on, on);
      for (let j = 0; j < 2; j++) { const z = (u - .43 - .43 * j) / 1.07; if (z >= 0 && z <= 1) dot(`${d}${j}`, ex - 895 * z, ey - d * (30 * z + sin(z * PI) * 59), 11); }
    } break;
    case 3: { const [xx, yy] = muzzle(0); if (warn) guide(xx, yy, 193, 165, warn); if (active) { edge(xx, yy, 22); flare(xx - 18, yy, 18, .8); } break; }
    case 4: {
      if (warn) guide(x, y, -4, 280, warn); if (!active) break; const d = win(u, 0, .71, 1.12, 2.07), [r, q] = tip, xx = x - 692 * d, yy = 280 + 13 * sin(PI * d); link(r, q, xx, yy, 2.6, 'hook'); sprite('hook', 1, xx, yy, 58, 0, 15, win(u, 0, .07, 1.91, 2.06));
      if (u > .39) orb('mine', 160 + 690 * ramp(u, .8, 2.05), 280 + 125 * (1 - ramp(u, .35, .92)), 34, u * 3, 14); break; }
    case 5: if (warn) guide(x, y, -1, 283, warn); if (active) { if (u <= .96) orb('tooth', 835 - u * 1065, 280, 54, 0, 9); if (u < 1) guide(x, y, 118, 280, .73); if (u > .5 && u < 1.44) for (const q of b.tips) edge(...point(b, ...q), 12); } break;
    case 6: for (const d of BOTH) {
      const xx = 237, yy = 280 + d * 107, id = 'cyst' + d; if (warn) field(xx, yy, 33, 'target', warn, 0); if (!active) continue; if (u < .94) { const q = ramp(u, 0, .95); star(id, x + (xx - x) * q, 280 + d * (107 * q + 35 * sin(q * PI)), 34, u * 2); continue; }
      const h = win(u, .94, 1.21, 1.84, 2.18); field(xx, yy, (66 + 9 * sin(9 * u)) * h, 'acid', .72 * h, undefined, id); for (let i = 0; i < 6; i++) flare(xx + 52 * sin(i * 1.047 + u), yy + 47 * cos(i * 1.047 + u), 16, h * .45, id);
    } break;
    case 7: {
      const xx = 637, yy = 280, q = win(t, 1.12, 1.93, 4.07, 4.39); sprite('prism', 2, x + (xx - x) * q, yy, 47, 0, 0, q, .63); if (warn) { guide(x, y, xx, yy, warn); for (const d of BOTH) guide(xx, yy, 0, yy + d * 159, warn); }
      if (active) { const h = win(u, 0, .17, 1.51, 1.76); if (h > .015) { beam(x, y, xx, yy, 8 * h, h); for (const d of BOTH) beam(xx, yy, -10, yy + d * 159, 7 * h, h); } } break; }
    case 8: if (warn) field(...tip, 45, 'target', warn, 0); for (let j = 0; j < 2; j++) for (let i = 0; i < 11; i++) { const m = u - j * .45 - i * .019; if (m < 0 || m > 1.5) continue; const r = 35 + 621 * m, d = PI + (i - 5) * .135 + (j ? -.18 : .18) * sin(m * 4); star(`${j}/${i}`, tip[0] + r * cos(d), tip[1] + r * sin(d), 24, m * (j ? 6 : -6)); } break;
    case 9: for (let i = -1; i <= 1; i++) { if (warn) guide(x, y, -10, 280 + i * 161, warn); if (active) { const d = (u - .125 * abs(i)) / 1.51; if (d > 0 && d <= 1) orb('needle' + i, x - 927 * d, 280 + i * 174 * d, 64, -i * .18, 9); } } break;
    case 10: for (let i = 0; i < 7; i++) { if (i === 2) continue; const q = ramp(t, 1.06, 2.13), xx = 70 + 139 * i, yy = 143 + 13 * cos(i * 1.5); if (warn) guide(xx, yy, xx, 500, warn); const r = lim((u - .086 * (6 - i)) / 1.14); if (r < 1) sprite('flake' + i, 2, x + (xx - x) * q, yy + 520 * r * r, 32, 1.3 * a + i, u >= 0 ? 11 : 0, q); } break;
    case 11: for (let i = 0; i < 3; i++) {
      const low = b.floor ?? 445, o = pose(2.2 + i * .42), from = point(o, ...o.tips[0]), z = (u - .42 * i) / 1.32; if (warn && i === 0) { guide(...from, 413, low, warn); guide(413, low, 0, 271, warn); } if (z < 0 || z >= 1) continue;
      const yy = z < .5 ? from[1] + (low - from[1]) * 4 * z * z : low - 183 * (1 - (2 - 2 * z) ** 2); star('slag' + i, from[0] - 886 * z, yy, 36, i + z * 6); if (abs(z - .5) < .065) flare(from[0] - 886 * .5, low + 1, 60, 1 - abs(z - .5) * 15, 'slag' + i);
    } break;
    case 12: if (warn) lane(280, 82); if (active && u < 1.95) { const xx = 830 - 462 * u, d = 63 + 18 * sin(4 * u), q = 31 * sin(3 * u); beam(xx - q, 280 - d, xx + q, 280 + d, 6, 1, { of: 'coil', thin: true }); for (const j of BOTH) star('coil', xx + j * q, 280 + j * d, 32, u * j * 4); } break;
    case 13: {
      const cx = 259, cy = 280; if (warn) field(cx, cy, 32, 'target', warn, 0); if (!active) break; const q = ramp(u, 0, .6), size = win(u, .54, 1.23, 1.83, 2.2);
      const grow = (xx, yy, r, l, i) => { if (i < 0 || size <= .03) return; const [hx, hy] = turn(l * size, 0, r), a = xx + hx / b.kx, c = yy + hy / b.ky; add({ kind: 'vine', x: xx, y: yy, x2: a, y2: c, w: 4 + i * 2, hit: 4 + i * 1.5, of: 'seed' }); if (i === 0) star('tip' + r.toFixed(2), a, c, 13, r, { of: 'seed', fly: false }); else { grow(a, c, r - .46, l * .7, i - 1); grow(a, c, r + .79, l * .59, i - 1); } };
      for (const d of BOTH) grow(cx, cy, d > 0 ? 1.84 : -1.84, 61, 2); star('seed', x + (cx - x) * q, cy, 34, TAU * q); break; }
    case 14: if (warn) for (const d of BOTH) guide(770, 280 + d * 136, 130, 280 - d * 96, warn); for (let j = 0; j < 2; j++) { const q = (u - j * .57) / 1.52; if (q < 0 || q > 1) continue; for (const d of BOTH) orb(`pod${j}${d}`, 839 - q * 931, 280 + d * 137 * sin(2 * PI * q), 37, d * cos(2 * PI * q) * -.58, 10); } break;
    case 15: for (let i = 0; i < 3; i++) { const m = u - .43 * i, y0 = 178 + 104 * i; if (m < 0) guide(834, y0, -10, y0, win(t, 1.08 + i * .28, 1.62 + i * .28, 2.16 + i * .43, 2.21 + i * .43)); if (m >= 0 && m < 1.16) orb('spear' + i, 836 - m * 800, y0, 85, 0, 10); } break;
    case 16: { const z = win(t, 1.08, 1.85, 4.07, 4.36), xx = 523, yy = 143, yy2 = 410; if (warn) { guide(...tip, xx, yy, warn); guide(xx, yy, 0, yy2, warn); } if (active) { const h = win(u, .01, .14, 1.53, 1.91); if (h > .01) { beam(...tip, xx, yy, 8 * h, h); beam(xx, yy, 0, yy2, 9 * h, h); } } sprite('mirror', 2, x + (xx - x) * z, y + (yy - y) * z, 54, .24, 0, z); break; }
    case 17: if (warn) lane(189, 44); if (u > .39 && u < .95) lane(375, 43, .9); if (active) for (const p of b.tips) { const q = point(b, ...p); edge(...q, 12); flare(...q, 16); } break;
    case 18: if (u > .3 && u < 1.12) guide(x, 280, 15, 280, win(u, .3, .53, 1.05, 1.12)); if (u >= 1.12 && u < 2.2) dot('needle', x - (u - 1.12) * 863, 280, 16); for (const d of BOTH) {
      const xx = d < 0 ? 300 : 218, yy = 280 + d * 126, q = ramp(u, 0, .87), id = 'honey' + d; if (warn) field(xx, yy, 41, 'target', warn, 0); if (!active) continue; if (u < .9) { star(id, x - (x - xx) * q, 280 + d * q * 126, 39, u * d); continue; }
      const p = win(u, .85, 1.12, 1.94, 2.2); field(xx, yy, 94 * p, 'honey', p * .9, 0, id); for (let i = 0; i < 7; i++) sprite(id + i, 2, xx + 56 * sin(TAU * i / 7) / b.kx, yy + 56 * cos(TAU * i / 7) / b.ky, 40, i * PI / 6, 0, p * .6, .34, { of: id });
    } break;
    case 19: if (warn) for (const d of BOTH) guide(x, y, 479, 280 + d * 95, warn); for (let j = 0; j < 2; j++) { const q = (u - j * .23) / 1.83; if (q > 0 && q < 1) for (const d of BOTH) orb(`larva${j}${d}`, 829 - 890 * q, 280 + d * 106 * sin(q * PI * 3.1), 54, -d * .62 * cos(PI * q * 3.1), 12); } break;
    case 20: { const h = win(u, 0, .18, 1.75, 2.05); if (warn) { guide(...tip, 0, 103, warn); guide(...tip, 0, 447, warn * .5); } if (h > 0) beam(...tip, 0, 103 + 344 * ramp(u, .09, 1.84), 9 * h, h); break; }
    case 21: if (warn) for (const d of BOTH) guide(x, y, 192, 280 + d * 86, warn); if (active) { const q = lim(u / 2.13); sprite('crescent', 2, x - 741 * sin(q * PI), 280 - 92 * sin(q * TAU), 61, PI + .28 * cos(q * TAU) + PI * ramp(q, .42, .55), 20, 1, .8); } break;
    case 22: if (warn) field(515, 280, 35, 'target', warn, 0); if (active) { const q = u / .73; if (q < 1) star('pearl', x + (515 - x) * q, 280, 47, 3 * u); else { const r = u - .73; flare(515, 280, 52, 1 - r * 2, 'pearl'); for (let i = -1; i < 2; i++) star('shard' + i, 515 - 444 * r, 280 + 124 * r * i, 24, i * r * 3, { of: 'pearl' }); } } break;
    case 23: for (let i = 0; i < 3; i++) { const e = [0, -155, 155][i], d = u - .41 * i, o = pose(2.2 + .41 * i), [xx, yy] = point(o, ...o.tips[i]); if (d < 0) guide(xx, yy, 0, 280 + e, win(t, 1.05 + i * .29, 1.41 + i * .29, 2.18 + .41 * i, 2.2 + .41 * i)); if (d >= 0 && d <= 1.35) { const h = d / 1.35; orb('missile' + i, xx - 961 * h, yy + (280 + e - yy) * h * 1.14, 48, -atan2(280 + e - yy, 843), 12); } } break;
    case 24: {
      const q = win(t, 1.13, 2.33, 3.98, 4.38), xx = x + (268 - x) * q, yy = 280 + 45 * sin(a * 2); if (warn) field(268, yy, 107, 'target', warn * .65, 0);
      if (active && q > .4) { link(xx, yy, x, y, 2, 'anchor'); field(xx, yy, 149 * q, 'gravity', q * .8, 0, 'anchor'); const energy = win(u, 1.2, 1.46, 1.64, 1.78); if (energy > 0) field(xx, yy, energy * 96, 'pulse', .9 * energy, undefined, 'anchor'); } if (q > .005) sprite('anchor', 2, xx, yy, q * 48, t * 3, active ? q * 16 : 0, q, .34, { fly: false }); break; }
  }
  return all;
}
