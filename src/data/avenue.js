// «La vía del eclipse»: the avenue over the ruined city, up to the gates of the temple where The Ouroboros waits. It has no ceiling, and its amber line is the ground.
// Measured in the pixels of the viewer of the author, from the upper edge of its screen. `size`: units for each one: the author asked for the street 40 % smaller than there, and the lower edge is what stays in its place. The map is made in rules/avenue.js and drawn in draw/avenue.js.
import { DISTRICTS } from './avenue-map.js';
export const AVENUE = {
  size: .3, door: 1800, // `door`: what the gates take, at the end
  gate: 87, before: 1024, // modules of the way before the temple begins, and how much street there is behind its first one
  street: 849, rise: [0, 132, 205], // its line at street level, and how much higher each kind of square is
  run: 440, bay: 150, stairs: [318, 318, 493], plaza: 650, // a district: a stretch of street, `n` arches, stairs, as long as they are high, a square and stairs again
  floor: 1020, steps: 412, // the floor of the temple, and the stairs that go down to it
  // The six of the author and another one, with pieces of the same package; each run crosses them in another order.
  districts: [...DISTRICTS, { n: 3, level: 1, parts: [6, 0, 1, 12], sizes: [1, 1, 1, 1] }],
};
// What stands in front of the action there: how wide the monuments of the temple are, in units, what is always left free over them, and which of its loose pieces they are.
export const MONUMENT = { wide: [120, 165], free: 172, pieces: [0, 1, 2, 4, 5, 6] };
