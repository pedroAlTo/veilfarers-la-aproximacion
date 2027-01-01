// Chapter Eight, 14:26. One region, the last one, and behind it two doors without a sign. Which ending it is depends on the door and on how the two of them get on: the endings are in tale-ends.js.
import { STAGE } from '../data/index.js';
import { EIGHT as T } from '../story/chapter-eight.js';
import { other } from '../story/cast.js';
import { emit, boss } from './game.js';
import { doorway, away, say } from './tale.js';
import { idle } from './tale-save.js';
import { way, hall, fight, backs, onward } from './tale-way.js';
import { count, stepHelp, rest } from './tale-help.js';
import { home, order, box } from './tale-ends.js';
import { tr } from '../lang/index.js';
const close = S => (S.ties[other(S.me)] || 0) >= 0, quieter = () => tr('Look for somewhere quieter');
const maw = () => [
  { id: 'minute', wait: 1, calm: true, mute: true, say: () => T.minute },
  { id: 'dated', wait: 5, at: [62, 122], room: [96, 62], look: 'babble', calm: true, goal: () => tr('Follow the voices'), say: () => T.dated, step: 1 },
  { id: 'callback', wait: 5, calm: true, mute: true, say: () => T.callback },
  { id: 'together', when: close, wait: 6, at: [66, 40], look: 'lull', calm: true, goal: quieter, say: () => T.together, step: 2 },
  { id: 'apart', when: S => !close(S), wait: 6, at: [66, 40], look: 'lull', calm: true, goal: quieter, say: () => T.apart, step: 2 },
  { id: 'nextdoor', wait: 5, calm: true, mute: true, say: () => T.nextdoor },
  { id: 'roll', wait: 6, at: [124, 60], room: [96, 62], look: 'babble', calm: true, goal: () => tr('Follow the voices'), say: S => { count(S); return [T.roll, T.airlock]; }, step: 3 },
  { id: 'bridge', calm: true, mute: true, run: hall(() => T.record) },
  { id: 'boss', run: fight, then: rest },
  // It does not burst: it stops.
  { id: 'still', calm: true, mute: true, wait: 2.6, say: () => [T.still, T.color] },
  { id: 'waiting', calm: true, mute: true, wait: 3, say: S => { S.flags.followed = S.flags.lamp === 'left' || S.flags.beam === 'on'; return [T.waiting, T.last]; } },
  { id: 'doors', calm: true, mute: true, run: Object.assign(choose, { goal: onward }) },
];
// One of them sounds, and the other one does not. Neither has a sign.
export const CHOOSE = { apart: 7, every: 7.4 };
const zoneOf = (S, sound) => close(S) ? sound ? 'H' : 'O' : 'X';
function choose(g, S, dt) {
  g.goal = tr('Choose a portal'); if (!g.portals.length) { for (const [door, y] of [['sound', -CHOOSE.apart], ['silent', CHOOSE.apart]]) doorway(g, STAGE.hour, y, { chap: 8, zone: zoneOf(S, door === 'sound'), door, bare: true }); emit(g, 'open'); }
  if ((S.murmur = (S.murmur || 0) - dt) <= 0) { S.murmur = CHOOSE.every; const o = g.portals.find(q => q.door === 'sound'), k = Math.max(.12, Math.min(1, 1.15 - away(g, o) / 760)); emit(g, 'crowd', { k }); } return false;
}
// The network, heard now and then along the way: a few words of somebody, to somebody.
const WAY = ['minute', 'dated', 'callback', 'together', 'apart', 'nextdoor', 'roll'], CHAT = { first: 12, every: 23 };
function heard(g, S, dt) {
  if (!WAY.includes(S.at)) return; S.voices = (S.voices ?? CHAT.first) - dt; if (S.voices > 0 || !idle(g) || S.said || boss(g)) return; S.voices = CHAT.every; const n = S.turn = (S.turn || 0) % 6 + 1; emit(g, 'crowd', { k: .45 }); say(g, T['murmur' + n]);
}
const back = S => [...backs(T, S), T.backkai, T.backany];
export const eight = {
  A: way(maw, { boss: 'heart', min: 14 * 60 + 26, back, enter(g, S) { S.cap = S.min; g.help = null; g.spare = 0; }, step(g, S, dt) {
    const b = boss(g); if (b) b.hushes = true; if (S.at === 'boss') stepHelp(g, S, dt); heard(g, S, dt);
    // The call that has been made goes on ringing, very low, under everything else.
    if (S.flags.callback === true && S.at !== 'callback' && !['still', 'waiting'].includes(S.at) && (S.tone = (S.tone ?? 0) - dt) <= 0) { S.tone = 6; emit(g, 'dial'); }
  } }),
  H: home.H, D: home.D, O: order.O, X: box.X, Y: box.Y,
};
