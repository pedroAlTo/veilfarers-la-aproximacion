// What was drawn again for every image and is always the same, painted once and then only laid: enemy shots, sharp shapes and
// the numbers of the damage. And strokes of one colour, all in one go. With a full screen, this is most of the time of a frame.
import { INK } from './pixel.js';
const TAU = Math.PI * 2, canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.ceil(w); c.height = Math.ceil(h); return [c, c.getContext('2d')]; };
// Lays a picture turned (c, s) round (x, y) and leaves the canvas as it was, without saving it all.
export function turned(k, x, y, c, s, f) { if (Math.abs(c * c + s * s - 1) > 1e-9) { k.save(); k.transform(c, s, -s, c, x, y); f(k); k.restore(); return; } k.transform(c, s, -s, c, x, y); f(k); k.transform(c, -s, s, c, -c * x - s * y, s * x - c * y); }

// ── Enemy shots ────────────────────────────────────────────────────────────────────────────
// As the author wants them: a white core, a dark red body and a bright ring round it, and behind only its own light, that
// thins out softly. Never the ragged yellow tail they used to have. `orb`: those that wait or float leave no light behind.
const PLASMA = { ember: { deep: '#a80a08', ring: '#ff7a3a', hot: '#fff8e4', halo: '255,58,16' }, veil: { deep: '#7a0a8c', ring: '#ff7cf4', hot: '#ffffff', halo: '222,48,255' } };
const D = 22, FRAMES = 10, FRONT = 1.9, BACK = 4.6; // pixels for a radius; how far the light goes, in radii
function plasma(look, orb, frame) {
  const T = PLASMA[look], u = frame / FRAMES, beat = Math.sin(u * TAU), back = orb ? FRONT : BACK, [a, p] = canvas((back + FRONT) * D, FRONT * 2 * D), [e, k] = canvas((back + FRONT) * D, FRONT * 2 * D); for (const q of [p, k]) { q.scale(D, D); q.translate(back, FRONT); }
  const disc = (q, r, c) => { q.fillStyle = c; q.beginPath(); q.arc(0, 0, r, 0, TAU); q.fill(); }, haze = (x, r, al) => { const g = k.createRadialGradient(x, 0, 0, x, 0, r); g.addColorStop(0, `rgba(${T.halo},${al})`); g.addColorStop(.5, `rgba(${T.halo},${al * .55})`); g.addColorStop(1, `rgba(${T.halo},0)`); k.fillStyle = g; k.beginPath(); k.arc(x, 0, r, 0, TAU); k.fill(); };
  if (!orb) for (let i = 26; i > 0; i--) { const d = i / 26; haze(-d * 3.5, 1.32 - d * .72, .3 * (1 - d) ** 1.25 * (1 + .12 * Math.sin((u - d) * TAU))); }
  haze(0, 1.75 + beat * .08, .95); disc(p, 1.05, INK);
  disc(k, 1, T.ring); disc(k, .78, T.deep); const g = k.createRadialGradient(0, 0, 0, 0, 0, .62); g.addColorStop(0, T.hot); g.addColorStop(.66, T.hot); g.addColorStop(1, `rgba(${T.halo},0)`); disc(k, .62 + beat * .03, g); return { a, e };
}
export function createPlasma(A, E) {
  const all = {}; for (const look of Object.keys(PLASMA)) for (const orb of [0, 1]) all[look + orb] = Array.from({ length: FRAMES }, (_, i) => plasma(look, orb, i));
  return (look, orb, x, y, r, a, time) => { const list = all[(PLASMA[look] ? look : 'ember') + (orb ? 1 : 0)], f = list[(Math.floor(time * 18) % FRAMES + FRAMES) % FRAMES], b = (orb ? FRONT : BACK) * r, h = FRONT * r, c = Math.cos(a), s = Math.sin(a); turned(A, x, y, c, s, k => k.drawImage(f.a, -b, -h, b + h, h * 2)); turned(E, x, y, c, s, k => k.drawImage(f.e, -b, -h, b + h, h * 2)); };
}

// ── Sharp shapes ───────────────────────────────────────────────────────────────────────────
// `trace(k, pts, z)`: only for shapes and sizes that are repeated; those that change are drawn as ever.
export function createShapes(A, E, fixed) {
  const DENSE = 3.5, made = new Map(), names = new Map(fixed.map((p, i) => [p, i]));
  return (x, y, a, pts, fill, edge, shine, z) => {
    const n = names.get(pts); if (n == null) return false; const key = `${n}|${fill}|${edge}|${shine}|${z}`; let s = made.get(key);
    if (!s) { let w = 0, h = 0; for (let i = 0; i < pts.length; i += 2) { w = Math.max(w, Math.abs(pts[i])); h = Math.max(h, Math.abs(pts[i + 1])); } w = w * z + 2; h = h * z + 2; const [pa, p] = canvas(w * 2 * DENSE, h * 2 * DENSE), [pe, q] = canvas(w * 2 * DENSE, h * 2 * DENSE); for (const [k, f, l] of [[p, fill, edge], [q, shine, '#000000']]) { k.scale(DENSE, DENSE); k.translate(w, h); k.beginPath(); for (let i = 0; i < pts.length; i += 2) k.lineTo(pts[i] * z, pts[i + 1] * z); k.closePath(); k.lineWidth = 1.6; k.lineJoin = 'round'; k.strokeStyle = l; k.stroke(); k.fillStyle = f; k.fill(); } made.set(key, s = { pa, pe, w, h }); }
    const c = Math.cos(a), i = Math.sin(a); turned(A, x, y, c, i, k => k.drawImage(s.pa, -s.w, -s.h, s.w * 2, s.h * 2)); turned(E, x, y, c, i, k => k.drawImage(s.pe, -s.w, -s.h, s.w * 2, s.h * 2)); return true;
  };
}

// ── Numbers ────────────────────────────────────────────────────────────────────────────────
// `z`: height of the letter in the units of the canvas; `base`: the size, in pixels, at which it is painted.
export function createNumbers(A, E) {
  const FONT = '800 %px "Smooch Sans",sans-serif', made = new Map(); let ready = false;
  return (text, x, y, z, base, col) => {
    const px = Math.max(8, Math.round(base)), key = `${text}|${px}|${col}`; if (!ready && document.fonts?.check(FONT.replace('%', 20))) { ready = true; made.clear(); }
    let s = made.get(key); if (!s) { if (made.size > 260) made.clear(); const edge = px * .22, [m, q] = canvas(8, 8); q.font = FONT.replace('%', px); const w = q.measureText(text).width + edge * 3, h = px * 1.3 + edge * 2; s = { w: w / px, h: h / px }; for (const n of ['a', 'e']) { const [c, k] = n === 'a' ? [m, q] : canvas(8, 8); c.width = Math.ceil(w); c.height = Math.ceil(h); k.font = FONT.replace('%', px); k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineJoin = 'round'; k.lineWidth = edge; k.strokeStyle = n === 'a' ? INK : '#000'; k.strokeText(text, w / 2, h / 2); k.fillStyle = col; k.fillText(text, w / 2, h / 2); s[n] = c; } made.set(key, s); }
    const w = s.w * z, h = s.h * z; A.drawImage(s.a, x - w / 2, y - h / 2, w, h); E.drawImage(s.e, x - w / 2, y - h / 2, w, h);
  };
}

// ── Strokes ────────────────────────────────────────────────────────────────────────────────
// Lines of the same colour and width, together. `flush` draws them.
export function createStrokes(k) {
  const all = new Map(); return { add(x0, y0, x1, y1, col, w) { const key = col + w; let q = all.get(key); if (!q) all.set(key, q = { col, w, at: [] }); q.at.push(x0, y0, x1, y1); }, flush() { for (const q of all.values()) { const p = q.at; if (!p.length) continue; k.strokeStyle = q.col; k.lineWidth = q.w; k.beginPath(); for (let i = 0; i < p.length; i += 4) { k.moveTo(p[i], p[i + 1]); k.lineTo(p[i + 2], p[i + 3]); } k.stroke(); p.length = 0; } if (all.size > 60) all.clear(); } };
}
