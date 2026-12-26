// The doors of a region. `kind`: what opens it. Where they go is in rules/layout.js and what they do, in rules/doors.js.
export const DOORS = {
  pass: { name: 'Access Door', shut: 'It needs an access pass. It is somewhere in this region.', open: 'Pass accepted.', tone: 'gold', c: '#ffc24a' },
  console: { name: 'Sealed Door', shut: 'Find its console and stay next to it.', open: 'The console has unlocked a door.', tone: 'green', c: '#7dffb0' },
  guard: { name: 'Guarded Door', shut: 'It opens when its keeper falls.', open: 'Its keeper has fallen.', tone: 'rose', c: '#ff6a5a' },
  arena: { name: 'Gate of the Arena', shut: '', open: 'The boss is behind it.', tone: 'cyan', c: '#5fdcff' },
};
// Units: how near the ship opens a door or is told about it, picks up the pass, and works a console. Seconds: the console, the door sliding, the gates that shut the room of a boss, and between two warnings.
export const DOOR = { near: 120, touch: 30, reach: 96, time: 3, slide: .7, slam: .55, tell: 14 };
