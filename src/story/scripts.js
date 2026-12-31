// The chapters written with script.js, from the third on: for their portraits (screens/story.js) and for the languages (scripts/textos.mjs).
import { THREE } from './chapter-three.js';
import { FOUR } from './chapter-four.js';
import { HYDROS } from './chapter-hydros.js';
import { FIVE } from './chapter-five.js';
import { SIX } from './chapter-six.js';
import { SEVEN } from './chapter-seven.js';
import { EIGHT } from './chapter-eight.js';
import { ENDS } from './chapter-ends.js';
import { AFTER } from './after.js';
// The eighth has its endings behind it, and what comes after them.
const whole = Object.defineProperty({ ...EIGHT, ...ENDS }, 'texts', { value: [...EIGHT.texts, ...ENDS.texts, ...AFTER] });
export const SCRIPTS = { 3: THREE, 4: FOUR, 4.5: HYDROS, 5: FIVE, 6: SIX, 7: SEVEN, 8: whole };
