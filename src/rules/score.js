// What should be sounding now: a theme, or none, and the seconds it takes to change. Nothing here touches the sound.
import { STAGES, MENU, CREDITS_KAI, CREDITS_JUNO, INTERLUDE, HUNT, CLOCK, PLACES, CURRENTS, DUELS, DREAD } from '../data/index.js';
import { boss } from './game.js';
export const dread = g => g.woken && !g.beast && !g.slain && !(g.lane && !g.lane.done) && g.state !== 'over' && g.state !== 'win' ? Math.max(0, g.doom - g.time) : null;
// `screen`: what is in front of the run, if there is something, or the theme that it asks for: `menu`, the ones before it; `bench`, the ones that open in the middle of it; `credits`; `hush`, a page that wants silence.
const SCREENS = { menu: () => ({ id: MENU, fade: 1.6, back: true }), bench: () => ({ id: INTERLUDE, fade: 1.6, back: true }), credits: g => ({ id: g?.tale?.me === 'heroine' ? CREDITS_JUNO : CREDITS_KAI, fade: .4 }), hush: () => ({ id: null, fade: .8 }) };
// The moments of the last chapter in which nothing sounds.
const QUIET = new Set(['still', 'waiting', 'burning', 'dock', 'captain', 'supper', 'goodnight', 'passing', 'relief', 'halves', 'field', 'cushion', 'over']);
export function score(g, screen) {
  if (screen) return screen.id ? screen : SCREENS[screen](g); if (g.state === 'over') return { id: null, fade: .5 }; if (g.state === 'win') return { id: INTERLUDE, fade: 4 };
  if (g.tale) { if (g.tale.at === 'drift') return { id: null, fade: 1.6 }; if (g.tale.done || QUIET.has(g.tale.at)) return { id: null, fade: 2.4 }; if (g.state === 'told') return { id: INTERLUDE, fade: 3 }; if (g.here === 1 && !['choose', 'way'].includes(g.tale.at)) return { id: null, fade: g.tale.at === 'dark' ? .05 : 1 }; }
  const b = boss(g), L = g.lane && !g.lane.done ? g.lane : null; if (L) return { id: b ? DUELS[b.kind] : CURRENTS[L.theme.boss], fade: 1.2, back: !b };
  if (g.beast || g.scent) return { id: HUNT, fade: .8 };
  const left = dread(g); if (left != null) return left <= DREAD.theme ? { id: HUNT, fade: .25 } : left <= DREAD.clock ? { id: CLOCK, fade: .3 } : { id: null, fade: DREAD.fade - DREAD.silence };
  return b && !b.sleeps && DUELS[b.kind] ? { id: DUELS[b.kind], fade: 1.2 } : { id: PLACES[STAGES[g.route[g.here]].id], fade: 2, back: true };
}
