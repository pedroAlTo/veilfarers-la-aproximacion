// What each thing that happens does outside the action: its sound, the totals it adds to and the ships it opens.
// There are no signs over the game: the author took them all away («no son necesarios y quitan parte de la magia»), and then asked for a single one, the warning of a boss (alarm.js). What is going on is seen and heard. Only the pilot speaks, when a ship is found, and the diaries.
import { TWIN, UNVEIL, STAGES, FOUND_WORDS, WRECK_WORDS } from '../data/index.js';
import { $ } from './common.js';
import { createAlarm } from './alarm.js';
export function createNotices(ui) {
  let logLeft = 0, toastLeft = 0; const alarm = createAlarm();
  const count = (stat, n) => { for (const id of ui.log.add(stat, n)) { ui.won.push(id); ui.unlock.add(id, 1.7); } }, joins = list => { for (const id of list) { ui.won.push(id); ui.unlock.add(id, 1.7); } };
  const last = new Map(), say = list => { const left = list.filter(t => t !== last.get(list)), t = left[Math.floor(Math.random() * left.length)]; last.set(list, t); return t; };
  const speak = (text, secs = 8) => { $('logtext').textContent = text; $('log').className = 'on'; logLeft = secs; };
  const ON = {
    boss: e => alarm.ring(e.kind), over: () => alarm.clear(),
    stage: e => { if (ui.g.classic) return; const s = STAGES[e.kind], all = ui.log.totals; count('regions', 1); if (s.lane) { count('drifts', 1); return; } if (s.room) { count('rooms', 1); return; } const life = e.depth + 1 - ui.g.from; if (life > all.reach) count('reach', life - all.reach); if (e.depth + 1 > all.deepest) count('deepest', e.depth + 1 - all.deepest); },
    slain: () => count('devourer', 1), missiondone: e => { if (!ui.log.totals['done_' + e.id]) count('kinds', 1); count('done_' + e.id, 1); count('missions', 1); }, cores: e => count('cores', e.n), win: () => { if (!ui.g.classic) count('wins', 1); },
    gate: e => { count('boss' + e.kind, 1); if (ui.g.dare > 0) count('hard' + e.kind, 1); if (ui.g.dare > 1) count('extreme' + e.kind, 1); count('bosses', 1); }, beaten: e => { if (e.hidden) { count('bosses', 1); count('secrets', 1); } const kind = 'beat_' + (TWIN[e.kind] || e.kind); if (kind in ui.log.totals) count(kind, 1); },
    found: e => { if (!e.ship || ui.log.trial) return; ui.log.add('ship_' + e.ship, 1); ui.won.push(e.ship); ui.unlock.add(e.ship, UNVEIL.at + UNVEIL.leave + .4); }, unveil: e => speak(say(e.ship ? FOUND_WORDS : WRECK_WORDS), 5),
    item: e => { if (e.secret) count('secrets', 1); if (e.text) speak(e.text); },
  };
  return {
    deeds: g => joins(ui.log.deeds(g)), count, clear() { alarm.clear(); ui.unlock.clear(); $('log').className = ''; }, react(e) { if (e.type !== 'levelup') ui.audio.play(e); ON[e.type]?.(e); },
    // Small answers to what the player does in the menus or with the controls.
    toast(s, secs = 4) { $('toast').textContent = s; $('toast').hidden = false; toastLeft = secs; }, always(dt, playing) { alarm.frame(dt, playing); if (toastLeft > 0 && (toastLeft -= dt) <= 0) $('toast').hidden = true; },
    frame(dt) { if (logLeft > 0 && (logLeft -= dt) <= 0) $('log').className = ''; },
  };
}
