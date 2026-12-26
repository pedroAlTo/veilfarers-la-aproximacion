// Everything made of light, painted once at the start: comets (shots), bursts, the rift beam and engine fire.
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }, rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const TONES = { cyan: ['#1b4fd8', '#39c8ff', '#d8fbff'], violet: ['#5a1fb8', '#c65cff', '#ffe6ff'], orange: ['#b8360c', '#ff9a2e', '#fff2c4'], gold: ['#a8620f', '#ffcf4a', '#fffbe0'], rose: ['#8a1470', '#ff5fd0', '#fff0fb'], green: ['#0c7a3a', '#4dff9a', '#eafff0'], red: ['#8a1010', '#ff4030', '#ffe9dc'] };
const SCALE = 3; // pixels for each world unit
function comet(tone, seed) {
  const [dark, mid, hot] = TONES[tone], [c, k] = canvas(132, 42), r = rnd(seed), x = 112, y = 21; k.globalCompositeOperation = 'lighter'; k.lineCap = 'round';
  const tail = (l, h, c0, c1) => { const g = k.createLinearGradient(x - l, 0, x, 0); g.addColorStop(0, c0 + '00'); g.addColorStop(1, c1); k.fillStyle = g; k.beginPath(); k.moveTo(x - l, y); k.quadraticCurveTo(x - l * .4, y - h * .55, x, y - h); k.arc(x, y, h, -1.57, 1.57); k.quadraticCurveTo(x - l * .4, y + h * .55, x - l, y); k.fill(); };
  k.shadowColor = mid; k.shadowBlur = 12; tail(104, 9, dark, dark); tail(80, 6.5, mid, mid); k.shadowBlur = 4; tail(44, 4, hot, '#ffffff');
  for (let i = 0; i < 9; i++) { const v = y + (r() - .5) * 22, a = x - 20 - r() * 70, l = 8 + r() * 24; k.strokeStyle = i % 3 ? mid : hot; k.globalAlpha = .75; k.lineWidth = 1 + r() * 1.4; k.beginPath(); k.moveTo(a, y + (v - y) * .8); k.lineTo(a + l, y + (v - y) * .55); k.stroke(); } return c;
}
function burst(tone, seed, rays = 12) {
  const [dark, mid, hot] = TONES[tone], [c, k] = canvas(192, 192), r = rnd(seed); k.translate(96, 96); k.globalCompositeOperation = 'lighter'; const g = k.createRadialGradient(0, 0, 0, 0, 0, 60); g.addColorStop(0, '#ffffff'); g.addColorStop(.22, hot); g.addColorStop(.5, mid + '99'); g.addColorStop(1, dark + '00'); k.fillStyle = g; k.beginPath(); k.arc(0, 0, 60, 0, 6.3); k.fill();
  for (let i = 0; i < rays; i++) { const a = i / rays * 6.283 + r() * .4, l = 40 + r() * 54, w = 2 + r() * 5; k.save(); k.rotate(a); const q = k.createLinearGradient(0, 0, l, 0); q.addColorStop(0, '#ffffff'); q.addColorStop(.45, mid); q.addColorStop(1, dark + '00'); k.fillStyle = q; k.beginPath(); k.moveTo(6, -w); k.lineTo(l, 0); k.lineTo(6, w); k.fill(); k.restore(); } return c;
}
// A strip that repeats sideways: violet edge, blue body, white core, and lightning that runs over it.
function beam([dark, mid], seed) {
  const W = 384, H = 96, [c, k] = canvas(W, H), r = rnd(seed), wob = (x, n) => Math.sin(x / W * 6.283 * n + seed) * .5 + Math.sin(x / W * 6.283 * (n * 2 + 1) + seed * 2) * .3; k.globalCompositeOperation = 'lighter';
  for (let x = 0; x < W; x += 2) { const e = 40 + wob(x, 3) * 9, b = 26 + wob(x, 5) * 5, w = 6 + wob(x, 7) * 3, g = k.createLinearGradient(0, 48 - e, 0, 48 + e); g.addColorStop(0, dark + '00'); g.addColorStop(.22, dark); g.addColorStop(.5 - b / e * .3, mid); g.addColorStop(.5 - w / e * .5, '#ffffff'); g.addColorStop(.5 + w / e * .5, '#ffffff'); g.addColorStop(.5 + b / e * .3, mid); g.addColorStop(.78, dark); g.addColorStop(1, dark + '00'); k.fillStyle = g; k.fillRect(x, 48 - e, 2, e * 2); }
  k.lineJoin = 'round'; for (let i = 0; i < 4; i++) { const x0 = r() * W, side = i % 2 ? 1 : -1, pts = Array.from({ length: 22 }, (_, j) => [j * 8 + r() * 5, 48 + side * (6 + 30 * Math.sin(j / 21 * 3.14)) + (r() - .5) * 19]); for (const [w, col] of [[3.4, mid], [1.1, '#ffffff']]) for (const off of [0, -W]) { k.strokeStyle = col; k.lineWidth = w; k.beginPath(); pts.forEach(([x, y]) => k.lineTo(x0 + x + off, y)); k.stroke(); } } return c;
}
// Engine fire: several tongues of different length, white at the nozzle.
function fire(tone, seed) {
  const [dark, mid, hot] = TONES[tone], [c, k] = canvas(120, 48), r = rnd(seed); k.globalCompositeOperation = 'lighter'; for (const [n, l, h, col, end] of [[6, 108, 11, dark, dark], [6, 80, 8, mid, dark], [4, 48, 5, hot, mid]]) for (let i = 0; i < n; i++) { const y = 24 + (i / (n - 1) - .5) * h * 1.5, q = l * (.55 + r() * .45) * (1 - Math.abs(i / (n - 1) - .5) * .7), g = k.createLinearGradient(120, 0, 120 - q, 0); g.addColorStop(0, col); g.addColorStop(1, end + '00'); k.fillStyle = g; k.globalAlpha = .7; k.beginPath(); k.moveTo(120, y - h * .5); k.quadraticCurveTo(120 - q * .4, y - h * .6, 120 - q, y + (24 - y) * .7 + (r() - .5) * 5); k.quadraticCurveTo(120 - q * .4, y + h * .6, 120, y + h * .5); k.fill(); } return c;
}
export function createEnergy(E) {
  const make = f => Object.fromEntries(Object.keys(TONES).map(t => [t, [1, 2, 3].map(i => f(t, i * 977 + 13))])), comets = make(comet), bursts = make(burst), fires = make(fire), beams = { rift: [beam(['#5a24d0', '#3fb4ff'], 3), beam(['#5a24d0', '#3fb4ff'], 8)], gold: [beam(['#a8420c', '#ffb23c'], 4), beam(['#a8420c', '#ffb23c'], 9)], rose: [beam(['#5a16a0', '#ff5fd8'], 5), beam(['#5a16a0', '#ff5fd8'], 6)], red: [beam(['#8a0c1c', '#ff4a3c'], 7), beam(['#8a0c1c', '#ff4a3c'], 10)], acid: [beam(['#2f7a0c', '#c6ff3c'], 11), beam(['#2f7a0c', '#c6ff3c'], 12)], green: [beam(['#0c7a4a', '#4dffa8'], 13), beam(['#0c7a4a', '#4dffa8'], 14)] }, any = l => l[Math.random() * l.length | 0];
  const at = (x, y, c, s, f) => { E.save(); E.transform(c, s, -s, c, x, y); f(); E.restore(); };
  return {
    comet(tone, x, y, c, s, z = 1) { const l = 132 / SCALE * z, h = 42 / SCALE * z; at(x, y, c, s, () => E.drawImage(any(comets[tone]), -l * .85, -h / 2, l, h)); },
    burst(tone, x, y, r, a = 0, alpha = 1) { E.globalAlpha = alpha; at(x, y, Math.cos(a), Math.sin(a), () => E.drawImage(any(bursts[tone]), -r, -r, r * 2, r * 2)); E.globalAlpha = 1; },
    fire(tone, x, y, dir, l, h) { at(x, y, dir, 0, () => { E.drawImage(any(fires[tone]), -l, -h, l, h * 2); }); },
    // The same beam, standing up.
    column(kind, x, y0, y1, h, time) { E.save(); E.translate(x, y0); E.rotate(1.5708); this.beam(kind, 0, 0, 1, y1 - y0, h, time); E.restore(); },
    // A beam as thin as nothing is not drawn: its picture is laid again and again along it, and with no length it would never reach the end.
    beam(kind, x, y, dir, len, h, time) { if (!(h > .4) || !(len > 0)) return; const t = beams[kind], z = h / 40, w = 384 * z, off = (time * 420) % w; E.save(); E.beginPath(); E.rect(dir > 0 ? x : x - len, y - h * 1.3, len, h * 2.6); E.clip(); E.translate(x, y); E.scale(dir, 1); for (let i = off - w; i < len; i += w) E.drawImage(t[Math.floor(time * 20) % 2], i, -48 * z, w + .3, 96 * z); E.restore(); },
  };
}
