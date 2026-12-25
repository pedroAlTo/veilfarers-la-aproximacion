// The illustration of a region, on the way in. The run waits behind it; any button that is not a direction skips it.
import { STAGES } from '../data/index.js';
import { PAINTED, ARRIVAL } from '../data/scenes.js';
import { PLACES } from '../draw/places.js';
import { backdrop, frame as picture } from '../draw/pictures.js';
// `wash` is the colour that a region gives to a backdrop it shares with another one.
export function scene(kind) {
  const paint = PAINTED[STAGES[kind].id], { art, wash } = PLACES[kind];
  return `<div class="scene${paint ? '' : ' dim'}"><img src="${paint ? picture(`paint-${paint}.webp`) : backdrop(art)}" alt="">${wash && !paint ? `<i style="background:${wash[0]};opacity:${wash[1]}"></i>` : ''}</div>`;
}
export function createArrival() {
  let run = null; const end = () => { const { done } = run; run = null; done(); };
  return {
    start(root, kind, done) { const s = STAGES[kind]; run = { t: 0, done }; root.innerHTML = `${scene(kind)}<div class="where" role="status"><small>${s.lane ? 'Extra stage' : s.room ? 'Secret room' : 'Entering'}</small><h1>${s.name}</h1><p>${s.text}</p></div>`; },
    frame(dt) { if (!run) return; run.t += dt; if (run.t >= ARRIVAL.secs) end(); }, skip() { if (run?.t > ARRIVAL.wait) run.t = ARRIVAL.secs; }, stop() { run = null; },
  };
}
