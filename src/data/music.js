// Which theme sounds in each place. The files are in src/sound/music; loops.json (scripts/sound.py) says where each one starts again.
// Sci-Fi Action is for the places and Epic Adventure for the bosses, as the author asked.
// The game opens with a song of the author's, without its words; the story ends with that song, sung, for whoever flew it with the brother, and with another one for whoever did with the sister. Between two moments of a run (`INTERLUDE`) the one that sounds has no words: there is something to read there.
export let MENU = 'louder-than-the-dark-instrumental', CREDITS_KAI = 'louder-than-the-dark', CREDITS_JUNO = 'harmony-in-dissonance', INTERLUDE = 'alien-abduction', HUNT = 'unimatrix-zero', CLOCK = 'clock';
export const PLACES = {
  threshold: 'robot-invasion', belt: 'flight-risk', eater: 'cybernetic-organism', storm: 'critical-conditions', graveyard: 'assault-and-battery', hollow: 'alien-ice', forge: 'android-army', maw: 'cybernetic-organism',
  garden: 'flight-risk', hive: 'red-alert', reef: 'alien-ice', temple: 'gridwalker', datavault: 'gridwalker', vault: 'gridwalker', hour: 'alien-ice', cradle: 'cybernetic-organism', throat: 'red-alert',
};
// The side-scrolling stages, each one by its boss.
export const CURRENTS = {
  harvester: 'flight-risk', oldshaft: 'assault-and-battery', gorger: 'cybernetic-organism', oracle: 'red-alert', observatory: 'alien-ice', crucible: 'android-army',
  nightbloom: 'critical-conditions', orrery: 'gridwalker', mandible: 'red-alert', archivist: 'robot-invasion', hydros: 'alien-ice', shellback: 'alien-ice', turbine: 'critical-conditions', ventricle: 'cybernetic-organism', blockade: 'gridwalker', reliquary: 'critical-conditions',
};
export const DUELS = {
  bastion: 'brawler', kryx: 'guerrilla-warfare', quebranta: 'thunderhead', goliath: 'guerrilla-warfare', sistole: 'scourge', titan: 'monster-slayer', kraken: 'high-seas-mutiny', vespera: 'darkest-dawn', sentinel: 'awakening',
  almirante: 'high-seas-mutiny', colossus: 'brawler', boreal: 'thunderhead', quartz: 'awakening', caldera: 'meteor-storm', engine: 'meteor-storm', heart: 'darkest-dawn', dionea: 'scourge', vespa: 'adventurama', fosa: 'monster-slayer', meridiano: 'awakening',
  harvester: 'guerrilla-warfare', oldshaft: 'brawler', gorger: 'monster-slayer', oracle: 'darkest-dawn', observatory: 'thunderhead', crucible: 'meteor-storm', nightbloom: 'scourge', orrery: 'awakening', mandible: 'adventurama', archivist: 'guerrilla-warfare', hydros: 'high-seas-mutiny', shellback: 'high-seas-mutiny', turbine: 'adventurama', ventricle: 'scourge', blockade: 'guerrilla-warfare', reliquary: 'darkest-dawn',
};
// The last minute before the Devourer, by the seconds left: the music dies away, silence, a clock, and its theme.
export const DREAD = { fade: 60, silence: 50, clock: 30, theme: 10 };
// Other themes for some of those places, by `MENU`, `places/belt`…; without them, the ones above.
const GROUPS = { places: PLACES, currents: CURRENTS, duels: DUELS }, WAS = { MENU, CREDITS_KAI, CREDITS_JUNO, INTERLUDE, HUNT, CLOCK }; for (const g in GROUPS) for (const k in GROUPS[g]) WAS[`${g}/${k}`] = GROUPS[g][k];
export function retune(more = {}) { const now = { ...WAS, ...more }; MENU = now.MENU; CREDITS_KAI = now.CREDITS_KAI; CREDITS_JUNO = now.CREDITS_JUNO; INTERLUDE = now.INTERLUDE; HUNT = now.HUNT; CLOCK = now.CLOCK; for (const g in GROUPS) for (const k in GROUPS[g]) GROUPS[g][k] = now[`${g}/${k}`]; }
