// Movement for the scenery: fire that burns, energy that runs, crystals with a light inside, and flesh that breathes.
// The frames are painted once at the start from the still drawing, and they repeat without a jump.
import { canvas } from './pictures.js';
const TURN = Math.PI * 2, clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
// `boxes`: where the flames are, as parts of the picture: left, right, bottom. `sway`: how much they move.
const LIFE = {
  torch: { kind: 'fire', boxes: [[.13, .5, .77], [.54, .92, .62]], sway: 5 }, bluetorch: { kind: 'fire', boxes: [[.12, .5, .8], [.54, .92, .66]], sway: 5 },
  geyser: { kind: 'fire', boxes: [[0, 1, .66]], sway: 4 }, geyser2: { kind: 'fire', boxes: [[0, 1, .68]], sway: 5 }, boiler: { kind: 'fire', boxes: [[0, .48, .34], [.52, 1, .34]], sway: 5, energy: true },
  coil: { kind: 'energy', step: 44 }, tube: { kind: 'energy', step: 52 }, column: { kind: 'energy', step: 60 }, column2: { kind: 'energy', step: 60 }, roots: { kind: 'energy', step: 80 },
  crystals: { kind: 'crystal' }, amethyst: { kind: 'crystal' }, ruins: { kind: 'crystal' }, obelisk: { kind: 'crystal' }, pillarcrystal: { kind: 'crystal' }, icicles: { kind: 'crystal' }, spikes: { kind: 'crystal' }, gemrock: { kind: 'crystal' }, bluecube: { kind: 'crystal' }, cube: { kind: 'crystal' },
  islebig: { kind: 'crystal' }, islemid: { kind: 'crystal' }, pedestal: { kind: 'crystal' }, pedestal2: { kind: 'crystal' }, gemfloat: { kind: 'crystal' }, glasspillar: { kind: 'energy', step: 44 }, glasspillar2: { kind: 'energy', step: 44 }, arch: { kind: 'crystal' }, gemfloor: { kind: 'crystal' }, gemceil: { kind: 'crystal' },
  roe: { kind: 'breath' }, tumour: { kind: 'breath' }, cellgold: { kind: 'breath' }, cellviolet: { kind: 'breath' }, glowcell: { kind: 'breath' }, strands: { kind: 'breath' }, glands: { kind: 'breath', drops: [[.2, .74], [.49, .86], [.8, .72]] },
  heart: { kind: 'beat' },
  spiral: { kind: 'energy', step: 44 }, vessel: { kind: 'energy', step: 60 }, monolith: { kind: 'energy', step: 70 }, gemarch: { kind: 'crystal' }, ruinisle: { kind: 'crystal' }, gemmine: { kind: 'crystal' }, drillrock: { kind: 'breath' }, clutch: { kind: 'breath' }, drip: { kind: 'breath', drops: [[.5, .9]] }, reactor: { kind: 'breath' },
};
// The large pieces of each place: four, standing (pNN_1), small (pNN_1s) or hanging (pNN_1h). What does not say how it moves, breathes.
const SETS = { '01': ['energy', '#59dcff'], '02': ['breath', '#ff9a3c'], '03': ['breath', '#ffb03c'], '04': ['crystal', '#a45cff'], '05': ['crystal', '#58c8ff'], '06': ['breath', '#ff7a2a'], '07': ['breath', '#5affd0'], '08': ['breath', '#ffc860'], '09': ['breath', '#ff9a2a'], '10': ['energy', '#ff5ad8'], '11': ['breath', '#5ae0ff'], '12': [null, null] };
export const PROPS = Object.keys(SETS).flatMap(n => [1, 2, 3, 4].map(i => `p${n}_${i}`));
export const PROP_GLOW = Object.fromEntries(PROPS.flatMap(id => { const c = SETS[id.slice(1, 3)][1]; if (!c || id.startsWith('p08') && !id.endsWith('4')) return []; const l = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255 * 1.1); return [[id, [...l, 90]], [id + 's', [...l, 60]], [id + 'h', [...l, 80]]]; }));
for (const id of PROPS) { const kind = SETS[id.slice(1, 3)][0]; if (kind) LIFE[id] = { kind, step: 56 }; }
const read = c => c.getContext('2d').getImageData(0, 0, c.width, c.height), write = d => { const c = canvas(d.width, d.height); c.getContext('2d').putImageData(d, 0, 0); return c; };
const copy = d => new ImageData(new Uint8ClampedArray(d.data), d.width, d.height);
// How much of each point is light: vivid blue, violet or cyan paint, or what already shines.
function vivid(a, e) { const n = a.data.length / 4, out = new Float32Array(n); for (let i = 0; i < n; i++) { const p = i * 4, r = a.data[p], g = a.data[p + 1], b = a.data[p + 2], top = Math.max(r, g, b), sat = top - Math.min(r, g, b); out[i] = a.data[p + 3] > 90 ? clamp((sat - 48) / 50) * clamp((top - 110) / 70) * (b >= r - 8 && b > g - 30 ? 1 : 0) : 0; out[i] = Math.max(out[i], clamp((Math.max(e.data[p], e.data[p + 1], e.data[p + 2]) - 70) / 90) * (e.data[p + 2] > e.data[p] - 20 ? 1 : 0)); } return out; }
const add = (d, p, r, g, b) => { d[p] += r; d[p + 1] += g; d[p + 2] += b; d[p + 3] = Math.max(d[p + 3], Math.min(255, Math.max(r, g, b))); };
const PAINT = {
  // Each row of the flame slides sideways, more the higher it is, and the wave climbs.
  fire(a, e, u, { boxes, sway, energy, step = 40 }, glow) {
    const w = a.width, h = a.height, A = copy(a), E = copy(e), t = u * TURN;
    for (const [l, r, floor] of boxes) { const x0 = Math.floor(l * w), x1 = Math.ceil(r * w), y1 = Math.floor(floor * h); for (let y = 0; y < y1; y++) { const up = 1 - y / y1, k = Math.min(1, up * 2.2); for (let x = x0; x < x1; x++) { const side = Math.min(1, (x - x0) / 5, (x1 - 1 - x) / 5), dx = (Math.sin(y * .19 + t * 2 + l * 9) * .6 + Math.sin(y * .083 + t + x * .05) * .7) * sway * k * side, dy = Math.sin(x * .16 + y * .06 + t * 2) * sway * .8 * k * side, sx = Math.max(x0, Math.min(x1 - 1, Math.round(x + dx))), sy = Math.max(0, Math.min(y1, Math.round(y + dy))), p = (y * w + x) * 4, q = (sy * w + sx) * 4, z = 1 + .22 * Math.sin(y * .22 + t * 3 + l * 7); for (let i = 0; i < 4; i++) { A.data[p + i] = a.data[q + i]; E.data[p + i] = i < 3 ? e.data[q + i] * z : e.data[q + i]; } } } }
    if (energy) run(E, glow, u, step); return { a: write(A), e: write(E) };
  },
  energy(a, e, u, { step }, glow) { const E = copy(e); run(E, glow, u, step); return { e: write(E) }; },
  // A light that breathes inside, a reflection that crosses, and a star that sparkles on a corner.
  crystal(a, e, u, o, glow) {
    const w = a.width, h = a.height, E = copy(e), d = E.data, t = u * TURN, span = (w + h * .55) * 1.9, at = u * span - 20, breath = .5 + .5 * Math.sin(t);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const m = glow[i]; if (m < .06) continue; const p = i * 4, deep = .5 + .5 * Math.sin(x * .09 + y * .13 + t * 2), s = Math.abs(x + y * .55 - at), shine = s < 9 ? (1 - s / 9) ** 2 : 0, k = m * (.12 + .3 * breath * deep), a0 = a.data[p + 3] > 60 ? a.data : e.data; add(d, p, a0[p] * k + shine * m * 190, a0[p + 1] * k + shine * m * 210, a0[p + 2] * k + shine * m * 235); }
    const c = write(E), k = c.getContext('2d'); k.globalCompositeOperation = 'lighter'; o.stars.forEach(([x, y], n) => { const v = Math.sin((u + n / o.stars.length) % 1 * TURN * .5) ** 22; if (v < .04) return; const r = (5 + n % 2 * 3) * v + 1; for (const [dx, dy, z] of [[1, 0, 1], [0, 1, 1.3]]) { const g = k.createLinearGradient(x - dx * r * z, y - dy * r * z, x + dx * r * z, y + dy * r * z); g.addColorStop(0, '#9fdcff00'); g.addColorStop(.5, '#ffffff'); g.addColorStop(1, '#9fdcff00'); k.strokeStyle = g; k.lineWidth = 1.4; k.beginPath(); k.moveTo(x - dx * r * z, y - dy * r * z); k.lineTo(x + dx * r * z, y + dy * r * z); k.stroke(); } }); return { e: c };
  },
  breath(a, e, u, { drops }) {
    const w = a.width, h = a.height, E = copy(e), d = E.data; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const p = i * 4, z = .75 + .6 * (.5 + .5 * Math.sin(u * TURN + x / w * 5 + y / h * 2)); d[p] *= z; d[p + 1] *= z; d[p + 2] *= z; }
    const c = write(E); if (drops) { const k = c.getContext('2d'); drops.forEach(([x, y], n) => { const v = (u + n * .37) % 1; if (v > .75) return; const q = y * h + v * v * (1 - y) * h * 1.5; k.globalAlpha = Math.min(1, (.75 - v) * 5); k.fillStyle = '#d8ff4a'; k.beginPath(); k.ellipse(x * w, q, 1.5, 3, 0, 0, 7); k.fill(); }); } return { e: c };
  },
  beat(a, e, u) { const w = a.width, h = a.height, hit = v => Math.exp(-(((u - v + 1) % 1) * 9)), k = hit(0) + hit(.22) * .7, z = 1 + k * .045, E = copy(e), d = E.data; for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { const p = i * 4, far = Math.abs(x / w - .5) * 1.1, v = 1 + k * .5 + 1.4 * Math.exp(-((((u - far) % 1 + 1) % 1) * 8)); d[p] *= v; d[p + 1] *= v; d[p + 2] *= v; } const grow = c => { const o = canvas(w, h), x = o.getContext('2d'); x.translate(w / 2, h * .6); x.scale(z, z); x.drawImage(c, -w / 2, -h * .6); return o; }; return { a: grow(write(a)), e: grow(write(E)) }; },
};
// Bands of light that climb through what is vivid, with a faster flicker over them.
function run(E, glow, u, step) { const w = E.width, d = E.data; for (let i = 0; i < glow.length; i++) { const m = glow[i]; if (m < .06) continue; const x = i % w, y = (i - x) / w, band = Math.max(0, Math.sin((y / step + u + Math.sin(x * .11) * .06) * TURN)) ** 4, spark = Math.max(0, Math.sin((y * .11 - x * .07 + u * 3) * TURN * .5 + x)) ** 12, k = m * (band * .95 + spark * .35); add(d, i * 4, 110 * k, 150 * k, 235 * k); } }
const FRAMES = { fire: [16, 13], energy: [14, 12], crystal: [30, 9], breath: [16, 7], beat: [16, 13] };
// The frames of one piece and how many go by each second.
export function animate(r, id) {
  const o = LIFE[id]; if (!o) return { frames: [r], fps: 0 }; const [n, fps] = FRAMES[o.kind], a = read(r.a), e = read(r.e), glow = ['fire', 'energy', 'crystal'].includes(o.kind) ? vivid(a, e) : null, stars = [];
  if (o.kind === 'crystal') { const best = []; for (let i = 0; i < glow.length; i++) { const p = i * 4; if (glow[i] > .5) best.push([Math.max(a.data[p + 1] * a.data[p + 3] / 255, e.data[p + 1]) + (i * 7919 % 97) * .5, i % a.width, Math.floor(i / a.width)]); } best.sort((p, q) => q[0] - p[0]); for (const [, x, y] of best) { if (stars.every(s => Math.hypot(s[0] - x, s[1] - y) > a.width * .22)) stars.push([x, y]); if (stars.length > 3) break; } }
  return { frames: Array.from({ length: n }, (_, i) => ({ ...r, ...PAINT[o.kind](a, e, i / n, { ...o, stars }, glow) })), fps };
}
// A ship made of loose parts: they move away from the core and come back in a wave, and the light between them swells.
export function loose(r, n = 12) {
  const w = r.a.width, h = r.a.height, pad = Math.ceil(h * .05), W = w + pad * 2, H = h + pad * 2, cx = w * .5, cy = h * .5, near = canvas(W, H), q = near.getContext('2d'); q.filter = `blur(${Math.max(2, w * .025)}px)`; q.drawImage(r.a, pad, pad); q.filter = 'none'; q.globalCompositeOperation = 'source-in'; const tint = q.createRadialGradient(W / 2, H / 2, 4, W / 2, H / 2, W * .5); tint.addColorStop(0, '#d9c8ff'); tint.addColorStop(.3, '#a25cff'); tint.addColorStop(1, '#4a1fb8'); q.fillStyle = tint; q.fillRect(0, 0, W, H);
  return Array.from({ length: n }, (_, f) => {
    const t = f / n * TURN, apart = (c, light) => { const s = c.getContext('2d').getImageData(0, 0, w, h), o = new ImageData(W, H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const dx = x - pad - cx, dy = y - pad - cy, d = Math.hypot(dx / w, dy / h) * 2, k = 1 + (.045 + .045 * Math.sin(t - d * 2.2)) * Math.min(1, d * 2), sx = Math.round(cx + dx / k), sy = Math.round(cy + dy / k); if (sx < 0 || sy < 0 || sx >= w || sy >= h) continue; const p = (y * W + x) * 4, i = (sy * w + sx) * 4; for (let j = 0; j < 4; j++) o.data[p + j] = s.data[i + j]; if (light) { const z = 1 + .5 * Math.sin(t * 2 + d * 5); for (let j = 0; j < 3; j++) o.data[p + j] *= z; } } return write(o); };
    const a = apart(r.a), n2 = apart(r.n), e = canvas(W, H), k = e.getContext('2d'); k.globalAlpha = .3 + .22 * Math.sin(t); k.drawImage(near, 0, 0); k.globalAlpha = 1; k.globalCompositeOperation = 'destination-out'; k.drawImage(a, 0, 0); k.globalCompositeOperation = 'source-over'; k.drawImage(apart(r.e, true), 0, 0); return { ...r, a, n: n2, e };
  });
}
