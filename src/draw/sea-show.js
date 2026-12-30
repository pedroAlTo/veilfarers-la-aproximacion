// The sea of Hydros Prime: its currents, behind the walls, with the author's own picture of one laid along the line of the rules; the bubble of time; and what falls from the ceiling.
import { CURRENT as C, LEVIATHAN as V } from '../data/index.js';
import { flows, depthOf } from '../rules/lane-sea.js';
import { CY, HALF } from '../rules/lane.js';
import { canvas } from './pictures.js';
const { sin, cos, min, max, PI, abs, floor } = Math, B = V.bubble, mod = (v, n) => (v % n + n) % n, TONES = ['#24dbff', '#27ffb0', '#ffcc5e', '#ff53bc', '#986aff', '#4bb4ff'];
export function createSeaShow({ A, Nn, E, energy, lamp, puff, ring, X, Y, on, leviathan, window: window_ }) {
  const heat = new Map(); let threads = null; // how lit each current is; the threads of light that run along them, painted once
  const thread = () => threads ||= TONES.map((_, i) => { const c = canvas(256, 24), k = c.getContext('2d'), t = k.createLinearGradient(0, 0, 256, 0); [['00', 0], ['91', .31], ['f6', .55], ['88', .8], ['00', 1]].forEach(([a, u], j) => t.addColorStop(u, TONES[(i + j) % 6] + a)); k.strokeStyle = t; k.lineCap = 'round'; for (const [w, a] of [[17, .06], [8, .15], [2.6, .8], [1, 1]]) { k.globalAlpha = a; k.lineWidth = w; k.beginPath(); k.moveTo(8, 12); k.lineTo(248, 12); k.stroke(); } return c; });
  // The currents are painted on a sheet of their own, column by column of the picture, so that no slice covers another; and then all together, as light.
  const sheet = canvas(2, 2), K = sheet.getContext('2d'); let z = 1;
  // A picture bent along the line of a current, in narrow slices that lean with it.
  function bend(img, sx, sy, sw, sh, line, x0, x1, high, step) { const a0 = Math.round(X(x0) * z), a1 = Math.round(X(x1) * z), n = a1 - a0, by = Math.round(step * z); if (n < 2) return; for (let a = a0; a < a1; a += by) { const w = min(by, a1 - a), u = (a - a0) / n, v = (a + w - a0) / n, y = line(x0 + (x1 - x0) * u), e = line(x0 + (x1 - x0) * v); if (y == null || e == null) continue; K.setTransform(1, (Y(e) - Y(y)) * z / w, 0, 1, a, Y(y) * z); K.drawImage(img, sx + sw * u, sy, max(.5, sw * (v - u)), sh, 0, -high * z / 2, w, high * z); } }
  function current(g, o, P, time, moving) {
    const { X0, W } = window_(), x0 = o.x - o.long / 2, x1 = o.x + o.long / 2; if (x1 < X0 || x0 > X0 + W) return false; const L = g.lane, mine = L.flow === o.id, was = heat.get(o.id) || 0, h = was + ((mine ? 1 : 0) - was) * .12; heat.set(o.id, h); const line = x => depthOf(o, x, L.t), from = max(x0 + 1, X0 - 30), to = min(x1 - 1, X0 + W + 30), way = sin(o.seed) > 0 ? 1 : -1;
    const [sx, sy, sw, sh] = P.at.corriente, part = x => sx + sw * (x - x0) / o.long, beat = .05 * sin(time * 1.9 + o.seed), low = x => { const y = line(x); return y == null ? null : y + 12 * sin(time * .8 + o.seed + x * .006); };
    K.globalCompositeOperation = 'screen'; K.globalAlpha = (.3 + beat) * (1 + h * .7); bend(P.sheet, part(from), sy, part(to) - part(from), sh, line, from, to, C.band * 3.1, 16); K.globalAlpha *= .4; bend(P.sheet, part(from), sy, part(to) - part(from), sh, low, from, to, C.band * 2.1, 22);
    // The lines of the current: threads of light that run along it, each one at its own depth.
    const all = thread(); for (let j = 0; j < 17; j++) { const v = 120 + j % 4 * 65, span = o.long + 300, len = 150 + 120 * abs(sin(j * 2.3)), head = x0 - 150 + mod(j * 173.7 + o.seed * 90 + way * time * v, span), a = max(from, head), b = min(to, head + len); if (b - a < 8) continue; const q = sin(j * 76.4) * C.band * .95, at = x => { const y = line(x); return y == null ? null : y + q + 7 * sin(x * .021 + time * 1.7 + j); }, u = min(1, (head + len / 2 - x0) / 110, (x1 - head - len / 2) / 110); if (u <= 0) continue; K.globalAlpha = (.6 + .3 * sin(time * 2 + j * 1.9)) * u * min(1, .8 + h); bend(all[j % 6], 256 * (a - head) / len, 0, 256 * (b - a) / len, 24, at, a, b, 12, 20); }
    K.setTransform(z, 0, 0, z, 0, 0); for (let i = 0; i < 34; i++) { const x = x0 + mod(i * 91.7 + way * time * (30 + i % 3 * 34), o.long); if (x < from || x > to) continue; const y = line(x) + C.band * 1.2 * sin(i * 141.1) + 6 * sin(time * 2 + i); K.globalAlpha = .35 + .5 * abs(sin(time * (1 + i % 4) + i)); K.fillStyle = TONES[i % 6]; K.beginPath(); K.arc(X(x), Y(y), .7 + i % 3 * .6, 0, 7); K.fill(); }
    for (let x = from + 60; x < to; x += 210) lamp(x, line(x), 130, [.35, .95, 1.2], .35 + h * .4);
    if (mine && moving) { const p = g.player, fast = L.want > 1; for (let i = 0; i < 2; i++) puff({ look: 'spark', x: p.x + (Math.random() - .5) * 60, y: p.y + (Math.random() - .5) * 50, vx: (fast ? -260 : 30) * Math.random(), vy: (Math.random() - .5) * (fast ? 40 : 90), life: fast ? .35 : .8, c: TONES[floor(Math.random() * 6)] }); } return true;
  }
  function currents(g, P, time, moving) {
    const c = E.canvas, { X0, W } = window_(); if (!flows(g).some(o => abs(o.x - X0 - W / 2) < (o.long + W) / 2)) return; z = E.getTransform().a; if (sheet.width !== c.width || sheet.height !== c.height) { sheet.width = c.width; sheet.height = c.height; } K.setTransform(1, 0, 0, 1, 0, 0); K.globalCompositeOperation = 'source-over'; K.globalAlpha = 1; K.clearRect(0, 0, sheet.width, sheet.height); let any = false; for (const o of flows(g)) any = current(g, o, P, time, moving) || any; if (!any) return;
    // Their colour changes along them, as in mother-of-pearl.
    K.setTransform(1, 0, 0, 1, 0, 0); K.globalCompositeOperation = 'source-atop'; K.globalAlpha = .4; const w = sheet.width, off = mod(X0 * z * .5 - time * 60 * z, w), t = K.createLinearGradient(-off, 0, w * 2 - off, sheet.height * .5); for (let i = 0; i <= 12; i++) t.addColorStop(i / 12, TONES[i % 6]); K.fillStyle = t; K.fillRect(0, 0, w, sheet.height);
    E.save(); E.setTransform(1, 0, 0, 1, 0, 0); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .8; E.drawImage(sheet, 0, 0); E.restore();
  }
  // The outline of a piece, all of one tone.
  const flats = {}, flat = (P, n, tone) => flats[n + tone] ||= (() => { const [x, y, w, h] = P.at[n], c = canvas(w, h), k = c.getContext('2d'); k.drawImage(P.sheet, x, y, w, h, 0, 0, w, h); k.globalCompositeOperation = 'source-in'; k.fillStyle = tone; k.fillRect(0, 0, w, h); return c; })();
  // The bubble: the author's, and its light. The more it has been hit, the more it trembles.
  function bubble(x, y, r, time, { hurt = 0, flash = 0, at = 0, k = 1 } = {}) {
    const P = leviathan.art; if (!P || k <= 0) return; const [sx, sy, sw, sh] = P.at.burbuja, w = r * 2.06 * (1 + .022 * sin(time * 3.1) + hurt * .03 * sin(time * 23)), h = r * 2.06 * (1 - .022 * sin(time * 3.1) + hurt * .03 * cos(time * 19));
    for (const [c, a, turn] of [[A, .95, time * .22], [E, .5, time * .22], [E, .32, -time * .37]]) { c.save(); if (c === E) c.globalCompositeOperation = 'lighter'; c.globalAlpha = a * k; c.translate(X(x), Y(y)); c.rotate(turn); c.scale(w / sw, h / sh); c.drawImage(P.sheet, sx, sy, sw, sh, -sw / 2, -sh / 2, sw, sh); c.restore(); }
    E.save(); E.globalCompositeOperation = 'lighter'; const t = E.createRadialGradient(X(x), Y(y), r * .55, X(x), Y(y), r * 1.5); t.addColorStop(0, 'rgba(60,150,255,0)'); t.addColorStop(.42, `rgba(110,170,255,${.2 * k})`); t.addColorStop(1, 'rgba(80,40,200,0)'); E.fillStyle = t; E.fillRect(X(x) - r * 1.6, Y(y) - r * 1.6, r * 3.2, r * 3.2); E.restore();
    if (flash > 0) { const u = min(1, flash / .1); energy.burst('cyan', X(x) + cos(at) * r * .8, Y(y) + sin(at) * r * .8, 22 * u, time * 5, u); ring(X(x), Y(y), r * (1.04 + .12 * (1 - u)), '#c8f4ff', 2, 0, 1, 1, .8 * u); } lamp(x, y, r * 3.4, [.55, .95, 1.5], .8 * k);
  }
  return {
    // Behind the walls.
    back(g, time, moving) {
      const P = leviathan.art; leviathan.warm(); if (!P) return; const f = g.lane.boss; if (f && !f.gone && f.m) leviathan.shadow(g, f, time); currents(g, P, time, moving);
    },
    // What comes loose from the ceiling: first dust, and then the rock.
    rubble(g, moving) { const P = leviathan.art; if (P) for (const o of g.lane.fall || []) { if (!on(o.x, o.y, 60)) continue; const wait = o.wait > 0; if (wait && moving && Math.random() < .5) puff({ look: 'chip', x: o.x + (Math.random() - .5) * o.r * 1.6, y: o.y + 4, vx: (Math.random() - .5) * 26, vy: 40 + Math.random() * 90, g: 260, life: .7, r: .8 + Math.random() * 1.6, c: ['#31556b', '#4f7f8c', '#22364a'][o.id % 3] }); const [sx, sy, sw, sh] = P.at['roca' + o.id], k = o.r * 2.3 / max(sw, sh), x = X(o.x) + (wait ? (Math.random() - .5) * 2.4 : 0), y = Y(wait ? o.y - o.r * (.5 + min(1, o.wait) * .8) : o.y); for (const [c, tone] of [[A], [Nn, '#8080ff'], [E, '#000000']]) { c.save(); c.translate(x, y); c.rotate(o.a); c.scale(o.flip ? -k : k, k); c.imageSmoothingQuality = 'high'; if (tone) c.drawImage(flat(P, 'roca' + o.id, tone), -sw / 2, -sh / 2); else c.drawImage(P.sheet, sx, sy, sw, sh, -sw / 2, -sh / 2, sw, sh); c.restore(); } lamp(o.x, o.y, 70, [.6, .9, 1.1], .6); } },
    bubbles(g, time) { for (const f of g.foes) if (f.role === 'bubble' && !f.gone && on(f.x, f.y, B.r * 2)) bubble(f.x, f.y, B.r * min(1, .25 + f.t * 1.6), time, { hurt: 1 - f.hp / f.maxHp, flash: f.flash, at: f.hitAt }); },
    // Round the ship while time stands still; at the end it is about to burst.
    held(g, time) { const L = g.lane, h = L.stasis; if (!h) return; const late = max(0, h.t - B.secs + .8) / .8; bubble(h.x, h.y, B.r * (1 + .05 * late * sin(time * 40)), time * .35, { hurt: late, k: late > 0 && floor(time * 16) % 2 ? .6 : 1 }); },
    // What a bite leaves for a while: the ship can hardly move.
    numb(g, time, moving) { const L = g.lane, p = g.player; if (!(L.numb > 0)) return; const u = min(1, L.numb * 2); energy.burst('violet', X(p.x), Y(p.y), 30 + sin(time * 17) * 3, time * 2, .4 * u); if (moving && Math.random() < .6) puff({ look: 'veil', x: p.x + (Math.random() - .5) * 46, y: p.y + (Math.random() - .5) * 22, vx: -20, r: 5 + Math.random() * 5, life: .6 }); },
    event(e) {
      const spray = (n, v, c, r = 0) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI; puff({ look: 'spark', x: e.x + cos(a) * r, y: e.y + sin(a) * r, vx: cos(a) * v * (.4 + Math.random()), vy: sin(a) * v * (.4 + Math.random()), life: .35 + Math.random() * .4, c: c[i % c.length] }); } };
      if (e.type === 'pop') { spray(34, 190, TONES, e.r * .9); puff({ look: 'flash', c: 'cyan', x: e.x, y: e.y, r: e.r * .9, life: .16, a: 0 }); return 3; } if (e.type === 'stasis') { spray(20, -90, TONES, B.r * 1.5); return 2; } if (e.type === 'current') { spray(e.fast ? 16 : 9, e.fast ? 170 : 60, TONES); return e.fast ? 2 : 0; }
      if (e.type === 'jaws') { for (let i = 0; i < 26; i++) puff({ look: 'spark', x: e.x + (Math.random() - .5) * 90, y: e.y + (Math.random() - .5) * 60, vx: (Math.random() - .7) * 220, vy: (Math.random() - .5) * 180, life: .6, c: i % 3 ? '#cfefff' : '#8fb8ff' }); return 6; } if (e.type === 'bitten') { spray(26, 230, ['#d7a0ff', '#ffffff', '#8a5cff']); return 9; } return { roar: 9, lunge: 3, seabreath: e.own ? 6 : 13, seacharge: 2 }[e.type] || 0;
    },
    // What the pass of the breath needs (breath.js); null when there is none.
    breath(g, time) { const f = g.lane?.boss, m = f?.m; if (!m || f.gone || !(m.wave > .01)) return null; const { X0, Y0, W, H } = window_(), P = leviathan.jet(f), h = g.lane.stasis; for (let i = 0; i < 7; i++) lamp(P.x + P.dx * (P.deep + i * 120), min(CY + HALF, max(CY - HALF, P.y + P.dy * (P.deep + i * 120) + (i % 2 ? 90 : -90) * min(1, i / 3))), 330, i % 3 ? [1.9, .7, 2.4] : [.8, 1.5, 2.4], m.wave * (.85 + .15 * sin(time * 37 + i))); return { view: [X0, Y0, W, H], mouth: [P.x, P.y, m.wave], way: [P.dx, P.dy, P.deep, P.half], hall: HALF, shelter: h ? [h.x, h.y, B.r] : [0, 0, 0], t: time, age: max(0, f.t0 - V.breath.fire) }; },
  };
}
