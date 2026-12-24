// The shield of a boss that cannot be hurt now: energy that wraps its hull, wherever its arms and its wings go. It is
// denser at its edge and clear in the middle, with a mesh of cells that lights up in waves, and a ripple where each shot hits. Only light: it is made from the outline of the boss at that moment.
import { canvas } from './pictures.js';
const Z = 1.5, PAD = 46, BEAT = 1 / 20, TONES = { cyan: ['#2f8dff', '#7fe3ff', '#e9fcff', [.4, 1.1, 1.7]], rose: ['#a02cff', '#ff7ae6', '#fff0fd', [1.4, .5, 1.6]] };
const around = (n, r) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * 6.2832) * r, Math.sin(i / n * 6.2832) * r]);
export function createWardShow({ E, S, lamp, puff, X, Y }) {
  let made = null, hits = [], last = null, owner = null;
  const own = (w, h) => { const c = canvas(w, h); return c.getContext('2d'); }, wipe = c => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; c.clearRect(0, 0, c.canvas.width, c.canvas.height); };
  // The mesh: hexagonal cells, some of them full, on a piece as large as the shield.
  function mesh(w, h) {
    const k = own(w, h), r = 13 * Z, dx = r * 1.732, dy = r * 1.5; k.strokeStyle = '#fff'; k.fillStyle = '#fff'; k.lineWidth = 1.3; let n = 0;
    for (let y = 0, j = 0; y < h + r; y += dy, j++) for (let x = j % 2 ? dx / 2 : 0; x < w + r; x += dx) { k.beginPath(); for (let i = 0; i < 6; i++) k.lineTo(x + Math.sin(i * 1.0472) * r * .93, y + Math.cos(i * 1.0472) * r * .93); k.closePath(); k.globalAlpha = .75; k.stroke(); n = (n * 73 + 41) % 101; k.globalAlpha = n < 14 ? .34 : .07; k.fill(); } return k.canvas;
  }
  function room(s) {
    const w = Math.ceil((s.w + PAD * 2) * Z), h = Math.ceil((s.h + PAD * 2) * Z); if (made?.w === w && made.h === h) return made;
    return made = { w, h, at: -1, body: own(w, h), field: own(w, h), rim: own(w, h), edge: own(w, h), net: own(w, h), out: own(w, h), mesh: mesh(w, h) };
  }
  const swell = (to, from, r, n) => { for (const [x, y] of around(n, r * Z)) to.drawImage(from.canvas, x, y); };
  function trace(m, f, s) {
    for (const c of [m.body, m.field, m.rim, m.edge]) wipe(c); m.body.setTransform(Z, 0, 0, Z, 0, 0); S.giants.draw({ a: m.body }, f.kind, f.t, m.w / 2 / Z, m.h / 2 / Z, f.dir, { only: 'a' });
    // The wrapping: the boss out of focus, over itself until it is whole. Its edge: what is left of it when its own middle, out of focus, is taken away.
    m.edge.filter = `blur(${10 * Z}px)`; m.edge.drawImage(m.body.canvas, 0, 0); m.edge.filter = 'none'; for (let i = 0; i < 9; i++) m.field.drawImage(m.edge.canvas, 0, 0); for (let i = 0; i < 2; i++) { m.rim.drawImage(m.field.canvas, 0, 0); m.field.drawImage(m.rim.canvas, 0, 0); wipe(m.rim); }
    wipe(m.edge); m.edge.drawImage(m.field.canvas, 0, 0); m.edge.globalCompositeOperation = 'destination-out'; m.edge.filter = `blur(${11 * Z}px)`; m.edge.drawImage(m.field.canvas, 0, 0); m.edge.filter = 'none'; swell(m.rim, m.field, 1, 8);
    m.rim.globalCompositeOperation = 'destination-out'; m.rim.drawImage(m.field.canvas, 0, 0); m.rim.drawImage(m.field.canvas, 0, 0); // the line outside
  }
  // The edge with its colour, that fades towards the middle.
  const glow = (m, deep, tone) => { const c = m.veil ||= own(m.w, m.h); wipe(c); c.drawImage(m.edge.canvas, 0, 0); c.drawImage(m.edge.canvas, 0, 0); c.globalCompositeOperation = 'source-in'; const q = c.createLinearGradient(0, 0, 0, m.h); q.addColorStop(0, tone); q.addColorStop(.5, deep); q.addColorStop(1, tone); c.fillStyle = q; c.fillRect(0, 0, m.w, m.h); return c; };
  return (g, f, time, moving) => {
    const s = S.giants.get(f.kind); if (!s) return; const m = room(s), [deep, tone, pale, light] = TONES[f.ward > 0 ? 'rose' : 'cyan'], x = X(f.x), y = Y(f.y), left = x - m.w / 2 / Z, top = y - m.h / 2 / Z;
    if (owner !== f.id) { owner = f.id; m.at = -1; hits = []; last = f.struck; } if (Math.abs(time - m.at) > BEAT) { m.at = time; trace(m, f, s); }
    if (f.struck && f.struck !== last) { last = f.struck; if (hits.length < 7) hits.push({ x: Math.max(-s.w * .5, Math.min(s.w * .5, last.x - f.x)), y: Math.max(-s.h * .46, Math.min(s.h * .46, last.y - f.y)), t: time }); if (moving) for (let i = 0; i < 4; i++) puff({ look: 'spark', x: f.x + hits.at(-1).x, y: f.y + hits.at(-1).y, vx: (Math.random() - .5) * 240, vy: (Math.random() - .5) * 240, life: .22, c: pale }); }
    hits = hits.filter(h => time - h.t < .55 && time >= h.t); const c = m.net, W = m.w, H = m.h, spot = (px, py, r0, r1, power) => { const q = c.createRadialGradient(px, py, Math.max(0, r0), px, py, Math.max(1, r1)); q.addColorStop(0, '#fff0'); q.addColorStop(.6, `rgba(255,255,255,${power})`); q.addColorStop(1, '#fff0'); c.fillStyle = q; c.fillRect(0, 0, W, H); };
    // Where the mesh is lit: a slow wave along the hull, and rings that open from each hit.
    wipe(c); c.drawImage(m.edge.canvas, 0, 0); c.drawImage(m.edge.canvas, 0, 0); c.fillStyle = 'rgba(255,255,255,.05)'; c.fillRect(0, 0, W, H); const u = (time * .42) % 1, sweep = c.createLinearGradient((u * 1.7 - .5) * W, 0, (u * 1.7 - .15) * W, H * .35); sweep.addColorStop(0, '#fff0'); sweep.addColorStop(.7, 'rgba(255,255,255,.5)'); sweep.addColorStop(1, '#fff0'); c.fillStyle = sweep; c.fillRect(0, 0, W, H);
    for (const h of hits) { const v = (time - h.t) / .55, r = (20 + v * 130) * Z; spot(W / 2 + h.x * Z, H / 2 + h.y * Z, r - 55 * Z, r, (1 - v) * .95); }
    c.globalCompositeOperation = 'destination-in'; c.drawImage(m.mesh, 0, 0); c.drawImage(m.field.canvas, 0, 0); c.globalCompositeOperation = 'source-in'; c.fillStyle = tone; c.fillRect(0, 0, W, H);
    // The two lines: a soft wide one, and a sharp one whose light runs around.
    const o = m.out; wipe(o); o.drawImage(m.rim.canvas, 0, 0); o.globalCompositeOperation = 'source-in'; const run = o.createConicGradient(time * 1.5, W / 2, H / 2); for (const [k, v] of [[0, tone], [.12, pale], [.2, tone], [.36, deep], [.5, tone], [.62, pale], [.7, tone], [.86, deep], [1, tone]]) run.addColorStop(k, v); o.fillStyle = run; o.fillRect(0, 0, W, H);
    const beat = .8 + Math.sin(time * 5) * .1 + (hits.length ? .15 : 0), show = (pic, a, grow = 0) => { E.globalAlpha = a; E.drawImage(pic.canvas, left - grow, top - grow, W / Z + grow * 2, H / Z + grow * 2); }; E.save(); E.globalCompositeOperation = 'lighter';
    show(glow(m, deep, tone), .56 * beat); show(c, 1); show(o, .22 * beat, 2); show(o, Math.min(1, beat)); E.restore(); E.globalAlpha = 1; lamp(f.x, f.y, s.w * .62, light, .55 + (hits.length ? .3 : 0));
  };
}
