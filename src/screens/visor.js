// The visor of the ship: the author's console with who speaks, in colour if they are aboard and as a hologram if they are in another ship.
// Two sizes: the big one when everything stops to talk, and the small one while flying. A call only rings: nothing says what the button is for.
import { CAST } from '../story/cast.js';
import { portrait, signal, faceOf, nameOf, warm, comm, tie, SHOT, WIDE } from '../draw/comms.js';
import { createLetters } from './letters.js';
import { spell, slant } from './slant.js';
import { PACE } from './console.js';
import { tr } from '../lang/index.js';
const REST = .3; // letters each second, and how long a line cannot be passed: a button pressed for something else does not eat it
export function createVisor(ui) {
  const root = document.createElement('div'); root.id = 'visor'; root.hidden = true; document.body.append(root);
  root.innerHTML = `<div class="ways" role="group"></div><div class="console" style="background-image:url(${comm('console')})"><canvas class="face"></canvas><b class="who"></b><i class="tie"></i><canvas class="signal"></canvas><p class="said" role="status"></p><kbd class="call"></kbd></div>`;
  const missed = document.createElement('p'); missed.id = 'missed'; missed.hidden = true; document.body.append(missed);
  // A green light on the panel that does something if it is held down. It is all that there is to it.
  const green = document.createElement('div'); green.id = 'green'; green.hidden = true; green.innerHTML = '<i></i><kbd></kbd>'; document.body.append(green); green.addEventListener('pointerdown', e => { e.preventDefault(); ui.input.answer(true); }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { if (!green.hidden) ui.input.answer(false); });
  const part = c => root.querySelector('.' + c), face = part('face'), sig = part('signal'), pen = face.getContext('2d'), ink = sig.getContext('2d'), ways = part('ways'), calm = matchMedia('(prefers-reduced-motion:reduce)'), letters = createLetters(ui.audio);
  let time = 0, line = null, shown = 0, seen = { name: null, holo: false, t: 9 }, asked = null, sel = 0, big = null, tied = null, was = '';
  const put = (c, text) => { const e = part(c); if (e.textContent !== text) e.textContent = text; }, key = () => ui.usingPad ? ui.pad.name(3) : 'E';
  function fit() { const w = part('console').clientWidth, z = w / WIDE * Math.min(2, devicePixelRatio || 1); if (Math.abs(z - (face.z || 0)) < 1e-4 || !w) return; face.z = z; face.width = Math.round(SHOT[2] * z); face.height = Math.round(SHOT[3] * z); sig.width = Math.round(255 * z); sig.height = Math.round(50 * z); }
  function choices(T) { ways.setAttribute('aria-label', tr('Answers')); ways.innerHTML = T.ask.map((o, i) => `<button class="plain" data-say="${i}"><small>${i + 1}</small><span>${slant(o.say || '…')}</span></button>`).join(''); sel = -1; }
  const mark = () => [...ways.children].forEach((b, i) => b.classList.toggle('on', i === sel));
  root.addEventListener('pointerdown', e => { const b = e.target.closest('[data-say]'); e.preventDefault(); ui.answer(b ? +b.dataset.say : 0, !!b); });
  return {
    warm, clear() { root.hidden = missed.hidden = green.hidden = true; line = asked = big = null; seen = { name: null, holo: false, t: 9 }; document.body.classList.remove('talking', 'calling'); $hud(false); },
    get choosing() { return !!asked; }, move(d) { if (!asked) return; sel = sel < 0 ? (d > 0 ? 0 : asked.length - 1) : (sel + d + asked.length) % asked.length; mark(); ui.audio.play({ type: 'hover' }); },
    // What a button does here before the rules hear of it: the letters that were left, all at once. `i`: which answer, or -1 for the one with the light. Returns the answer, or null when there is nothing to press yet.
    ready(g, i, exact) { const T = g.talk; if (g.ring || T?.ring) return 0; if (!T) return null; if (T.ask) return asked ? exact ? i : sel >= 0 ? sel : null : null; if (!T.line) return null; if (T.stop && shown < T.line.text.length) { if (T.t > .12) shown = 1e4; return null; } return T.stop || T.t > REST ? 0 : null; },
    frame(g, dt) {
      const S = g?.tale; document.getElementById('hud').classList.toggle('dead', S?.at === 'dark'); document.getElementById('hud').classList.toggle('peace', !!g?.peace); if (!S) { if (!root.hidden || !missed.hidden) this.clear(); return; } time += dt; const T = g.talk, call = g.ring ? { who: g.ring.who } : T?.ring ? T.ring.mine ? { who: 'kryx', mine: true } : { who: 'devourer' } : null;
      const lost = S.missed && !S.has('kryx') && g.state !== 'told'; missed.hidden = !lost; if (lost && missed.textContent !== tr('1 missed call')) missed.textContent = tr('1 missed call'); if (lost) missed.className = S.at === 'table' ? 'blink' : '';
      const lit = !!S.flags.button && !T?.stop && g.state === 'play'; if (green.hidden === lit) green.hidden = !lit; if (lit) { green.style.setProperty('--held', S.held || 0); const k = green.lastChild; if (k.textContent !== key()) k.textContent = key(); }
      const on = !!(T || call) && g.state !== 'over'; root.hidden = !on; document.body.classList.toggle('talking', on); document.body.classList.toggle('calling', !!call); $hud(!!T?.stop); if (!on) { line = asked = null; seen.name = null; return; }
      const size = T?.stop ? 'big' : 'small'; if (size !== big) { big = size; face.z = 0; } root.className = `${size}${T?.dim ? ' dim' : ''}${T?.line?.who === 'note' && !call ? ' note' : ''}${call ? ' ring' : ''}`; fit();
      // A new line. Whoever comes from another ship enters through the static, and so does whoever is cut.
      const l = call ? null : T.line; if (l !== line) { line = l; shown = 0; if (l) { const name = l.who === 'note' ? seen.name : faceOf(l); if (l.who === 'note') { /* whoever spoke last stays there, dimmed */ } else if (name !== seen.name) { seen = { name, holo: l.holo, t: 0, hiss: l.holo ? 1 : 0 }; } else if (l.mood !== seen.mood && !l.holo) seen.t = Math.max(seen.t, .37); if (l.who !== 'note') seen.mood = l.mood; } }
      if (call && seen.name !== 'static') seen = { name: 'static', holo: true, t: 0, hiss: 0 }; seen.t += dt; seen.hiss = T?.off && !call ? 1 : Math.max(0, (seen.hiss || 0) - dt * 3.4); if (T?.off && !call) { seen.name = 'static'; seen.holo = true; line = undefined; }
      if (l) { const from = shown; shown += dt * (calm.matches ? 1e4 : T.stop ? PACE : PACE * 1.5); if (l.who !== 'note') letters(l.who, l.text, from, shown, dt); } const text = l?.text || '', full = shown >= text.length, who = call ? { who: call.who, holo: true } : l; if (who) put('who', nameOf(who, S)); else if (!T?.ask) put('who', ''); part('who').style.color = CAST[who?.who]?.c || '#cfe6ee';
      const said = part('said'), body = call ? call.mine ? S.flags.hask ? tr('“Call me after the gate.”') : tr('1 missed call') : call.who === 'devourer' ? '' : tr('calling') : text; const stamp = body + '|' + Math.min(shown | 0, body.length) + !!call; if (stamp !== was) { was = stamp; spell(said, body, call || full ? undefined : shown | 0); }
      const cap = part('call'), press = !!call || T?.stop && l && full && !T.ask; cap.hidden = !press; if (press) { if (cap.textContent !== key()) cap.textContent = key(); cap.className = 'call' + (call ? call.mine ? ' wait' : ' now' : ''); }
      const n = l && l.who !== S.me ? S.ties[l.who] : undefined, box = part('tie'); if (n !== tied) { tied = n; box.style.cssText = n == null ? 'display:none' : tie(n); box.classList.remove('new'); void box.offsetWidth; if (n != null) box.classList.add('new'); }
      const ask = T?.ask || null; if (ask !== asked) { asked = ask; if (ask) choices(T); else ways.innerHTML = ''; } root.classList.toggle('ask', !!ask);
      portrait(pen, { name: seen.name && (seen.name === 'static' || !T?.ask) ? seen.name : seen.name, mood: seen.mood, holo: seen.holo, t: seen.t, noise: seen.hiss }, time, face.z || .1); signal(ink, sig.width, sig.height, time, call ? (!call.mine && time % 1.08 < .55 ? 1 : .08) : l && !full ? 1 : l ? .22 : .05);
    },
  };
}
const $hud = on => document.getElementById('hud').classList.toggle('talk', on);
