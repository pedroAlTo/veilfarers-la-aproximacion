// The bench of Tikka, in the story: her shelves, and under them the console of the visor, where she is heard. What it sells is in rules/bench.js, and what is said, in story/bench.js.
import { PERKS, WEAPONS, BENCH } from '../data/index.js';
import { DREAM, AWAKE, FITTED, SHORT, OF } from '../story/bench.js';
import { CAST } from '../story/cast.js';
import { portrait, signal, warm, comm, tie, SHOT, WIDE } from '../draw/comms.js';
import { ticks, scope } from './common.js';
const PACE = 62, SHELVES = ['Upgrades', 'Weapons'], ROMAN = ['', 'I', 'II', 'III', 'IV'];
export function createBenchScreen(ui) {
  const W = ui.log.bench; let S = null, how = 'lost', then = null, shelf = 0, shown = 'hull', left = [], line = null, typed = 0, time = 0, face = null, turn = 0;
  const awake = () => S.has('kryllian'), what = id => PERKS[id] && id in BENCH ? { ...PERKS[id], icon: ui.icon(id, 'perk-') } : { ...WEAPONS[id], icon: ui.icon(id) }, ware = () => W.ware(ui.log.totals.reach), words = t => t.replaceAll('{K}', S.names.hero).replaceAll('{J}', S.names.heroine).replaceAll('{W}', what(shown).name);
  const coins = n => n === 1 ? '1 gate token' : `${n} gate tokens`, price = n => `${n}${ui.icon('token')}`;
  // One after another; the last one stays there while the player looks at the shelves.
  function next() { if (line && typed < line.text.length) { typed = 1e4; return; } if (!left.length) return; const [who, mood, text] = left.shift(), holo = who === 'kryllian' && !awake(), name = holo ? who + '-holo' : who; line = { who, mood, text: words(text), holo }; typed = 0; if (face?.name !== name) face = { name, holo, t: 0, hiss: holo ? 1 : 0 }; else if (face.mood !== mood && !holo) face.t = Math.max(face.t, .37); face.mood = mood; }
  const speak = list => { left = [...list]; line = null; next(); }, one = (list, n) => { const l = list[n % list.length]; speak(Array.isArray(l[0]) ? l : [['kryllian', ...l]]); };
  // The first talk of each kind comes once in a story, and the others take turns.
  function talk() { const book = (awake() ? AWAKE : DREAM)[how], key = (awake() ? 'awake-' : 'dream-') + how, n = (S.visits ||= {})[key] || 0, c = { bought: W.bought }; S.visits[key] = n + 1; const flat = l => Array.isArray(l) ? [l] : !l.when || l.when(c) ? l.lines.flatMap(flat) : []; speak(book[n && book.length > 1 ? 1 + (n - 1) % (book.length - 1) : 0].flatMap(flat)); }
  function tile(id) {
    const p = what(id), c = W.cost(id), up = id in BENCH, n = up ? W.level(id) : 0, max = up ? BENCH[id][0] : 1;
    return `<button data-ware="${id}" class="tile unit${c ? c > W.tokens ? ' far' : '' : ' full'}" aria-pressed="${id === shown}" aria-label="${p.name}. ${c ? `Costs ${coins(c)}` : 'Yours'}">${p.icon}<span><b>${p.name}</b>${up ? ticks(n, max) : `<small>Tier ${ROMAN[p.tier]}</small>`}</span><em>${c ? price(c) : up ? 'Max' : 'Yours'}</em></button>`;
  }
  function sheet(id) {
    const p = what(id), c = W.cost(id), up = id in BENCH, n = up ? W.level(id) : 0, short = c - W.tokens, also = up ? ui.log.level(id) : 0;
    return `<small>${up ? 'Upgrade' : `Weapon / Tier ${ROMAN[p.tier]}`}</small>${scope(p.icon)}<h2>${p.name}</h2><div class="facts"><p>${up ? p.say : p.text}${up && BENCH[id][0] > 1 ? ' per level' : ''}</p>${up ? `${ticks(n, BENCH[id][0])}<small>Level ${n} / ${BENCH[id][0]}</small>${also ? `<p>+ level ${also} of the main workshop</p>` : ''}` : ''}</div><div class="go stack">${!c ? `<button disabled>${up ? 'Complete' : 'Yours'}</button>` : `<button data-get="${id}"${short > 0 ? ' class="plain"' : ''}>${short > 0 ? `Need ${short} more` : `${up ? `Level ${n + 1}` : 'Buy'}: ${price(c)}`}</button>`}<button data-go="benchout" class="plain">${how === 'lost' ? 'Back to 14:27' : 'Fly on'}</button></div>`;
  }
  const $ = c => document.querySelector('.bench .' + c);
  return {
    // `how`: 'lost', when the ship has been lost, or 'across', between two regions. `then`: what comes after it.
    open(why, after) { S = ui.g.tale; how = why; then = after; shelf = 0; shown = 'hull'; face = null; turn = 0; warm(['kryllian', 'kryllian-holo', 'hero', 'heroine', 'kryx', 'synthetic', 'console']); talk(); },
    leave() { const f = then; then = null; f?.(); }, next, get talking() { return !!left.length; }, get shelf() { return shelf; }, set shelf(n) { shelf = n; shown = ware()[n][0]; }, get shown() { return shown; }, set shown(id) { shown = id; },
    // They come in order, by how many of that kind there are already.
    buy(id) { const ok = W.buy(id), kind = OF[id] || 'arm'; if (ok) one(FITTED[kind], (kind === 'arm' ? W.opened.length : Object.keys(OF).filter(k => OF[k] === kind).reduce((n, k) => n + W.level(k), 0)) - 1); else one(SHORT, turn++); ui.audio.play({ type: ok ? 'perk' : 'locked' }); return ok; },
    html() {
      const all = ware();
      return `<div class="deck bench${awake() ? '' : ' dream'}"><header class="bar-top"><h1>Workshop</h1><p class="note">${awake() ? 'The hold' : 'Between one 14:27 and the next'}</p><i class="ribs"></i><p class="bank coins">${ui.icon('token')}<b>${W.tokens}</b> ${W.tokens === 1 ? 'gate token' : 'gate tokens'}</p></header><div class="split"><div class="stall">${all[1].length ? `<div class="tabs">${SHELVES.map((name, i) => `<button data-shelf="${i}" class="tile" aria-pressed="${i === shelf}">${name}</button>`).join('')}</div>` : ''}<div class="grid units" data-scroll>${all[shelf].map(tile).join('')}</div>
      <div class="console" style="background-image:url(${comm('console')})"><canvas class="face"></canvas><b class="who"></b><i class="tie"></i><canvas class="signal"></canvas><p class="said" role="status"></p><kbd class="call"></kbd><button data-go="benchnext" class="tile hear" aria-label="Go on"></button></div></div><aside class="glass">${sheet(shown)}</aside></div></div>`;
    },
    frame(dt) {
      const pad = $('face'), box = $('console'); if (!box || !line) return; time += dt; face.t += dt; face.hiss = Math.max(0, face.hiss - dt * 3.4); typed += dt * PACE;
      const sig = $('signal'), z = box.clientWidth / WIDE * Math.min(2, devicePixelRatio || 1), full = typed >= line.text.length; if (Math.abs(z - (pad.z || 0)) > 1e-4) { pad.z = z; pad.width = Math.round(SHOT[2] * z); pad.height = Math.round(SHOT[3] * z); sig.width = Math.round(255 * z); sig.height = Math.round(50 * z); }
      const put = (c, t) => { const e = $(c); if (e.textContent !== t) e.textContent = t; return e; }; put('who', S.names[line.who] || (line.holo ? 'Unknown mechanic' : CAST[line.who].name)).style.color = CAST[line.who].c;
      const said = $('said'), stamp = line.text + Math.min(typed | 0, line.text.length); if (said.stamp !== stamp) { said.stamp = stamp; const rest = document.createElement('span'); rest.textContent = line.text.slice(typed | 0); rest.style.visibility = 'hidden'; said.replaceChildren(line.text.slice(0, typed | 0), rest); }
      const cap = $('call'), more = !!left.length; cap.hidden = !more || !full; if (more) put('call', ui.usingPad ? ui.pad.name(0) : '›'); const hear = $('hear'); if (hear.hidden === more) { const had = document.activeElement === hear; hear.hidden = !more; if (had) document.querySelector('.bench .units [aria-pressed=true]')?.focus({ preventScroll: true }); }
      const n = line.who !== S.me && !line.holo ? S.ties[line.who] : null, mark = $('tie'); if (mark.n !== n) { mark.n = n; mark.style.cssText = n == null ? 'display:none' : tie(n); }
      portrait(pad.getContext('2d'), { name: face.name, mood: face.mood, holo: face.holo, t: face.t, noise: face.hiss }, time, pad.z || .1); signal(sig.getContext('2d'), sig.width, sig.height, time, full ? .22 : 1);
    },
  };
}
