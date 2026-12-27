// Who speaks in the story and how each one is written on the visor. The portraits are in src/art/comms (scripts/comms.py), with their ten gestures in this order.
export const GESTURES = ['neutral', 'surprise', 'complicity', 'fear', 'laughter', 'embarrassment', 'flirtation', 'boredom', 'fury', 'sadness'];
// `c`: the colour of the name. `holo`: it always speaks from another ship. The rest are in colour once they are on board (rules/tale.js, `aboard`).
export const CAST = {
  hero: { name: 'Kai', c: '#7fdcff' },
  heroine: { name: 'Juno', c: '#ffb27a' },
  synthetic: { name: 'Fourteen', c: '#c9d6e4' },
  kryx: { name: 'Hask', c: '#ff8f6b' },
  kryllian: { name: 'Tikka', c: '#ffd36b' },
  pilot: { name: 'Ivo', c: '#8ef0b0' },
  'rift-spinner': { name: 'Seventh Thread', c: '#cda2ff' },
  captain: { name: 'Captain Okoro', c: '#9fd0ff', holo: true },
  contact: { name: 'Unknown Contact', c: '#8fe9e0', holo: true },
  corsair: { name: 'Commander Corvane', c: '#ff7d7d', holo: true },
  // Nobody knows it, so the visor gives no name.
  devourer: { name: '', c: '#d8e6ea', holo: true },
};
// Voices that nobody sees: the visor shows a figure of static.
export const VOICES = { station: 'Station', miner: 'Beacon', buoy: 'Beacon', carrier: 'Beacon', cutter: 'Beacon', lamp: 'Lamp', launch: 'Launch' };
// The two of the ship. The player is one, and the other one sits beside.
export const TWINS = ['hero', 'heroine'], other = me => me === 'hero' ? 'heroine' : 'hero';
export const DEFAULT_NAME = { hero: 'Kai', heroine: 'Juno' }, NAME_MOST = 12;
