// Banners, messages from the pilot and what each thing that happens says.
import { STAGES, MISSIONS, EVENTS, FOES, SHIPS, WEAPONS, MODULES, FUSIONS, ITEMS } from '../data/index.js';
import { BEACONS } from '../rules/game.js';
import { $, CAT } from './common.js';
const PHASE = { kryx: ['It marks lines with its bow', 'It fires rings. Find the gap.'], kraken: ['It drags you harder', 'It calls down lightning'], goliath: ['It opens its hangar', 'Its shield stops shots from the front. Get around it.'], titan: ['Core exposed: it takes more damage', 'It attacks with its tentacles'], sentinel: ['Core open: it pulls you in and takes more damage', 'Its shots freeze in time'] };
const SAY = { repair: '+30 hull', pulse: 'You pull in all the experience nearby', overdrive: 'Double fire rate for 9 seconds' };
export function createNotices(ui) {
  let left = 0, logLeft = 0, toastLeft = 0; const news = [];
  const banner = (title, text = '', look = '', secs = 2.8) => { const b = $('banner'); b.className = look; b.innerHTML = `<strong>${title}</strong>${text ? `<span>${text}</span>` : ''}`; left = secs; };
  const count = (stat, n) => { for (const id of ui.log.add(stat, n)) { ui.won.push(id); news.push(id); } }, mission = r => MISSIONS[ui.g.missions[r]];
  const ON = {
    stage: e => banner(STAGES[e.index].name, `Mission 1: ${mission(e.index).text}<br><small>${STAGES[e.index].text}</small>`, '', 4.2),
    event: e => { const v = EVENTS[e.id]; banner(v.name, v.text, v.good ? 'good' : 'danger', 2.2); },
    late: e => banner(e.left ? 'Something is looking for you' : 'The Reaper', e.left ? 'You have been here too long. Finish the mission.' : 'It cannot be killed. Run for the gate.', 'danger'),
    mission: e => banner(`Mission 2: ${MISSIONS[e.id].name}`, MISSIONS[e.id].text, 'good', 3.6), missiondone: e => { if (!ui.log.totals['done_' + e.id]) count('kinds', 1); count('done_' + e.id, 1); count('missions', 1); },
    dropped: () => banner('Pod lost', 'Go back for it.', 'danger', 1.6), capsule: e => banner(`Pod ${e.count} aboard`, 'Take it to the shuttle.', 'good', 1.6), relay: () => banner('Transmitting', 'Stay inside the circle.', 'good', 1.6), lost: () => banner('Freighter lost', 'Another one leaves from the last leg.', 'danger'),
    mast: () => banner('Repeater running', 'Do not let them destroy it.', 'good', 1.6), fallen: () => banner('Repeater down', 'It restarts in a few seconds.', 'danger', 2), probe: () => banner('Probe active', 'Destroy enemies inside the circle.', 'good', 1.8), loaded: e => banner('Charge aboard', `It blows in ${Math.ceil(e.life)} seconds. Take it to the shuttle.`, 'danger', 2.2), burnt: () => banner('The charge blew up', 'There is another where you found it.', 'danger', 2.2), courier: () => banner('Courier in sight', 'It runs. Cut it off.', 'good', 1.4), rift: () => banner('Rift open', 'It takes damage now.', 'good', 1.2),
    signal: () => banner('Distress signal', 'A lost ship is nearby, behind a wall that breaks.', 'good', 3.4), found: e => { count('ship_' + e.ship, 1); const i = news.indexOf(e.ship); if (i >= 0) news.splice(i, 1); banner(SHIPS[e.ship].name, 'Ship recovered. It waits in the hangar.', 'good', 4); }, cores: e => count('cores', e.n), revive: () => banner('Second Life', 'You return with half the hull.', 'good', 2.4),
    gate: e => { count('boss' + e.region, 1); count('bosses', 1); banner('Gate open', 'Move on, or keep exploring.', 'good'); }, win: () => count('wins', 1), boss: e => banner(FOES[e.kind].boss, '', 'danger'), phase: e => banner(`Phase ${e.level}`, PHASE[e.kind]?.[e.level - 2] || '', 'danger'),
    ambush: e => banner(e.name || FOES[e.kind].name, e.name ? `${FOES[e.kind].name}. It carries a chest.` : 'Keeper ambush. It carries a chest.', 'danger'), threat: e => banner(`Threat ${e.level}`, 'Enemies take more and hit harder.', '', 1.6), locked: e => banner('Gate closed', `Mission ${ui.g.round[ui.g.here] + 1} of 2, ${MISSIONS[e.mission].name}: ${e.left} to go`),
    beacon: e => banner(`${MISSIONS[e.mission].done} ${e.count} of ${BEACONS}`, e.count === BEACONS ? 'Mission complete.' : '', 'good'), nova: e => banner(SHIPS[e.ship].power.name, '', 'good', 1.2),
    fusion: e => { if (e.rank === 1) banner(FUSIONS[e.id].name, `Evolution: ${FUSIONS[e.id].of.map(m => MODULES[m].name).join(' + ')}`, 'good', 3); },
    item(e) {
      if (e.secret) count('secrets', 1); if (e.text) { $('logtext').textContent = e.text; $('log').className = 'on'; logLeft = 8; } if (e.kind === 'core') return;
      if (e.kind === 'cache') banner('Cache of cores', 'They stay in the workshop.', 'good'); else if (e.secret) banner('Secret found', `${ui.g.secrets} of ${ui.g.secretTotal}`, 'good'); else if (e.kind === 'module') { if (e.gain?.kind === 'fusion' && !e.gain.from) return; banner(e.gain ? (e.gain.kind === 'evolution' ? WEAPONS[e.gain.id].evolution.name : CAT(e.gain.id).name) : ITEMS.module.name, e.gain ? e.gain.to > e.gain.from ? `Up to level ${e.gain.to}` : 'More power' : '', 'good'); } else if (SAY[e.kind]) banner(ITEMS[e.kind].name, SAY[e.kind], 'good');
    },
  };
  return {
    banner, count, clear() { news.length = 0; $('log').className = ''; }, react(e) { if (e.type !== 'levelup') ui.audio.play(e); ON[e.type]?.(e); },
    toast(s) { $('toast').textContent = s; $('toast').hidden = false; toastLeft = 4; }, always(dt) { if (toastLeft > 0 && (toastLeft -= dt) <= 0) $('toast').hidden = true; },
    frame(dt) { if (news.length && left < .5) { const id = news.shift(); banner('New ship', `${SHIPS[id].name} waits in the hangar.`, 'good', 3.4); ui.audio.play({ type: 'levelup', tier: 3 }); } if (left > 0 && (left -= dt) <= 0) $('banner').className = 'gone'; if (logLeft > 0 && (logLeft -= dt) <= 0) $('log').className = ''; },
  };
}
