// The ship's own shots when there are too many (the author's idea): up to so many are drawn whole, and the rest are points of
// light of their colour that hit just the same. Nobody misses them in a full screen, and what happens can be seen.
// Each one is born whole or as a point and dies as it was born, so none of them blinks. The number is always the same one, on
// a fast computer and on a slow one. What can hurt the ship is never a point: a shot that a crystal has sent back is whole.
import { createStrokes } from './stamps.js';
import { TONES } from './energy.js';
// `whole`: on the screen at once. `lasting`: of those, how many may be of the kind that stays (the saws that bounce), so that there is always room for the guns. `left`: of each kind of thing that lies where it fell.
export const SALVO = { whole: 40, lasting: 24, left: 24 };
const BIG = new Set(['torpedo', 'grenade', 'gulp', 'beast', 'none']), POINT = { bolt: '#39c8ff', round: '#ffcf4a', shell: '#ff9a2e', hot: '#ff9a2e', shard: '#9fc8ff', ice: '#8fdcff', dart: '#8dff3a', quill: '#ffc27a', star: '#bfeaff', disc: '#e07aff', blob: '#b6ff3c', javelin: '#ff7a4c', lance: '#ffcf4a', pearl: '#7fe4ff', back: '#39c8ff', echo: '#c65cff', sun: '#ffcf4a', rune: '#ffcf4a' };
export const hueOf = (q, tone) => q.k === 'shot' ? POINT[q.look] || TONES[q.tone]?.[1] || POINT.echo : q.gold ? POINT.round : q.kind === 'dot' ? POINT.echo : q.kind === 'round' || q.kind === 'missile' ? POINT.hot : (TONES[tone] || TONES.cyan)[1];
const big = q => q.echo || q.kind === 'charge' || BIG.has(q.look), stays = q => q.kind === 'missile' || q.bounce > 2 || q.life > 2.5;
export function createSalvo({ E, X, Y, on }) {
  const born = new WeakMap(), points = createStrokes(E); let all = 0, slow = 0; const lying = {}, kinds = ['stuck', 'mine', 'dark'], kindOf = q => q.k === 'zone' ? q.look : q.k;
  return {
    // Once for each image, before anything is drawn: how many of the whole ones are still here.
    start(g) {
      all = slow = 0; for (const k of kinds) lying[k] = 0; for (const q of g.shots) if (born.get(q) && on(q.x, q.y, 40)) { all++; if (stays(q)) slow++; }
      for (const q of g.fx) { if (!born.get(q) || !on(q.x, q.y, 40)) continue; if (q.k === 'shot') { all++; if (stays(q)) slow++; } else lying[kindOf(q)]++; }
    },
    whole(q) { if (big(q)) return true; let b = born.get(q); if (b === undefined) { const s = stays(q); b = all < SALVO.whole && !(s && slow >= SALVO.lasting); born.set(q, b); if (b) { all++; if (s) slow++; } } return b; },
    // The same for what lies on the field: mines, quills in a hull, dark pools.
    lies(q) { const k = kindOf(q); let b = born.get(q); if (b === undefined) { b = lying[k] < SALVO.left; born.set(q, b); if (b) lying[k]++; } return b; },
    point(q, tone) { const v = Math.hypot(q.vx, q.vy) || 1, c = q.vx / v, s = q.vy / v, x = X(q.x), y = Y(q.y); points.add(x - c * 1.6, y - s * 1.6, x + c * 1.2, y + s * 1.2, hueOf(q, tone), 2); },
    dot(x, y, c) { points.add(x - 1.1, y, x + 1.1, y, c, 2.2); },
    flush() { points.flush(); },
  };
}
