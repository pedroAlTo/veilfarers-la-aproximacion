// The sound of the old role-playing games while a text is written: a very short blip every few letters, and each speaker has one of its own (`letter:<who>` in data/sounds.json).
import { VOICES } from '../story/cast.js';
const EVERY = .055, HEARD = /[\p{L}\p{N}]/u; // seconds from one to the next, and what is heard: neither the spaces nor the stops, so that a comma is a breath
export function createLetters(audio) {
  let rest = 0; // `from` and `to`: how many letters were written, and how many are now. All of them at once make no sound.
  return (who, text, from, to, dt) => { rest -= dt; const a = from | 0, b = Math.min(to | 0, text.length); if (b <= a || to - from > 30 || rest > 0) return; const c = [...text.slice(a, b)].reverse().find(l => HEARD.test(l)); if (!c) return; rest = EVERY; audio.play({ type: 'letter', who: VOICES[who] ? 'machine' : who, c: c.toLowerCase().codePointAt(0) }); };
}
