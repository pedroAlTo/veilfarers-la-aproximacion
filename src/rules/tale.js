// The story mode: a run like the others, with its regions, missions and talks written by hand (src/story), that goes on by what the player decides.
// `g.tale` is what the story remembers, plain data with a few verbs. What is being said, and the things of the place, live in `g`. Saving and coming back are in rules/tale-save.js.
// Nobody ever says that something will be remembered, nor what a button is for.
import { STAGE, STAGES, TOKENS, CORES } from '../data/index.js';
import { TWINS, DEFAULT_NAME, other } from '../story/cast.js';
import { TILE, MID, REGION_W, END, ROOM } from './world.js';
import { emit, stats, boss, clamp, bank, mint, home } from './game.js';
import { enterLane } from './lane.js';
import { equip, draft, NOTHING, PLAN, threatOf } from './trial.js';
import { one } from './tale-one.js';
import { chapter, last, PAST, PARTS, follow, forks } from './tale-book.js';
import { boxes } from '../story/script.js';
import { stepChatter } from './chatter.js';
import { AHEAD } from './tale-seven.js';
import { SEED, unpack, firstLook, turnLeaf, keep } from './tale-save.js';
import { setPosts, stepPosts } from './tale-posts.js';
import { tr } from '../lang/index.js';

export const HOUR = 14 * 60 + 27, PURSE = 7; // the hour at which every clock stops, and the credits they leave the dock with
export const RING = { life: 20, every: 1.08 }, PACE = { base: 1.7, letter: .056, gap: .8, lull: .55 }, TIES = 5;
const VERBS = {
  has(who) { return this.aboard.includes(who); },
  // Whoever comes aboard is seen in colour from then on, and shows how they get on with the player.
  board(who) { if (!this.has(who)) this.aboard.push(who); this.meet(who); },
  leave(who) { this.aboard = this.aboard.filter(w => w !== who); },
  meet(who) { if (!(who in this.ties)) this.ties[who] = 0; },
  // Everybody but the player, and but those in `but`.
  all(n, but = []) { for (const w of this.aboard) if (w !== this.me && !but.includes(w)) this.rel(w, n); },
  rel(who, n) { if (who === this.me) return; this.ties[who] = clamp((this.ties[who] || 0) + n, -TIES, TIES); },
};
// `ways`: by which of its two regions each chapter was taken, 'A' or 'B'. `path`: the regions of the run, one for each leg, with the theme after a colon when it has one. A story kept before 0.68.0 has neither.
export const wake = data => { const S = Object.assign(Object.create(VERBS), JSON.parse(JSON.stringify(data))); S.ways ||= S.route ? { 2: S.route === 'belt' ? 'A' : 'B' } : {}; S.path ||= ['threshold', 'hour', ...S.route ? [S.route] : []]; return S; };
export const newTale = (me, name) => wake({ me, names: { ...DEFAULT_NAME, [me]: name || DEFAULT_NAME[me] }, chapter: 1, route: null, at: 'dock', flags: {}, ties: { [other(me)]: 0 }, aboard: [...TWINS], heard: [], log: [], missed: false, min: HOUR - 25, cap: HOUR - 16, used: {}, deaths: 0, paid: 0, earned: 0, wait: 0, visits: {}, ways: {}, path: ['threshold'] });

// ── From nothing, from what was saved, or straight to a chapter ──
export const story = (me, name, how) => Object.assign(unpack({ tale: newTale(me, name) }, how), { credits: PURSE });
// Any chapter without having played those before it: what a ship would carry by then, and what was done, as if nothing had been left undone (`PAST`). Those before it go by the same way, A or B.
// `way`: that, or the way of each chapter that has two, by its number. `zone`: the region of the chapter (`PARTS`). `more`: what was decided otherwise.
export function past(n, way, me, name, more = {}, zone = '') {
  const S = newTale(me, name), at = c => forks(c) ? way?.[c] || (way === 'B' ? 'B' : 'A') : 'A', is = c => at(c) !== 'B', part = PARTS[n]?.[zone]; S.path = ['threshold', 'hour'];
  for (const c of Object.keys(PAST).map(Number).sort((a, b) => a - b)) { if (c > n || c === n && !part) break; const q = PAST[c]; S.chapter = c; if (c > 1) { S.ways[c] = at(c); if (c < n) S.path.push(...q.path(is(c))); } q.done(S, is(c)); }
  const list = PAST[n].path(is(n)), i = list.indexOf(part?.at); S.ways[n] = at(n); S.path.push(...!part ? list.slice(0, 1) : i < 0 ? [...list.slice(0, 2), part.at] : list.slice(0, i + 1)); if (part) S.zone = zone;
  Object.assign(S.flags, more); for (const k of part?.open || []) delete S.flags[k]; follow(S, n > 7 || n === 7 && 'CN'.includes(zone || '-')); part?.was?.(S); S.route = S.ways[2] === 'B' ? 'graveyard' : 'belt'; return Object.assign(S, { chapter: n, at: n === 2 ? 'debt' : '', opening: n > 2 && !part, min: HOUR, cap: HOUR });
}
export const skipTo = (n, way, me, name, how, more, zone) => from(past(n, way, me, name, more, zone), how);
// What a ship would carry by then.
export const USUAL = S => { const far = S.path.length - 3; return { level: Math.round(16 + far * 6.5), time: 420 + far * 400, credits: 60 + far * 30 }; };
export function from(S, { perks = {}, reach = 0, bench } = {}) {
  const far = S.path.length - 3, { level, time, credits } = USUAL(S), g = unpack({ leg: S.path.length - 1, tale: S }, { perks, reach, bench });
  equip(g, { ...NOTHING(), ...draft({ ...PLAN(), level, depth: 1 + far }, { seed: SEED, perks }) }); Object.assign(g, { level, time, credits, pending: [] }); g.doom += g.time; g.tier = Math.max(g.tier, 2); const s = stats(g); g.player.hull = s.hull; g.player.charges = s.charges; g.threat = threatOf(g); return g;
}
// How many minutes behind it comes. Each time that somebody answers it, it is nearer.
export const lead = S => { const F = S.flags, near = [3, 4, 5, 6].reduce((n, c) => n + (F['line' + c] && F['gap' + c] ? 3 : 0), 0) + (F.line7 && F.gap7 ? 2 : 0); return Math.max(3, (F.echo ? 9 : 15) + (F.dock === 'neither' ? 2.5 : 0) - near + (F.crystal === 'broken' ? 5 : 0) - (F.petition === 'went' ? 5 : 0) + (F.lead || 0)); };

// ── Talks ──
// What has been said, to be read again on the pause: a page for each talk, { c: chapter, m: minute, p: the region, d: 1 with the lights off, l: [[who, gesture, words, 1 from another ship + 2 the player's own answer]] }. Without anybody it is a silence: ['', 'gap', 'cut' or 'thud']. The comments of the way are not in it.
const page = g => { const S = g.tale, q = { c: S.chapter, m: Math.floor(S.min), p: STAGES[g.route[g.here]].id, ...g.talk?.dim && { d: 1 }, l: [] }; (S.log ||= []).push(q); return q; }, jot = (g, ...line) => { const T = g.talk; if (!T.chat) (T.page ||= page(g)).l.push(line); }, hushed = (T, kind) => T.page?.l.push(['', kind, '']);
// `then`: what comes after it. A talk with `stop` holds the run (`g.state` is 'talk') and goes on with a button; the others go by while flying.
export function say(g, scene, then) { g.talks.push({ scene, then }); }
// Whoever slept a hundred years and likes the player best: they are the ones who can say how it was.
const SLEPT = ['kryx', 'pilot', 'kryllian', 'bloomstrider', 'valerius', 'joric', 'celestiari', 'amaranth', 'kurogane', 'kaelen', 'ethereal', 'volkov', 'rift-spinner']; export const friend = S => SLEPT.filter(w => S.has(w)).sort((a, b) => (S.ties[b] || 0) - (S.ties[a] || 0))[0] || 'captain';
export const hang = g => { if (g.talk && !g.talk.stop) end(g, true); };
// A line in the language of the game, with the names in their place. What is kept (`S.log`, `S.heard`) is the line as it was written, so that it can be read in any language and the Devourer says the very same words.
// `me` and `box` choose between the forms of a sentence: whether the player is Kai or Juno, and who signed as captain.
export const words = (S, t) => tr(t, { K: S.names.hero, J: S.names.heroine, ME: S.names[S.me], BEST: tr(S.best || ''), showers: S.fuel ?? 0, OTHER: S.names[other(S.me)], me: S.me, box: S.flags.box, min: lead(S), times: S.deaths + 1 });
// A talk that has begun is not heard again by whoever is killed: `S.begun` is the ones of this life, with what was answered in each, and `S.over` those of the lives before.
// The next time it goes by at once, with all that it changes, up to a question that nobody had answered yet. What is said on waking up again (`again`) is always said.
const opening = list => { for (const l of list) { const q = Array.isArray(l) ? l : l.lines && opening(l.lines); if (q) return q; } return null; };
export const tag = scene => { const l = !scene.chat && !scene.again && opening(scene.lines); return l ? `${l[0]}:${l[2].slice(0, 60)}:${scene.lines.length}` : ''; };
function heardBefore(g, T, answers) {
  const S = g.tale, own = [...answers]; while (T.left.length) {
    const l = T.left.shift(); if (Array.isArray(l)) { const [w, mood, raw] = l, who = w === 'me' ? S.me : w === 'other' ? other(S.me) : w === 'friend' ? friend(S) : w; jot(g, who, mood, raw, +(who !== 'note' && !S.has(who))); if (mood) S.heard.push([who, mood, raw]); continue; }
    if (l.when && !l.when(S)) continue; l.act?.(S); if (l.lines) T.left.unshift(...l.lines); if (l.gap) hushed(T, 'gap'); if (l.off) hushed(T, 'cut'); if (l.thud) hushed(T, 'thud'); if (!l.ask && !l.ring) continue;
    if (!own.length) { T.left.unshift(l.ask ? { ask: l.ask } : { ring: l.ring, mine: l.mine }); return false; } const a = own.shift(); if (l.ring) { S.flags[l.ring] = !!a; continue; }
    const o = l.ask(S)[a]; if (!o) continue; jot(g, S.me, o.say ? o.mood : 'neutral', o.say || '…', 2); o.act?.(S); T.left.unshift(...(o.lines || []));
  } while (S.heard.length > 60) S.heard.shift(); return true;
}
function begin(g) {
  const { scene, then } = g.talks.shift(), S = g.tale, id = tag(scene), was = id && S.over?.[id], T = g.talk = { stop: !!scene.stop, dim: !!scene.dim, chat: !!scene.chat, left: [...scene.lines], then, line: null, ask: null, ring: null, t: 0, life: 0 };
  if (id) { T.said = (S.begun ||= {})[id] = was ? [...was] : []; if (was && heardBefore(g, T, was)) { g.talk = null; g.fold = true; g.breath = .05; then?.(); S.wait = Math.min(S.wait, .3); return; } }
  if (T.stop) g.state = 'talk'; emit(g, 'visor', { stop: T.stop, chat: T.chat }); next(g);
}
function end(g, cut) {
  const T = g.talk; g.talk = null; g.breath = PACE.lull; if (!T.chat) g.fold = true; if (T.stop) { g.state = 'play'; g.player.inv = Math.max(g.player.inv, .9); } if (!cut) T.then?.();
  if (T.stop && g.talks[0]?.scene.stop) begin(g); else { if (T.stop && T.far) emit(g, 'unlink'); emit(g, 'visoroff'); }
}
const pause = (T, secs) => { T.line = null; T.more = null; T.t = 0; T.life = secs; };
// One box of the visor. A long line goes in several, and in the log it is one.
const box = (g, T, l, text) => { T.line = { ...l, text }; T.off = false; T.t = 0; T.life = PACE.base + text.length * PACE.letter; T.n = (T.n || 0) + 1; emit(g, 'line', { who: l.who }); };
export function next(g) {
  const T = g.talk, S = g.tale; if (!T) return; T.ask = null; if (T.more?.length) { box(g, T, T.line, T.more.shift()); return; }
  while (T.left.length) {
    const l = T.left.shift();
    if (Array.isArray(l)) {
      const [w, mood, raw, mine] = l, who = w === 'me' ? S.me : w === 'other' ? other(S.me) : w === 'friend' ? friend(S) : w, [text, ...more] = boxes(words(S, raw)); if (who === 'note' && T.chat) continue; const holo = who !== 'note' && !S.has(who); T.more = more; box(g, T, { who, mood, holo }, text); jot(g, who, mood, raw, +holo + (mine ? 2 : 0));
      if (mood) { S.heard.push([who, mood, raw]); if (S.heard.length > 60) S.heard.shift(); } if (holo && !T.far?.includes(who)) { (T.far ||= []).push(who); emit(g, 'link', { who }); } return;
    }
    if (l.when && !l.when(S)) continue; l.act?.(S); if (l.lines) T.left.unshift(...l.lines);
    if (l.ask) { T.ask = l.ask(S).map(o => ({ ...o, raw: o.say, say: o.say && words(S, o.say) })); return; }
    if (l.gap) { pause(T, PACE.gap); hushed(T, 'gap'); return; } if (l.off) { T.off = true; T.far = null; emit(g, 'cut'); pause(T, 1.1); hushed(T, 'cut'); return; } if (l.thud) { emit(g, 'thud'); pause(T, .8); hushed(T, 'thud'); return; }
    if (l.ring) { T.ring = { id: l.ring, t: 0, next: 0, mine: !!l.mine }; return; }
  }
  end(g);
}
// A whole scene at once, for the screens that play it out of the game: [who, gesture, words, from another ship], and ['', 'gap', 'cut' or 'thud'] for what is not said. Nothing can be answered in it.
export function reel(S, scene) {
  const out = [], left = [...scene.lines]; while (left.length) {
    const l = left.shift(); if (Array.isArray(l)) { const [w, mood, raw] = l, who = w === 'me' ? S.me : w === 'other' ? other(S.me) : w === 'friend' ? friend(S) : w; for (const text of boxes(words(S, raw))) out.push([who, mood, text, who !== 'note' && !S.has(who)]); continue; }
    if (l.when && !l.when(S)) continue; l.act?.(S); if (l.lines) left.unshift(...l.lines); if (l.gap) out.push(['', 'gap', '']); if (l.off) out.push(['', 'cut', '']); if (l.thud) out.push(['', 'thud', '']);
  } return out;
}
// The run may be waiting for it, so whoever draws it calls this too.
export function stepTalk(g, dt) {
  const T = g.talk; if (!T || T.ask) return; if (T.ring) { if (sound(g, T.ring, dt)) { T.said?.push(0); g.tale.flags[T.ring.id] = false; T.ring = null; next(g); } return; }
  T.t += dt; if (T.t > T.life && (!T.line || !T.stop)) next(g);
}
// A call: it rings for twenty seconds, and stops. True when nobody has answered. One that the player may make (`mine`) does not ring: it waits as long, and that is all.
function sound(g, r, dt) { r.t += dt; if (r.t >= RING.life) return true; if (!r.mine && r.t >= r.next) { r.next += RING.every; emit(g, 'ring'); } return false; }
export function ring(g, who, then) { const was = g.tale.over?.['ring:' + who]; if (was) { (g.tale.begun ||= {})['ring:' + who] = was; then(!!was[0]); return; } g.ring = { who, t: 0, next: 0, then }; }
const pickUp = (g, yes) => { const r = g.ring; g.ring = null; (g.tale.begun ||= {})['ring:' + r.who] = [+yes]; if (yes) emit(g, 'pickup'); else page(g).l.push([r.who, '', '', 1]); r.then(yes); };
// The button of the visor: it answers, chooses or goes on. True when there was something to do.
export function press(g, i = 0) {
  const T = g.talk; if (g.ring) { pickUp(g, true); return true; } if (!T) return false;
  if (T.ring) { emit(g, 'pickup'); T.said?.push(1); g.tale.flags[T.ring.id] = true; T.ring = null; next(g); return true; }
  if (T.ask) { const o = T.ask[i]; if (!o) return false; T.said?.push(i); if (!o.say) jot(g, g.tale.me, 'neutral', '…', 2); o.act?.(g.tale); T.left.unshift(...(o.say ? [[g.tale.me, o.mood, o.raw, true]] : []), ...(o.lines || [])); next(g); return true; }
  if (T.line) { next(g); return true; } return false;
}

// ── The run ──
export const at = (g, x, y) => ({ x: (g.here * REGION_W + x) * TILE, y: y * TILE }), away = (g, o) => Math.hypot(o.x - g.player.x, o.y - g.player.y);
// A door to a chapter that is not in the game yet is where it ends for now.
const inFront = g => { const W = g.world.lane; return Math.min(g.lane.x + g.view.w * .5, W.heart ? W.x0 + W.heart.at - W.heart.wide / 2 - 62 : 1e9); };
export const doorway = (g, to, y, more = {}) => g.portals.push({ to, ...more.chap > last() ? { end: STAGES[to].id } : {}, x: g.lane ? inFront(g) : (g.here * REGION_W + (home(g).room ? ROOM.x1 - 7 : END - 9)) * TILE, y: (MID + y) * TILE, leg: g.here, t: 0, ...more });
// A step of the region is done: the third one opens the hall of its boss.
export function stepDone(g, x, y, n = g.beacons[g.here] + 1) { const whole = n > g.beacons[g.here] + 1; mint(g, whole ? TOKENS.mission : TOKENS.step, x, y); bank(g, whole ? CORES.mission : CORES.step, x, y); g.beacons[g.here] = Math.min(3, n); g.credits += 5; g.tale.earned = (g.tale.earned || 0) + 5; emit(g, 'beacon', { x, y, count: n, mission: 'story' }); }
// A region has just been reached, by a portal of the story (`o`: which chapter it opens, and by which of its two ways), or the run starts there.
export function land(g, leg, o) {
  const S = g.tale; Object.assign(g, { talks: [], talk: null, ring: null, breath: .4, hold: true, hush: 1, still: false, sheathed: false, aim: null, goal: '', count: null, places: {}, slain: true, chat: null, peace: false }); g.round[leg] = 1; g.missions[leg] = null; S.paid = 0; S.path.length = Math.min(S.path.length, leg + (o ? 0 : 1)); if (o) S.path.push(STAGES[o.to].id + (o.theme ? ':' + o.theme : ''));
  if (o) { S.begun = {}; S.over = {}; }
  if (o?.door) { S.flags.door = o.door; S.flags.stays = o.door === 'silent' ? S.me : other(S.me); S.flags.mine = o.door === 'silent'; } if (o?.chap) { S.chapter = o.chap; S.zone = o.zone || ''; if (!o.zone) S.ways[o.chap] = o.way || 'A'; if (o.chap === 2) S.route = STAGES[o.to].id; else { if (o.zone === 'L') S.detour = { at: S.at, lit: g.beacons[leg - 1] }; S.at = o.back ? S.detour.at : ''; S.part = 0; S.opening = !o.zone && !o.back; } } if (home(g, leg).lane) enterLane(g); firstLook(g);
  if (leg === 1) { one.inside(g, S); return; } S.said = false; chapter(S).enter(g, S); if (o?.back) { g.beacons[leg] = S.detour.lit; S.flags.throat = true; S.flags.lead = (S.flags.lead || 0) + AHEAD; g.doom += AHEAD * 60; keep(g); } if (!home(g, leg).lane && !g.peace) setPosts(g);
}
// A call lasts what it lasts, and it is seen.
const calling = g => { const r = g.ring || g.talk?.ring; if (r) g.count = { label: tr('The call ends'), left: Math.max(0, RING.life - r.t), runs: true }; };
export function stepTale(g, dt) {
  if (g.state !== 'play') return; const S = g.tale;
  if (g.ring && sound(g, g.ring, dt)) pickUp(g, false);
  if (g.talk) { if (g.talk.chat && boss(g)) end(g, true); else stepTalk(g, dt); } else if (g.talks.length && !g.ring && (g.breath -= dt) <= 0) begin(g);
  if (g.state !== 'play') return; S.min = Math.min(S.cap, S.min + dt * (S.pace || 1 / 11)); S.wait = Math.max(0, S.wait - dt); g.noise = 1; g.count = null; chapter(S).step(g, S, dt); calling(g); stepPosts(g); turnLeaf(g, dt);
  // While somebody speaks, fewer come.
  g.hush = g.still ? 0 : g.talk && !g.talk.chat || g.ring ? .4 : g.noise; if (g.state === 'play') stepChatter(g, dt);
}
