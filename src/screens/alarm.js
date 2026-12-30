// A boss is here: red bands cross the screen, with a sign in the middle. The only sign over the game, asked for by the author; everything else is told by what is seen and heard.
// It is light on the glass (styles/alarm.css): it stops nothing and lets the action be seen through it.
import { FOES } from '../data/index.js';
import { $ } from './common.js';
import { tr } from '../lang/index.js';
const LAST = 3.2, SIGN = '<svg viewBox="0 0 40 36"><path class="rim" d="M20 3 38 34H2z"/><path d="M18 13h4l-1 11h-2zM18 27h4v4h-4z"/></svg>';
const strip = (word, n) => `<p>${`<span>${SIGN}${word}</span>`.repeat(n)}</p>`.repeat(2);
export function createAlarm() {
  const box = $('alarm'); let left = 0;
  return {
    ring(kind) {
      left = LAST; box.innerHTML = `<div class="tape top"><i></i>${strip(tr('Warning'), 9)}<i></i></div><div class="sheet"><i></i><div class="plate">${SIGN}<div><b>${tr('Warning')}</b><em>${FOES[kind]?.boss || tr('Unknown contact')}</em></div>${SIGN}</div><i></i></div><div class="tape low"><i></i>${strip(tr('Warning'), 9)}<i></i></div>`;
      box.hidden = false; box.className = ''; void box.offsetWidth; box.className = 'on';
    },
    // Its time only runs while the game does.
    frame(dt, playing) { if (!left) return; box.style.visibility = playing ? '' : 'hidden'; box.classList.toggle('held', !playing); if (playing && (left = Math.max(0, left - dt)) === 0) box.hidden = true; },
    clear() { left = 0; box.hidden = true; },
  };
}
