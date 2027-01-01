// What is seen and pressed in the opening (opening.js). In the finished game it is the first thing that runs, before the drawings are read: scripts/build.mjs puts this folder, and what it needs, in front.
// It is not shown when the address says something else (#ui, #art, or #play, which is how the scripts open the game).
import { createAudio } from '../sound/audio.js';
import { tr, speakIn, guess } from '../lang/index.js';
import { createOpening, OPENING, starts } from './opening.js';
const art = name => (globalThis.ART ? 'art/interface/' : '/src/art/interface/') + name, kept = key => { try { return localStorage.getItem('vf-aprox-' + key); } catch { return null; } };
function create() {
  const audio = createAudio(), root = document.getElementById('intro'), none = { audio, busy: false, ready() {}, press() {}, drop() {} }; if (!root || location.hash) { root?.remove(); return none; }
  speakIn(guess(kept('lang'), navigator.languages));
  root.innerHTML = `<div class="studio"><img src="${art('altor.webp')}" alt="Altor Games Studio"><p>${tr('Presents')}</p></div><div class="game"><img src="${art('logo.png')}" alt="VeilFarers"><p>${tr('The Approach')}</p></div><p class="ask">${tr('Press any button')}</p><p class="wait">${tr('Loading…')}</p>`;
  root.dataset.at = 'quiet'; const $ = q => root.querySelector(q), fades = [];
  // The whole of each fade is given at once, so that it goes on smoothly while the game is being read.
  const fade = (el, at, [into, stay, out]) => { const all = into + stay + out; fades.push(el.animate([{ opacity: 0, easing: 'ease-in-out' }, { opacity: 1, offset: into / all }, { opacity: 1, offset: (into + stay) / all, easing: 'ease-in-out' }, { opacity: 0 }], { delay: at * 1000, duration: all * 1000, fill: 'both' })); };
  const opening = createOpening({ audio, see(state) {
    root.dataset.at = state; const at = starts();
    if (state === 'reel') { fade($('.studio'), at.studio, OPENING.studio); fade($('.game'), at.game, OPENING.game); }
    // Cut short: what was lit goes out from where it was.
    if (state === 'load') for (const el of [$('.studio'), $('.game')]) { const was = getComputedStyle(el).opacity; if (+was) el.animate([{ opacity: was }, { opacity: 0 }], { duration: OPENING.cut * 1000, fill: 'forwards' }); else el.style.visibility = 'hidden'; }
    if (state === 'open') root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: OPENING.open * 1000, easing: 'ease-in-out', fill: 'forwards' });
    if (state === 'done') drop();
  } });
  // Whatever is pressed meanwhile belongs to the opening. A key that is still down when it ends goes on being its own.
  let held = null, last = 0, pads = null, mine = true; const stop = e => { e.stopImmediatePropagation(); e.preventDefault(); };
  function key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^F\d+$/.test(e.key)) return; if (!opening.busy) { if (e.repeat && e.code === held) stop(e); else removeEventListener('keydown', key, true); return; }
    stop(e); if (e.repeat || ['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return; held = e.code; opening.press();
  }
  function touch(e) { if (!opening.busy) { removeEventListener('pointerdown', touch, true); return; } e.stopImmediatePropagation(); opening.press(); }
  root.addEventListener('mousedown', e => e.preventDefault()); // the button that the cover has chosen stays chosen
  addEventListener('keydown', key, true); addEventListener('pointerdown', touch, true);
  // A gamepad, until the game is there to look at it. What was already down does not count.
  const pad = () => { let now = []; try { now = [...navigator.getGamepads?.() || []].filter(Boolean).flatMap(p => p.buttons.map((b, i) => b.pressed ? p.index + ':' + i : '').filter(Boolean)); } catch { /* some viewers forbid them */ } const fresh = pads && now.some(b => !pads.includes(b)); pads = now; if (fresh) opening.press(); };
  function drop() { root.remove(); for (const f of fades) f.cancel(); removeEventListener('pointerdown', touch, true); gone = true; }
  let gone = false; (function frame(now) { if (gone) return; if (mine) pad(); opening.frame(last ? (now - last) / 1000 : 0); last = now; requestAnimationFrame(frame); })(0);
  return { audio, get busy() { return opening.busy; }, get state() { return opening.state; }, ready() { mine = false; opening.ready(); }, press: () => opening.press(), drop };
}
export const intro = create();
