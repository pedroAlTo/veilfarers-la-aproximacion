// What is only drawn in some places. It is made, or brought, the first time it is asked for, and it is given back when the ship has gone through a whole place without seeing it.
// A picture that only loses its name stays in the graphics card until the browser remembers it: in a long run the card filled up, and the program that draws fell (HANDOVER.md, 0.77.0).
let place = 0; const out = new Set(), PIECES = new WeakSet();
// Every picture there is inside something: a canvas or an image.
function each(o, f, been = new Set()) { if (!o || typeof o !== 'object' || been.has(o) || ArrayBuffer.isView(o)) return; been.add(o); if (o.getContext || 'naturalWidth' in o) { f(o); return; } for (const q of o instanceof Map ? o.values() : Object.values(o)) each(q, f, been); }
// The pieces that everything else is made from: they are never given back, although what is made with them goes.
export const keep = o => { each(o, c => PIECES.add(c)); return o; };
// Gives back the memory of pictures at once. What stays is a picture of one point, so that drawing it by mistake shows nothing and stops nothing. `but`: what it shares with something that is still in use.
export function free(o, but) { const held = new Set(); each(but, c => held.add(c)); each(o, c => { if (PIECES.has(c) || held.has(c)) return; if (c.getContext) c.width = c.height = 1; else c.removeAttribute?.('src'); }); }
// `shelf(make)` gives a function that gives the drawing.
export function shelf(make, drop = free) { let made = null; const me = { last: 0, drop() { const was = made; made = null; out.delete(me); if (was) drop(was); } }; return () => { me.last = place; if (!made) { made = make(); out.add(me); } return made; }; }
// The same with what has to be brought from a file: null until it is here. `cut`: what is made with it.
export function brought(fetch, cut = p => p) {
  let pics = null, ask = 0, asked = false; const me = { last: 0, drop() { const was = pics; pics = null; asked = false; ask++; out.delete(me); free(was); } };
  return () => { me.last = place; if (!asked) { asked = true; const mine = ++ask; out.add(me); fetch().then(p => { const all = cut(p); if (mine === ask) pics = all; else free(all); }, e => { console.error(e); if (mine === ask) { asked = false; out.delete(me); } }); } return pics; };
}
// What a drawing has painted for itself and keeps by name: all of it goes.
export const empty = map => { free(map); map.clear(); };
// The ones that are held by number: the last `most` that were used. One that is being seen now never goes, although there are more.
export function rack(most, drop = free, now = () => performance.now()) { const held = new Map(); return { get(k) { const s = held.get(k); if (s) { s.used = now(); held.delete(k); held.set(k, s); } return s; }, set(k, s) { s.used = now(); held.set(k, s); while (held.size > most) { const [old, was] = held.entries().next().value; if (s.used - was.used < 3000) break; held.delete(old); was.gone = true; drop(was); } return s; }, delete: k => held.delete(k), get size() { return held.size; } }; }
// The ship goes into another place: first `step`, then whoever lives there is asked for, and then `tidy`, that gives back what was not seen in the one it leaves.
export const step = () => { place++; };
export const tidy = () => { for (const q of [...out]) if (q.last < place - 1) q.drop(); };
// Everything, whether it is in use or not: the graphics card has lost it all.
export const clear = () => { for (const q of [...out]) q.drop(); };
