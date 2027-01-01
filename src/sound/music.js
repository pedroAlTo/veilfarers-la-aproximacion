// Plays the themes. Plain audio elements: a page opened with a double click cannot pass a loose file through the mixer, but it can play it.
import LOOPS from '../data/loops.json';
const loose = globalThis.ART, url = id => (loose ? 'music/' : '/src/sound/music/') + id + '.mp3', LEVEL = .42;
export function createMusic(make = src => new Audio(src)) {
  const decks = [], kept = new Map(), ready = new Map(); let held = false, loud = 1, on = false, want = null;
  const get = id => { const el = ready.get(id) || make(url(id)); ready.delete(id); el.preload = 'auto'; return el; }, play = d => { d.el.play()?.catch?.(() => { d.stuck = true; }); };
  const volume = d => { d.el.volume = Math.min(1, LEVEL * loud * d.v * d.v); };
  // `v` goes from 0 to 1 in `fade` seconds. `back`: it goes on from where it was left.
  function put(id, fade, from = 0, v = 0) { const d = { id, el: get(id), v, to: 1, rate: 1 / Math.max(.05, fade), ring: false }; if (d.el.currentTime !== from) d.el.currentTime = from; volume(d); decks.push(d); if (!held) play(d); return d; }
  return {
    get now() { return decks.map(d => ({ id: d.id, v: d.v, to: d.to, ring: d.ring, at: d.el.currentTime })); },
    // The browser does not let it sound until something is pressed.
    get refused() { return decks.some(d => d.stuck); },
    start() { on = true; for (const d of decks) if (d.stuck) { d.stuck = false; if (!held) play(d); } }, level(v) { loud = v; decks.forEach(volume); },
    hold(v) { if (v === held) return; held = v; for (const d of decks) if (v) d.el.pause(); else play(d); },
    // Leaves a file ready, so that it starts on time.
    warm(id) { if (!ready.has(id) && !decks.some(d => d.id === id)) { const el = make(url(id)); el.preload = 'auto'; ready.set(id, el); } },
    frame(dt, { id, fade, back }) {
      if (!on || held) return;
      if (id !== want) { want = id; for (const d of decks) if (d.id !== id || d.ring) { d.to = 0; d.rate = 1 / Math.max(.05, fade); } if (id) { const d = decks.find(q => q.id === id && !q.ring); if (d) { d.to = 1; d.rate = 1 / Math.max(.05, fade); } else put(id, fade, back && kept.get(id) || 0); } }
      for (const d of [...decks]) {
        if (d.v !== d.to) { d.v = d.to > d.v ? Math.min(d.to, d.v + d.rate * dt) : Math.max(d.to, d.v - d.rate * dt); volume(d); }
        // It starts again over its own last chord, which is left to ring.
        if (!d.ring && d.to && d.el.currentTime >= LOOPS[d.id]) { d.ring = true; put(d.id, .05, 0, 1); }
        if (d.v <= 0 && !d.to || d.ring && d.el.ended) { if (!d.ring) kept.set(d.id, d.el.currentTime); d.el.pause(); decks.splice(decks.indexOf(d), 1); if (!d.ring) { ready.delete(d.id); ready.set(d.id, d.el); while (ready.size > 4) ready.delete(ready.keys().next().value); } }
      }
    },
  };
}
