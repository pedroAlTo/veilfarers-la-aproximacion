// A scene of the story again, as it was: the same faces, gestures, silences and blows, over the picture of the place. It goes on by itself, like a film, or line by line.
// It only shows what the log of the run keeps (rules/tale.js), so nothing can be decided here.
import { STAGE } from '../data/index.js';
import { headOf } from '../story/paths.js';
import { boxes } from '../story/script.js';
import { PACE, words } from '../rules/tale.js';
import { warm, faceOf, nameOf } from '../draw/comms.js';
import { scene } from './arrival.js';
import { panel, createConsole } from './console.js';
import { clock } from './recap.js';
import { tr } from '../lang/index.js';
const HOLO = 1, HUSH = { gap: PACE.gap, cut: 1.1, thud: .8, lost: 2.4 }, FADE = .7;
// What is played: one conversation, or all those of a chapter. `key`: the place of the conversation in the log, or 'c' and the chapter.
export const reelOf = (log = [], key) => { const n = key?.[0] === 'c' ? +key.slice(1) : 0; return n ? log.filter(q => q.c === n) : log[+key] ? [log[+key]] : []; };
export function createReplay(ui) {
  const con = createConsole(ui); let reel = [], at = 0, left = [], hold = 0, auto = true, key = null; const $ = c => document.querySelector('.replay .' + c), ear = t => ui.audio.play({ type: t });
  const about = q => `${headOf(q.c)[0]} / ${clock(q.m)}`, far = l => !!(l[3] & HOLO), place = q => q.p in STAGE ? scene(STAGE[q.p]) : '';
  function set() { const q = reel[at], box = $('shots'); if (!box) return; box.insertAdjacentHTML('beforeend', `<div class="shot${q.d ? ' dim' : ''}">${place(q)}</div>`); while (box.children.length > 2) box.firstChild.remove(); $('about').textContent = about(q); $('nth').textContent = reel.length > 1 ? `${at + 1} / ${reel.length}` : ''; }
  function step() {
    if (!left.length) { if (at + 1 < reel.length) { at++; left = [...reel[at].l]; con.clear(); hold = FADE; set(); $('console').classList.add('hush'); return; } reel = []; ui.act('replayback'); return; }
    const l = left.shift(), [who, mood] = l, [text, ...more] = boxes(words(ui.g.tale, l[2])), quiet = !who ? mood : text ? '' : 'lost'; if (more.length) left.unshift(...more.map(t => [who, mood, t, l[3]])); $('console').classList.toggle('hush', quiet === 'gap' || quiet === 'thud'); hold = HUSH[quiet] || PACE.base + text.length * PACE.letter;
    if (!quiet) { if (far(l) && con.line?.who !== who) ear('link'); con.say({ who, mood, text, holo: far(l), name: nameOf({ who }, ui.g.tale) }); } else if (quiet === 'lost') { ear('ring'); con.say({ who: '', mood: 'neutral', text: '', lost: true, name: tr('Missed call') }); } else { if (quiet !== 'gap') ear(quiet); if (quiet === 'cut') con.say({ who: '', mood: 'neutral', text: '', lost: true }); else con.clear(); }
  }
  return {
    get key() { return key; }, load(k) { key = k; reel = reelOf(ui.g.tale.log, k); at = 0; left = [...reel[0]?.l || []]; hold = FADE; con.clear(); warm(new Set(reel.flatMap(q => q.l.filter(l => l[2]).map(l => faceOf({ who: l[0], holo: far(l) }))))); return !!reel.length; },
    html: () => `<div class="replay"><div class="shots"></div><button data-go="replaynext" class="tile hear" aria-label="${tr('Go on')}"></button><header class="bar-top"><button data-go="replayback" class="plain slim"><span aria-hidden="true">‹</span> ${tr('Back')}</button><p class="note about"></p><p class="note nth"></p><i class="ribs"></i><button data-go="replayauto" class="plain slim auto">${tr(auto ? 'Auto: on' : 'Auto: off')}</button></header>${panel().replace('class="console"', 'class="console hush"')}</div>`,
    settle: set, turn() { auto = !auto; $('auto').textContent = tr(auto ? 'Auto: on' : 'Auto: off'); },
    // The letters that were left first, and then the next line.
    next() { if (!con.full) con.finish(); else step(); },
    frame(dt) { con.frame($('console')?.parentNode, dt, !auto); if (!reel.length) return; hold -= dt; if (hold <= 0 && (auto || !con.line?.text) && con.full) step(); },
  };
}
