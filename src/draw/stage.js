// The picture of the game, and a second one when the graphics card drops the first. It happens when the program of the browser that speaks with the card falls, and everything that was painted on a canvas goes with it: the light, but also the ships. All of it is made again, and the screens never notice, because they always hold the same object.
import { createArt } from './art.js';
import { forget } from './pictures.js';
import { clear } from './shelf.js';
import { createView } from './view.js';
export async function createStage(canvas) {
  let now = createView(canvas, await createArt()), lost = false, turn = 0;
  // `lost`: there is nothing to draw on. `told`: what main.js does when it is lost and when it is back.
  const own = { told: null, get lost() { return lost; }, draw: (...q) => { if (!lost) now.draw(...q); } };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); turn++; lost = true; own.told?.(false); });
  canvas.addEventListener('webglcontextrestored', async () => {
    const mine = ++turn, was = now; forget(); clear(); const art = await createArt(); if (mine !== turn) return; // it has fallen again in the meantime
    now = createView(canvas, art); now.turn(was.quality - now.quality); now.setZoom(was.zoom); now.seen.set(was.seen); for (const k of ['ship', 'glass', 'lean']) now[k] = was[k]; lost = false; own.told?.(true);
  });
  return new Proxy(own, { get: (_, k) => k in own ? own[k] : now[k], set: (_, k, v) => { (k in own ? own : now)[k] = v; return true; } });
}
