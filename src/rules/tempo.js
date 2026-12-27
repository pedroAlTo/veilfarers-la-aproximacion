// The clock of a fight against a boss, and of what stands on the way of the ship. It runs at the pace of the ship: whoever has a slow one gets longer warnings, slower charges and slower shots, all in the same measure, so that every blow can be dodged with any ship. Only what the boss does: the ship, its weapons and its shields keep their own time.
import { FAIR } from '../data/index.js';
// `v`: speed of the ship. `full`: the speed from which nothing is held back.
export const tempo = (v, full, least = FAIR.least) => Math.max(least, Math.min(1, v / full));
