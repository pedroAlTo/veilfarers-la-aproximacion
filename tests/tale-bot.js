// Plays the story mode from one end to the other, with the pilot of bot.js. It does not try whether it is hard: nothing can sink it, and the bosses lose life by themselves.
// `last`: the chapter it plays up to; the ones after it are for tale-walk.js.
// `help`: whom it helps at the dock ('shuttle', 'repeater' or 'neither'). `lamp`: 'break' or 'pass'. `say`: which answer it gives. `door`: which portal it takes. `call`: whether it picks up.
import { play } from './bot.js';
import { press, stepTalk } from '../src/rules/tale.js';
import { boss } from '../src/rules/game.js';
export function tell(g, { help = 'shuttle', lamp = 'pass', say = 0, door = 0, call = true, until, last = 2, secs = 1500 } = {}) {
  let n = 0, over = false; const T = g.tale, log = { lines: [], asks: [], events: [], chat: [], spoken: 0 }, hear = () => { for (const e of g.events) { if (e.heard) continue; e.heard = true; log.events.push(e.type); const l = g.talk?.line; if (e.type === 'line' && l) { log.lines.push({ ...l, at: T.at, chat: g.talk.chat, time: g.time }); if (boss(g) && !g.hold) log.spoken++; } } if (g.state === 'talk') g.events = []; };
  const to = (o, kind = 'defend') => o && { x: o.x, y: o.y, kind }, gate = () => g.portals.length && !boss(g) ? to(g.portals[door] || g.portals[0], 'gate') : null;
  const r = play({ run: g, limit: g.time + secs, bold: true,
    until: () => { hear(); g.player.hull = Math.max(g.player.hull, 80); return over ||= !!until?.(g) || T.chapter > last; },
    lead: () => {
      if (call && g.ring?.t > 2) press(g);
      if (g.state !== 'talk') { const b = boss(g); if (b && ++n % 60 === 0) b.hp -= b.maxHp * .08; const L = g.places?.lamp; if (lamp === 'break' && T.at === 'lamp' && L?.on && !g.talk && Math.hypot(g.player.x - L.x, g.player.y - L.y) < 280) { L.sore = .3; L.hurt += .02; } return false; }
      stepTalk(g, 1 / 60); hear(); if (++n % 6 === 0 && g.talk) { const T_ = g.talk; if (T_.ask) log.asks.push(T_.ask.map(o => o.say || '…')); if (!T_.ring || call) press(g, T_.ask ? Math.min(say, T_.ask.length - 1) : 0); hear(); } return true;
    },
    want: () => {
      if (T.at === 'calls') {
        if (help === 'repeater') return to(g.items.find(o => o.kind === 'mast')); if (help === 'shuttle') return g.hauler && to(g.hauler, 'escort');
        const c = g.items.find(o => o.kind === 'clearance'); if (!c) { const d = g.world.doors.find(q => q.kind === 'arena'); return { x: d.x - 60, y: d.y, kind: 'defend' }; } const w = g.world.secrets[0].rooms.find(q => !q.open); if (w) { w.open = true; for (const i of [...w.plug, ...w.tiles]) g.world.tiles[i] = 0; g.world.version++; } return to(c);
      }
      if (T.at === 'waking') return to(g.places.sleepers); if (T.at === 'lamp' && lamp === 'pass' && g.places.lamp?.met) return { x: (g.here * 240 + 160) * 16, y: 80 * 16, kind: 'defend' }; return gate();
    } });
  return { ...r, log };
}
