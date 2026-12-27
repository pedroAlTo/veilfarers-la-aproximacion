// The long throat: the secret stage behind one of the walls of the Star-Eater (rules/throat.js). A single way, longer than any other passage, with a row of teeth along its floor and another along its ceiling.
// `from`, `to`: tiles where the rows begin and end; before them the ship comes in, and after them there is a chamber with the way out, `out` tiles further on. `half`: half of its height. `wide`: the same before and after the rows.
// `sway`: how it winds, in waves of [tiles up and down, radians for each tile]. `calm`: tiles that it takes to begin and to stop winding.
// Once the ship is in, the teeth shut one after another behind it, from the first one on, and they stay shut: shots do nothing to them. `share`: how fast that goes, in parts of the speed of the ship, so that it is the same race for all of them. `lead`: units behind the entrance where it begins.
// It never goes past the ship: what is ahead is always open, so that nobody is locked in. Whoever stops or turns back is bitten, again and again.
export const THROAT = { from: 26, to: 186, out: 18, half: 7.5, wide: 12, sway: [[7, .055], [2, .15]], calm: 22, share: .92, lead: 90 };
