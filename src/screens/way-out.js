// From every screen there is a way to the first one. Nobody has to remember it when making a screen: what it lacks is put here as it is shown.
import { tr } from '../lang/index.js';
// These need none: the first screen itself, the game (it has the pause), what lasts a moment and any key passes, and the two questions, that have their own way back.
export const MOMENTS = ['title', 'play', 'arrive', 'merge', 'unlock', 'hour', 'abort', 'wipe'];
// Next to the button to go back when there is a bar on top, among the buttons of a card, or in a corner.
export function wayOut(menu, name) {
  if (MOMENTS.includes(name) || menu.querySelector('[data-go=home],[data-go=abortask]')) return;
  const button = (slim, corner) => `<button data-go="main" class="plain${slim ? ' slim' : ''}${corner ? ' corner' : ''}">${tr('Main screen')}</button>`, bar = menu.querySelector('.bar-top'), row = menu.querySelector('.card .go:last-child, .card .go'), back = bar?.querySelector('button.slim');
  if (back) back.insertAdjacentHTML('afterend', button(true)); else if (bar) bar.insertAdjacentHTML('afterbegin', button(true)); else if (row) row.insertAdjacentHTML('beforeend', button()); else menu.insertAdjacentHTML('beforeend', button(true, true));
}
