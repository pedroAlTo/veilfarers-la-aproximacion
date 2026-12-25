// Gives the colours of a region to what comes from another one: the same drawing, light for light, in other tones.
import { mirror } from './pixel.js';
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), luma = c => c[0] * .3 + c[1] * .59 + c[2] * .11, step = (a, b, v) => { const u = Math.max(0, Math.min(1, (v - a) / (b - a))); return u * u * (3 - 2 * u); };
// 256 steps from black to the tone and from there to white: each light has its colour.
const ramp = t => { const l = luma(t), out = new Float32Array(768); for (let i = 0; i < 256; i++) for (let q = 0; q < 3; q++) out[i * 3 + q] = i <= l ? t[q] * i / l : t[q] + (255 - t[q]) * (i - l) / (255 - l); return out; };
function paint(from, body, light, k, shine) {
  const c = document.createElement('canvas'); c.width = from.width; c.height = from.height; const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(from, 0, 0); const img = x.getImageData(0, 0, c.width, c.height), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    if (!d[i + 3]) continue; const r = d[i], g = d[i + 1], b = d[i + 2], top = Math.max(r, g, b); if (!top) continue; const l = Math.round(r * .3 + g * .59 + b * .11) * 3, hot = shine ? 1 : step(.3, .62, (top - Math.min(r, g, b)) / top) * step(.4, .72, top / 255);
    for (let q = 0; q < 3; q++) { const t = body[l + q] + (light[l + q] - body[l + q]) * hot; d[i + q] += (t - d[i + q]) * k; }
  }
  x.putImageData(img, 0, 0); return c;
}
const flip = c => { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); x.translate(o.width, 0); x.scale(-1, 1); x.drawImage(c, 0, 0); return o; };
export function dyer({ body, light, dye }) {
  const a = ramp(rgb(body)), b = ramp(rgb(light)), one = f => ({ ...f, a: paint(f.a, a, b, dye), e: paint(f.e, a, b, dye, true) });
  return { frames: list => list.map(one), pack(p) { const left = p.left.map(one), right = left.length === p.right.length ? p.right.map((f, i) => ({ ...f, a: flip(left[i].a), e: flip(left[i].e) })) : left.map(mirror); return Object.assign({}, p, { left, right }); } };
}
// The light and the colour of a piece of wall, over its pixels: what brightness() and saturate() do, without making more pictures.
export function tune(d, light, colour) {
  if (light === 1 && colour === 1) return; const k = colour, R = .213 * (1 - k), G = .715 * (1 - k), B = .072 * (1 - k);
  for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const r = Math.min(255, d[i] * light), g = Math.min(255, d[i + 1] * light), b = Math.min(255, d[i + 2] * light), l = R * r + G * g + B * b; d[i] = l + k * r; d[i + 1] = l + k * g; d[i + 2] = l + k * b; }
}
