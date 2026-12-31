// The story mode outside the action: who you are and which chapter, its pause, the hour that comes back when the ship is lost, and where it ends for now.
import { CAST, TWINS, DEFAULT_NAME } from '../story/cast.js';
import { SCRIPTS } from '../story/scripts.js';
import { WHO } from '../story/script.js';
import { chapters, headOf } from '../story/paths.js';
import { placeOf, forks } from '../rules/tale-book.js';
import { morrow } from '../rules/tale-four.js';
import { story, skipTo } from '../rules/tale.js';
import { snap, pack, toll, fallBack, goOn } from '../rules/tale-save.js';
import { home } from '../rules/game.js';
import { bust, tie, poster } from '../draw/comms.js';
import { frame as picture } from '../draw/pictures.js';
import { bar, read, save, time } from './common.js';
import { tr } from '../lang/index.js';
const about = w => tr(w === 'hero' ? 'Everybody in. Then we go.' : 'Check it again.'), chapter = S => headOf(S.chapter).join(' / ');
// Straight to any chapter, by either of its two ways: [name of the button, chapter, way]. Like the Developer screen, it is for the author: before the game is sold only those already reached will be here.
export const LEAVES = chapters().slice(1).flatMap(n => (forks(n) ? ['A', 'B'] : ['A']).map(way => [`tale-${n}${way}`, n, way]));
export const hour = S => `${Math.floor(S.min / 60)}:${String(Math.floor(S.min % 60)).padStart(2, '0')}`;
const ENDED = { home: () => tr('Home'), order: () => tr("The Captain's Order"), box: () => tr('One Box') };
export function createStory(ui) {
  let me = read('story-who') === 'heroine' ? 'heroine' : 'hero'; const names = () => Object.fromEntries(TWINS.map(w => [w, read('name-' + w) || DEFAULT_NAME[w]]));
  const kept = () => { try { const q = JSON.parse(read('story') || 'null'); return q?.tale?.me ? q : null; } catch { return null; } }, how = () => { const B = ui.log.bench; return { perks: B.perks(ui.log.perks), reach: ui.log.totals.reach, bench: { tokens: B.tokens, opened: B.opened, due: B.due } }; };
  // Who is on the ship, each one with the face of how you get on.
  const crew = S => `<ul class="crew${S.aboard.length > 9 ? ' many' : ''}">${S.aboard.map(w => `<li><i style="${bust(w)}"></i><b>${S.names[w] || CAST[w].name}</b>${w === S.me ? '' : `<em style="${tie(S.ties[w] || 0)}"></em>`}</li>`).join('')}</ul>`;
  const back = g => { const t = toll(g); return `<button data-go="rewind" class="plain">${t?.can ? tr('Last checkpoint: {n} {n:credit|credits}', { n: t.cost }) : tr('Start the region again')}</button>`; };
  return {
    get me() { return me; }, get names() { return names(); }, get kept() { return kept(); }, how, choose(who) { me = who; save('story-who', who); },
    // The portraits that a chapter is going to need: in colour those aboard, and those who are not, both ways.
    faces: S => S.chapter > 2 ? [...new Set(['hero', 'heroine', 'contact', 'devourer', ...S.aboard, ...SCRIPTS[S.chapter].texts.map(t => WHO[t[1]] || t[1])])].filter(w => CAST[w]).flatMap(w => S.has(w) ? [w] : CAST[w].holo ? [w + '-holo'] : [w, w + '-holo']) : ['hero', 'heroine', 'synthetic', 'contact-holo', 'kryx-holo', ...S.chapter === 1 ? ['synthetic-holo', 'captain-holo'] : ['kryx', 'pilot', 'pilot-holo', 'corsair-holo', 'devourer-holo', ...S.route === 'belt' ? ['kryllian', 'kryllian-holo'] : ['rift-spinner', 'rift-spinner-holo']]],
    // Written every few seconds, on every pause and on the way out: whoever comes back does it to the same point.
    keep(g) { if (!g.saved) return; const now = snap(g); if (now) g.saved.spot = { ...now, map: ui.view.chart(g.here) }; save('story', JSON.stringify(g.saved)); },
    // Whoever leaves before the first words of a chapter finds that chapter waiting, and not the end of the one before.
    arrived(g) { g.saved = pack(g); save('story', JSON.stringify(g.saved)); },
    // Nothing of it is left: where it was, who you were and what they are called (the tokens, the bench and the endings are in the totals, rules/hangar.js).
    wipe() { me = 'hero'; for (const k of ['story', 'story-who', ...TWINS.map(w => 'name-' + w)]) save(k, ''); },
    begin: () => story(me, names()[me], how()), skip: (n, way) => skipTo(n, way, me, names()[me], how()), morrow: g => morrow(g, how()), resume: () => { const q = kept(); return q && goOn(q, how()); },
    // The same moment again. Only the ones who are awake remember.
    rewind(g) { const S = g.tale; if (!g.saved) { const q = S.chapter === 1 ? story(S.me, S.names[S.me], how()) : skipTo(S.chapter, S.ways[S.chapter], S.me, S.names[S.me], how()); q.tale.visits = S.visits; return q; } const next = fallBack(g, how()); save('story', JSON.stringify(next.saved)); return next; },
    html() {
      const q = kept(), n = names(), tile = w => `<button data-who="${w}" class="tile sibling" aria-pressed="${w === me}"><i class="bust ${w}" style="${poster(w)}"></i><span><b>${n[w]}</b><small>Marrow</small></span></button>`;
      return `<div class="deck">${bar(tr('Story mode'), tr('Who you are, and where it begins'), 'home', ui.log.totals.cores)}<div class="split"><div class="grid pair" role="group" aria-label="${tr('Who you are')}">${TWINS.map(tile).join('')}</div><aside class="glass launch"><small>${tr('You are')}</small><h2>${n[me]} Marrow</h2><div class="facts"><p class="told">${tr('“{text}”', { text: about(me) })}</p>${q ? `<p class="need">${tr('Your story: {name}', { name: q.tale.names[q.tale.me] })} · ${chapter(q.tale)}</p>` : ''}</div><div class="go stack">${q ? `<button data-go="tale">${tr('Continue')}</button>` : ''}<button data-go="taleone"${q ? ' class="plain"' : ''}>${tr('Chapter one')}</button></div><div class="leaves" role="group" aria-label="${tr('Chapters')}">${LEAVES.map(([id, n, way]) => `<button data-go="${id}" class="plain"><small>${headOf(n)[1]}</small>${placeOf(n, way)}</button>`).join('')}</div></aside></div></div>`;
    },
    pause: () => { const g = ui.g, S = g.tale; return `<div class="card wide paused"><div class="top"><h1>${tr('Paused')}</h1><p class="note">${chapter(S)} / ${g.here === 1 ? tr('No signal') : g.lane ? g.lane.theme.name : home(g).name}</p></div><div class="board${g.lane ? ' lane' : ''}"><canvas id="bigmap" aria-label="${tr('Map of the region')}"></canvas><div><div class="top"><p class="note">${g.goal || ' '}</p><p class="sums"><span>${hour(S)}</span></p></div>${crew(S)}<div class="go"><button data-go="talks" class="plain">${tr('Conversations')}</button><button data-go="paths" class="plain">${tr('Decisions')}</button></div></div></div>${ui.upgrades.build()}<div class="go"><button data-go="resume">${tr('Resume')}</button>${back(g)}<button data-go="abortask" class="plain">${tr('Main screen')}</button><button data-go="zoom" class="plain"><span id="zoomname">${ui.zoomName()}</span></button>${ui.extras()}</div></div>`; },
    abort: () => `<div class="shade"><div class="card"><h1>${tr('Leave the story?')}</h1><p>${tr('It goes on from this very point.')}</p><div class="go"><button data-go="resume">${tr('Keep playing')}</button><button data-go="abort" class="plain">${tr('Leave')}</button></div></div></div>`,
    // What it costs, and what there is: under the hour, in ingots.
    clock: () => { if (ui.g.state === 'dawn') return '<div class="rest"><p class="hour">06:00</p></div>'; const t = toll(ui.g); return `<div class="rest"><p class="hour">${ui.g.tale.chapter === 4 && ui.g.tale.pace ? '06:00' : '14:27'}</p>${t ? `<p class="toll${t.can ? '' : ' short'}">${ui.icon('credit')}<b>${t.purse}</b><i>${t.can ? '−' : '/'}</i><b>${t.cost}</b></p>` : ''}</div>`; },
    told: () => { const g = ui.g; return `<div class="scene"><img src="${picture('paint-expedition.webp')}" alt=""></div><div class="card"><h1>${g.tale.done ? ENDED[g.tale.done]() : tr('To be continued')}</h1>${crew(g.tale)}<ul class="stats"><li><b>${g.tale.done ? hour(g.tale) : '14:27'}</b>${tr('hour')}</li><li><b>${time(g.time)}</b>${tr('flown')}</li><li><b>${g.tale.aboard.length}</b>${tr('aboard')}</li></ul><div class="go"><button data-go="stories">${tr('Story mode')}</button><button data-go="paths" class="plain">${tr('Decisions')}</button><button data-go="home" class="plain">${tr('Main screen')}</button></div></div>`; },
  };
}
