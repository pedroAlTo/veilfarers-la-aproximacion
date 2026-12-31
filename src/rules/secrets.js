// The secret rooms of a region, dug in the solid ground over and under its arena. They are planned with the map and stay whole rock until the
// wall that leads to them is broken: that way nothing gives them away, neither the map, nor the view through the walls, nor an arrow.
// Each room opens the way to the next one the same way. What is in them is in data/secrets.js.
import { SECRET, LURKERS, HIDDEN, STAGES, STAGE } from '../data/index.js';
import { TILE, MAP_W, REGION_W, SOLID, EMPTY, CRACKED, LEGS, arena, rng, sizeOf } from './world.js';

import { LEFT } from './burrows.js';
import { emit, awake, boss } from './game.js';
// Digs a room for real, with the wall to the next one and what it holds.
export function uncover(g, s, n) {
  const w = g.world, q = s.rooms[n], next = s.rooms[n + 1], X0 = s.region * REGION_W, r = rng(w.seed * 911 + s.region * 37 + s.side * 5 + n), last = !next; q.open = true;
  for (const i of q.tiles) if (w.tiles[i] === SOLID) { w.tiles[i] = EMPTY; w.back[i] = s.gate ? 0 : 1; w.changed.push(i); } if (next) for (const i of next.plug) if (w.tiles[i] === SOLID) { w.tiles[i] = CRACKED; w.back[i] = 1; w.hp.set(i, 45); w.changed.push(i); } w.version++;
  const mid = { x: (X0 + q.x + .5) * TILE, y: (q.y + .5) * TILE }, put = (kind, dx, dy, more) => g.items.push({ kind, x: mid.x + dx * TILE, y: mid.y + dy * TILE, region: s.region, t: 0, still: true, value: 5, ...more }), hoard = m => { for (let i = 0; i < 12; i++) put('credit', Math.cos(i * .5236) * m, Math.sin(i * .5236) * m * .62); };
  furnish(w, s, q, r); emit(g, 'uncover', { x: (q.plug[0] % MAP_W + .5) * TILE, y: q.plug.reduce((t, i) => t + Math.floor(i / MAP_W) + .5, 0) / q.plug.length * TILE });
  if (s.gate) { w.doors.push(s.gate); s.who = pick(LURKERS.filter(k => !STAGES[g.route[s.region]].boss.includes(k)), r); return; }
  if (!last) { hoard(5); put('core', 0, 0, { value: SECRET.cores }); return; }
  g.secretTotal++; const ship = Object.keys(HIDDEN).filter(id => !g.found.includes(id)), told = g.tale, rooms = told ? [] : STAGES.map((t, i) => i).filter(i => STAGES[i].room && !STAGES[i].tunnel && !g.route.includes(i)), way = (to, more) => g.portals.push({ to, secret: true, hid: true, ...more, ...mid, leg: s.region, t: 0 });
  // In a story a portal would lead out of it. Only one is part of it (rules/tale-seven.js), and only once.
  if (s.holds === 'throat' && told?.chapter === 7 && !told.flags.throat) way(STAGE.throat, { chap: 7, zone: 'L' }); else if (s.holds === 'throat' && !told) way(STAGE.throat); else if (s.holds === 'ship' && ship.length) put('hulk', 0, 0, { ship: pick(ship, r), secret: true }); else if (s.holds === 'portal' && rooms.length && g.route.length < LEGS - 3) way(pick(rooms, r));
  else { const list = SECRET.prize[s.rooms.length - 1]; list.forEach((kind, i) => put(kind, (i - (list.length - 1) / 2) * 4, 0, i ? {} : { secret: true })); hoard(6); }
}
const pick = (list, r) => list[Math.floor(r() * list.length)];
// Scenery of the region on the floors and the ceilings of the room, only of what the region already has.
function furnish(w, s, q, r) {
  const kinds = [...new Set((w.decor[s.region] || []).filter(d => d.side).map(d => `${d.side} ${d.kind}`))]; if (!kinds.length) return; const taken = [], X0 = s.region * REGION_W, tile = (x, y) => w.tiles[y * MAP_W + X0 + x], many = s.gate ? 16 : 6;
  for (let i = 0, n = 0; i < 160 && n < many; i++) {
    const [sign, kind] = pick(kinds, r).split(' '), side = +sign, [, W, H] = sizeOf(kind) || [0, 9, 9], x = Math.round(q.x + (r() - .5) * (q.w - W - 4)), from = Math.round(q.y); if (tile(x, from) || Math.abs(x + W / 2 - LEFT) < 7) continue; let y = from; while (!tile(x, y)) y += side; if (taken.some(t => t.side === side && Math.abs(t.x - x) < (t.W + W) / 2 + 1)) continue;
    let fits = Math.abs(y - from) > H + 1 || s.gate; for (let k = 0; k < W && fits; k++) { fits = tile(x + k, y) === SOLID; for (let j = 1; j <= H && fits; j++) fits = !tile(x + k, y - side * j) || j === 1 && W > 4; } if (!fits) continue;
    n++; taken.push({ side, x, W }); w.decor[s.region].push({ kind, x: (X0 + x + W / 2) * TILE, y: (side > 0 ? y : y + 1) * TILE, side, region: s.region, phase: r() });
  }
}
export function stepSecrets(g) {
  const w = g.world, p = g.player; for (const s of w.secrets) {
    if (s.region !== g.here) continue; if (s.seen !== w.version) { s.seen = w.version; s.rooms.forEach((q, n) => { if (!q.open && (!n || s.rooms[n - 1].open) && q.plug.some(i => w.tiles[i] === EMPTY)) uncover(g, s, n); }); }
    if (s.who && !s.met && !boss(g)) { const a = arena(s.gate.lair); if (p.x > a.x0 + 60 && p.x < a.x1 && p.y > a.y0 && p.y < a.y1) { s.met = true; awake(g, s.who, a, s.gate.lair); } }
  }
}
