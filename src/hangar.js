// What is remembered between games: totals of all of them, and which ships they open.
import { SHIPS } from './catalog.js';
export function createLog(read, write) {
  const log = { kills: 0, secrets: 0, wins: 0, runs: 0, boss0: 0, boss1: 0, boss2: 0, boss3: 0 }; try { for (const [k, v] of Object.entries(JSON.parse(read() || '{}'))) if (k in log) log[k] = Number(v) || 0; } catch { /* a broken record starts again */ }
  const open = id => { const u = SHIPS[id].unlock; return !u || log[u.stat] >= u.need; };
  return {
    totals: log, open, progress: id => { const u = SHIPS[id].unlock; return u ? [Math.min(u.need, log[u.stat]), u.need] : [1, 1]; },
    // Adds to a total and returns the ships that this has just opened.
    add(stat, n = 1) { const before = Object.keys(SHIPS).filter(open); log[stat] += n; const now = Object.keys(SHIPS).filter(id => open(id) && !before.includes(id)); write(JSON.stringify(log)); return now; },
  };
}
