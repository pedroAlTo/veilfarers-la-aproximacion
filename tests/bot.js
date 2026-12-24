// An automatic pilot that follows the beacons, dodges and picks upgrades. It measures length and difficulty.
import { newGame, step, buy, leaveShop, boss, target, stats, trapState, depth, STEP } from '../src/rules/game.js';
import { mates } from '../src/rules/fusions.js';
import { weakOf } from '../src/rules/weakness.js';
import { FOES, WEAPONS, STAGES } from '../src/data/index.js';
import { flow, downhill, solidAt, TILE, REGION_W, MAP_H } from '../src/rules/world.js';
// A player who thinks about the build: evolutions first, then what completes a pair or what an owned weapon needs, then rarity.
const worth = (g, o) => {
  if (o.kind === 'evolution' || o.kind === 'fusion' && !o.from) return 20; if (o.kind === 'fusion') return 8 + o.tier * 3;
  if (o.kind === 'weapon') return o.tier * 3 + (o.from ? 4 : Object.keys(g.weapons).length < 3 ? 3 : 0) - (o.from === 5 ? 3 : 0);
  if (o.kind === 'amp') return o.tier * 2 + o.to * 1.2 - 1;
  const pair = mates(o.id).some(([, m]) => g.modules[m]) ? 3 : 0; return o.tier * 3 + (Object.keys(g.weapons).some(w => WEAPONS[w].needs === o.id) ? 3 : 0) + pair + (o.from > 2 ? 2 : 0) + (o.id === 'magnet' && !o.from ? 3 : 1);
};
// Shoots its targets from one side, and stays inside the circle of an antenna.
const aimFor = (g, o) => { if (!['sabotage', 'hunt', 'courier', 'rifts'].includes(o.kind)) return o; for (const d of [110, -110, 90, -90, 60, -60]) if (!solidAt(g.world, o.x - d, o.y) && !solidAt(g.world, o.x - d / 2, o.y)) return { ...o, x: o.x - d, face: o }; return o; };
// Which portal: the last one as soon as there is one, or with `deep` never that one. Before it, the nearest.
const wayOf = (g, deep) => { if (!g.portals.length || boss(g)) return null; const o = g.portals.find(q => !q.lane && (deep ? q.to !== 'win' : q.to === 'win')); return o ? { x: o.x, y: o.y, kind: 'gate' } : null; };
const DIRS = [[0, 0], ...Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4), Math.sin(i * Math.PI / 4)])];
export function play({ seed = 7, stage = 0, limit = 1100, skill = 1, until, wise = true, ship = 'vanguard', missions, perks, route, known, deep = false, setup } = {}) {
  const g = newGame({ seed, stage, ship, missions, perks, route, known }); setup?.(g); let dir = [1, 0], most = 0, hits = 0, ticks = 0, map = null, aimAt = ''; const bosses = {}, levels = [], marks = [];
  while (g.time < limit && !['over', 'win'].includes(g.state)) {
    if (until?.(g)) break;
    if (g.state === 'shop') { const order = g.offers.map((o, i) => [i, wise ? worth(g, o) + g.rng() : g.rng()]).sort((a, b) => b[1] - a[1]); buy(g, order[0][0]); if (g.state === 'shop') { if (!buy(g, g.offers.findIndex(o => !o.sold))) leaveShop(g); if (g.state === 'shop') leaveShop(g); } continue; }
    if (ticks++ % Math.round(7 / skill) === 0) {
      const p = g.player, b = boss(g), w = b && weakOf(g, b), look = w?.behind ? b : w, goal = aimFor(g, wayOf(g, deep) || target(g)), fast = stats(g).speed, key = `${Math.floor(goal.x / 16)},${Math.floor(goal.y / 16)},${g.world.version}`; if (!b && key !== aimAt && (ticks % 42 < 7 || !map)) { map = flow(g.world, Math.floor(goal.x / TILE), Math.floor(goal.y / TILE), REGION_W, MAP_H); aimAt = key; }
      const way = b ? null : downhill(map, p.x, p.y); let best = 1e9; const gems = g.shards.filter(q => (q.x - p.x) ** 2 + (q.y - p.y) ** 2 < 19600); let wish = gems[0]; for (const q of gems) if ((q.x - p.x) ** 2 + (q.y - p.y) ** 2 < (wish.x - p.x) ** 2 + (wish.y - p.y) ** 2) wish = q;
      for (const d of DIRS) { let c = 0; for (const t of [.15, .4]) { const x = p.x + d[0] * fast * t, y = p.y + d[1] * fast * t; if (solidAt(g.world, x, y) || solidAt(g.world, x, y + 7) || solidAt(g.world, x, y - 7)) c += 14; for (const f of g.foes) { if (!FOES[f.kind].dmg || Math.abs(f.x - p.x) > 230) continue; for (const q of FOES[f.kind].parts || [0]) { const e = Math.hypot(f.x + q * f.dir - x, f.y - y) - FOES[f.kind].r; if (e < 26) c += (26 - e) * 1.5; } } for (const q of g.bullets) { const e = Math.hypot(q.x + q.vx * t - x, q.y + q.vy * t - y); if (e < 18) c += (18 - e) * 2; } for (const z of g.zones) if (!z.hit && Math.hypot(z.x - x, z.y - y) < z.r + 14) c += 22; for (const q of g.world.traps) if (Math.abs(q.x - x) < 26 && y > q.y0 && y < q.y1 && trapState(g, q)[0]) c += 26; for (const l of g.lashes) if (Math.abs(l.y - y) < l.h + 10) c += 30; if (deep) for (const o of g.portals) if (o.to === 'win' && Math.abs(o.x - x) < 60 && Math.abs(o.y - y) < 80) c += 40; if (g.beast) { const q = g.beast, e = Math.hypot(q.x - x, (q.y - y) * 1.4); if (e < 230) c += (230 - e) * .12; } if (b) c += w.behind ? Math.hypot(w.x - x, w.y - y) * .16 : Math.abs(w.y - y) * .1 + Math.max(0, Math.abs(w.x - x) - 230) * .3; if (wish) c += Math.hypot(wish.x - x, wish.y - y) * .07; }
        if (way) c -= (d[0] * way[0] + d[1] * way[1]) * 9; if (goal.face && Math.hypot(goal.face.x - p.x, goal.face.y - p.y) < 260) { c += Math.abs(goal.face.y - p.y - d[1] * 40) * .12; if (Math.sign(goal.face.x - p.x) !== p.dir) c -= d[0] * Math.sign(goal.face.x - p.x) * 8; } if (['relay', 'defend', 'harvest'].includes(goal.kind) && Math.hypot(goal.x - p.x, goal.y - p.y) < 90) c += (d[0] * way?.[0] + d[1] * way?.[1] || 0) * 9 + Math.max(0, Math.hypot(goal.x - p.x - d[0] * 60, goal.y - p.y - d[1] * 60) - 70); if (b && Math.sign(look.x - p.x) !== p.dir) c -= d[0] * Math.sign(look.x - p.x) * 8; if (c < best) { best = c; dir = d; } }
    }
    const was = g.stage; step(g, { x: dir[0], y: dir[1], nova: g.hope >= 100 && (g.foes.length > 90 || !!boss(g) || g.player.hull < 40) }); for (const e of g.events) if (e.type === 'hull') hits++; if (g.stage !== was) marks.push(Math.round(g.time)); const b = boss(g); if (b) bosses[b.kind] = (bosses[b.kind] || 0) + STEP; most = Math.max(most, g.foes.length); if (ticks % 3600 === 0) levels.push(g.level);
  }
  return { state: g.state, time: Math.round(g.time), stage: g.stage, depth: depth(g), way: g.route.map(k => STAGES[k].id).join('>'), beacons: g.beacons.slice(0, g.here + 1).join(''), marks: marks.join('/'), levels: levels.join('/'), level: g.level, threat: g.threat, kills: g.kills, hits, hull: Math.round(g.player.hull), most, cores: g.cores, evo: Object.keys(g.evolved).length, fused: Object.entries(g.fused).map(([k, v]) => k + v).join('+'), secrets: g.secrets, bosses: Object.fromEntries(Object.entries(bosses).map(([k, v]) => [k, Math.round(v)])), game: g };
}
// node tests/bot.js 1 8 1 1 vanguard: seeds 1 to 8, skill, 1 = chooses with care (0 = at random), ship.
if (globalThis.process?.argv[1]?.endsWith('bot.js')) { const [from = 1, to = 8, skill = 1, wise = 1] = process.argv.slice(2, 6).map(Number), ship = process.argv[6] || 'vanguard'; for (let seed = from; seed <= to; seed++) { const { game, ...r } = play({ seed, skill, wise: !!wise, ship }); console.log(ship, seed, game.plan.slice(0, game.stage * 2 + 1 + game.round[game.stage]).join(' '), JSON.stringify(r)); } }
