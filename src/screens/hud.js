// What is on the glass while playing.
import { STAGES, MISSIONS, EVENTS, SHIPS, FOES, LATE } from '../data/index.js';
import { stats, needFor, boss, BEACONS } from '../rules/game.js';
import { $, time } from './common.js';
export function createHud(ui) {
  let mapWait = 0, lastKit = ''; const put = (id, text) => { const e = $(id); if (e.textContent !== text) e.textContent = text; };
  // One line with what is being done now.
  function goal(g, b) {
    const m = MISSIONS[g.missions[g.here]], n = g.beacons[g.here], near = g.items.find(o => o.near && !o.lit && o.region === g.here), pct = near && Math.min(99, Math.floor(near.charge * 100)), score = `${m.goal} ${Math.min(n, BEACONS)}/${BEACONS}`;
    if (g.bossOf[g.here] === 2) return 'Gate open'; if (b) return ''; if (n >= BEACONS) return 'Go to the gate';
    const now = g.load ? `The charge blows in ${Math.ceil(g.load.life - g.load.t)} s` : near ? `${{ relay: 'Transmitting', mast: 'Repeater', probe: 'Probe' }[near.kind]} ${pct}%` : g.cargo ? `Aboard ${g.cargo}. ${score}` : score; return `Mission ${g.round[g.here] + 1} of 2. ${now}`;
  }
  return {
    reset() { lastKit = ''; },
    frame(dt) {
      const g = ui.g, p = g.player, s = stats(g), b = boss(g), full = i => i < p.charges ? 100 : i === p.charges ? Math.max(0, 1 - p.recharge / s.recharge) * 100 : 0;
      $('xp').firstChild.style.width = g.xp / needFor(g.level) * 100 + '%'; put('level', `Lv ${g.level}`); $('hull').style.width = p.hull / s.hull * 100 + '%'; put('hulltext', `${Math.ceil(p.hull)}/${s.hull}`); $('fear').style.width = g.fear + '%'; put('money', g.credits === 1 ? '1 credit' : `${g.credits} credits`); put('corenum', String(g.cores)); put('clock', time(g.time)); put('threat', String(g.threat)); put('place', STAGES[g.here].name);
      $('shield').innerHTML = !s.charges ? '<em>No shield</em>' : Array.from({ length: s.charges }, (_, i) => `<i><b style="width:${full(i)}%" class="${i < p.charges ? 'full' : ''}"></b></i>`).join('');
      const ev = g.event, late = !b && g.bossOf[g.here] < 2 && g.stay > LATE - 30 && g.time > 5; $('event').hidden = !ev && !late; if (ev || late) { put('eventname', ev ? EVENTS[ev.id].name : g.stay < LATE ? `The Reaper arrives in ${Math.ceil(LATE - g.stay)} s` : 'The Reaper is after you'); $('event').className = ev && EVENTS[ev.id].good ? 'good' : ''; $('eventtime').style.width = (ev ? 1 - ev.t / ev.life : g.stay < LATE ? (LATE - g.stay) / 30 : 1) * 100 + '%'; }
      put('goal', goal(g, b)); $('goal').className = g.load && g.load.life - g.load.t < 8 ? 'hot' : ''; $('bossbar').hidden = !b; if (b) { put('bossname', FOES[b.kind].boss); $('bosshp').style.width = Math.max(0, b.hp / b.maxHp * 100) + '%'; }
      put('novaname', SHIPS[g.ship].power.name); $('nova').className = g.hope >= 100 ? 'ready' : ''; $('nova').firstChild.style.width = (g.special ? (1 - g.special.t / g.special.life) * 100 : g.hope) * .9 + '%';
      const kit = JSON.stringify([g.weapons, g.modules, g.evolved, g.fused]); if (kit !== lastKit) { lastKit = kit; $('kit').innerHTML = [g.fused, g.weapons, g.modules].filter(o => Object.keys(o).length).map(group => `<div>${Object.entries(group).map(([id, n]) => `<span class="${g.evolved[id] || g.fused[id] ? 'evolved' : ''}">${ui.icon(id)}<b>${g.evolved[id] ? '★' : n}</b></span>`).join('')}</div>`).join(''); }
      if ((mapWait -= dt) <= 0) { mapWait = .2; ui.view.map($('minimap'), g, g.here); } const t = ui.input.stick, k = $('stick'); k.hidden = !t; if (t) { k.style.left = t.x + 'px'; k.style.top = t.y + 'px'; k.firstChild.style.transform = `translate(${t.dx}px,${t.dy}px)`; }
    },
  };
}
