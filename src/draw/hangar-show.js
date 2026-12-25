// The inside of the hangar of the Iron Goliath. From back to front: its far wall, the doors, the reactor on its mount; then the ship, the fighters and the shots, drawn by view.js; then its ceiling and its floor.
// All of it is the author's, put together by scripts/hangar.py; here there is only light.
import { HANGAR as B, DEN } from '../data/index.js';
import { bringAll } from './pictures.js';
import { mirrored } from './belly-show.js';
const [W, H] = DEN.size, K = .5;
export function createHangarShow({ A, Nn, E, energy, lamp, puff, X, Y }) {
  let pics = null, asked = false; const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], get = () => { if (!asked) { asked = true; bringAll('giants/hangar').then(p => { pics = p; }, e => { console.error(e); asked = false; }); } return pics; };
  const put = (key, x, y, { a = 0, z = 1, flip = 1, glow = 0 } = {}) => { const q = pics[key], w = q.a.width * K * z, h = q.a.height * K * z; for (const [c, l] of LAYERS) { c.save(); c.translate(x, y); c.rotate(a); c.scale(1, flip); c.imageSmoothingQuality = 'high'; c.drawImage(q[l], -w / 2, -h / 2, w, h); if (glow && l === 'e') { c.globalCompositeOperation = 'lighter'; c.globalAlpha = glow; c.drawImage(q.a, -w / 2, -h / 2, w, h); } c.restore(); } };
  return {
    warm: get, get ready() { return !!get(); },
    back(b, W_, H_, time, moving) {
      const x = X(b.x), y = Y(b.y), out = b.s === 'spit' ? Math.min(1, b.out / 1.2) : 0; A.fillStyle = '#05060a'; A.fillRect(0, 0, W_, H_); mirrored(LAYERS, pics.back, x, y, W, H, W_, H_);
      // The way out: the light of outside, until the doors shut.
      const open = b.s === 'spit' ? b.vent ? 0 : 1 : 1 - b.shut, g = E.createLinearGradient(x, 0, x + 170, 0); g.addColorStop(0, '#7fd0ff'); g.addColorStop(1, '#7fd0ff00'); E.globalAlpha = .5 * open; E.fillStyle = g; E.fillRect(x - 200, y + 60 + 210 * (1 - open), 370, 420 * open); E.globalAlpha = 1; for (let i = 0; i < 4; i++) lamp(b.x + 20, b.y + 110 + i * 105, 190, [.5, .9, 1.4], open);
      const half = 209 * (1 - open), shake = b.shut > 0 && b.shut < 1 ? Math.sin(time * 60) * .8 : 0; put('door', x + 42 + shake, y + 61 + half - 104.5); put('door', x + 42 - shake, y + H - 61 - half + 104.5, { flip: -1 });
      // Its reactor beats faster as the end comes.
      const u = b.u || 0, rate = 3 + u * 13, beat = Math.max(0, Math.sin(b.t * rate)) ** 3, hot = Math.min(1, Math.max(0, b.foe.flash) / .08), rx = X(b.foe.x), ry = Y(b.foe.y);
      if (!(b.won && b.out > .5)) { put('mount', rx, ry, { a: time * .12 }); put('reactor', rx, ry, { z: 1 + .02 * beat, glow: hot * .3 }); energy.burst(u > .7 ? 'rose' : 'orange', rx, ry, 26 + beat * 22 + u * 14, time * 2, .5 + beat * .4); } else energy.burst('gold', rx, ry, 150 * (1.5 - b.out), time * 6, Math.max(0, 1.5 - b.out));
      lamp(b.foe.x, b.foe.y, 300 + beat * 60, [2, 1.05 - u * .5, .35], .7 + beat * .4); if (hot > 0) lamp(b.foe.x, b.foe.y, 220, [2, 1.6, .9]); for (const v of [250, 480, 700]) { lamp(b.x + v, b.y + 120, 210, [.75, .85, 1.1]); lamp(b.x + v, b.y + H - 90, 210, [.7, .75, .9]); }
      if (moving && b.life < .6 && b.s === 'in' && Math.random() < .35) puff({ look: Math.random() < .5 ? 'smoke' : 'fire', x: b.foe.x + (Math.random() - .5) * 90, y: b.foe.y + (Math.random() - .5) * 90, r: 5 + Math.random() * 6, life: .7, vy: -26 });
      if (b.vent) { energy.burst('orange', rx, ry, 120 + out * 700, time * 3, 1 - out * .5); lamp(b.foe.x, b.foe.y, 900, [2.4, 1.3, .5], 1.4 - out); }
    },
    front(b, W_, H_, time) {
      const x = X(b.x), y = Y(b.y); mirrored(LAYERS, pics.walls, x, y, W, H, W_, H_);
      // The lights of the alarm.
      if (b.shut > 0 && b.s === 'in' && Math.floor(time * 5) % 2) for (let i = 0; i < 5; i++) lamp(b.x + 100 + i * 190, b.y + 70, 210, [2, .3, .15]); if (b.s === 'spit' && b.won) { const u = Math.min(1, b.out / 1.2); energy.burst('gold', X(b.foe.x), Y(b.foe.y), 80 + 520 * u, -time, u * .8); }
    },
  };
}
