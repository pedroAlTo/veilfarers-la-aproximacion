// What is remembered between games: totals of all of them, which ships they open, the cores and what was bought with them.
import { HIDDEN, SHIPS, STAGES, PERKS, MISSIONS, PRIZES, BEFORE, HEIRS, WEAPONS, MODULES, FUSIONS, AMPS, ENDINGS, PLACES, DUELS, perkCost } from '../data/index.js';
import { levelOf } from './fusions.js';
import { TOTALS, BESTS } from './deeds.js';
import { BENCH_KEYS, createBench } from './bench.js';
import { TRACKS } from '../story/credits.js';
// Who can be woken along the story: not all of them can in one run, and whoever has been counts from then on.
export const WOKEN = ['synthetic', 'kryx', 'kryllian', 'pilot', 'rift-spinner', 'bloomstrider', 'valerius', 'joric', 'celestiari', 'lisa-park', 'amaranth', 'kurogane', 'ethereal', 'kaelen', 'solari', 'volkov', 'nyx', 'celestia', 'captain'];
const themesOf = list => list.flatMap(s => [PLACES[s.id], DUELS[[s.boss].flat()[0]]]);
export function createLog(read, write) {
  const log = { kills: 0, secrets: 0, wins: 0, runs: 0, devourer: 0, rooms: 0, drifts: 0, deepest: 0, reach: 0, missions: 0, kinds: 0, bosses: 0, diamonds: 0, code: 0, cores: 0, healed: 0 }; for (const id of [...TOTALS, ...Object.keys(BESTS)]) log[id] = 0; for (const id in PRIZES) log['beat_' + PRIZES[id]] = 0; for (const id in ENDINGS) log['end_' + ENDINGS[id]] = 0; STAGES.forEach((s, i) => { log['boss' + i] = log['hard' + i] = log['extreme' + i] = 0; }); for (const id of Object.keys(MISSIONS)) log['done_' + id] = 0; for (const [id, s] of Object.entries(SHIPS)) if (s.found != null) log['ship_' + id] = 0; for (const id of Object.keys(HIDDEN)) log['ship_' + id] = 0; for (const id of Object.keys(PERKS)) log['perk_' + id] = 0;
  // The best level reached with each upgrade of the runs: what was never carried stays hidden in the collection.
  for (const id of Object.keys(WEAPONS)) log['weapon_' + id] = log['evolution_' + id] = 0; for (const id of Object.keys(MODULES)) log['module_' + id] = 0; for (const id of Object.keys(FUSIONS)) log['fusion_' + id] = 0; for (const id of Object.keys(AMPS)) log[id] = 0; for (const k of BENCH_KEYS) log[k] = 0; for (const w of WOKEN) log['woke_' + w] = 0; for (const t of TRACKS) log['song_' + t.id] = 0;
  try { const old = JSON.parse(read() || '{}'); for (const [k, v] of Object.entries(old)) if (k in log) log[k] = Math.max(0, Number(v) || 0); for (const [now, was] of Object.entries(HEIRS)) if (!('beat_' + now in old)) log['beat_' + now] = Math.max(log['beat_' + now], Number(old['beat_' + was]) || 0); if (!('healed' in old)) for (const [id, [stat, n]] of Object.entries(BEFORE)) if (old[stat] >= n) log[SHIPS[id].unlock.stat] = SHIPS[id].unlock.need; for (const [id, n] of Object.entries(HIDDEN)) if (!('ship_' + id in old) && old.secrets >= n) log['ship_' + id] = 1; } catch { /* a broken record starts again */ }
  if (log.runs && !TRACKS.some(t => log['song_' + t.id])) for (const id of themesOf(STAGES.filter((_, i) => log['boss' + i]))) if (log['song_' + id] === 0) log['song_' + id] = 1; // from before the themes were noted: those of the regions beaten
  if (!log.reach) log.reach = log.deepest; // records from before the arsenal had tiers
  for (const [id, p] of Object.entries(PERKS)) log['perk_' + id] = Math.min(p.max, Math.floor(log['perk_' + id])); log.cores = Math.floor(log.cores);
  const open = id => { const u = SHIPS[id].unlock; return !u || log[u.stat] >= u.need; }, keep = () => { if (!apart) write(JSON.stringify(log)); }, level = id => log['perk_' + id], cost = id => level(id) < PERKS[id].max ? perkCost(id, level(id)) : 0;
  let trial = false, apart = null; // While the author tries something out, nothing of it is written down.
  return {
    get trial() { return trial; }, set trial(v) { trial = !!v; },
    // A test of the story can earn, buy and finish like the story itself. When it ends, everything is as it was.
    get apart() { return !!apart; }, set apart(v) { if (v) apart ||= { ...log }; else if (apart) { Object.assign(log, apart); apart = null; } },
    totals: log, bench: createBench(log, keep), open, progress: id => { const u = SHIPS[id].unlock; return u ? [Math.min(u.need, log[u.stat]), u.need] : [1, 1]; },
    // Adds to a total and returns the ships that this has just opened.
    add(stat, n = 1) { if (trial) return []; const before = Object.keys(SHIPS).filter(open); log[stat] += n; const now = Object.keys(SHIPS).filter(id => open(id) && !before.includes(id)); keep(); return now; },
    // The cores of the story, that count for the workshop although nothing else of it is written down.
    bank(n) { log.cores += n; keep(); },
    // Nor are its endings and those aboard forgotten. The first one returns the ship that comes with it, the first time.
    finish(which) { const before = Object.keys(SHIPS).filter(open); log['end_' + which]++; keep(); return Object.keys(SHIPS).filter(id => open(id) && !before.includes(id)); }, woke(list) { let n = 0; for (const w of list) if (log['woke_' + w] === 0) { log['woke_' + w] = 1; n++; } if (n) keep(); }, get everybody() { return WOKEN.every(w => log['woke_' + w]); },
    // A theme that has just been heard for the first time. From then on it can be listened to again whenever one wants. `place`: where (rules/songs.js).
    heard(id, place = 1) { if (log['song_' + id] !== 0) return false; log['song_' + id] = place; keep(); return true; },
    // Notes the special things done in a run since the last time, and returns the ships that they open.
    deeds(g) { if (trial) return []; const d = g.deeds || {}, more = []; for (const k of TOTALS) if (d[k]) { more.push([k, d[k]]); d[k] = 0; } for (const [k, f] of Object.entries(BESTS)) if (f(g) > log[k]) more.push([k, f(g) - log[k]]); if (!more.length) return []; const before = Object.keys(SHIPS).filter(open); for (const [k, n] of more) log[k] += n; keep(); return Object.keys(SHIPS).filter(id => open(id) && !before.includes(id)); },
    // Notes what the ship of a run carries, and returns what had never been carried before.
    meet(g) { if (trial) return []; const first = []; let changed = false; const note = (kind, id, n) => { const k = `${kind}_${id}`; if (n > log[k]) { if (!log[k]) first.push([kind, id]); log[k] = n; changed = true; } }; for (const [id, n] of Object.entries(g.weapons)) note('weapon', id, n); for (const id of Object.keys(g.evolved)) note('evolution', id, levelOf(g, 'evo_' + id)); for (const [id, n] of Object.entries(g.modules)) note('module', id, n); for (const [id, n] of Object.entries(g.fused)) note('fusion', id, n); for (const [id, n] of Object.entries(g.amps)) note('amp', id.slice(4), n); if (changed) keep(); return first; },
    // How far a region has been beaten: 0 never, 1 on Normal, 2 on Hard, 3 on Extreme. Where a run can start: in the first one, and in those beaten; each difficulty asks for the one before.
    beaten(i) { return log['extreme' + i] ? 3 : log['hard' + i] ? 2 : log['boss' + i] ? 1 : 0; }, starts(i, dare) { return !dare && !i || this.beaten(i) >= Math.max(1, dare); },
    level, cost, get perks() { return Object.fromEntries(Object.keys(PERKS).map(id => [id, level(id)])); }, get found() { return Object.keys(SHIPS).filter(id => (SHIPS[id].found != null || HIDDEN[id]) && open(id)); },
    buy(id) { const c = cost(id); if (!c || log.cores < c) return false; log.cores -= c; log['perk_' + id]++; keep(); return true; },
    // Everything spent so far, and a way to have it back.
    get spent() { let n = 0; for (const id of Object.keys(PERKS)) for (let i = 0; i < level(id); i++) n += perkCost(id, i); return n; },
    refund() { log.cores += this.spent; for (const id of Object.keys(PERKS)) log['perk_' + id] = 0; keep(); },
    // For testing, while the game is being balanced: everything achieved, found and bought goes back to nothing. It will be taken out later.
    wipe() { for (const k of Object.keys(log)) log[k] = 0; keep(); },
  };
}
