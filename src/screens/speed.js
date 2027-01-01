// Watches how fast the game runs: it lowers the picture when the machine cannot keep up and brings it back when it can. F3 shows the numbers.
import { tr } from '../lang/index.js';
const SLOW = 1 / 40, FAST = 1 / 52, AWFUL = 1 / 22, PATIENCE = 2.5, CALM = 12, TRIAL = 4, GAIN = .88, TRUCE = 45;
// `keep`: the next time it starts with the picture that this machine could take.
export function createSpeed(view, tell, keep = () => {}) {
  let mean = 1 / 60, bad = 0, good = 0, tired = 0, ease = 0, top = view.best, since = 99, long = 0, told = false, tried = null, truce = 0, at = 0, box = null; const software = /swiftshader|basic render|llvmpipe|software|no webgl/i.test(view.card);
  const ms = v => v == null ? '?' : v.toFixed(1), part = { rules: 0, draw: 0, glass: 0 };
  const text = () => `${Math.round(1 / mean)} images/s, ${ms(mean * 1000)} ms each\nrules ${ms(part.rules)} · drawing ${ms(part.draw)} · panel ${ms(part.glass)} · card ${ms(view.spent)} ms\n${devicePixelRatio} × ${innerWidth} × ${innerHeight} · picture ${view.quality + 1} of ${view.best + 1}\n${view.picture.join(' × ')}\n${view.pieces} pieces of map\n${view.card}${software ? '\nTHE GRAPHICS CARD IS NOT IN USE' : ''}`;
  addEventListener('keydown', e => { if (e.code !== 'F3') return; e.preventDefault(); if (box) { box.remove(); box = null; view.watch = false; return; } view.watch = true; box = document.createElement('pre'); box.id = 'speed'; box.textContent = text(); document.body.append(box); });
  return {
    get mean() { return mean; }, software,
    // What each part of a frame has taken, in ms.
    note(name, v) { part[name] += (v - part[name]) * .05; },
    // Once for each image, while playing. A single long one (a new region, another window) says nothing; several in a row are a machine that cannot keep up at all.
    frame(dt) {
      if (dt <= 0) return; long = dt < .1 ? 0 : long + 1; if (dt < .1 || long > 4) mean += (dt - mean) * Math.min(1, dt * 2); since += dt; if (box && (at -= dt) <= 0) { at = .5; box.textContent = text(); } if (software && !told) { told = true; tell(tr('The graphics card is not in use: the game will be slow. Press F3')); }
      // A smaller picture that does not make it faster is only a worse picture: it is not the card that is short of breath. It goes back, and stays for a while.
      truce -= dt; if (tried && (tried.t += dt) > TRIAL) { const { was, from } = tried; tried = null; if (mean > SLOW && mean < AWFUL && mean > was * GAIN) { view.turn(from - view.quality); keep(view.quality); truce = TRUCE; bad = 0; } }
      // What is only ornament (view.lean) goes before the picture gets worse, and comes back later than it went, so that it does not come and go.
      tired = mean > SLOW ? tired + dt : 0; view.lean = tired > 1 || truce > 0 && mean > FAST || !!view.lean && ease < 6; ease = mean < FAST ? ease + dt : 0; if (tried || truce > 0) bad = 0; else bad = mean > SLOW ? bad + dt : 0; good = mean < FAST ? good + dt : 0;
      if (bad > PATIENCE) { bad = 0; if (since < 20 && !tried) top = view.quality - 1; const from = view.quality, was = mean; if (view.turn(mean > AWFUL ? -2 : -1)) { since = 99; tried = { t: 0, was, from }; } keep(view.quality); } // it went up a moment ago, and could not: it stays below
      else if (good > CALM && view.quality < top) { good = 0; if (view.turn(1)) since = 0; keep(view.quality); }
    },
  };
}
