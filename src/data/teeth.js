import { TEETH } from './tooth-frames.js';
export { TEETH };
// The teeth of the flesh stage (rules/lane-teeth.js, draw/tooth-show.js): they come out of the floor and of the ceiling, from behind the ground, that hides where they begin.
// `jaws`: how many places have one from each side, whose tips meet and shut the way; the other teeth are alone, as high as `share` of the room, by turns. `cross`: how far the tips of two go past each other. `k`: most units for each pixel of its picture; `free`: least room left past the tip of one alone.
// A blow makes it shake; when it has taken as much as it holds (FLIERS, in lane.js) it goes down in `sink` seconds, to a part `left` of its height; it stays there `low`, trembles `warn`, and shuts at once, in `snap`. The way stays open long enough to go through from where it was shot.
export const TOOTH = { jaws: 3, share: [.5, .66, .42, .6], cross: 8, k: .46, free: 88, holes: .05, sink: .28, low: 1.9, warn: .8, snap: .08, left: .1 };
// The columns of energy of the temple (rules/lane-columns.js): three in each place, one after the other, from the floor and from the ceiling. The ground shines during `warn`, the column comes out at once (`rise`), stays (`hold`) and goes out (`fall`).
// `share`: how much of the way it takes, least and most; `free`: room that it always leaves; `half`: half its width.
export const COLUMN = { period: 4.6, warn: 1.15, rise: .14, hold: 1.05, fall: .35, gap: 118, share: [.55, .74], free: 92, half: 13 };
