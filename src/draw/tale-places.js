// The places of the story from the third chapter on (rules/tale-way.js, `look`), with the drawings that there already are and light. The large pieces of the ground are scenery of the region; here goes what happens on them.
import { MARK } from '../rules/tale-way.js';
import { DAY } from '../rules/tale-four.js';
const GREEN = '#7dffb0', AMBER = '#ffcf6a', COLD = '#7fc8ff', CALM = '#ffe2b0';
export function createTalePlaces({ A, Nn, E, S, energy, ring, line, disc, lamp, sprite, puff, X, Y, on }, { still, faint, pods }) {
  // How far something that takes a while has got, round the ship that does it.
  const work = (x, y, o, R, time, c = o.near ? GREEN : AMBER) => { ring(x, y, R, c, 1.4, 0, 1, 1, .4); for (let i = 0; i < 12; i++) { const a = i / 12 + time * .03; ring(x, y, R, c, 2.6, a % 1, a % 1 + .03); } if (o.charge > .005) ring(x, y, R - 6, c, 4, 0, o.charge); };
  // Two asleep, in front of what kept them.
  const asleep = tint => (o, g, time) => {
    const x = X(o.x), y = Y(o.y) + 22, open = o.open || o.done; if (!open) { energy.burst(tint, x, y, 30 + Math.sin(time * 1.3) * 4, time * .3, .45); pods(x, y, o, time, 20); lamp(o.x, o.y, 130, o.near ? [.5, 1.4, .8] : tint === 'gold' ? [1.1, .75, .35] : [.45, .9, 1.3]); }
    if (open) return; if (o.near || o.charge) work(x, y - 10, o, 74, time); else for (let i = 0; i < 2; i++) { const u = (time * .4 + i / 2) % 1; ring(x, y, 24 + u * 80, COLD, 1.6, 0, 1, .9, (1 - u) * .6); }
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
  const LOOK = { wax: asleep('gold'), ice: asleep('cyan'), cells: heart('gold', [1.5, .95, .35], false), voices: heart('violet', [1, .6, 1.6], true), prosperity: ship, 'prosperity-out': (o, g, time) => { const T = g.tale; if (['storm', 'six', 'lisa'].includes(T.at)) ship(o, g, time); }, glow, receipt, beacon };
  return (g, time, moving) => {
    const q = g.places; if (q.wrecks) for (const o of q.wrecks) if (on(o.x, o.y, 90)) { still({ ...o, ship: g.ship }, time, { alpha: .6, lit: 0 }); const b = Math.max(0, Math.sin(time * 3 + o.seed)); energy.burst('red', X(o.x), Y(o.y) - 4, 8 + b * 8, time, .5 + b * .4); lamp(o.x, o.y, 110, [1.3, .35, .3], .4 + b * .5); if (moving && Math.random() < .06) puff({ look: 'smoke', x: o.x, y: o.y - 8, r: 5, life: 1.2, vy: -20 }); }
    for (const o of Object.values(q)) { const draw = o && LOOK[o.look]; if (draw && on(o.x, o.y, o.look === 'glow' ? 480 : 260)) draw(o, g, time, moving); }
  };
}
