// Where each theme sounds, and which place is being heard now, for the section where the ones already found are listened to again (screens/songs.js).
// Nothing but the theme says that one has been found, so what is written down is the place where it was heard first: its number in this list, from 1.
import { STAGES, FOES, THEMES, PRIZES, MENU, CREDITS_KAI, CREDITS_JUNO, INTERLUDE, HUNT, PLACES, CURRENTS, DUELS } from '../data/index.js';
import { tr } from '../lang/index.js';
import { boss } from './game.js';
const keys = (o, id, head) => Object.keys(o).filter(k => o[k] === id).map(k => head + k);
export const placesOf = id => [...id === MENU ? ['menu'] : [], ...id === CREDITS_KAI || id === CREDITS_JUNO ? ['credits'] : [], ...id === INTERLUDE ? ['bench'] : [], ...id === HUNT ? ['hunt'] : [], ...keys(PLACES, id, 'place:'), ...keys(CURRENTS, id, 'lane:'), ...keys(DUELS, id, 'duel:')];
// The place of this moment, by the same names.
export function placeNow(g, screen) {
  if (screen) return screen === 'hush' ? '' : screen; if (g.state === 'win' || g.state === 'told') return 'bench'; const b = boss(g), L = g.lane && !g.lane.done ? g.lane : null;
  if (L) return b ? 'duel:' + b.kind : 'lane:' + L.theme.boss; if (g.beast || g.scent) return 'hunt'; return b && !b.sleeps && DUELS[b.kind] ? 'duel:' + b.kind : 'place:' + STAGES[g.route[g.here]].id;
}
const shipOf = Object.fromEntries(Object.entries(PRIZES).map(([ship, kind]) => [kind, ship])), themeOf = kind => THEMES.find(t => t.boss === kind), homeOf = kind => STAGES.find(s => [s.boss].flat().includes(kind));
export const nameOfPlace = key => { const [kind, id] = key.split(':'); return kind === 'menu' ? tr('Main screen') : kind === 'credits' ? tr('The credits') : kind === 'bench' ? tr('Workshop') : kind === 'hunt' ? FOES.devourer.name : kind === 'place' ? STAGES.find(s => s.id === id).name : kind === 'lane' ? themeOf(id)?.name || tr('Slipstream') : FOES[id].boss || FOES[id].name; };
// Its picture: [where it is from, which]. That of a boss is its own ship; the few that have none show their region.
export const faceOfPlace = key => { const [kind, id] = key.split(':'); if (kind === 'menu') return ['interface', 'paint-galaxy.webp']; if (kind === 'credits') return ['interface', 'paint-expedition.webp']; if (kind === 'bench') return ['interface', 'workshop.webp']; if (kind === 'place') return ['previews', 'region-' + id]; if (kind === 'hunt') return ['ship', 'devourer']; if (kind === 'duel' && shipOf[id]) return ['ship', shipOf[id]]; const t = themeOf(id), s = homeOf(id); return t ? ['previews', 'lane-' + t.id] : ['previews', 'region-' + (s?.id || 'threshold')]; };
