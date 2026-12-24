// The shield of a boss that cannot be hurt now: a dome of glass between it and the ship (its place and its size, in rules/ward.js).
// Almost clear, with a bright front edge that dies away towards its ends. Its cells follow the curve and light up where a shot breaks,
// it opens from its middle, and when what holds it falls it goes to pieces. Only light, by code.
import { domeOf } from '../rules/ward.js';
import { DOME } from '../data/index.js';
import { canvas } from './pictures.js';
const TONES = { cyan: { deep: '#1667e8', tone: '#4fc4ff', pale: '#e4faff', light: [.35, 1.1, 1.8] }, green: { deep: '#0a9c62', tone: '#4dffb0', pale: '#f0ffe8', light: [.4, 1.7, .9] } };
const LEAN = .5, HOLD = .34, CELL = .135, noise = n => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
// A point of the dome: `p` radians from its middle, towards `q`. The dome leans to whoever looks, so that its inside is seen. x goes to the front.
const on = (p, q) => { const z = Math.sin(p) * Math.cos(q), y = Math.sin(p) * Math.sin(q), x = Math.cos(p); return [x * Math.cos(LEAN) - z * Math.sin(LEAN), y, x * Math.sin(LEAN) + z * Math.cos(LEAN)]; };
const MOST = DOME.half + LEAN * .6, CELLS = [], DUST = [];
for (let j = -12; j <= 12; j++) for (let i = -12; i <= 12; i++) {
  const u = (i + (j & 1) / 2) * CELL * 1.732, v = j * CELL * 1.5, p = Math.hypot(u, v); if (p > MOST) continue; const at = on(p, Math.atan2(v, u)); if (Math.abs(Math.atan2(at[1], at[0])) > DOME.half || at[2] < -.12) continue;
  const n = CELLS.length + 1, ends = 1 - Math.min(1, p / MOST); if (ends < .3 && noise(n) > ends * 2.6 + .16) continue; // its end is broken, not cut
  CELLS.push({ at, n, fade: Math.min(1, ends * 2.1 + .1), p, rim: (1 - Math.max(0, at[2])) ** 2, line: [1, .8].map(k => Array.from({ length: 6 }, (_, c) => { const a = c * 1.0472 + .5236, U = u + Math.cos(a) * CELL * k * .95, V = v + Math.sin(a) * CELL * k * .95; return on(Math.hypot(U, V), Math.atan2(V, U)); })) });
}
for (let n = 0; n < 210; n++) { const p = Math.sqrt(noise(n + .3)) * MOST, at = on(p, noise(n + .7) * 6.2832); if (at[2] > -.1) DUST.push({ at, p, n, fade: 1 - p / MOST * .7 }); }
export function createWardShow({ E, energy, lamp, puff, X, Y }) {
  const glass = {}, st = { id: null, open: 0, hits: [], last: null, tone: 'cyan', bits: [], was: 0 };
  // The glass itself, looking to the right: a thin bright edge, a glow inside it, and nothing at the back.
  const pane = name => glass[name] ||= (() => {
    const R = 460, S = R * 2 + 40, c = canvas(S, S), k = c.getContext('2d'), { deep, tone, pale } = TONES[name], g = k.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, R + 14), at = r => r * R / (R + 14), hex = (h, a) => h + Math.round(a * 255).toString(16).padStart(2, '0');
    for (const [r, q, a] of [[0, deep, 0], [.55, deep, .02], [.8, deep, .13], [.93, tone, .3], [.978, tone, .62], [.992, pale, 1], [1, pale, 1], [1.006, tone, .4], [1.03, tone, 0]]) g.addColorStop(Math.min(1, at(r)), hex(q, a)); k.fillStyle = g; k.fillRect(0, 0, S, S);
    // Streaks in the glass, that follow the curve.
    k.globalCompositeOperation = 'lighter'; k.lineCap = 'round'; for (let i = 0; i < 46; i++) { const r = R * (.7 + noise(i + .1) * .28), a = (noise(i + .4) - .5) * 1.9, l = .05 + noise(i + .8) * .3; k.strokeStyle = hex(i % 4 ? tone : pale, .05 + noise(i + .6) * .13); k.lineWidth = 1 + noise(i + .2) * 5; k.beginPath(); k.arc(S / 2, S / 2, r, a, a + l); k.stroke(); }
    k.globalCompositeOperation = 'destination-in'; const m = k.createLinearGradient(S / 2 + Math.cos(DOME.half) * R, 0, S / 2 + R, 0); m.addColorStop(0, '#0000'); m.addColorStop(.22, '#0004'); m.addColorStop(.62, '#000'); k.fillStyle = m; k.fillRect(0, 0, S, S); return { c, R, S };
  })();
  return (g, f, shut, time, moving) => {
    const dt = Math.min(.05, Math.max(0, time - st.was)); st.was = time; if (st.id !== f.id) Object.assign(st, { id: f.id, open: 0, hits: [], bits: [], last: f.struck });
    const before = st.open; st.open = Math.max(0, Math.min(1, st.open + (shut ? dt / HOLD : -dt / .12))); if (shut) st.tone = f.ward > 0 ? 'green' : 'cyan'; const T = TONES[st.tone], o = domeOf(f), c = Math.cos(o.a), s = Math.sin(o.a), put = ([x, y], r = o.r) => [X(o.x + (x * c - y * s) * r), Y(o.y + (x * s + y * c) * r)];
    if (before === 1 && st.open < 1 && !(f.hid > 0)) for (const q of CELLS) if (noise(q.n + 5) < .75) { const [x, y] = put(q.at); st.bits.push({ x: x - X(0), y: y - Y(0), vx: (q.at[0] * c - q.at[1] * s) * 130 + (Math.random() - .5) * 90, vy: (q.at[0] * s + q.at[1] * c) * 130 + (Math.random() - .5) * 90, a: Math.random() * 6, va: (Math.random() - .5) * 12, r: CELL * o.r * (.35 + Math.random() * .5), t: 0, tone: st.tone }); }
    if (f.struck && f.struck !== st.last) {
      st.last = f.struck; const w = Math.atan2(f.struck.y - o.y, f.struck.x - o.x) - o.a, a = Math.max(-DOME.half * .92, Math.min(DOME.half * .92, Math.atan2(Math.sin(w), Math.cos(w)))), near = st.hits.find(h => Math.abs(h.a - a) < .1 && time - h.t < .07);
      if (!near && st.hits.length < 9) { st.hits.push({ a, at: [Math.cos(a), Math.sin(a), 0], t: time, n: Math.random() * 6 }); if (moving) { const [x, y] = [o.x + Math.cos(o.a + a) * o.r, o.y + Math.sin(o.a + a) * o.r]; for (let i = 0; i < 7; i++) { const b = o.a + a + (i % 2 ? 1 : -1) * (.5 + Math.random() * 1.05), v = 120 + Math.random() * 260; puff({ look: 'spark', x, y, vx: Math.cos(b) * v, vy: Math.sin(b) * v, life: .18 + Math.random() * .2, c: i % 3 ? T.tone : '#ffffff' }); } } }
    }
    st.hits = st.hits.filter(h => time - h.t < .6 && time >= h.t); E.save(); E.globalCompositeOperation = 'lighter'; E.lineJoin = 'round';
    if (st.open > 0) {
      const u = st.open, hot = st.hits.reduce((n, h) => Math.max(n, 1 - (time - h.t) / .35), 0), p = pane(st.tone), z = o.r / p.R; E.save(); E.translate(X(o.x), Y(o.y)); E.rotate(o.a); if (u < 1) { E.beginPath(); E.moveTo(0, 0); E.arc(0, 0, o.r * 1.1, -DOME.half * u, DOME.half * u); E.clip(); } E.globalAlpha = .62 + hot * .3 + Math.sin(time * 3.1) * .05; E.drawImage(p.c, -p.S / 2 * z, -p.S / 2 * z, p.S * z, p.S * z); E.restore();
      for (const q of CELLS) {
        if (q.p > MOST * u) continue; let lit = Math.max(0, Math.sin(time * 1.1 + q.p * 5 - q.n * .37)) ** 6 * .16, core = 0; for (const h of st.hits) { const v = (time - h.t) / .6, d = Math.hypot(q.at[0] - h.at[0], q.at[1] - h.at[1], q.at[2] - h.at[2]); lit += Math.exp(-((d - v * 1.25) ** 2) / .018) * (1 - v) * .75; core += Math.exp(-d * d / .055) * (1 - v) ** 2; } if (u < 1) lit += Math.max(0, 1 - Math.abs(q.p / MOST - u) * 5);
        const a = q.fade * (.1 + q.rim * .3 + lit + core), way = k => { E.beginPath(); for (const w of q.line[k]) E.lineTo(...put(w)); E.closePath(); };
        way(0); E.globalAlpha = Math.min(.9, a); E.strokeStyle = core > .45 ? T.pale : T.tone; E.lineWidth = .9 + Math.min(1.3, core + lit); E.stroke(); const fill = q.fade * (lit * .32 + core * .5 + (noise(q.n) < .16 ? .07 : .012)); if (fill > .02) { way(1); E.globalAlpha = Math.min(.6, fill); E.fillStyle = T.tone; E.fill(); }
      }
      for (const q of DUST) { if (q.p > MOST * u) continue; const b = .5 + .5 * Math.sin(time * (1.4 + noise(q.n) * 3) + q.n * 2.1), [x, y] = put(q.at), r = .6 + noise(q.n + 2) * 1.1; E.globalAlpha = q.fade * b * (.55 + hot * .4); E.fillStyle = q.n % 3 ? T.tone : T.pale; E.fillRect(x - r, y - r, r * 2, r * 2); }
      for (const h of st.hits) { const v = (time - h.t) / .6, [x, y] = put(h.at), k = Math.max(0, 1 - v * 2.6); // flat against the glass: it spreads along it
        if (k > 0) { energy.burst(st.tone, x, y, 30 + v * 40, h.n, k); E.globalCompositeOperation = 'lighter'; E.save(); E.translate(x, y); E.rotate(o.a + h.a); E.scale(.28, 1); energy.burst('cyan', 0, 0, 34 + v * 150, h.n, k * .8); E.restore(); }
        E.strokeStyle = '#ffffff'; E.lineCap = 'round'; for (const side of [-1, 1]) { const from = v * .5, to = from + .24 * (1 - v); E.globalAlpha = (1 - v) ** 1.5; E.lineWidth = 3.4 * (1 - v); E.beginPath(); const b = o.a + h.a; side > 0 ? E.arc(X(o.x), Y(o.y), o.r, b + from, b + Math.max(from, Math.min(to, DOME.half - h.a))) : E.arc(X(o.x), Y(o.y), o.r, b - Math.max(from, Math.min(to, DOME.half + h.a)), b - from); E.stroke(); } }
      const front = [o.x + c * o.r * .96, o.y + s * o.r * .96]; lamp(front[0], front[1], 120 + hot * 90, T.light, .45 * u + hot * .5);
    }
    st.bits = st.bits.filter(b => (b.t += dt) < .7); for (const b of st.bits) { const v = b.t / .7, x = X(0) + b.x + b.vx * b.t * (1 - v * .4), y = Y(0) + b.y + b.vy * b.t * (1 - v * .4), w = TONES[b.tone]; E.beginPath(); for (let i = 0; i < 6; i++) { const q = i * 1.0472, X1 = Math.cos(q) * b.r * Math.cos(b.a + b.va * b.t), Y1 = Math.sin(q) * b.r; E.lineTo(x + X1 * Math.cos(b.a) - Y1 * Math.sin(b.a), y + X1 * Math.sin(b.a) + Y1 * Math.cos(b.a)); } E.closePath(); E.globalAlpha = (1 - v) * .8; E.strokeStyle = w.pale; E.lineWidth = 1.1; E.stroke(); E.globalAlpha = (1 - v) * .28; E.fillStyle = w.tone; E.fill(); }
    E.restore(); E.globalAlpha = 1;
  };
}
