// Paints pieces of the map pixel by pixel, in world coordinates, so rock, metal and crystal run on from tile
// to tile without repeating. Gives colour, surface direction and glow, like the sprites.
import { Z, sheet, toCanvases } from './pixel.js';
import { at, soft, rough, rock, shard } from './noise.js';
import { TILE, SOLID, CRACKED, PANEL, GATE } from '../rules/world.js';
const T = TILE * Z, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t), hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), ramp = list => { const c = list.map(hex); return Array.from({ length: 12 }, (_, i) => { const u = i / 11 * (c.length - 1), k = Math.min(c.length - 2, Math.floor(u)); return mix(c[k], c[k + 1], u - k); }); };
export const MATERIALS = [
  { c: ramp(['#0f1521', '#273241', '#4a5a69', '#7d8f9b', '#cfdde0']), back: ramp(['#0b1020', '#141d35', '#1f2c4a', '#31456a']), light: hex('#ffd27a'), map: '#6b8c9e' }, { c: ramp(['#1a1420', '#3a2b38', '#63505a', '#967e79', '#d8c1a4']), back: ramp(['#0f0b16', '#1a1422', '#271e30', '#382b3f']), light: hex('#ffb35a'), map: '#8a7270' },
  { c: ramp(['#1c0f14', '#4b2420', '#87462c', '#c57b48', '#f3c48a']), back: ramp(['#120c12', '#22161a', '#352021', '#4e302a']), light: hex('#ff8a3c'), map: '#a8653c' }, { c: ramp(['#170a33', '#36206b', '#5c37ac', '#9568e4', '#e3c4ff']), back: ramp(['#0f0724', '#1a0e3a', '#281755', '#3b2478']), light: hex('#62f5dd'), map: '#8658cf' },
  { c: ramp(['#1c060c', '#4a1420', '#8a2f3a', '#c9826a', '#f0dcb4']), back: ramp(['#14060b', '#2a0c14', '#401520', '#5a2029']), light: hex('#ff8a6a'), map: '#b04a55' },
];
// Painted walls: a strip for floors and one for ceilings, 32 pixels deep, and what fills the inside. Without `skin`, drawn by hand.
const TEX = {}, SKIN = { 0: { floor: 'floor', ceil: 'ceil', gain: [1.2, 1.24, 1.3], block: 'grate', round: 5 }, 2: { floor: 'floor', ceil: 'ceil', gain: [1.5, 1.05, .86], block: 'grate', round: 6, rough: 5 }, 3: { floor: 'cfloor', ceil: 'cceil', fill: 'veinrock', gain: [1.16, 1.06, 1.4], block: 'gems', round: 9, rough: 5 }, 4: { floor: 'bonefloor', ceil: 'boneceil', fill: 'meat', gain: [1.05, 1.02, 1.05], block: 'growth', round: 13, rough: 4 } };
export const matOf = region => [0, 1, 4, 3][region];
export function setTextures(raw) { for (const [id, r] of Object.entries(raw)) if (id.startsWith('t_')) { const read = c => c.getContext('2d').getImageData(0, 0, c.width, c.height).data; TEX[id.slice(2)] = { a: read(r.a), e: read(r.e), w: r.a.width, h: r.a.height }; } }
const fold = (v, n) => { v = (v % (2 * n) + 2 * n) % (2 * n); return v < n ? v : 2 * n - 1 - v; }, texel = (id, x, y) => { const t = TEX[id]; return [t, ((y | 0) * t.w + (x | 0)) * 4]; };
const hash = (x, y) => { let n = x * 374761393 + y * 668265263; n = (n ^ n >>> 13) * 1274126177; return (n ^ n >>> 16) >>> 0; };
const CRACK = [[8, 0, 7, 4], [7, 4, 9, 7], [9, 7, 6, 11], [6, 11, 7, 16], [9, 7, 13, 5], [13, 5, 16, 6], [6, 11, 2, 9], [2, 9, 0, 10], [9, 7, 12, 12], [12, 12, 11, 16]];
const toLine = (x, y, [ax, ay, bx, by]) => { const dx = bx - ax, dy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))); return Math.hypot(x - ax - dx * t, y - ay - dy * t); };

// `w` answers code(x,y), back(x,y), mat(x,y), worn(x,y) for tiles. Paints `cols` × `rows` tiles from (tx0, ty0).
export function paint(w, tx0, ty0, cols, rows) {
  const W = cols * T, H = rows * T, out = sheet(W, H), height = new Float32Array(W * H), metal = new Uint8Array(W * H);
  for (let ty = 0; ty < rows; ty++) for (let tx = 0; tx < cols; tx++) {
    const gx = tx0 + tx, gy = ty0 + ty, code = w.code(gx, gy), back = w.back(gx, gy); if (!code && !back) continue; const m = w.mat(gx, gy), M = MATERIALS[m], hard = m === 0 || m === 2, seed = hash(gx, gy), n = (x, y) => w.code(gx + x, gy + y), solid = code > 0, open = (x, y) => solid ? !n(x, y) : n(x, y) > 0;
    const u = open(0, -1), d = open(0, 1), l = open(-1, 0), r = open(1, 0), ul = open(-1, -1), ur = open(1, -1), dl = open(-1, 1), dr = open(1, 1), kind = seed % 13, plate = hash(gx >> 1, gy) % 5, worn = solid && w.worn?.(gx, gy);
    for (let fy = 0; fy < T; fy++) for (let fx = 0; fx < T; fx++) {
      const px = tx * T + fx, py = ty * T + fy, wx = gx * T + fx, wy = gy * T + fy, i = py * W + px, p = i * 4, ax = l ? fx + .5 : r ? T - fx - .5 : 99, bx = r && l ? Math.min(fx + .5, T - fx - .5) : ax, ay = u ? fy + .5 : d ? T - fy - .5 : 99, by = u && d ? Math.min(fy + .5, T - fy - .5) : ay; let e = Math.min(bx, by); // distance to the open side
      if (ul) e = Math.min(e, Math.hypot(fx, fy)); if (ur) e = Math.min(e, Math.hypot(T - fx, fy)); if (dl) e = Math.min(e, Math.hypot(fx, T - fy)); if (dr) e = Math.min(e, Math.hypot(T - fx, T - fy));
      let v = 5, h = 0, glow = null, col = null, shiny = 0; const s = at(soft, wx, wy), g = at(rough, wx, wy), skin = TEX.floor && SKIN[m];
      if (skin && (code === SOLID || code === CRACKED)) {
        const R = skin.round; if (bx < R && by < R) e = Math.min(e, R - Math.hypot(R - bx, R - by)); if (skin.rough) e -= at(rough, wx * 1.4 | 0, wy * 1.4 | 0) * skin.rough - 1; if (e <= 0) { if (back || code === CRACKED) backdrop(); continue; }
        if (code === CRACKED) { const t = TEX[skin.block], [, k] = texel(skin.block, fx / T * t.w, fy / T * t.h); if (t.a[k + 3] < 120) { backdrop(); continue; } col = [t.a[k], t.a[k + 1], t.a[k + 2]].map(q => q * (m === 3 ? .8 : 1.25)); h = 6; if (worn && s > .5) glow = [255, 130, 50]; if (e < 1.5) col = col.map(q => q * .4); put(col); continue; }
        const du = u ? fy : 99, dd = d ? T - 1 - fy : 99, dw = Math.min(l ? fx : 99, r ? T - 1 - fx : 99), dep = Math.min(31, Math.max(0, e | 0)), edge = e < 99 || ul || ur || dl || dr; let pick = null;
        if (edge) { const roof = dd < du && dd <= dw, side = dw < du && dw < dd, strip = roof ? skin.ceil : skin.floor, t = TEX[strip], run = side ? wy + 96 : wx, x = t.w % T ? fold(run, t.w) : (run % t.w + t.w) % t.w, [, k] = texel(strip, x, roof ? 31 - dep : dep); pick = [t.a[k], t.a[k + 1], t.a[k + 2]]; const z = [t.e[k], t.e[k + 1], t.e[k + 2]]; if (z[0] + z[1] + z[2] > 60) glow = z; }
        if (skin.fill && (!edge || dep > 13)) { const t = TEX[skin.fill], [, k] = texel(skin.fill, fold(wx, t.w), fold(wy, t.h)), deep = edge ? 1 : .74, f = [t.a[k] * deep, t.a[k + 1] * deep, t.a[k + 2] * deep], w = edge ? Math.min(1, (dep - 13) / 10) : 1; pick = pick ? mix(pick, f, w) : f; const z = [t.e[k], t.e[k + 1], t.e[k + 2]]; if (w > .5 && z[2] > 60) glow = z.map(q => q * .7); }
        if (pick) { h = Math.min(e, 10) * .8 + (pick[0] + pick[1] + pick[2]) / 85; shiny = m === 4 ? 1 : pick[2] > 90 ? 1 : 0; const q = e < 1.6 ? .3 : 1; put([pick[0] * skin.gain[0] * q, pick[1] * skin.gain[1] * q, pick[2] * skin.gain[2] * q]); continue; }
      }
      if (solid && code !== PANEL && code !== GATE) {
        const R = hard ? 7 : 20; if (bx < R && by < R) e = Math.min(e, R - Math.hypot(R - bx, R - by)); if (!hard) e -= at(rough, wx * 1.4 | 0, wy * 1.4 | 0) * 9 - 1.5; if (e <= 0) { if (back) backdrop(); continue; } // outside the rounded or broken edge
        if (hard) {
          shiny = 1; const cx = (wx + (gy & 1) * 24) % 64, inner = e > 9; h = Math.min(e, 6) * 1.5; v = 4.6 + (hash((wx + (gy & 1) * 24) >> 6, gy) % 100) / 70 + (g - .5) * 1.1; if (m === 2) { const rust = at(soft, wx * 2, wy * 2); v += (rust - .5) * 6; if (rust < .36) col = [58, 26, 24]; }
          if (e < 2) v = 1; else if (e < 6) v = u && fy < 6 ? 9.5 : l && fx < 6 ? 7.5 : 3.4; else if (e < 7.2) v = 1.5;
          if (inner) {
            if (cx < 2 || fy < 1.5) { v = 1.4; h -= 2; } else if (cx < 3.2 || fy < 2.6) v += 2; if ((cx === 6 || cx === 58) && (fy === 6 || fy === 26)) { v = 9; h += 2; }
            if (kind === 1 && fx > 5 && fx < 27 && fy > 7 && fy < 26) { v = fy % 5 < 2 ? 1 : 5.5; h += fy % 5 < 2 ? -3 : 0; } if (kind === 2 || kind === 3) { const c = Math.abs(fy - 16); if (c < 5) { h += Math.sqrt(25 - c * c) * 1.3; v = 6.6 - c * .2 + (fy < 15 ? 1.6 : -1.4); if (wx % 32 < 4) { v += 1.6; h += 1.5; } } else if (c < 6.5) v = 1; }
            if (kind === 4 && fy > 12 && fy < 19) { v = 1; h -= 2; if (fy > 13 && fy < 18 && fx % 8 < 5) glow = m ? hex('#ff6a35') : hex('#5fdcff'); } if (kind === 5 && fy > 9 && fy < 21) col = (wx + wy) % 14 < 7 ? [214, 158, 46] : [38, 30, 36]; if (kind === 6 && fx > 7 && fx < 25 && fy > 7 && fy < 24) { v = 1.6; h -= 2; if (fx > 9 && fx < 23 && fy > 9 && fy < 19) { col = [10, 30, 40]; if (fy % 3 === 0 && fx < 12 + seed % 9 + fy % 4) glow = [70, 220, 170]; } else if (fy > 20 && fy < 23 && fx % 4 < 2) glow = [255, 90, 70]; }
            if (plate === 0 && kind > 6) { v += .9; } if (plate === 1 && kind > 6 && fx % 16 > 12) v -= .8; if (g > .74) v -= 1.6;
          }
        } else {
          const F = m === 1 ? rock : shard, k = m === 1 ? 1 : 1, c = at(F.id, wx * k, wy * k), edge = at(F.edge, wx * k, wy * k), sl = at(F.slope, wx * k, wy * k); h = Math.min(e, 16) * 1.1 + sl * (m === 3 ? 26 : 13) + Math.min(edge, 5) * 1.2 + (m === 1 ? g * 7 : 0); v = 3.1 + c * 2.6 + sl * (m === 3 ? 3.4 : 1.6) + (m === 1 ? (g - .5) * 3 : 0); if (edge < 1.3) v = 1;
          if (m === 3) shiny = 1; if (u && by < 9 + g * 6 && fy < T / 2) { v += 2.6; } else if (d && fy > T / 2 && e < 9) v -= 1.6; if (e < 1.4) v = .3; else if (e < 3 && u && fy < 12) v = 10; if (m === 3 && edge < 2 && s > .47) glow = mix([18, 90, 110], [98, 245, 221], Math.min(1, (s - .47) * 6)); if (m === 1 && c > .93 && edge > 3) { col = [92, 140, 190]; shiny = 1; if (g > .6) glow = [40, 80, 130]; } if (e > 26) v -= 1;
        }
        if (code === CRACKED) { let q = 9; for (const line of CRACK) q = Math.min(q, toLine(fx / Z, fy / Z, line)); q += (g - .5) * .5; v += 1.3; if (q < .55) { v = 0; h -= 6; glow = worn ? [255, 140, 60] : [120, 62, 26]; } else if (q < 1.1) v = 9; if (worn && s > .52) v -= 3; }
      } else if (code === PANEL) {
        shiny = 1; const c = fx % 11, y = fy % 11; h = 4; const sheen = ((wx + wy * .6) % 90) / 90; col = mix([22, 34, 96], [70, 128, 236], sheen * sheen * .9 + (fy < 4 ? .2 : 0)); if (c === 0 || y === 0) { col = [12, 16, 44]; h = 2; } else if (c === 1 || y === 1) col = mix(col, [150, 200, 255], .4); if (e < 4) { col = null; v = e < 1.2 ? 0 : fy < 4 && u ? 10 : 6; h = 7; } if (worn) { const q = toLine(fx / Z, fy / Z, CRACK[(seed % 5) * 2]); if (q < .8) { col = [8, 8, 18]; h = 0; } if (s > .57) glow = [255, 150, 60]; }
      } else if (code === GATE) {
        shiny = 1; const c = Math.abs(wx % (3 * T) - 1.5 * T); h = 8 - c * .05; col = (wx + wy) % 24 < 12 ? [226, 168, 48] : [36, 30, 40]; if (c > 38) { col = null; v = c > 45 ? 1 : 7; } if (c < 7) { col = [20, 14, 26]; h = 0; if (c < 4) glow = [255, 66, 48]; } if (fy < 2) { col = [14, 12, 20]; }
      } else { backdrop(); continue; }
      put(col || M.c[Math.max(0, Math.min(11, Math.round(v)))]);
      function put(c, dark = 1) { out.a[p] = c[0] * dark; out.a[p + 1] = c[1] * dark; out.a[p + 2] = c[2] * dark; out.a[p + 3] = 255; height[i] = h; metal[i] = shiny ? 255 : 90; if (glow) { out.e[p] = glow[0]; out.e[p + 1] = glow[1]; out.e[p + 2] = glow[2]; } out.e[p + 3] = 255; }
      // The wall behind: recessed, darker, with windows, and in the shade of the walls around it.
      function backdrop() {
        h = -14; v = 5 + (g - .5) * 1.6; glow = null; let shade = 1; if (!solid) { const near = (a, b) => n(a, b) > 0; if (near(0, -1)) shade = Math.min(shade, .32 + fy / 34); if (near(-1, 0)) shade = Math.min(shade, .5 + fx / 34); if (near(1, 0)) shade = Math.min(shade, .5 + (T - fx) / 34); if (near(0, 1)) shade = Math.min(shade, .6 + (T - fy) / 40); if (near(-1, -1)) shade = Math.min(shade, .34 + Math.hypot(fx, fy) / 34); if (near(1, -1)) shade = Math.min(shade, .34 + Math.hypot(T - fx, fy) / 34); shade = Math.min(1, shade); } else shade = .4;
        if (m === 4 && TEX.gut) { const t = TEX.gut, [, k] = texel('gut', fold(wx, t.w), fold(wy, t.h)); h += t.a[k] / 24; put([t.a[k] * .5, t.a[k + 1] * .5, t.a[k + 2] * .55], shade); return; }
        if (hard) { const rib = wx % 96; if (rib < 10) { v = rib < 2 ? 9.5 : rib > 7 ? 2 : 6.5; h += 6; } else if (fy < 2) { v = 2; h -= 2; } else if (fy < 3) v = 8; if ((fy === 20 || fy === 25) && rib >= 10) { v = 8; h += 2; } if (fy === 22 || fy === 27) v = 2; if (plate === 3 && fx > 8 && fx < 24 && fy > 6 && fy < 17) v = fy % 4 < 2 ? 1 : 7; if (back === 2 && fy > 6 && fy < 25 && fx > 3 && fx < 29) { v = 1; h -= 3; if (fy > 8 && fy < 23 && fx > 5 && fx < 27) { const on = hash(gx, gy * 3) % 3 !== 0; const c = on ? mix(M.light, [255, 244, 214], fy < 13 ? .5 : 0) : [26, 42, 80]; col = c; if (Math.abs(fx - 16) < 1.5) col = [10, 10, 20]; else if (on) glow = c.map(q => q * .62); else if (fx - fy < 3 && fx - fy > -2) col = [60, 92, 150]; put(col, 1); return; } } }
        else { const F = m === 1 ? rock : shard, c = at(F.id, wx * 2, wy * 2), q = at(F.edge, wx * 2, wy * 2), sl = at(F.slope, wx * 2, wy * 2); v = 2.5 + c * 4 + sl * 3; h += sl * 9; if (q < 1.5) v = 1; if (m === 3 && q < 1.6 && s > .58) glow = [26, 110, 112]; }
        put(M.back[Math.max(0, Math.min(11, Math.round(v)))], shade);
      }
    }
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x, p = i * 4; if (!out.a[p + 3]) continue; const c = height[i], f = (a, b) => a >= 0 && b >= 0 && a < W && b < H && out.a[(b * W + a) * 4 + 3] ? height[b * W + a] : c, nx = f(x - 1, y) - f(x + 1, y), ny = f(x, y - 1) - f(x, y + 1), l = Math.hypot(nx, ny, 3.2); out.n[p] = 128 - nx / l * 127; out.n[p + 1] = 128 - ny / l * 127; out.n[p + 2] = metal[i]; out.n[p + 3] = 255; }
  return toCanvases(out);
}
export { SOLID };
