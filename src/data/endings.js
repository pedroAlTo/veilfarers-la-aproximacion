// The three ships of the story: one for each of its endings. Until then they are three shadows in the hangar, and nothing says which ending.
// The same fields as in ships.js; what they do is in rules/endings.js. Their pictures are the author's (package VeilFarers-Historia: Azor, Vencejo and Eon).
// `ENDINGS`: ship and ending. Their names, their powers and their numbers are a first idea: the author will tune them.
export const ENDINGS = { goshawk: 'home', swift: 'order', aeon: 'box' };
const won = id => ({ stat: 'end_' + ENDINGS[id], need: 1, text: 'Reach one of the three endings of the story' });
export const TROPHIES = {
  goshawk: { name: 'Goshawk', role: 'Interceptor', tone: 'orange', hull: 104, damage: 1.03, start: { cannon: 1, missile: 1 }, bars: [5, 3, 5], passive: '+1.5% damage for each enemy close by, up to +24%', power: { name: 'Stoop', text: 'Four seconds: golden blades dive from above on the thickest crowds.', life: 4 }, unlock: won('goshawk') },
  swift: { name: 'Swift', role: 'Duelist', tone: 'cyan', hull: 88, damage: 1.03, start: { laser: 1, cannon: 1 }, bars: [6, 2, 5], passive: 'The first hit on an enemy that is still whole deals 50% more', power: { name: 'Scissors', text: 'Three and a half seconds: two long blue beams open and close ahead.', life: 3.5 }, unlock: won('swift') },
  aeon: { name: 'Aeon', role: 'Precursor relic', tone: 'violet', hull: 100, damage: 1, start: { pearl: 1, field: 1 }, bars: [4, 3, 6], passive: '+1% damage for each minute of the run, up to +30%', power: { name: 'Quiet Hour', text: 'Five seconds: nothing near it moves. When time comes back, it comes back all at once.', life: 5 }, unlock: won('aeon') },
};
