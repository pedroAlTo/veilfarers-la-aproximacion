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
  bloomstrider: { name: 'Linden', c: '#a5e07a' },
  valerius: { name: 'Odile', c: '#f0c75e' },
  joric: { name: 'Bram', c: '#e3a56b' },
  celestiari: { name: 'Caelis', c: '#b9b4ff' },
  'lisa-park': { name: 'Lisa Park', c: '#ffa94d' },
  amaranth: { name: 'Vashti', c: '#e58fc0' },
  kurogane: { name: 'Setsu', c: '#ff7a5c' },
  kaelen: { name: 'Imani', c: '#8fd9ff' },
  ethereal: { name: 'Eventide', c: '#c9b8ff' },
  solari: { name: 'Leandro', c: '#ffd76a' },
  volkov: { name: 'Varga', c: '#b8c4cf' },
  nyx: { name: 'Nyx', c: '#c18cff' },
  celestia: { name: 'Celestia', c: '#ffe6b0' },
  captain: { name: 'Captain Okoro', c: '#9fd0ff' },
  contact: { name: 'Unknown Contact', c: '#8fe9e0' },
  corsair: { name: 'Commander Corvane', c: '#ff7d7d' },
  thornbind: { name: 'Matriarch Sorrel', c: '#d06a7f', holo: true },
  // Nobody knows it, so the visor gives no name.
  devourer: { name: '', c: '#d8e6ea' },
};
// Voices that nobody sees: the visor shows a figure of static.
export const VOICES = { station: 'Station', miner: 'Beacon', buoy: 'Beacon', carrier: 'Beacon', cutter: 'Beacon', lamp: 'Lamp', launch: 'Launch', crystal: 'Crystal', prosperity: 'Beacon', beacon: 'Beacon', archive: 'Beacon', garden: 'Beacon', chamberlain: 'Chamberlain', emergency: 'Beacon', lighthouse: 'Beacon', network: 'The network', airlock: 'Airlock', aurelius: 'Emergency channel', kitchen: 'Hask', woman: 'Woman on the dock', somebody: 'Somebody', clerk: 'Dock nine', first: 'One of them', second: 'The other one' };
// The two of the ship. The player is one, and the other one sits beside.
export const TWINS = ['hero', 'heroine'], other = me => me === 'hero' ? 'heroine' : 'hero';
export const DEFAULT_NAME = { hero: 'Kai', heroine: 'Juno' }, NAME_MOST = 12;
