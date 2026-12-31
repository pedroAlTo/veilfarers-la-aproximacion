// What should be sounding now: a theme, or none, and the seconds it takes to change. Nothing here touches the sound.
import { STAGES, MENU, HUNT, CLOCK, PLACES, CURRENTS, DUELS, DREAD } from '../data/index.js';
import { boss } from './game.js';
export const dread = g => g.woken && !g.beast && !g.slain && !(g.lane && !g.lane.done) && g.state !== 'over' && g.state !== 'win' ? Math.max(0, g.doom - g.time) : null;
export function score(g, menu) {
  if (menu) return { id: MENU, fade: 1.6, back: true }; if (g.state === 'over') return { id: null, fade: .5 }; if (g.state === 'win') return { id: MENU, fade: 4 };
  if (g.tale) { if (g.tale.at === 'drift') return { id: null, fade: 1.6 }; if (g.state === 'told') return { id: MENU, fade: 3 }; if (g.here === 1 && !['choose', 'way'].includes(g.tale.at)) return { id: null, fade: g.tale.at === 'dark' ? .05 : 1 }; }
  const b = boss(g), L = g.lane && !g.lane.done ? g.lane : null; if (L) return { id: b ? DUELS[b.kind] : CURRENTS[L.theme.boss], fade: 1.2, back: !b };
  if (g.beast || g.scent) return { id: HUNT, fade: .8 };
  const left = dread(g); if (left != null) return left <= DREAD.theme ? { id: HUNT, fade: .25 } : left <= DREAD.clock ? { id: CLOCK, fade: .3 } : { id: null, fade: DREAD.fade - DREAD.silence };
  return b && !b.sleeps && DUELS[b.kind] ? { id: DUELS[b.kind], fade: 1.2 } : { id: PLACES[STAGES[g.route[g.here]].id], fade: 2, back: true };
}
