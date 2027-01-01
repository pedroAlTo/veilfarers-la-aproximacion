// The opening, as the author asked: black, the studio presents, the name of the game, and then the game. Here is its order; what is seen is in index.js.
// It starts with the music. A browser gives no sound until something is pressed, so there it first asks for that; the program for Windows starts at once.
import { MENU } from '../data/music.js';
// Seconds. Each logo: coming in, staying and going away, never less than four in all. With them the name of the game is whole when the drums of the song come in (8.5), and the cover opens as it grows again (13.0).
export const OPENING = { lead: 1.3, studio: [2, 1.2, 2], game: [2, 2.2, 2], open: 1.5, cut: .35, patience: 4 };
const sum = l => l.reduce((a, b) => a + b, 0);
// When each logo starts, and when there is nothing left.
export const starts = () => { const studio = OPENING.lead, game = studio + sum(OPENING.studio); return { studio, game, end: game + sum(OPENING.game) }; };
// `see(state)`: what has to be shown now. quiet: black, waiting for the music · ask: something has to be pressed · reel: the two logos · load: black until the game is there · open: it gives way · done.
export function createOpening({ audio, see = () => {} }) {
  let state = 'quiet', t = 0, asked = false, tried = false, here = false; const go = s => { state = s; t = 0; see(s); }, music = audio.music;
  return {
    get state() { return state; },
    // While it is there, nobody plays or presses anything of the game.
    get busy() { return state !== 'open' && state !== 'done'; },
    // The game is there, and takes care of the music.
    ready() { here = true; },
    // Something has been pressed: first it lets the music start, and then it goes straight to the game.
    press() { audio.start(); if (state === 'ask') { asked = true; go('quiet'); } else if (state === 'reel') go('load'); },
    frame(dt) {
      if (state === 'done') return; t += dt; if (!here) music.frame(Math.min(dt, .1), { id: MENU, fade: .3, back: true });
      if (state === 'quiet') {
        if (audio.muted || !audio.volume('music')) { go('reel'); return; } if (!tried) { tried = true; music.start(); return; }
        if (music.now.some(d => d.at > 0)) { audio.start(); go('reel'); } else if (music.refused && !asked) go('ask'); else if (t > OPENING.patience || music.refused) go('reel');
      } else if (state === 'reel') { if (t >= starts().end) go('load'); } else if (state === 'load') { if (here && t >= OPENING.cut) go('open'); } else if (state === 'open' && t >= OPENING.open) go('done');
    },
  };
}
