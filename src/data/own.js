// The weapon of each ship: the one it leaves with at the highest level. It goes up to the twentieth level when the others stop at the
// tenth, and from the tenth it does something more, which depends on the weapon and on the colour of the ship. The rules are in rules/own.js.
import { SHIPS } from './ships.js';
import { MAX_LEVEL } from './weapons.js';
import { tr } from '../lang/index.js';
export const OWN_TOP = 20;
const known = {};
export const ownOf = ship => known[ship] ||= (() => { const { start, evolved } = SHIPS[ship]; return evolved in start ? evolved : Object.keys(start).reduce((a, b) => start[b] > start[a] ? b : a); })();
export const topOf = (ship, id) => ownOf(ship) === id ? OWN_TOP : MAX_LEVEL;
// `more`: extra damage for each level above the tenth. `force`: how strong the effect is from the tenth to the last, in six steps: about half as much again with each one. `wait`: seconds between two, at the tenth and at the last.
export const OWN_RISE = { more: .11, force: [.6, .95, 1.45, 2.1, 3, 4.2], wait: [1.9, 1.1] };
// `dmg`: of each hit, at the tenth level.
export const OWN = {
  cannon: { name: 'Broadside', text: 'heavy rounds in a fan', dmg: 34 },
  laser: { name: 'Lances', text: 'extra beams to the sides', dmg: 30 },
  missile: { name: 'Swarm', text: 'a second swarm that seeks and explodes', dmg: 24 },
  field: { name: 'Wave', text: 'a wave that opens from the ship', dmg: 32 },
  arc: { name: 'Storm', text: 'a second lightning that jumps further', dmg: 30 },
  option: { name: 'Salvo', text: 'the wingmen fire rounds that seek', dmg: 22 },
  pearl: { name: 'Volley', text: 'each pearl throws a light that seeks', dmg: 20 },
  mines: { name: 'Minefield', text: 'bombs thrown at the thickest crowds', dmg: 25 },
};
export const ELEMENTS = {
  cyan: { name: 'Frost', text: 'Slows what it hits.' }, violet: { name: 'Veil', text: 'Silences the guns of what it hits.' }, orange: { name: 'Ember', text: 'Sets what it hits on fire.' },
  gold: { name: 'Solar', text: 'Hits elites and bosses harder.' }, rose: { name: 'Rift', text: 'Stuns what it hits.' }, green: { name: 'Venom', text: 'Poisons what it hits.' },
};
// The name goes whole to the languages: not all of them put the colour first.
export const ownName = ship => tr(`${ELEMENTS[SHIPS[ship].tone].name} ${OWN[ownOf(ship)].name}`);
export const ownText = ship => `${OWN[ownOf(ship)].text}. ${ELEMENTS[SHIPS[ship].tone].text}`;
