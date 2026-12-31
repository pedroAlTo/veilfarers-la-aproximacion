// Goes through the story from the third chapter on without flying it: the ship is put where each step asks, and the bosses fall at once. It is for the words, the steps and what is decided; how it is flown is for tale-bot.js.
import { step, boss, fell } from '../src/rules/game.js';
import { press, stepTalk } from '../src/rules/tale.js';
import { morrow } from '../src/rules/tale-four.js';
import { arena, LANE_X, TILE } from '../src/rules/world.js';
import { finish } from '../src/rules/lane.js';
import { hurtHeart } from '../src/rules/lane-heart.js';
import { LANE } from '../src/data/index.js';
// `say`: which answer it gives, or a function (options, S) => which one. `break_`: whether it shoots at what may be broken. `call`: whether it picks up. `give`: whether it hands over what it is asked for; if not, it goes past, or holds the button down. `until`: when it stops.
export function walk(g, { say = 0, break_ = false, call = true, give = true, door = 0, until = () => false, secs = 900 } = {}) {
  const log = { lines: [], asks: [], steps: [], doors: [] }; let S = g.tale, last = '', was = null; const hear = () => { const l = g.talk?.line; if (l && l !== was) { was = l; log.lines.push({ ...l, step: S.at, chapter: S.chapter, chat: g.talk.chat }); } };
  for (let i = 0; i < secs * 60 && g.state !== 'told' && g.state !== 'win' && !until(g); i++) {
    if (g.state === 'dawn') { g = morrow(g); S = g.tale; }
    if (g.state === 'over') throw new Error('killed at ' + S.at); if (g.state === 'shop') { g.state = 'play'; g.pending = []; g.offers = null; }
    if (g.state === 'talk') { stepTalk(g, 1 / 60); hear(); if (i % 2 === 0 && g.talk) { const T = g.talk; if (T.ask) { log.asks.push(T.ask.map(o => o.say || '…')); press(g, Math.min(typeof say === 'function' ? say(T.ask, S) : say, T.ask.length - 1)); } else if (!T.ring || call) press(g); hear(); } continue; }
    const p = g.player, b = boss(g), here = S.chapter + ':' + S.at; if (here !== last) { log.steps.push(last = here); } p.inv = 9; p.hull = 1e4; for (const f of g.foes) if (!f.boss && f.role !== 'heart') f.gone = true; g.pending = [];
    if (g.portals.length) log.doors = g.portals.map(o => ({ to: o.to, chap: o.chap, way: o.way, end: o.end }));
    if (g.lane && !g.lane.done) { g.lane.lives = 5; g.lane.down = 0; if (!g.lane.boss) { const by = Math.min(S.at === 'pass' ? 6 : 60, Math.max(0, (LANE_X + LANE.stop) * TILE - g.lane.x)); if (!g.talk && !g.talks.length && !b && !g.lane.pause && S.at !== 'thorns') { g.lane.x += by; p.x += by; } } }
    if (g.lane?.boss && !g.lane.done) { finish(g, g.lane.boss); } else if (S.at === 'dropped' && g.places.light) { const o = break_ ? g.portals[0] : g.places.light; if (o) { p.x = o.x; p.y = o.y; } } else if (b) fell(g, b); else if (g.portals.length && !g.talk && !g.talks.length) { const o = g.portals[Math.min(door, g.portals.length - 1)]; p.x = o.x; p.y = o.y; }
    else if (/hall|boss|bridge|defend/.test(S.at)) { const a = arena(g.here); p.x = a.x0 + 300; p.y = (a.y0 + a.y1) / 2; }
    else if (S.at === 'light' && !break_ && S.part === 0) { p.x = g.places.cousin.x; p.y = g.places.cousin.y; } else if (S.at === 'plug' && !break_) p.x = g.places.cousin.x - 900;
    else if (S.at === 'deposit' && !give && S.part === 1 && g.places.deposit.met) p.x = g.places.deposit.x + 900;
    else { const L = g.places?.[S.at]; if (L && S.part === 1 && L.need !== undefined) { if (break_) { L.sore = .3; L.hurt += .1; p.x = L.x - 100; } else p.x = L.x + (L.met ? 900 : 0); } else if (L && S.part === 1 && L.met && !break_) p.x = L.x + 900; else if (g.aim) { p.x = g.aim.x; p.y = g.aim.y; } if (L && S.part === 1 && break_ && L.on) { L.sore = .3; L.hurt += .05; } }
    // The seventh: those who are let go or their owner, the thorns, and the heart.
    if (S.at === 'pods' && !S.part && g.places.flock && !g.talk && !g.talks.length) { p.x = break_ ? g.lane.x + g.view.w * .6 : g.places.flock.x; p.y = break_ ? g.places.corvane.y : g.places.flock.y; }
    if (S.at === 'pass' && g.places.briar) g.places.briar.sore = .3;
    if (S.at === 'heart' && S.part === 1 && g.portals.length && !S.flags.heart) { const h = g.lane.heart; if (break_) { p.x = g.portals[0].x - 300; h.hp = Math.min(h.hp, 1); if (!h.gone && !h.dying) hurtHeart(g, h, 9e9); } else { p.x = g.portals[0].x; p.y = g.portals[0].y; } }
    if (S.at === 'swirl' && !S.flags.swirl) S.flags.swirl = true;
    if (g.ring && call) press(g); step(g, S.at === 'button' && !give && S.part === 0 ? (p.x += 400, { hold: true }) : {}); hear();
  }
  log.g = g; return log;
}
