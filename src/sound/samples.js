// The effects: recorded sounds, and which ones each event uses. The list is data/sounds.json, made to be changed: docs/sonidos is a page to hear them
// all and choose others. Each event is a list of layers that sound together:
// [file or takes, volume, pitch, seconds that sound (0: all), how much the pitch changes each time, seconds it waits]
import LIST from '../data/sounds.json';
// Some events sound different depending on what has happened: `event:kind` in the list.
const KIND = { spin: e => e.rare && 'rare', burst: e => e.look === 'bolt' && 'bolt', item: e => e.kind === 'credit' && 'credit', drip: e => e.hit && 'hit', levelup: e => e.tier === 3 && 'diamond', land: e => String(e.tier || 0), unveil: e => !e.ship && 'wreck', inside: e => e.kind === 'hangar' && 'hangar', icecrack: e => e.skin === 'lava' && 'lava', loose: e => e.skin === 'lava' && 'lava', shatter: e => e.skin === 'lava' && 'lava' };
export const keyOf = e => { const k = KIND[e.type]?.(e); return k ? `${e.type}:${k}` : e.type; };
// And some change with a number of theirs: the smaller the blast, the higher and the shorter; crystals go up a scale; the roulette rises. [volume, pitch, seconds]
const SCALE = [1, 1.122, 1.26, 1.498]; let note = 0;
const SHAPE = { boom: e => { const s = Math.min(1, e.r / 40); return [.206 + .794 * s, 2.556 - 1.556 * s, .158 + .842 * s]; }, xp: () => [1, SCALE[note++ % 4], 1], tick: e => [1, .7 + .6 * e.u, 1], beat: e => [.55 + .45 * (e.k || 0), 1, 1] };
// A continuous fire: its sound goes on to the end, and the next one starts right there while it keeps firing.
const HELD = new Set(['rattle']), SOON = .2;
const names = list => [...new Set(Object.values(list).flatMap(layers => layers.flatMap(l => l[0])))].sort(); export const FILES = names(LIST);
export { LIST };
// What the author chooses with the page of the sounds (docs/sonidos, `sonidos/` next to the game): that page writes sonidos/config.js, with the changes and with the sounds that the game does not carry, and the game reads it.
//   { saved, list: { event: layers }, base: { event: the layers that it replaces }, music: { place: theme }, files: { name: base64 } }
export const config = () => globalThis.MY_SOUNDS || {};
// A change holds only while the game keeps the sound that it was meant to replace.
export const stillHolds = (all = {}, base = {}, list = LIST) => Object.fromEntries(Object.entries(all).filter(([k]) => JSON.stringify(base[k] || []) === JSON.stringify(list[k] || [])));
// Reads the file again, for whoever comes back from that page.
export const reread = () => new Promise(done => { if (!globalThis.SOUNDS) { done(false); return; } const s = document.createElement('script'), was = config().saved, end = () => { s.remove(); done(config().saved !== was); }; s.src = 'sonidos/config.js?' + Date.now(); s.onload = s.onerror = end; document.head.append(s); });
const inside = name => config().files?.[name] || globalThis.SOUNDS?.[name], bytes = async name => { const own = inside(name); if (!own) { if (globalThis.SOUNDS) throw new Error(name); return (await fetch(`/art/sonidos/${name}.ogg`)).arrayBuffer(); } const s = atob(own), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; };
// `only`: the events it is for, or none for all of them.
export function createSampler(ctx, out, only) {
  let list; const all = {}, from = {}, last = new Map(), busy = {}, ringing = new Set(); let voices = 0;
  function read() {
    const q = config(); list = { ...LIST, ...stillHolds(q.list, q.base) };
    for (const name of names(only ? Object.fromEntries(Object.entries(list).filter(([k]) => only.has(k))) : list)) { const own = inside(name) || name; if (from[name] === own) continue; from[name] = own; bytes(name).then(b => ctx.decodeAudioData(b)).then(b => { all[name] = b; }, () => { /* that layer stays silent */ }); }
  }
  read();
  // Never the same take twice in a row.
  const choose = takes => { if (!Array.isArray(takes)) return takes; const left = takes.length > 1 ? takes.filter(n => n !== last.get(takes[0])) : takes, n = left[Math.floor(Math.random() * left.length)]; last.set(takes[0], n); return n; };
  const play = e => {
    // The draw has ended: its sound goes away.
    if (e.type === 'spun') { const t = ctx.currentTime; for (const g of ringing) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .16); } ringing.clear(); return; }
    const parts = list[keyOf(e)]; if (!parts || voices > 64) return; const [loud, high, long] = SHAPE[e.type]?.(e) || [1, 1, 1], held = HELD.has(e.type), now = ctx.currentTime, at = held ? Math.max(now, busy[e.type] || 0) : now; if (at > now + SOON) return;
    for (const [file, volume, pitch = 1, secs = 0, loose = 0, late = 0] of parts) {
      const buffer = all[choose(file)]; if (!buffer) continue; const s = ctx.createBufferSource(), g = ctx.createGain(), t = at + late, rate = pitch * high * (1 + (Math.random() * 2 - 1) * loose), stop = secs * long; s.buffer = buffer; s.playbackRate.value = rate; g.gain.setValueAtTime(volume * loud, t);
      if (stop) { g.gain.setValueAtTime(volume * loud, t + stop * .4); g.gain.linearRampToValueAtTime(.0001, t + stop); } s.connect(g).connect(out); s.start(t); if (stop) s.stop(t + stop + .02); if (held) busy[e.type] = Math.max(busy[e.type] || 0, t + (stop || buffer.duration / rate)); voices++; if (e.type === 'spin') ringing.add(g); s.onended = () => { voices--; ringing.delete(g); g.disconnect(); };
    }
  };
  play.read = read; return play;
}
