// How each boss fights. What it can do is in rules/acts.js; what protects it, in rules/weakness.js.
//   `acts`: its attacks and defences in each phase. Between two of them it fires as always. It never repeats one twice in a row.
//   `wave`: who answers when it calls, how they come, how many and every how many seconds. While it lives nobody else comes.
//   `sleeps`: it comes in switched off, as far as the middle of its hall, and lights up there. `form`: phase in which it changes its body for its second form.
export const BOSSES = {
  goliath: { last: 'carpet', acts: [['carpet', 'hangar'], ['overload', 'hangar', 'ram'], ['overload', 'ram', 'carpet', 'hangar']], wave: { who: ['escort'], how: 'stream', n: 4, every: 16.9 }, form: 2, name: 'Goliath Unchained' },
  colossus: { acts: [['ram', 'magnet'], ['ram', 'magnet'], ['ram', 'magnet', 'coil']], wave: { who: ['disk', 'barrier'], how: 'wall', n: 3, every: 18.2 } },
  kraken: { acts: [['wheel', 'dive'], ['wheel', 'dive'], ['wheel', 'dive', 'squeeze']], wave: { who: ['finned', 'swarmer'], how: 'ring', n: 6, every: 15.6 } },
  titan: { acts: [['charge', 'brood'], ['breath', 'whips'], ['breath', 'whips', 'charge']], wave: { who: ['parasite', 'mosquito'], how: 'stream', n: 5, every: 16.9 }, form: 2, name: 'Rift Titan Unbound' },
  quartz: { acts: [['blink', 'prism'], ['blink', 'prism', 'coil'], ['blink', 'prism', 'coil', 'squeeze']], wave: { who: ['shardling', 'hunter'], how: 'ring', n: 5, every: 16.9 } },
  sentinel: { acts: [['hands', 'stop'], ['hands', 'stop'], ['hands', 'stop', 'squeeze']], wave: { who: ['hunter', 'lancet'], how: 'pincer', n: 3, every: 16.9 }, sleeps: true },
  engine: { acts: [['volley', 'squeeze'], ['cross', 'flare'], ['cross', 'flare', 'squeeze']], wave: { who: ['escort', 'saw'], how: 'wall', n: 4, every: 16.9 }, sleeps: true, form: 2, name: 'Celestial Engine: Supernova' },
  heart: { acts: [['walls', 'squeeze'], ['walls', 'squeeze', 'coil'], ['walls', 'squeeze', 'coil']], wave: { who: ['parasite', 'brood'], how: 'ring', n: 6, every: 15.6 } },
};
// Hard but fair: the speed of the ship from which the bosses go at their full pace, on the map and in the Slipstream (a middling ship, as it comes: 108 and 116), and the least pace they are held back to. See rules/tempo.js.
export const FAIR = { map: 100, lane: 110, least: .6 };
// How they arrive (rules/entrance.js). `time`: seconds, at least; `v`: units a second, for the ones that come from farther. `wide`, `rig`: half of their length, for the ones of one piece and for the modular ones. `out`: how far out of the screen they start. `ahead`: how far in front of the ship they stop. `before`: how far before the middle of the hall, at most. `wall`: how far from its last wall, at least. `chain`: how far Systole reaches from the wall. `least`: the shortest way in.
// `nose`: how much of that half goes in front, for whoever is in the way; `push`: how fast it is taken out of it. `lane`: seconds, at most, in a side-scrolling stage.
export const ARRIVE = { time: 2.4, v: 240, wide: 220, rig: 260, out: 30, ahead: 345, before: 160, wall: 240, chain: 200, least: 260, nose: 1.1, push: 460, lane: 7 };
export const FIGHT = {
  wake: 2.2, morph: 2.8, // seconds
  rest: [7.3, 6.2, 5.2], most: 12, // seconds between two acts in each phase; called enemies alive at the same time
  // What its great blows take of the hull, through the shields; and the part of its life that brings its next attack before its time.
  maul: { ray: .3, rush: .35, lash: .25 }, toll: .16,
  weary: 1.8, armoured: .7, // what reaches a boss that is out of breath, and one in its second form that is not
  // The breath: debris falls and makes shelters; the ship breaks in, and whoever is outside when it comes loses this part of the hull.
  breath: { fall: 1.5, load: 5.6, burn: 1.5, share: .55, tired: 4.2, spots: 2 },
};
// How a boss dies (rules/wreck.js). `life`: seconds that its body lasts, blowing up; `every`: seconds between two explosions, at first and at the end; `size`: how large they are, the same way. `loose`: until its last piece comes loose; `g`, `v`: how it falls, and its greatest speed; `turn`: radians a second; `apart`: how fast the pieces part; `lean`: how far one that falls whole leans over.
export const WRECK = { life: 10, every: [.75, .09], size: [11, 38], loose: 1.8, g: 60, v: 80, turn: [.2, .6], apart: .1, lean: .3 };
// The dome that shuts a boss in (rules/ward.js). `size`: width and height of its hull. `near`: how much of its length is behind the dome. `gap`: units to spare.
// `half`: from the middle of the dome to its end, in radians. `turn`: radians a second.
export const DOME = { near: 1, gap: 24, half: 1.13, turn: 2.6, size: { kryx: [380, 196], goliath: [400, 200], colossus: [385, 197], kraken: [430, 262], titan: [440, 175], quartz: [400, 267], sentinel: [440, 173], engine: [430, 266], heart: [360, 291], mandible: [420, 202] } };
// The Precursor Mantis (rules/mantis.js), designed by the author. Seconds, units and radians a second.
//   `back`: it leaves the walls. `track`: it stays still and turns to the ship (`turn`). `charge`: its claws open. `close`: its two beams go from half a turn apart to parallel (it still follows, at `follow`). `sweep`: with them parallel it turns, `drift` units a second where the ship is, never more than `most`. `fade`: they go out.
//   `aim`: it picks its line, and for the last `lock` it no longer corrects it. `dash`: units a second. `stun`: against the wall, bare.
//   `gap`: between the two beams, one ship and a half. `half`: half the width of a beam. `reach`: from its middle to the points of its claws. `rocks`: debris that falls when it hits a wall.
//   `gun`: what each of its four turrets fires, and how often. `seat`: from the wall to the middle of a turret.
export const MANTIS = { back: 1.8, track: 1.5, turn: 1.7, charge: .9, close: 3, follow: .9, sweep: 5, drift: 40, most: .26, fade: .35, aim: 1.6, lock: .9, dash: 600, stun: 4.5, gap: 117, half: 7, reach: 186, rocks: 8, gun: { n: 3, fan: .24, v: 104, wait: 2.8 }, again: 10, seat: 13 };
