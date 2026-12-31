// The places of the story from the third chapter on (rules/tale-way.js, `look`), with the drawings that there already are and light. The large pieces of the ground are scenery of the region; here goes what happens on them.
import { MARK } from '../rules/tale-way.js';
import { DAY } from '../rules/tale-four.js';
import { RIG } from '../data/rig-frames.js';
import { createToothShow } from './tooth-show.js';
import { createTaleLasts } from './tale-lasts.js';
const GREEN = '#7dffb0', AMBER = '#ffcf6a', COLD = '#7fc8ff', CALM = '#ffe2b0';
export function createTalePlaces({ A, Nn, E, S, energy, ring, line, disc, lamp, sprite, puff, X, Y, on, rigs, window: window_ }, { still, faint, pods }) {
  // How far something that takes a while has got, round the ship that does it.
  const work = (x, y, o, R, time, c = o.near ? GREEN : AMBER) => { ring(x, y, R, c, 1.4, 0, 1, 1, .4); for (let i = 0; i < 12; i++) { const a = i / 12 + time * .03; ring(x, y, R, c, 2.6, a % 1, a % 1 + .03); } if (o.charge > .005) ring(x, y, R - 6, c, 4, 0, o.charge); };
  // Two asleep, in front of what kept them.
  const asleep = tint => (o, g, time) => {
    const x = X(o.x), y = Y(o.y) + 22, open = o.open || o.done; if (!open) { energy.burst(tint, x, y, 30 + Math.sin(time * 1.3) * 4, time * .3, .45); pods(x, y, o, time, 20); lamp(o.x, o.y, 130, o.near ? [.5, 1.4, .8] : tint === 'gold' ? [1.1, .75, .35] : tint === 'green' ? [.5, 1.1, .6] : [.45, .9, 1.3]); }
    if (open) return; if (tint === 'green') energy.burst('gold', x + 26, y - 26, 7, time, .5); if (o.near || o.charge) work(x, y - 10, o, 74, time); else for (let i = 0; i < 2; i++) { const u = (time * .4 + i / 2) % 1; ring(x, y, 24 + u * 80, COLD, 1.6, 0, 1, .9, (1 - u) * .6); }
  };
  // What can be broken, or left as it is: it shakes and loses its light as it is hit. The hive beats slowly, and the crystal talks.
  const heart = (tint, rgb, talks) => (o, g, time, moving) => {
    const x = X(o.x), y = Y(o.y) + (talks ? -12 : 6); if (!o.on) { if (moving && Math.random() < .3) puff({ look: 'smoke', x: o.x + (Math.random() - .5) * 60, y: o.base - 14, r: 6, life: 1.2, vy: -26 }); if (moving && Math.random() < .08) puff({ look: 'spark', x: o.x + (Math.random() - .5) * 40, y: o.base - 8, vx: (Math.random() - .5) * 60, vy: -40, life: .5, c: talks ? '#c9a0ff' : '#ffb050' }); return; }
    const weak = Math.min(1, o.hurt / MARK.need), beat = (talks ? .7 + .2 * Math.sin(time * 5.1) * Math.sin(time * 1.7) : .68 + .32 * Math.max(0, Math.sin(time * 1.5))) * (weak > .05 && Math.random() < weak * .5 ? .3 : 1); energy.burst(tint, x, y, (talks ? 22 : 16) + beat * 10, time * .4, (talks ? .8 : .5) * beat); lamp(o.x, o.y, 260, rgb, beat);
    if (o.sore > 0) { energy.burst(tint, x + (Math.random() - .5) * 20, y + (Math.random() - .5) * 20, 26, time * 5, 1); ring(x, y, 30 + weak * 14, '#ffffff', 2, 0, 1, 1, .5); }
    if (talks) for (let i = 0; i < 4; i++) { const u = (time * .22 + i / 4) % 1; ring(x, y, 20 + u * 150, '#d9b8ff', 1.5, 0, 1, .92, (1 - u) * .5); }
  };
  // The Prosperity: a freighter with its lights on. Its box coughs, short and long, until it is plugged in.
  const COUGH = [.12, .5], cough = time => { const u = time % 1.7; return u < COUGH[0] || u > .4 && u < .4 + COUGH[1] ? 1 : .18; };
  function ship(o, g, time) {
    const s = S.hauler, x = X(o.x), y = Y(o.y) + Math.sin(time * .6) * 3, lit = o.lit ? 1 : cough(time), dir = -1; for (const q of [-7, 10]) energy.fire('gold', x + 54, y + q, dir, 12 + Math.sin(time * 9 + q) * 3, 6); sprite(s, 0, x, y, dir); for (const [dx, dy] of [[-40, -6], [-14, 4], [12, 4], [36, 0]]) { energy.burst('gold', x + dx, y + dy, 7, time * .3 + dx, lit * .8); disc(E, x + dx, y + dy, 1.4, '#ffffff'); }
    lamp(o.x, o.y, 220, [1.2, .95, .55], .35 + lit * .5); if (o.socket) { const R = DAY.plug.reach; energy.burst('cyan', x + 12, y + 8, 12 + (o.charge || 0) * 16, time, .9); work(x, y, o, R, time); }
  }
  // The large light, with what it took on the way there. Somebody asks from inside it, and nothing of them is seen.
  function glow(o, g, time) {
    const x = X(o.x), y = Y(o.y), beat = .8 + .2 * Math.sin(time * .9), gr = E.createRadialGradient(x, y, 6, x, y, 190); gr.addColorStop(0, '#fff4dcd0'); gr.addColorStop(.25, '#ffe2b058'); gr.addColorStop(1, '#ffc87000'); E.globalAlpha = beat; E.fillStyle = gr; E.fillRect(x - 190, y - 190, 380, 380); E.globalAlpha = 1;
    energy.burst('gold', x, y, 60 + beat * 20, time * .2, .9); energy.burst('gold', x, y, 26, -time * .3, 1); for (let i = 0; i < 3; i++) { const u = (time * .16 + i / 3) % 1; ring(x, y, 40 + u * 170, CALM, 1.6, 0, 1, 1, (1 - u) * .5); } lamp(o.x, o.y, 460, [1.7, 1.4, .95], beat);
  }
  // What it leaves in exchange: a piece of paper.
  function receipt(o, g, time) { const x = X(o.x), y = Y(o.y) + Math.sin(time * 1.4) * 3; if (g.tale.ways[2] === 'B') sprite(S.beacon, 0, x + 34, y + 8, 1); else half(x + 26, y); sprite(S.log, 0, x - 26, y, 1, Math.sin(time * .9) * .16); energy.burst('gold', x - 26, y, 14, time * .3, .7); lamp(o.x, o.y, 130, [1, .85, .55]); }
  // Half a freighter, cut clean.
  function half(x, y) { const s = S.ships.commerce.whole; for (const c of [A, Nn, E]) { c.save(); c.beginPath(); c.rect(x - s.w, y - s.h, s.w + 10, s.h * 2); c.clip(); } sprite(s, 3, x, y, -1); for (const c of [A, Nn, E]) c.restore(); }
  // The light that has fallen on the floor of the sea. It is still blinking, whoever looks at it.
  function beacon(o, g, time) { if (!o.on) return; const u = Math.min(1, o.t / 2.6), fall = 1 - u * (2 - u), x = X(o.x) + Math.sin(u * 7) * 12 * fall, y = Y(o.y) - 210 * fall, blink = time % 1.3 < .22 ? 1 : .15; sprite(S.beacon, 0, x, y - 6, 1, fall * 5, .5); energy.burst('red', x, y - 14, 12 + blink * 18, time, .55 + blink * .45); lamp(o.x, o.y - 210 * fall - 14, 200, [1.6, .5, .4], .4 + blink * .6); }
  // The minute that everybody remembers, written in amber, and its last line in red. It scrolls by itself, and it has done it for a hundred years.
  function record(o, g, time) {
    const x = X(o.x) + 6, y = Y(o.y) - 14, n = 7; for (let i = 0; i < n; i++) { const u = (time * .05 + i / n) % 1, wide = 16 + 12 * Math.sin(i * 2.7 + 1), a = Math.sin(u * Math.PI) * .75; E.globalAlpha = a; E.fillStyle = '#ffc060'; E.fillRect(x - wide / 2, y + 26 - u * 56, wide, 1.6); } E.globalAlpha = .6 + .4 * Math.sin(time * 2.2); E.fillStyle = '#ff4a4a'; E.fillRect(x - 12, y + 30, 24, 2.2); E.globalAlpha = 1;
    energy.burst('gold', x, y, 20 + Math.sin(time) * 3, time * .2, .5); energy.burst('red', x, y + 31, 9, -time * .4, .7); lamp(o.x, o.y, 210, [1.4, .95, .45], .8);
  }
  // Three rows of small lights. They go out one after another as it is hit; if it is left whole, they are still there.
  function index(o, g, time, moving) {
    const x = X(o.x), y = Y(o.y), lit = o.on ? 3 - Math.min(2.99, o.hurt / MARK.need * 3) : 0; heart('cyan', [.55, 1.05, 1.4], false)(o, g, time, moving);
    for (let k = 0; k < 3; k++) { const on = k < Math.ceil(lit), weak = k === Math.ceil(lit) - 1 && o.hurt > .05 && Math.random() < .5; for (let i = 0; i < 9; i++) { const b = on && !weak ? .45 + .55 * Math.max(0, Math.sin(time * (1.3 + i * .37) + i * 2.1 + k)) : .05; E.globalAlpha = b; E.fillStyle = i % 4 ? '#8fe9ff' : '#ff9ae0'; E.fillRect(x - 34 + i * 8, y + 26 - k * 26, 3, 3); } } E.globalAlpha = 1;
  }
  // Five shoots where one fits: small green lights in a row, and only one of them stands up straight.
  function five(o, g, time) { const x = X(o.x), y = Y(o.y) + 34; for (let i = 0; i < 5; i++) { const b = .5 + .4 * Math.sin(time * 1.1 + i * 1.9), px = x - 40 + i * 20; line(E, px, y + 6, px + (i === 2 ? 0 : (i - 2) * 2.4), y - (i === 2 ? 12 : 5), '#7dffb0', 1.4); energy.burst('green', px + (i === 2 ? 0 : (i - 2) * 2.4), y - (i === 2 ? 14 : 6), i === 2 ? 11 : 6, time * .5 + i, b); } energy.burst('rose', x + 34, y - 44, 12, time * .2, .4 + .15 * Math.sin(time * 5)); lamp(o.x, o.y, 230, [.6, 1.3, .75], .8); }
  // Something that goes by below with everything off. Only its shadow: it is painted small, and that makes it soft.
  const far = document.createElement('canvas'), F = far.getContext('2d'); far.width = 300; far.height = 200;
  function shadow(o, g, time) {
    const { W, H } = window_(), z = .5, big = 4.4; F.setTransform(1, 0, 0, 1, 0, 0); F.globalCompositeOperation = 'source-over'; F.globalAlpha = 1; F.clearRect(0, 0, 300, 200); if (!S.giants.draw({ a: F }, 'devourer', time * .5, 150, 100, 1, { only: ['a'], z })) return; F.setTransform(1, 0, 0, 1, 0, 0); F.globalCompositeOperation = 'source-in'; F.fillStyle = '#010308'; F.fillRect(0, 0, 300, 200);
    const w = 300 * big, h = 200 * big, x = -w * .8 + (W + w * .6) * o.u; E.save(); E.globalCompositeOperation = 'destination-out'; E.globalAlpha = .8; E.imageSmoothingQuality = 'high'; E.drawImage(far, x, H * .6 - h / 2, w, h); E.restore(); A.save(); A.globalAlpha = .86; A.imageSmoothingQuality = 'high'; A.drawImage(far, x, H * .6 - h / 2 + Math.sin(time * .6) * 5, w, h); A.restore();
  }
  // A single capsule, asleep: `red`, the one whose light is going out.
  const single = (tint, red) => (o, g, time) => {
    const x = X(o.x), y = Y(o.y) + 22 + Math.sin(time * .8) * 1.5, open = o.open || red && g.tale.flags.varga === 'paid', out = red && g.tale.flags.varga === 'kept', flick = red && !open ? (Math.sin(time * 9) * Math.sin(time * 2.3) > .1 ? .25 : 1) : 1; faint(open || out ? .5 : 1, () => sprite(S.capsule, 0, x, y, red ? -1 : 1)); if (open || out) return;
    energy.burst(o.near ? 'green' : red ? 'red' : tint, x, y, (red ? 13 : 24) + (o.charge || 0) * 14, time * .35, .65 * flick); lamp(o.x, o.y + 20, 120, o.near ? [.5, 1.4, .8] : red ? [1.5, .35, .3] : [1.1, .8, .4], flick); if (red ? o.asks : o.near || o.charge) work(x, y - 6, o, red ? 84 : 74, time); else if (!red) for (let i = 0; i < 2; i++) { const u = (time * .4 + i / 2) % 1; ring(x, y, 24 + u * 80, COLD, 1.6, 0, 1, .9, (1 - u) * .6); }
  };
  // Hooks of bronze in very straight rows, too low, and a scarf on one of them.
  function hooks(o, g, time) { const x = X(o.x), y = Y(o.y) + 16; for (let r = 0; r < 3; r++) for (let i = 0; i < 11; i++) { const px = x - 40 + i * 8, py = y + r * 9, b = .55 + .45 * Math.max(0, Math.sin(time * .7 - i * .5 - r)); line(A, px, py, px, py + 3.4, '#b98a45', 1.2); E.globalAlpha = b; E.fillStyle = '#ffd890'; E.fillRect(px - .6, py - .6, 1.4, 1.4); } E.globalAlpha = 1; line(A, x - 8, y + 10, x - 9 + Math.sin(time * 1.4) * .8, y + 17, '#c8443c', 2.2); lamp(o.x, o.y, 200, [1.2, .9, .5], .7); }
  // It says once an hour that somebody is home. Two long lights that go round very slowly.
  function house(o, g, time, moving) { heart('gold', [1.6, 1.15, .5], false)(o, g, time, moving); if (!o.on) return; const x = X(o.x), y = Y(o.y) - 6, weak = Math.min(1, o.hurt / MARK.need), beat = weak > .05 && Math.random() < weak * .5 ? .3 : 1; for (const half of [0, Math.PI]) { const a = time * .3 + half, r = 320, k = E.createRadialGradient(x, y, 10, x, y, r); k.addColorStop(0, '#ffe7a836'); k.addColorStop(1, '#ffd98a00'); E.globalAlpha = beat; E.fillStyle = k; E.beginPath(); E.moveTo(x, y); E.arc(x, y, r, a - .16, a + .16); E.closePath(); E.fill(); } E.globalAlpha = 1; }
  // One light, very small, and nothing else to be seen of who carries it.
  function guide(o, g, time) { if (!o.on) return; const x = X(o.x), y = Y(o.y) + Math.sin(time * 1.1) * 4, b = o.going ? .55 : .8 + .2 * Math.sin(time * 2.4); energy.burst('cyan', x, y, o.going ? 9 : 15, time * .3, b); disc(E, x, y, 1.8, '#ffffff'); lamp(o.x, o.y, 170, [.35, 1.2, 1.15], b); if (!o.going) { const u = time * .5 % 1; ring(x, y, 8 + u * 34, '#8fe9e0', 1.2, 0, 1, 1, (1 - u) * .5); } }
  // Tied to its rock with old rope.
  function tied(o, g, time) { const x = X(o.x), y = Y(o.y) + 20, up = o.open; if (up) return; faint(1, () => sprite(S.capsule, 0, x, y, 1)); for (const [w, c] of [[3, '#2a2118'], [1.6, '#c9a468']]) for (const k of [-5, 4]) for (let i = 0; i < 6; i++) { const a = i / 6, b = (i + 1) / 6, dip = u => Math.sin(u * Math.PI) * 5; line(A, x - 16 + a * 32, y + k + dip(a), x - 16 + b * 32, y + k + dip(b), c, w); } energy.burst(o.near ? 'green' : 'cyan', x, y, 11 + (o.charge || 0) * 10, time * .3, .6); lamp(o.x, o.y + 16, 140, o.near ? [.5, 1.4, .8] : [.3, .95, 1.1]); if (o.near || o.charge) work(x, y - 6, o, 74, time); }
  // What takes the best that there is on board, and keeps it.
  function socket(o, g, time) { const x = X(o.x), y = Y(o.y), done = g.tale.flags.capsule === 'shut'; if (g.tale.flags.capsule === 'open') return; const b = done ? 1 : .6 + .3 * Math.sin(time * 1.8); energy.burst(done ? 'gold' : 'green', x, y, 18 + b * 8 + (o.charge || 0) * 14, time * .4, b); lamp(o.x, o.y, 210, done ? [1.4, 1, .5] : [.5, 1.4, .75], b); if (o.asks) work(x, y, o, 84, time); }
  // A launch, with curtains. There is a light on inside.
  function curtains(o, g, time) { const x = X(o.x), y = Y(o.y) + Math.sin(time * .5) * 7, s = S.ships.celestiari.whole; if (o.leaving) energy.fire('gold', x - 26, y, 1, 14 + Math.sin(time * 11) * 3, 5); sprite(s, 3, x, y, 1, Math.sin(time * .4) * .05); for (const dx of [-9, 1, 11]) { const b = .75 + .2 * Math.sin(time * 1.3 + dx); energy.burst('rose', x + dx, y - 4, 6, time * .2 + dx, b); E.fillStyle = '#ffd9ec'; E.fillRect(x + dx - 1.2, y - 5.4, 2.4, 3); } lamp(o.x, o.y, 170, [1.3, .8, 1.1], .8); if (!o.leaving) for (let i = 0; i < 2; i++) { const u = (time * .16 + i / 2) % 1; ring(x, y, 24 + u * 90, '#ffe6b0', 1.2, 0, 1, .9, (1 - u) * .35); } }
  // A room of the station, wedged in sideways where no room should be: its cross of light has gone red, and it beats at the same pace as what is round it.
  function sos(o, g, time) {
    const p = S.piece('p01_2'), x = X(o.x), y = Y(o.y) + 12, beat = Math.max(0, Math.sin(time * 1.9)) ** 3, w = p.a.width * .8, h = p.a.height * .8; for (const [c, l] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) { c.save(); c.translate(x, y); c.rotate(-.34); c.imageSmoothingQuality = 'high'; c.drawImage(p[l], -w / 2, -h / 2, w, h); c.restore(); }
    energy.burst('red', x - 6, y - 24, 20 + beat * 26, time * .2, .35 + beat * .6); lamp(o.x, o.y - 20, 260, [1.7, .4, .35], .3 + beat * .7); lamp(o.x + 30, o.y + 30, 130, [1.1, 1.15, 1.2], .5);
  }
  // Somewhere quieter, and later the place where the beat is loudest: only light, that comes and goes with it.
  const throb = (tint, rgb, pace, R) => (o, g, time) => { const x = X(o.x), y = Y(o.y), beat = Math.max(0, Math.sin(time * pace)) ** 2; energy.burst(tint, x, y, R * (.55 + beat * .3), time * .15, .28 + beat * .3); lamp(o.x, o.y, R * 5, rgb, .45 + beat * .55); if (pace > 2) for (let i = 0; i < 2; i++) { const u = (time * pace / 6.2832 + i / 2) % 1; ring(x, y, 26 + u * 130, '#ff9a8c', 1.5, 0, 1, .92, (1 - u) * .4); } };
  // The ship of Corvane, that goes ahead and does not hurry.
  function corvane(o, g, time) { if (o.u < .02) return; const P = RIG.almirante.pieces.body, x = X(o.x), y = Y(o.y); rigs.piece('almirante', { key: 'body', k: P.k * .62, a: Math.sin(time * .5) * .012, alpha: 1, face: 1 }, x, y); for (const [dx, dy] of [[-138, -6], [-140, 14]]) energy.fire('orange', x + dx, y + dy, 1, 30 + Math.sin(time * 13 + dy) * 5, 9); lamp(o.x, o.y, 260, [1.2, .7, .5], .9); lamp(o.x - 130, o.y + 12, 150, [1.7, .8, .3], .8); }
  // A light that says that everything is fine. It is too yellow and it does not blink.
  function lure(o, g, time) { const x = X(o.x), y = Y(o.y), k = o.on ? 1 : Math.max(0, 1 - (o.out = (o.out || 0) + .02)); if (!k) return; energy.burst('gold', x, y, 40 * k, time * .1, .95 * k); energy.burst('gold', x, y, 16, -time * .2, k); disc(E, x, y, 3 * k, '#ffffff'); for (const half of [0, Math.PI]) { const a = Math.sin(time * .3) * .4 + half, r = 300, q = E.createRadialGradient(x, y, 8, x, y, r); q.addColorStop(0, '#ffe7a840'); q.addColorStop(1, '#ffd98a00'); E.globalAlpha = k; E.fillStyle = q; E.beginPath(); E.moveTo(x, y); E.arc(x, y, r, a - .14, a + .14); E.closePath(); E.fill(); } E.globalAlpha = 1; lamp(o.x, o.y, 330, [1.6, 1.25, .6], k); }
  // Eleven capsules, let go one after another, each with its own small light.
  function flock(o, g, time) { const u = o.u || 0, p = g.player; for (let i = 0; i < o.n; i++) { const s = i * 2.399, r = 16 + 17 * Math.sqrt(i), late = Math.max(0, Math.min(1, o.t * .9 - i * .16)); if (!late) continue; let x = X(o.x) + Math.cos(s) * r * 1.5 * late, y = Y(o.y) + Math.sin(s) * r * .8 * late + Math.sin(time * .9 + i) * 3, k = 1; if (o.way === 'picked') { const w = Math.max(0, Math.min(1, u * 1.3 - i * .11)), e = w * w * (3 - 2 * w); x += (X(p.x) - x) * e; y += (Y(p.y) - y) * e; k = 1 - e; } if (k <= .02) continue; faint(k, () => sprite(S.capsule, 0, x, y, i % 2 ? -1 : 1, Math.sin(time * .5 + i) * .3, .8)); const b = o.way === 'chase' ? Math.max(.1, .7 - u * .16) : .55 + .35 * Math.sin(time * 1.7 + i * 1.3); energy.burst('cyan', x, y, 8, time * .3 + i, b * k); if (i % 3 === 0) lamp(o.x + Math.cos(s) * r * 1.5, o.y + Math.sin(s) * r * .8, 90, [.4, .9, 1.3], b * k); } if (!o.way) { const v = time * .35 % 1; ring(X(o.x), Y(o.y), 40 + v * 70, COLD, 1.4, 0, 1, .7, (1 - v) * .5); } }
  // The last door, not quite shut: a line of light from top to bottom.
  function ajar(o, g, time) { const x = X(o.x), y = Y(o.y), b = .8 + .2 * Math.sin(time * 1.3), q = E.createLinearGradient(x, y - 120, x, y + 120); q.addColorStop(0, '#fff0d000'); q.addColorStop(.5, '#fff6e6ff'); q.addColorStop(1, '#fff0d000'); E.globalAlpha = b; E.fillStyle = q; E.fillRect(x - 1.6, y - 120, 3.2, 240); for (const [wide, tall, c] of [[250, 118, '#ffe2b038'], [210, 66, '#fff0d440']]) { const s = E.createLinearGradient(x, y, x - wide, y); s.addColorStop(0, c); s.addColorStop(1, '#ffe2b000'); E.fillStyle = s; E.beginPath(); E.moveTo(x, y - 34); E.lineTo(x - wide, y - tall); E.lineTo(x - wide, y + tall); E.lineTo(x, y + 34); E.closePath(); E.fill(); } E.globalAlpha = 1; energy.burst('gold', x, y, 40, time * .1, .4 * b); lamp(o.x - 30, o.y, 320, [1.5, 1.25, .9], b); }
  // Thorns across the way, with the roots of the forest: they go behind the ground.
  const roots = createToothShow({ A, Nn, E, lamp, puff, X, Y });
  const behind = (g, time) => { const o = g.places?.briar; if (!o || !roots.ready('root')) return; for (const r of o.roots) if (on(r.x0, r.y, 330)) roots.draw(r, time); };
  const lasts = createTaleLasts({ A, E, S, energy, ring, line, disc, lamp, sprite, puff, X, Y }, { still, work });
  const LOOK = { ...lasts.look, seam: ajar, sos, lull: throb('rose', [1.2, .55, .5], .9, 44), pulse: throb('red', [1.8, .45, .35], 2.6, 60), corvane, lure, flock, ajar, hooks, guest: single('gold'), guard: single('red', true), house, guide, tied, socket, curtains, desk: asleep('cyan'), bed: asleep('green'), record, index, five, shadow, wax: asleep('gold'), ice: asleep('cyan'), cells: heart('gold', [1.5, .95, .35], false), voices: heart('violet', [1, .6, 1.6], true), prosperity: ship, 'prosperity-out': (o, g, time) => { const T = g.tale; if (['storm', 'six', 'lisa'].includes(T.at)) ship(o, g, time); }, glow, receipt, beacon };
  const draw = (g, time, moving) => {
    const q = g.places; if (q.wrecks) for (const o of q.wrecks) if (on(o.x, o.y, 90)) { still({ ...o, ship: g.ship }, time, { alpha: .6, lit: 0 }); const b = Math.max(0, Math.sin(time * 3 + o.seed)); energy.burst('red', X(o.x), Y(o.y) - 4, 8 + b * 8, time, .5 + b * .4); lamp(o.x, o.y, 110, [1.3, .35, .3], .4 + b * .5); if (moving && Math.random() < .06) puff({ look: 'smoke', x: o.x, y: o.y - 8, r: 5, life: 1.2, vy: -20 }); }
    if (g.tale.flags.twig) { const p = g.player; energy.burst('green', X(p.x) - p.dir * 9, Y(p.y) - 6, 5, time * .7, .8); }
    for (const o of Object.values(q)) { const draw = o && LOOK[o.look]; if (draw && (o.look === 'shadow' || on(o.x, o.y, ['glow', 'corvane', 'years', 'web', 'broadside'].includes(o.look) ? 480 : 260))) draw(o, g, time, moving); } lasts.omen(g, time);
  }; draw.behind = behind; return draw;
}
