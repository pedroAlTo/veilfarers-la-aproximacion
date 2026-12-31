// The portals between regions: a window to where they lead, with its colour and its name. The last ones of the story have no name (`bare`), and one of them can be heard (`door`).
import { STAGES } from '../data/index.js';
import { PORTAL } from '../rules/game.js';
import { PLACES } from './places.js';
import { INK } from './pixel.js';
import { tr } from '../lang/index.js';
const LAST = '#ffe17c', HIDDEN = '#c65cff', TORN = '#8dff5a', hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
export const rimOf = o => o.secret ? HIDDEN : o.torn ? TORN : o.to === 'win' ? LAST : PLACES[o.look ?? o.to].rim;
export const nameOf = o => o.call ? tr({ gate: 'Gate', miner: 'Miner', buoy: 'Race buoy', carrier: 'Seed carrier', cutter: 'Rescue cutter', prosperity: 'The Prosperity', archive: 'Floating archive', garden: 'Garden in orbit', temple: 'A very polite beacon', favor: 'A favor', curtains: 'Launch with curtains', emergency: 'Emergency room', corvane: 'After Corvane', down: 'The way out', night: 'A night off', last: 'The last door' }[o.call] || o.call) : o.secret ? '???' : o.to === 'win' ? tr('The Prosperity') : o.name || STAGES[o.to].name;
export function createPortalShow({ A, Nn, E, S, energy, ring, line, lamp, puff, X, Y, on }) {
  const say = (text, x, y, size, color) => { for (const k of [A, E]) { k.font = `700 ${size}px "Smooch Sans",sans-serif`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.lineJoin = 'round'; k.lineWidth = size * .26; k.strokeStyle = k === A ? INK : '#000'; k.strokeText(text, x, y); k.fillStyle = color; k.fillText(text, x, y); } };
  const oval = (k, x, y, rx, ry) => { k.beginPath(); k.ellipse(x, y, rx, ry, 0, 0, 6.2832); };
  return (g, time, moving, U) => {
    for (const o of g.portals) {
      if (!on(o.x, o.y, 170)) continue; const u = Math.min(1, o.t / PORTAL.wait), open = u * u * (3 - 2 * u), x = X(o.x), y = Y(o.y), rx = PORTAL.w * 1.12 * open, ry = PORTAL.h * 1.12 * open, rim = rimOf(o), c = hex(rim).map(v => .25 + v * 1.5), held = Math.min(1, (o.held || 0) / PORTAL.hold); if (rx < 1) continue;
      energy.burst(o.secret ? 'violet' : o.torn ? 'green' : o.lane ? 'orange' : o.to === 'win' ? 'gold' : 'cyan', x, y, ry * 1.7, time * .35, .3); for (const k of [A, Nn]) { k.fillStyle = k === A ? '#05060d' : '#8080ff'; oval(k, x, y, rx, ry); k.fill(); }
      // What is seen through it.
      E.save(); oval(E, x, y, rx, ry); E.fillStyle = '#000'; E.fill(); E.clip();
      if (o.secret) { for (let i = 0; i < 22; i++) { const v = (time * .5 + i / 22) % 1, a = i * 2.4 + v * 5, q = 1 - v; line(E, x + Math.cos(a) * q * rx, y + Math.sin(a) * q * ry, x + Math.cos(a + .3) * q * rx * .82, y + Math.sin(a + .3) * q * ry * .82, i % 3 ? '#6a2aa8' : '#ff9cf0', 2.2); } energy.burst('violet', x, y, 26 + Math.sin(time * 5) * 4, -time); }
      else { const p = S.behind[o.to === 'win' ? 0 : o.look ?? o.to].deep, h = ry * 2.5, w = h * p.width / p.height, pan = (Math.sin(time * .22 + o.y) * .5 + .5) * Math.max(0, w - rx * 2.2); E.globalAlpha = .95; E.drawImage(p, x - rx * 1.1 - pan, y - h / 2, w, h); E.globalAlpha = 1; if (o.to === 'win') { const s = S.prosperity, z = rx * 1.9 / s.w; E.drawImage(s.right[0].a, x - s.w * z / 2, y - s.h * z / 2 + Math.sin(time) * 2, s.w * z, s.h * z); } }
      const dark = E.createRadialGradient(x, y, rx * .3, x, y, ry); dark.addColorStop(0, '#00000000'); dark.addColorStop(1, '#000000b0'); E.fillStyle = dark; E.fillRect(x - rx, y - ry, rx * 2, ry * 2); if (held) { E.fillStyle = '#ffffff'; E.globalAlpha = held * .6; E.fillRect(x - rx, y - ry, rx * 2, ry * 2); E.globalAlpha = 1; } E.restore();
      const wide = 1 + Math.sin(time * 3 + o.y) * .015, k = ry / Math.max(1, rx); for (const [w, col, a] of [[9, rim, .28], [4, rim, .95], [1.4, '#ffffff', .95]]) ring(x, y, rx * wide, col, w, 0, 1, k, a); for (let i = 0; i < 3; i++) { const a = ((time * (i % 2 ? -.35 : .5) + i / 3) % 1 + 1) % 1; ring(x, y, rx * (1.12 + i * .07), rim, 1.6, a, a + .22, k, .8); }
      if (moving && Math.random() < .6) { const a = Math.random() * 6.28; puff({ look: 'spark', x: o.x + Math.cos(a) * rx * 1.5, y: o.y + Math.sin(a) * ry * 1.4, vx: -Math.cos(a) * 60, vy: -Math.sin(a) * 90, life: .5, c: rim }); }
      lamp(o.x, o.y, 210, c, .8 * open); if (o.door === 'sound') for (let i = 0; i < 3; i++) { const v = (time * .3 + i / 3) % 1; ring(x, y, rx * (1.3 + v * 1.9), '#ffe6c0', 1.6, 0, 1, k, (1 - v) * .5 * open); } if (u === 1 && !o.bare) { say(nameOf(o), x, y - ry - 26 * U * .66, 13.5 * U * .8, o.secret ? '#f0c8ff' : '#ffffff'); say(o.call ? STAGES[o.to].name : tr(o.to === 'win' ? 'End of the run' : o.lane ? 'An extra stage, and back' : o.secret ? 'It leads somewhere else' : o.torn || o.inside ? 'It was inside' : o.name ? 'The next stage' : 'Go deeper'), x, y - ry - 11 * U * .66, 8.5 * U * .8, rim); }
    }
  };
}
