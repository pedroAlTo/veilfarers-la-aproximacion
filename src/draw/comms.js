// The portraits of the visor (src/art/comms): one sheet for each voice, with its ten gestures. They come as loose files, only when somebody is about to speak.
import { GESTURES, CAST, VOICES } from '../story/cast.js';
import { tr } from '../lang/index.js';
export const CELL = 384, WIDE = 2160, TALL = 496;
export const comm = name => `${globalThis.ART ? 'art/comms/' : '/src/art/comms/'}${name}.webp`;
const sheets = {}; export const sheet = name => sheets[name] ||= Object.assign(new Image(), { src: comm(name) });
// Which sheet: the static for a voice that nobody sees; and in colour only who is in the ship.
export const faceOf = l => l.who === 'note' ? '' : VOICES[l.who] ? 'static' : l.holo ? l.who + '-holo' : l.who;
// Asked for on the way in, so that nobody has to wait for a face.
export const warm = list => { for (const n of ['static', 'emitter', 'scanlines', ...list]) if (n) sheet(n); };
export const nameOf = (l, S) => l.who === 'devourer' || l.who === 'note' ? '' : S.names[l.who] || (l.who === 'synthetic' && S.chapter === 1 && !S.flags.named ? tr('Station unit') : (CAST[l.who]?.name || VOICES[l.who] || ''));
// The frame of the portrait in the picture of the console, and what it is cut with.
export const SHOT = [40, 50, 420, 400], EDGE = [[106, 71], [426, 71], [444, 88], [444, 411], [425, 431], [103, 431], [62, 391], [62, 112]];
// `q`: { name, mood, holo, t: seconds since it appeared, noise: 0 to 1 of static over it }. `z`: pixels of the canvas for each one of the console.
export function portrait(k, q, time, z) {
  const [X, Y, W, H] = SHOT; k.setTransform(z, 0, 0, z, -X * z, -Y * z); k.clearRect(X, Y, W, H); k.save(); k.beginPath(); for (const p of EDGE) k.lineTo(...p); k.closePath(); k.clip();
  const cx = 251, cy = 262, base = k.createRadialGradient(cx, cy, 20, cx, cy, 250); base.addColorStop(0, q.holo ? '#0f4a5c' : '#2b4152'); base.addColorStop(1, '#04090e'); k.fillStyle = base; k.fillRect(X, Y, W, H);
  const cell = (img, i, alpha, jump = 0) => {
    if (!img.complete || !img.naturalWidth) return; const sx = i % 5 * CELL, sy = Math.floor(i / 5) * CELL, u = Math.min(1, q.t / .37), top = CELL * (1 - u); k.globalAlpha = alpha;
    // It rises from the bottom, and a bad signal pushes some rows aside.
    if (!jump) { if (u > 0) k.drawImage(img, sx, sy + top, CELL, CELL - top, 60, 72 + top * .985, 382, (CELL - top) * .985); return; }
    for (let y = Math.floor(top / 7) * 7; y < CELL; y += 7) { const n = Math.sin(y * 12.9 + Math.floor(time * 24) * 78.2) * 43758.5, r = n - Math.floor(n), x = r > 1 - jump * .5 ? (r - .75) * 90 * jump : 0; k.drawImage(img, sx, sy + y, CELL, 7, 60 + x, 72 + y * .985, 382, 7.2); }
  };
  if (q.name === 'static') cell(sheet('static'), Math.floor(time * 10) % 10, .95);
  else if (q.name) { if (q.holo) { const e = sheet('emitter'); k.globalAlpha = .76 + .12 * Math.sin(time * 3); k.globalCompositeOperation = 'lighter'; if (e.complete && e.naturalWidth) k.drawImage(e, 62, 431 - 382 * e.naturalHeight / e.naturalWidth, 382, 382 * e.naturalHeight / e.naturalWidth); k.globalCompositeOperation = 'source-over'; } cell(sheet(q.name), Math.max(0, GESTURES.indexOf(q.mood)), q.holo ? .985 - .035 * Math.sin(4.38 * time) : 1, q.holo ? Math.max(q.noise, time % 5.3 < .12 ? .5 : 0) : 0); }
  if (q.noise > 0 && q.name !== 'static') { const t = q.t; q.t = 1; cell(sheet('static'), Math.floor(time * 20) % 10, q.noise * .9); q.t = t; }
  if (q.holo || q.name === 'static' || q.noise > 0) { const s = sheet('scanlines'); k.globalAlpha = .5; if (s.complete && s.naturalWidth) k.drawImage(s, 62, 71, 382, 360); const u = time % 3.8 / 3.8, y = 60 + u * 420, g = k.createLinearGradient(0, y - 26, 0, y + 26); g.addColorStop(0, '#2ddcea00'); g.addColorStop(.5, '#9ff6ff38'); g.addColorStop(1, '#2ddcea00'); k.globalAlpha = 1; k.globalCompositeOperation = 'lighter'; k.fillStyle = g; k.fillRect(X, y - 26, W, 52); k.globalCompositeOperation = 'source-over'; }
  k.restore(); k.globalAlpha = 1;
}
// The signal of whoever speaks: forty-five bars. `loud`: 0 to 1.
export function signal(k, w, h, f, loud) { k.clearRect(0, 0, w, h); for (let l = 0; l < 45; l++) { const v = Math.abs(.53 * Math.sin(25 * f + l) + .28 * Math.sin(41 * f - 1.52 * l) + .18 * Math.cos(60 * f + .43 * l)) * loud, b = Math.max(1.5, v * h * .92), x = l / 45 * w; k.fillStyle = l % 3 ? '#2ddcea' : '#99ffff'; k.globalAlpha = .35 + v * .65; k.fillRect(x, (h - b) / 2, w / 45 * .56, b); } k.globalAlpha = 1; }
// Which of the eleven faces goes with a relation, for the background of a box: it is seen, never said.
export const tie = n => `background-image:url(${comm('faces')});background-size:1100% 100%;background-position:${(n + 5) * 10}% 0`;
// The whole illustration of one of the two, cut to the box and never stretched.
export const poster = name => `background-image:url(${comm(name + '-full')})`;
// One gesture of a voice as the background of a box, which has to be square.
export const bust = (name, mood = 'neutral') => { const i = GESTURES.indexOf(mood); return `background-image:url(${comm(name)});background-size:500% 200%;background-position:${i % 5 * 25}% ${Math.floor(i / 5) * 100}%`; };
