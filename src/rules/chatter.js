// What the crew say about what is going on, in flight (src/story/flight.js). One line now and then, never over a talk, a call or a boss.
// Three speak in each region: the other of the two, and two more, the last ones to come aboard; whoever has shut themselves away says nothing. Each thing has three lines: the first two take turns, and the third comes once in a chapter from each one, never the first time, and only from who gets on with the player.
import { FLIGHT } from '../story/flight.js';
import { PLACES, STAR } from '../story/flight-places.js';
import { AMONG } from '../story/flight-crew.js';
import { DUOS } from '../story/chapter-one.js';
import { TWINS, other } from '../story/cast.js';
import { boss, solid, stats } from './game.js';
import { say } from './tale.js';
import { chapter } from './tale-book.js';
export const CHAT = { gap: 30, more: 9, first: 5, close: 28, spree: 26, kills: 11, low: .3, idle: 26, near: 420, trust: 2, silent: -3, calm: 14, again: 95 };
const DRAMA = ['low', 'secret', 'power', 'hull', 'gain'];
export function voices(S) { const rest = S.aboard.filter(w => !TWINS.includes(w) && S.flags.away !== w).slice(-2); return [other(S.me), ...rest].filter(w => (S.ties[w] || 0) > CHAT.silent); }
// What there is to see in each chapter from the third on, by its name in flight-places.js, and when it is a moment to say it.
const SIGHTS = {
  '3A': [['hive', (g, S) => ['waking', 'system'].includes(S.at)]], '3B': [['voices', (g, S) => ['waking', 'system'].includes(S.at)]], '4A': [['clock', (g, S) => S.flags.day !== 2 && S.min > 7 * 60 && S.min < 13 * 60], ['again', (g, S) => S.flags.day === 2 && S.min > 7 * 60]],
  '4.5A': [['current', g => g.events.some(e => e.type === 'current')], ['empty', (g, S) => S.flags.meter && S.fuel === 0 && !g.lane?.done]], '5A': [['classified', (g, S) => S.at !== 'arrive']], '5B': [['knock', (g, S) => S.at !== 'arrive']],
  '6A': [['announced', (g, S) => S.at !== 'arrive']], '6B': [['button', (g, S) => S.at !== 'arrive' && !S.flags.capsule]], '7A': [['hushed', (g, S) => !!S.flags.fight], ['inside', (g, S) => !S.flags.fight]], '8A': [['net', () => true], ['parcel', (g, S) => S.at === 'corridor']],
};
const table = (S, who) => S.chapter === 1 && who === 'synthetic' ? FLIGHT.unit : FLIGHT[who], said = (S, who, key) => PLACES[key]?.[who] || table(S, who)?.[key];
// About the place itself, it is the family who speaks, whoever came aboard last; and Lisa, who has days for the first time.
const speakers = (S, key) => PLACES[key] ? [other(S.me), 'synthetic', 'lisa-park'].filter(w => (S.has(w) || w === other(S.me)) && S.flags.away !== w && (S.ties[w] || 0) > CHAT.silent) : voices(S);
// Which of its three lines it is this time.
export function choose(S, who, key, roll) {
  const list = said(S, who, key)?.map((l, i, all) => l[2] && !S.has(l[2]) ? all[0] : l); if (!list) return null; const id = `${S.chapter}:${who}`, at = `${id}:${key}`, n = S.used[at] || 0, open = n > 0 && !S.used[id] && (who === other(S.me) || (S.ties[who] || 0) >= CHAT.trust);
  S.used[at] = n + 1; if (open && (n > 1 || roll < .4)) { S.used[id] = 1; return list[2]; } S.used[at + '?'] ??= +(roll > .55); return list[(S.used[at + '?'] + n) % 2];
}
// What has just happened, by its name in the tables.
function heard(g, C, S) {
  const out = new Set(); for (const e of g.events) { if (e.type === 'hull') out.add('hit'); if (e.type === 'crash') out.add('wall'); if (e.type === 'nova') out.add('power'); if (e.type === 'uncover') out.add('secret'); if (e.type === 'shut') out.add('door'); if (e.type === 'item' && ['chest', 'relic', 'jewel', 'module'].includes(e.kind) || e.type === 'evolve') out.add('gain'); if (e.type === 'item' && e.kind === 'repair') out.add('heal'); }
  for (const [key, when] of S.chapter > 2 && SIGHTS[S.chapter + (S.ways[S.chapter] || 'A')] || []) if (when(g, S)) out.add(key);
  const p = g.player; if (!C.met && g.foes.some(f => !f.gone && f.kind !== 'crate' && Math.hypot(f.x - p.x, f.y - p.y) < CHAT.near)) { C.met = true; out.add('enemy'); }
  if (g.kills >= CHAT.kills && !C.clear) { C.clear = true; if (S.chapter === 1) out.add('clear'); }
  return out;
}
export function stepChatter(g, dt) {
  const S = g.tale, C = g.chat ||= { quiet: CHAT.first, kills: [], spot: null, close: 0, met: false, last: null, duo: false, said: {} }, p = g.player; C.quiet -= dt; const now = heard(g, C, S);
  // A swarm that falls all at once.
  if ((C.beat = (C.beat || 0) - dt) <= 0) { C.beat = .5; C.kills.unshift(g.kills); if (C.kills.length > 12) C.kills.length = 12; if (C.kills[0] - C.kills.at(-1) > CHAT.spree) { now.add('spree'); C.kills.length = 1; } }
  if (p.hull < stats(g).hull * CHAT.low) { if (!C.low) { C.low = true; now.add('low'); } } else if (p.hull > stats(g).hull * .55) C.low = false;
  // A shot that goes by without touching.
  if (now.has('hit')) C.close = 0; else if (p.inv <= 0 && g.bullets.some(b => Math.hypot(b.x - p.x, b.y - p.y) < CHAT.close)) C.close = .5; else if (C.close > 0 && (C.close -= dt) <= 0) now.add('miss');
  // The ship never stops: going round the same place is what counts.
  if (!C.spot || Math.hypot(p.x - C.spot.x, p.y - C.spot.y) > 330 || g.kills > C.spot.kills + 25) C.spot = { x: p.x, y: p.y, t: 0, kills: g.kills }; else if ((C.spot.t += dt) > CHAT.idle) { C.spot = null; now.add('idle'); }
  if (S.chapter === 2) { const q = g.places; if (S.route === 'belt' && !C.canyon && S.at !== 'debt' && solid(g, p.x, p.y - 74) && solid(g, p.x, p.y + 74) && solid(g, p.x + p.dir * 90, p.y - 82)) { C.canyon = true; now.add('canyon'); } if (S.route === 'graveyard' && !C.named && S.flags.hulls && q.hulls?.some(h => Math.hypot(h.x - p.x, h.y - p.y) < 150)) { C.named = true; now.add('named'); } if (!C.light && q.lamp?.on && !S.flags.heardLamp && ['day', 'crate', 'lamp'].includes(S.at) && Math.hypot(q.lamp.x - p.x, q.lamp.y - p.y) < 1000) { C.light = true; now.add('light'); } }
  const busy = g.talk || g.talks.length || g.ring || g.still || boss(g) || S.chapter < 3 && ['ready', 'fallen', 'falling', 'open', 'dark', 'gate', 'waking', 'dealing', 'surrender', 'before'].includes(S.at) || !!chapter(S).busy?.(S); if (busy) { C.quiet = Math.max(C.quiet, 6); if (busy !== true && boss(g)) C.quiet = CHAT.gap; return; } if (C.quiet > 0) return;
  const keys = [...now].sort((a, b) => (DRAMA.indexOf(b) + 1 || 0) - (DRAMA.indexOf(a) + 1 || 0));
  for (const key of keys) { if (key === 'miss' && g.rng() < .6 || C.said[key] > g.time - CHAT.again) continue; const who = speakers(S, key).filter(w => said(S, w, key)), pool = who.filter(w => w !== C.last), w = (pool.length ? pool : who)[Math.floor(g.rng() * (pool.length || who.length))]; if (!w) continue; const line = choose(S, w, key, g.rng()); if (!line) continue; C.last = w; C.said[key] = g.time; C.quiet = CHAT.gap + g.rng() * CHAT.more; say(g, { chat: true, lines: [[w, ...line]] }); return; }
  // A quiet while, once in each run: the two of them in the first chapter, and from the third on whoever has something to say to somebody else.
  if (C.duo || C.quiet > -CHAT.calm) return; C.duo = true; C.quiet = CHAT.gap;
  if (S.chapter === 1) { const list = DUOS[other(S.me)]; say(g, { chat: true, lines: list[(S.deaths + Math.floor(g.rng() * list.length)) % list.length] }); return; }
  if (S.chapter < 3) return; if (S.chapter > 4 && S.chapter !== 4.5 && S.has('lisa-park') && !S.used.star) { S.used.star = 1; say(g, { chat: true, lines: STAR }); return; }
  const free = AMONG.filter((l, i) => !S.used['among' + i] && l.every(([w]) => w === 'contact' || S.has(w) && S.flags.away !== w && (S.ties[w] || 0) > CHAT.silent)); if (!free.length) return; const l = free[Math.floor(g.rng() * free.length)]; S.used['among' + AMONG.indexOf(l)] = 1; say(g, { chat: true, lines: l });
}
