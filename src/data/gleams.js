// The light of what is picked up. No signs and no words: a gleam on the ship of the colour of the thing, and what it has improved lights up on the glass.
// Drawn in draw/gain-show.js (the ship) and in screens/gleam.js (the glass).
import { GUNS, MISSILES } from './lane-arsenal.js';
// Seconds: the gleam on the ship, the dull one of what gave nothing, the spark that goes to the icon, and how long that icon stays lit.
export const GLEAM = { life: .55, dull: .4, wait: .1, fly: .45, lit: .9 };
// `tone`: one of draw/energy.js. `size`: 1 is the usual one; the credits, that come all the time, are the smallest.
export const GLEAMS = {
  credit: { tone: 'gold', size: .5 }, module: { tone: 'rose', size: 1 }, repair: { tone: 'green', size: 1, to: 'hull' }, overdrive: { tone: 'orange', size: 1.25, to: 'guns' }, pulse: { tone: 'cyan', size: 1, wave: 900 },
  chest: { tone: 'violet', size: 1.2 }, relic: { tone: 'gold', size: 1.3 }, jewel: { tone: 'cyan', size: 1.3 }, log: { tone: 'cyan', size: .9 }, scale: { tone: 'green', size: 1.3 },
};
// What there is to light for something that has happened, or null. `to`: what lights up on the glass; `fly`: a spark goes there from the ship. `dull`: it was full already, and it gave nothing.
// The counters of credits and cores light up by themselves whenever they go up.
export function gleamOf(e, g) {
  if (e.type === 'item') {
    const s = GLEAMS[e.kind] || e.lane && e.kind === 'core' && GLEAMS.repair; if (!s) return null; if (e.idle) return { ...s, to: null, wave: 0, dull: true };
    return e.kind === 'module' && e.gain ? { ...s, to: 'kit:' + e.gain.id, fly: true } : g.classic && e.kind === 'credit' ? { ...s, to: 'place' } : { ...s };
  }
  if (e.type !== 'piece') return null; const tone = e.id in GUNS ? 'cyan' : e.id in MISSILES ? 'red' : 'gold'; if (e.idle) return { tone, size: 1, dull: true };
  if (e.full) return { tone, size: 1, to: g.classic ? 'place' : 'hull' }; return e.id === 'life' || e.id === 'shield' ? { tone, size: 1, to: e.id === 'life' ? 'hull' : 'shield' } : { tone, size: 1, to: 'kit:' + e.id, fly: true };
}
