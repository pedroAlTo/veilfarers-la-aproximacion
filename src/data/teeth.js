import { TEETH } from './tooth-frames.js';
export { TEETH };
// The teeth of the flesh stage (rules/lane-teeth.js, draw/tooth-show.js): rows of them, like a mouth, from behind the ground, that hides where they begin.
// `n` teeth in each mouth, `step` apart, one from below and the next from above; closed, each one reaches almost to the other side (`gap`). `k`: most units for each pixel of its picture. Mouths are open or closed by turns.
// Closed: they are up. When one has taken as much as it holds (FLIERS, in lane.js) it goes down in `sink` seconds, to a part `left` of its height; it stays there `low`, trembles `warn`, and shuts at once, in `snap`.
// Open: only their tips are seen (`rest`). Each one trembles when the ship is `near` from it, and shuts `trap` seconds later: the ship has time to leave it behind if it does not stop.
export const TOOTH = { n: 8, step: 62, gap: 34, k: .46, holes: .08, sink: .28, low: 3, warn: .8, snap: .08, left: .1, rest: .17, near: 45, trap: 1 };
// The columns of energy of the temple (rules/lane-columns.js): three in each place, one after the other, from the floor and from the ceiling. The ground shines during `warn`, the column comes out at once (`rise`), stays (`hold`) and goes out (`fall`).
// `share`: how much of the way it takes, least and most; `free`: room that it always leaves; `half`: half its width.
export const COLUMN = { period: 4.6, warn: 1.15, rise: .14, hold: 1.05, fall: .35, gap: 118, share: [.55, .74], free: 92, half: 13 };
