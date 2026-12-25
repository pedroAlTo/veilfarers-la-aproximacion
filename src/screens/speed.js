// Watches how fast the game runs: it lowers the picture when the machine cannot keep up and brings it back when it can. F3 shows the numbers.
const SLOW = 1 / 40, FAST = 1 / 52, PATIENCE = 2.5, CALM = 12;
export function createSpeed(view, tell) {
  let mean = 1 / 60, bad = 0, good = 0, top = view.best, since = 99, told = false, at = 0, box = null; const software = /swiftshader|basic render|llvmpipe|software|no webgl/i.test(view.card);
  const text = () => `${Math.round(1 / mean)} images/s · picture ${view.quality + 1} of ${view.best + 1}\n${view.picture.join(' × ')}\n${view.pieces} pieces of map\n${view.card}${software ? '\nTHE GRAPHICS CARD IS NOT IN USE' : ''}`;
  addEventListener('keydown', e => { if (e.code !== 'F3') return; e.preventDefault(); if (box) { box.remove(); box = null; return; } box = document.createElement('pre'); box.id = 'speed'; box.textContent = text(); document.body.append(box); });
  return {
    get mean() { return mean; }, software,
    // Once for each image, while playing. A single long one (a new region, another window) says nothing.
    frame(dt) {
      if (dt <= 0) return; if (dt < .1) mean += (dt - mean) * Math.min(1, dt * 2); since += dt; if (box && (at -= dt) <= 0) { at = .5; box.textContent = text(); } if (software && !told) { told = true; tell('The graphics card is not in use: the game will be slow. Press F3'); }
      bad = mean > SLOW ? bad + dt : 0; good = mean < FAST ? good + dt : 0;
      if (bad > PATIENCE) { bad = 0; if (since < 20) top = view.quality - 1; if (view.turn(-1)) since = 99; } // it went up a moment ago, and could not: it stays below
      else if (good > CALM && view.quality < top) { good = 0; if (view.turn(1)) since = 0; }
    },
  };
}
