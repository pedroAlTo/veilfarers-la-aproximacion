// Where the texts of data/ and of the cast are: one list, for the game, that puts them in the language chosen, and for scripts/textos.mjs, that knows from it what has to be translated.
// What is written in the screens goes through `tr` where it is; the lines of the story, where they are said (rules/tale.js). What a level gives (`say`), where it is shown, because the cards do sums with it.
import { SHIPS, CHARGED, WEAPONS, MODULES, FUSIONS, AMPS, PERKS, TIERS, ELEMENTS, OWN, STAGES, THEMES, DEEP, MISSIONS, EVENTS, FOES, DARES, LOGS, FOUND_WORDS, WRECK_WORDS, LANE_ARMS, ownName } from '../data/index.js';
import { CAST, VOICES } from '../story/cast.js';
import { CHAPTERS } from '../story/paths.js';
import { speakIn, tr, mould } from '../lang/index.js';
const all = Object.values, of = (list, k) => all(list).map(q => q[k]), ships = all(SHIPS), rise = [...all(WEAPONS), ...all(MODULES), ...all(FUSIONS)];
const LIST = [
  ['ships', ships, ['name', 'role', 'passive', 'secret']], ['ships', of(ships, 'power'), ['name', 'text']], ['ships', of(ships, 'unlock'), ['text']], ['ships', all(CHARGED), ['name', 'text']], ['ships', [...all(OWN), ...all(ELEMENTS)], ['text']],
  ['gear', TIERS, ['name']], ['gear', [...rise, ...of(WEAPONS, 'evolution')], ['name', 'text']], ['gear', all(AMPS), ['name', 'text', 'what']], ['gear', all(PERKS), ['name', 'say']], ['gear', all(LANE_ARMS), ['name', 'tag']],
  ['places', [...STAGES, ...THEMES, DEEP], ['name', 'text']], ['places', DARES, ['name', 'text']], ['places', all(MISSIONS), ['name', 'text', 'goal']], ['places', all(EVENTS), ['name']], ['places', all(FOES), ['boss']],
  ['words', [FOUND_WORDS, WRECK_WORDS, ...all(LOGS).map(l => [l].flat()), LOGS], null], ['people', all(CAST), ['name']], ['people', [VOICES], null], ['people', CHAPTERS, null],
];
// The ship of House Valerius and an evolution share their name in English and not in Spanish: the note tells them apart.
const NOTES = new Map([[SHIPS.valerius, '§ship']]);
const slots = []; for (const [section, list, keys] of LIST) for (const o of list) if (o) for (const k of keys || Object.keys(o)) if (typeof o[k] === 'string' && o[k]) slots.push({ section, o, k, en: o[k] + (k === 'name' && NOTES.get(o) || ''), proper: k === 'name' || !keys });
// Everything that has to be translated from here, as [section, text]. Numbers go out of whatever is not a name.
export function everything() {
  const out = slots.map(q => [q.section, q.proper ? q.en : mould(q.en)]); for (const id in SHIPS) out.push(['ships', ownName(id)]); for (const c of rise) for (const s of c.say || []) if (s) for (const part of s.split(', ')) out.push(['gear', mould(part)]); return out;
}
// The words of the page itself (index.html): those marked with `data-tr`, and the labels.
let fixed = null; const page = () => fixed ||= [...document.querySelectorAll('[data-tr]')].map(e => [e, null, e.textContent]).concat([...document.body.querySelectorAll('[aria-label],[title]')].flatMap(e => ['aria-label', 'title'].filter(a => e.hasAttribute(a)).map(a => [e, a, e.getAttribute(a)])));
// The letters with marks come apart from the others, and what is drawn on the game itself does not wait for them: they are asked for beforehand.
const FACES = ['600 20px "Smooch Sans"', '800 20px "Smooch Sans"', '400 20px Michroma', '600 20px Cinzel'];
export function dress(id) {
  speakIn(id); for (const q of slots) q.o[q.k] = tr(q.en); if (typeof document === 'undefined') return; if (id !== 'en') for (const f of FACES) document.fonts?.load(f, 'Łą').catch(() => {});
  document.documentElement.lang = id === 'xx' ? 'en' : id; for (const [e, a, text] of page()) if (a) e.setAttribute(a, tr(text)); else e.textContent = tr(text);
}
