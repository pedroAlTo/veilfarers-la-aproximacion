// The console of the visor inside a screen: who speaks, with the portrait, and the words letter by letter. The bench of Tikka and the scenes that are played again use it; in flight it is visor.js.
import { CAST } from '../story/cast.js';
import { portrait, signal, comm, tie, faceOf, SHOT, WIDE } from '../draw/comms.js';
import { createLetters } from './letters.js';
export const PACE = 62; // letters each second
export const panel = (more = '') => `<div class="console" style="background-image:url(${comm('console')})"><canvas class="face"></canvas><b class="who"></b><i class="tie"></i><canvas class="signal"></canvas><p class="said" role="status"></p><kbd class="call"></kbd>${more}</div>`;
export function createConsole(ui) {
  const letters = createLetters(ui.audio), calm = matchMedia('(prefers-reduced-motion:reduce)'); let line = null, typed = 0, time = 0, face = null;
  const put = (e, t) => { if (e.textContent !== t) e.textContent = t; return e; };
  return {
    clear() { line = face = null; }, get line() { return line; }, get full() { return !line || typed >= line.text.length; }, finish() { typed = 1e4; },
    // { who, name, mood, text, holo: from another ship, tie: how you get on, or nothing }. `lost`: nobody is there, only static.
    say(l) { line = l; typed = 0; if (l.who === 'note') { face ||= { name: '', holo: false, t: 9, hiss: 0 }; return; } const holo = !!(l.holo || l.lost), name = l.lost ? 'static' : faceOf(l); if (face?.name !== name) face = { name, holo, t: 0, hiss: holo ? 1 : 0 }; else if (face.mood !== l.mood && !holo) face.t = Math.max(face.t, .37); face.mood = l.mood; },
    // `more`: whether there is something after this line, for the button that goes on.
    frame(root, dt, more) {
      const pad = root?.querySelector('.face'); if (!pad || !line) return; const $ = c => root.querySelector('.' + c), was = typed; time += dt; face.t += dt; face.hiss = Math.max(0, face.hiss - dt * 3.4); typed += dt * (calm.matches ? 1e4 : PACE); root.querySelector('.console').classList.toggle('note', line.who === 'note'); if (line.who && line.who !== 'note') letters(line.who, line.text, was, typed, dt);
      const sig = $('signal'), z = $('console').clientWidth / WIDE * Math.min(2, devicePixelRatio || 1), full = typed >= line.text.length; if (Math.abs(z - (pad.z || 0)) > 1e-4) { pad.z = z; pad.width = Math.round(SHOT[2] * z); pad.height = Math.round(SHOT[3] * z); sig.width = Math.round(255 * z); sig.height = Math.round(50 * z); }
      put($('who'), line.name || '').style.color = CAST[line.who]?.c || '#cfe6ee';
      const said = $('said'), stamp = line.text + Math.min(typed | 0, line.text.length); if (said.stamp !== stamp) { said.stamp = stamp; const rest = document.createElement('span'); rest.textContent = line.text.slice(typed | 0); rest.style.visibility = 'hidden'; said.replaceChildren(line.text.slice(0, typed | 0), rest); }
      const cap = $('call'); cap.hidden = !more || !full; if (more) put(cap, ui.usingPad ? ui.pad.name(0) : '›');
      const mark = $('tie'), n = line.tie ?? null; if (mark.n !== n) { mark.n = n; mark.style.cssText = n == null ? 'display:none' : tie(n); }
      portrait(pad.getContext('2d'), { name: face.name, mood: face.mood, holo: face.holo, t: face.t, noise: face.hiss }, time, pad.z || .1); signal(sig.getContext('2d'), sig.width, sig.height, time, line.text ? full ? .22 : 1 : .05);
    },
  };
}
