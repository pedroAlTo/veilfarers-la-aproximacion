// The stage of the sky city: «Cénit», the twelve stretches of the author (zenith-map.js) one after another (rules/zenith.js), what is behind them (draw/zenith-show.js) and the trains that cross the way (rules/lane-trains.js).
import { RIGS } from './lane-rigs.js';
import { SHAPES } from './lane-solid.js';
const K = 544 / 1920;
export const CITY = {
  // Its buildings at half the size at which they fill the screen, as the author asked, so that there is room to fly: two of his screens fit in the height of the way. Never redrawn, only smaller.
  k: K, step: 1920, deep: 960, far: .37, // `far`: units for each pixel of the towers, the rails and the cars behind
  // The three times of day, by the stretch where each one begins, and which stretches are of each one in his viewer. Where one ends there is a shaft with lifts from end to end.
  moods: [['bahia', 0], ['transbordo', 9], ['centro', 18]],
  low: [90, 80], // how far the floor and the ceiling come out, at most, where a ship of the middle waits, at the beginning and in front of the boss
  isle: [170, 300], around: 92, // where the middle of what floats is, and least height left over and under it
  bare: 40, // pixels without a hole that there have to be behind an edge for something to stand on it
};
// The trains: with no rail, faster than anything else, over the whole screen. The author asked for them so, with a warning at the right edge first; to run into one is to run into the ground.
// How many there are is in lane.js. `warn`: seconds from the warning until it comes in; `v`: units a second; `wide`, `high`: its size; `hull`: half of what hurts. `clear`: what there has to be between its line and any building. `pairs`: from which part of the way two come at once, and `apart`: least and most between their lines.
// `seek`: one of each so many keeps its own line instead of the nearest one to the ship. `quiet`: units after the place of a ship of the middle without any.
export const TRAIN = { warn: 1.35, v: 1750, wide: 2103 * K, high: 104 * K, hull: 11, clear: 36, pairs: .45, apart: [86, 150], seek: 3, quiet: 900 };
RIGS['13'] = RIGS['01']; SHAPES['13/rotor'] = SHAPES['01/rotor']; // its cannons are those of the docks
