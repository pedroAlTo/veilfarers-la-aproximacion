// The music of the game, to listen to it again. Each theme opens the first time that it is heard in a run; until then only the place where it waits is seen, in the dark.
import LOOPS from '../data/loops.json';
import { TRACKS } from '../story/credits.js';
import { placesOf, nameOfPlace, faceOfPlace } from '../rules/songs.js';
import { bar, label, time } from './common.js';
import { verse, sing } from './verse.js';
import { tr } from '../lang/index.js';
// How long a theme has to sound to be one that has been heard.
export const HEARD = 4;
export function createSongs(ui) {
  const { log } = ui, had = id => log.totals['song_' + id]; let shown = TRACKS[0].id, playing = null, last = null, t = 0;
  const silent = () => ui.audio.muted || !ui.audio.volume('music'), play = id => { playing = id; if (id && silent()) ui.toast(tr('The music is off')); };
  const place = id => { const list = placesOf(id); return list[Math.min(list.length, had(id) || 1) - 1]; };
  const shot = id => { const at = place(id); if (!at) return ''; const [from, file] = faceOfPlace(at), S = ui.view.S; return from === 'ship' ? `<span class="shot ship"><img src="${id === shown ? ui.picture(S.portrait(file)) : S.poster[file]}" alt=""></span>` : `<img class="shot" src="${from === 'previews' ? ui.preview(file) : ui.picture(file)}" alt="">`; };
  const tile = q => `<button class="tile unit${had(q.id) ? '' : ' shut'}${q.id === playing ? ' sounding' : ''}" data-song="${q.id}" aria-pressed="${q.id === shown}">${shot(q.id)}<span>${had(q.id) ? label(q.name) : `<b>${tr('Not found yet')}</b>`}<small>${had(q.id) ? q.who : tr('Locked§theme')}</small></span></button>`;
  const sheet = () => {
    const i = TRACKS.findIndex(q => q.id === shown), q = TRACKS[i], on = had(shown), at = place(shown);
    return `<small>${tr('Theme')} / ${String(i + 1).padStart(2, '0')}</small><h2>${on ? q.name : tr('Not found yet')}</h2><div class="${on ? '' : 'shut'}">${shot(shown)}</div><div class="facts"><p>${on ? q.who : tr('It opens the first time that you hear it in a run.')}</p>${on && at ? `<p class="need">${tr('First heard in: {place}', { place: nameOfPlace(at) })}</p>` : ''}${on ? `<p class="played"><i></i><small></small></p>${verse()}` : ''}</div><div class="go">${on ? `<button data-go="listen">${playing === shown ? tr('Stop') : tr('Listen')}</button>` : `<button disabled>${tr('Locked§theme')}</button>`}<button data-go="music" class="plain slim">${silent() ? tr('Music: off') : tr('Music: {v}/4', { v: ui.audio.volume('music') })}</button></div>`;
  };
  return {
    get shown() { return shown; }, set shown(id) { shown = id; }, get playing() { return playing; },
    // What the section wants to hear: the one that has been chosen, or the one of the menus.
    get sound() { return playing ? { id: playing, fade: .5 } : 'menu'; },
    turn() { play(playing === shown || !had(shown) ? null : shown); }, stop() { playing = null; },
    // Pressing a theme plays it at once. `again`: with the keys or the pad, pressing the one that sounds stops it.
    press(id, again) { shown = id; if (!had(id)) { playing = null; ui.audio.play({ type: 'nope' }); } else play(again && playing === id ? null : id); },
    // `id`: what is sounding; `at`: where. Returns true when it has just been found.
    hear(dt, id, at) { if (id !== last) { last = id; t = 0; } t += dt; return !!id && t > HEARD && had(id) === 0 && log.heard(id, 1 + Math.max(0, placesOf(id).indexOf(at))); },
    frame(box) { const p = box.querySelector('.played'); if (!p) return; const d = ui.audio.music.now.find(q => q.id === shown && q.to && !q.ring), all = LOOPS[shown]; p.classList.toggle('on', !!d && playing === shown); if (playing !== shown) { p.style.setProperty('--k', 0); p.lastChild.textContent = time(all); } else { const at = Math.min(all, d?.at || 0); p.style.setProperty('--k', at / all); p.lastChild.textContent = `${time(at)} / ${time(all)}`; } sing(playing === shown ? box.querySelector('.verse') : null, ui.audio.music); },
    html() { return `<div class="deck">${bar(tr('Music'), tr('{n} / {all} found§theme', { n: TRACKS.filter(q => had(q.id)).length, all: TRACKS.length }), 'home', log.totals.cores)}<div class="split"><div class="grid units scenes regions songs" data-scroll>${TRACKS.map(tile).join('')}</div><aside class="glass launch track">${sheet()}</aside></div></div>`; },
  };
}
