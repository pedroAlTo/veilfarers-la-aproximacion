// The story mode outside the action: who you are and which chapter, its pause, the hour that comes back when the ship is lost, and where it ends for now.
import { CAST, TWINS, DEFAULT_NAME } from '../story/cast.js';
import { story, skipTo, again } from '../rules/tale.js';
import { home } from '../rules/game.js';
import { bust, tie, poster } from '../draw/comms.js';
import { frame as picture } from '../draw/pictures.js';
import { bar, read, save, time } from './common.js';
const ABOUT = { hero: 'Everybody in. Then we go.', heroine: 'Check it again.' }, WAYS = { belt: 'The belt', graveyard: 'The graveyard' };
export const hour = S => `${Math.floor(S.min / 60)}:${String(Math.floor(S.min % 60)).padStart(2, '0')}`;
export function createStory(ui) {
  let me = read('story-who') === 'heroine' ? 'heroine' : 'hero'; const names = () => Object.fromEntries(TWINS.map(w => [w, read('name-' + w) || DEFAULT_NAME[w]]));
  const kept = () => { try { const q = JSON.parse(read('story') || 'null'); return q?.tale?.me ? q : null; } catch { return null; } }, how = () => ({ perks: ui.log.perks, reach: ui.log.totals.reach });
  // Who is on the ship, each one with the face of how you get on.
  const crew = S => `<ul class="crew">${S.aboard.map(w => `<li><i style="${bust(w)}"></i><b>${S.names[w] || CAST[w].name}</b>${w === S.me ? '' : `<em style="${tie(S.ties[w] || 0)}"></em>`}</li>`).join('')}</ul>`;
  return {
    get me() { return me; }, get names() { return names(); }, get kept() { return kept(); }, choose(who) { me = who; save('story-who', who); },
    // The portraits that a chapter is going to need.
    faces: S => ['hero', 'heroine', 'synthetic', 'contact-holo', 'kryx-holo', ...S.chapter === 1 ? ['synthetic-holo', 'captain-holo'] : ['kryx', 'pilot', 'pilot-holo', 'corsair-holo', 'devourer-holo', ...S.route === 'belt' ? ['kryllian', 'kryllian-holo'] : ['rift-spinner', 'rift-spinner-holo']]],
    keep(g) { save('story', JSON.stringify(g.saved)); },
    begin: () => story(me, names()[me], how()), skip: way => skipTo(way, me, names()[me], how()), resume: () => { const q = kept(); return q && again({ ...q, tale: { ...q.tale, deaths: q.tale.deaths - 1 } }, how()); },
    // The same moment again. Only the ones who are awake remember.
    rewind: g => { const q = g.saved || kept(); const next = again(JSON.parse(JSON.stringify(q)), how()); next.saved = q; q.tale.deaths = next.tale.deaths; save('story', JSON.stringify(q)); return next; },
    html() {
      const q = kept(), n = names(), tile = w => `<button data-who="${w}" class="tile sibling" aria-pressed="${w === me}"><i class="bust ${w}" style="${poster(w)}"></i><span><b>${n[w]}</b><small>Marrow</small></span></button>`;
      return `<div class="deck">${bar('Story mode', 'Chapters one and two', 'home', ui.log.totals.cores)}<div class="split"><div class="grid pair" role="group" aria-label="Who you are">${TWINS.map(tile).join('')}</div><aside class="glass launch"><small>You are</small><h2>${n[me]} Marrow</h2><div class="facts"><p class="told">“${ABOUT[me]}”</p>${q ? `<p class="need">Your story: ${q.tale.names[q.tale.me]}, chapter ${q.tale.chapter === 1 ? 'one' : 'two'}${q.tale.route ? ' · ' + WAYS[q.tale.route] : ''}</p>` : ''}</div><div class="go stack">${q ? '<button data-go="tale">Continue</button>' : ''}<button data-go="taleone"${q ? ' class="plain"' : ''}>Chapter one</button><button data-go="talebelt" class="plain">Chapter two: the belt</button><button data-go="talegrave" class="plain">Chapter two: the graveyard</button></div></aside></div></div>`;
    },
    pause: () => { const g = ui.g, S = g.tale; return `<div class="card wide paused"><div class="top"><h1>Paused</h1><p class="note">Chapter ${S.chapter === 1 ? 'one' : 'two'} / ${g.here === 1 ? 'No signal' : home(g).name}</p></div><canvas id="bigmap" aria-label="Map of the region"></canvas><div class="top"><p class="note">${g.goal || ' '}</p><p class="sums"><span>${hour(S)}</span></p></div>${crew(S)}${ui.upgrades.build()}<div class="go"><button data-go="resume">Resume</button><button data-go="rewind" class="plain">Back to the last checkpoint</button><button data-go="abortask" class="plain">Leave</button><button data-go="zoom" class="plain">Camera: <span id="zoomname">${ui.zoomName()}</span></button>${ui.extras()}</div></div>`; },
    abort: () => '<div class="shade"><div class="card"><h1>Leave the story?</h1><p>It goes on from the last checkpoint.</p><div class="go"><button data-go="resume">Keep playing</button><button data-go="abort" class="plain">Leave</button></div></div></div>',
    clock: () => '<p class="hour">14:27</p>',
    told: () => { const g = ui.g; return `<div class="scene"><img src="${picture('paint-expedition.webp')}" alt=""></div><div class="card"><h1>To be continued</h1>${crew(g.tale)}<ul class="stats"><li><b>14:27</b>hour</li><li><b>${time(g.time)}</b>flown</li><li><b>${g.tale.aboard.length}</b>aboard</li></ul><div class="go"><button data-go="stories">Story mode</button><button data-go="home" class="plain">Main screen</button></div></div>`; },
  };
}
