// The map: a row of closed regions, one for each leg of the run, and portals between them. A region is built when its
// portal is taken: `w.kinds[leg]` says which one of STAGES it is. Each one is dug in solid ground: halls, corridors and
// shafts (rules/layout.js) with the arena of its boss at the end, behind a gate. No drawing here.
import { STAGES } from '../data/regions.js';
import { buildLane } from './lane-map.js';
import { hide } from './burrows.js';
import { bore } from './throat.js';
import { setSnares } from './snares-map.js';
import { PASSAGES } from '../data/passages.js';
import { MODULE } from '../data/lane.js';
import { inHung } from './gullet.js';
import { inMirror } from './mirrors.js';
import { layout, COLS, CELL_W, CELL_H } from './layout.js';
// A region is REGION_W × MAP_H tiles. Its arena goes from ARENA to END, HALL tiles over and under the middle.
export const LEGS = 24, TILE = 16, REGION_W = 240, MAP_W = REGION_W * (LEGS + 4), MAP_H = 160, MID = MAP_H / 2, ARENA = 168, END = REGION_W - 4, HALL = 29;
// Where the way of the Slipstream starts, in tiles: after the last region.
export const LANE_X = REGION_W * LEGS;
export const EMPTY = 0, SOLID = 1, CRACKED = 2, PANEL = 3, GATE = 4;
export const WORLD_W = MAP_W * TILE, WORLD_H = MAP_H * TILE;
export const legAt = x => Math.max(0, Math.min(LEGS - 1, Math.floor(x / TILE / REGION_W)));
// Inside a region, away from its walls.
export const within = (at, x, y, m = 40, leg = Math.floor(at)) => x > leg * REGION_W * TILE + m && x < (leg * REGION_W + END) * TILE - m && y > m && y < WORLD_H - m;
// The hall of a boss. A secret one has a number of its own: that of its region and a quarter, over the arena, or three quarters, under it (rules/secrets.js).
export const arena = r => r % 1 ? { x0: (Math.floor(r) * REGION_W + 173) * TILE, x1: (Math.floor(r) * REGION_W + 235) * TILE, y0: (r % 1 < .5 ? 3 : 113) * TILE, y1: (r % 1 < .5 ? 47 : 157) * TILE } : ({ x0: (r * REGION_W + ARENA) * TILE, x1: (r * REGION_W + END) * TILE, y0: (MID - HALL) * TILE, y1: (MID + HALL) * TILE });

// '#' wall, 'C' wall that breaks, 'P' panel that breaks, '.' inside, 'W' window, 'T' turret, '$' secret (a chest, a relic, a diary or a ship adrift), 'B' beacon, '*' credits.
const STATION = [
  ['  ############  ', ' #WWWW....WWWW# ', '##............##', '......*..*......', '......*..*......', '##............##', ' #WW...TT...WW# ', '  ############  '],
  ['PPPPP      PPPPP', 'PPPPP      PPPPP', 'PPPPP######PPPPP', '     #WWWW#     ', '     #WWWW#     ', 'PPPPP######PPPPP', 'PPPPP      PPPPP', 'PPPPP      PPPPP'],
  ['####################', '#WW....#..WW..#...W#', '#......#......#....#', '.......C..**..C.....', '.......C..**..C.....', '#......#......#....#', '#WW.T..#..WW..#..T.#', '####################'],
  ['      ####      ', '      #WW#      ', '  #####..#####  ', '  #WW......WW#  ', '  .....TT.....  ', '  ............  ', '  #WW......WW#  ', '  #####..#####  ', '      #WW#      ', '      ####      '],
  ['#######      #######', '#WWWWW#PPPPPP#WWWWW#', '#.....#      #.....#', '#..*..#      #..*..#', '#.....#      #.....#', '###.###      ###.###', '  #.#          #.#  ', '  ...    TT    ...  ', '  #.#   ####   #.#  '],
  ['PPPPPPPP', 'PPPPPPPP', '  ##    ', '  ##    ', '  ######', '  ##    ', '  ##    ', 'PPPPPPPP', 'PPPPPPPP'],
];
const WRECK = [
  ['        ########    ', '   ######WW..WW####  ', ' ###..............##', '##....#.......#.....', '......#..***..#.....', '##....#.......#.....', ' ###..........T...##', '   #####  ########  '],
  ['####            ', '##W###       ## ', '##...####  ###W#', ' ##......####.##', '  #.............', '  ##..T.........', '   ####..**..###', '      #######   '],
  ['  ##########        ', '###WWWWWWWW###      ', '#............######  ', '#....**....C......## ', '#....**....C.......##', '#............######  ', '###..T...T.###       ', '  ###....###        '],
  ['   ####   ####   ', '   #WW#   #WW#   ', '####..#####..####', '.................', '.......***.......', '####..#####..####', '   #WW#   #WW#   ', '   ####   ####   '],
];
const BEACON = ['#####    #####', '#WWW......WWW#', '#............#', '              ', '      B       ', '              ', '#............#', '#WWW......WWW#', '#####    #####'];
const VAULT = ['################', '#WWWW#....#WWWW#', '#....#....#....#', '#....C.$..C....#', 'C....C....C....C', 'C....#....#....C', '#WWWW#.TT.#WWWW#', '################'];
const NICHE = ['  ########## ', ' ##WWWWWWWW##', ' #..........#', ' C....$.....#', ' C..........#', ' ##..WWWW..##', '  ########## '];

// Materials: 0 steel, 1 rock, 2 rusty wreck, 3 Veil crystal, 4 living flesh, 5 ice, 6 lava rock, 7 moss, 8 marble, 9 hive, 10 data, 11 reef.
const sharp = stuff => stuff === 3 || stuff === 5;
export const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const shuffle = (list, r) => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
// Rocks and Veil crystal are grown, not drawn: a rough blob with a tunnel or a closed cave.
function blob(r, stuff, hidden) {
  const w = 12 + Math.floor(r() * 7), h = 7 + Math.floor(r() * 4), rows = [], phase = r() * 6, cx = (w - 1) / 2, cy = (h - 1) / 2, tunnel = !hidden && r() < .55, bend = r() * 3;
  for (let y = 0; y < h; y++) { let row = ''; for (let x = 0; x < w; x++) { const u = (x - cx) / (w / 2), v = (y - cy) / (h / 2), a = Math.atan2(v, u), d = sharp(stuff) ? Math.abs(u) * .8 + Math.abs(v) * .75 : Math.hypot(u, v), edge = .92 + Math.sin(a * 3 + phase) * .1 + Math.sin(a * 5 + phase * 2) * .07; let c = d < edge ? '#' : ' '; if (c === '#' && tunnel && Math.abs(y - cy - Math.sin(x * .5 + bend) * 1.2) < 1.3) c = '.'; if (hidden && Math.abs(x - cx) < 3 && Math.abs(y - cy) < 1.6) c = '.'; row += c; } rows.push(row); }
  if (hidden) { const y = Math.round(cy), side = r() < .5; let row = [...rows[y]], next = [...rows[Math.min(h - 1, y + 1)]]; for (const line of [row, next]) for (let x = side ? 0 : Math.floor(cx); x <= (side ? Math.ceil(cx) : w - 1); x++) if (line[x] === '#') line[x] = 'C'; row[Math.round(cx)] = '$'; rows[y] = row.join(''); if (y + 1 < h) rows[y + 1] = next.join(''); }
  else if (tunnel && r() < .7) { const y = Math.round(cy + Math.sin(cx * .5 + bend) * 1.2), row = [...rows[y]], x = Math.round(cx); row[x] = row[x - 1] = '*'; rows[y] = row.join(''); } return rows;
}
// Scenery that does not block the way: [drawing, width, height] in tiles, by material. It stands on floors or hangs from ceilings.
// A region only has the scenery of its own material, also on the structures that are made of another one: that keeps each place in one style (data/style.js).
const FLOOR = { 0: [['coil', 3, 4], ['tube', 3, 4], ['boiler', 4, 4], ['cube', 2, 2], ['crateface', 2, 2], ['spiral', 4, 5], ['crane2', 5, 5], ['vessel', 5, 4]], 1: [['rubble', 2, 2], ['rubble', 2, 2]], 2: [['rubble', 2, 2], ['cube', 2, 2]], 3: [['spikes', 3, 3], ['gemfloor', 3, 2], ['bluecube', 2, 2], ['arch', 3, 4], ['pedestal', 2, 3], ['pedestal2', 3, 3], ['glasspillar', 2, 4], ['glasspillar2', 2, 4], ['amethyst', 2, 2], ['monolith', 5, 6], ['gemarch', 6, 5]], 4: [['geyser', 3, 4], ['clutch', 5, 4]], 5: [['spikes', 3, 3], ['glasspillar', 2, 4]], 6: [['boiler', 4, 4]], 7: [], 8: [], 9: [], 10: [['coil', 3, 4], ['tube', 3, 4]], 11: [] };
const CEILING = { 0: [['column', 3, 5], ['column2', 3, 5]], 1: [], 2: [], 3: [['icicles', 3, 3], ['gemceil', 3, 2], ['gemceil', 3, 2]], 4: [['glands', 4, 2], ['glands', 4, 2], ['drip', 5, 5]], 5: [['icicles', 3, 3], ['icicles', 3, 3]], 6: [], 7: [], 8: [], 9: [], 10: [['column2', 3, 5]], 11: [] };
// The four large pieces of each place (art/entornos), by material: as they are, small, and hanging from the ceiling.
const ART = ['01', '02', '12', '04', '03', '05', '06', '07', '08', '09', '10', '11'];
ART.forEach((n, m) => { for (let i = 1; i < 5; i++) { FLOOR[m].push([`p${n}_${i}`, 5, 5], [`p${n}_${i}`, 5, 5], [`p${n}_${i}s`, 3, 3]); if (m !== 8) CEILING[m].push([`p${n}_${i}h`, 4, 5]); } });
export const sizeOf = kind => { for (const list of [...Object.values(FLOOR), ...Object.values(CEILING)]) for (const q of list) if (q[0] === kind) return q; return null; };
// Large pieces that float behind everything, with the room they need. Each region says which ones it has (`large`).
const LARGE = { dishrock: [8, 7], drillrock: [9, 8], gemmine: [8, 7], ruinisle: [8, 8] };
// Also places what does matter there: turrets on floors and ceilings, mines, and things that explode.
function dress(w, region, r) {
  const decor = [], marks = [], traps = [], home = STAGES[w.kinds[region]], X0 = region * REGION_W, used = new Uint8Array(REGION_W * MAP_H), own = (x, y) => y * REGION_W + x - X0, at = (x, y) => x < 0 || y < 0 || x >= MAP_W || y >= MAP_H ? SOLID : w.tiles[y * MAP_W + x], pick = list => list[Math.floor(r() * list.length)], open = (x0, y0, W, H) => { for (let y = y0; y < y0 + H; y++) for (let x = x0; x < x0 + W; x++) if (x < X0 || x >= X0 + REGION_W || at(x, y) || used[own(x, y)]) return false; return true; }, take = (x0, y0, W, H) => { for (let y = y0; y < y0 + H; y++) for (let x = x0; x < x0 + W; x++) used[own(x, y)] = 1; }, whole = (x0, y, W) => { for (let x = x0; x < x0 + W; x++) if (at(x, y) !== SOLID) return false; return true; };
  // A place for something W × H tiles on a floor (side 1) or under a ceiling (side -1). Rough ground may rise one step under what is wide.
  const spot = (side, sizeOf) => { for (let i = 0; i < 130; i++) { const x = X0 + 22 + Math.floor(r() * (END - 26)); let y = 2 + Math.floor(r() * (MAP_H - 4)); while (y > 0 && y < MAP_H - 1 && !at(x, y)) y += side; if (at(x, y) !== SOLID || at(x, y - side)) continue; const s = sizeOf(w.mat[y * MAP_W + x]); if (!s) continue; const [kind, W, H] = s, top = side > 0 ? y - H : y + 1, step = W > 4 && w.mat[y * MAP_W + x] ? 1 : 0; if (!whole(x, y, W) || !open(x, side > 0 ? top : top + step, W, H - step)) continue; take(x, top, W, H); return { kind, x: (x + W / 2) * TILE, y: (side > 0 ? y : y + 1) * TILE, side, region, phase: r() }; } return null; };
  const add = (n, side, kind, W, H) => { for (let i = 0; i < n; i++) { const o = spot(side, () => [kind, W, H]); if (o) marks.push(o); } };
  if (!home.room) { add(13, 1, 'floorgun', 3, 3); add(12, -1, 'ceilgun', 3, 3); add(16, 1, 'barrel', 1, 2); if (home.alive) add(4, 1, 'nest', 3, 3); for (let i = 0; i < 40; i++) { const x = X0 + 30 + Math.floor(r() * 170), y = 4 + Math.floor(r() * (MAP_H - 8)); if (open(x - 1, y - 1, 3, 3)) { take(x - 1, y - 1, 3, 3); marks.push({ kind: 'mine', x: (x + .5) * TILE, y: (y + .5) * TILE, region }); } } }
  // Scenery has dice of its own (`r` from here to `dice`): adding a drawing does not move what matters.
  const dice = r; r = rng(w.seed * 31337 + 5 + region * 13); if (home.large) for (let i = 0, n = 0; i < 400 && n < 9; i++) { const kind = pick(home.large), [W, H] = LARGE[kind], x = X0 + 14 + Math.floor(r() * (END - 24)), y = 4 + Math.floor(r() * (MAP_H - 8 - H)); if (!open(x, y, W, H)) continue; n++; take(x, y, W, H); decor.push({ kind, x: (x + W / 2) * TILE, y: (y + H / 2) * TILE, side: 0, region, phase: r(), far: true }); }
  for (let i = 0; i < 92; i++) { const o = spot(1, () => pick(FLOOR[home.stuff])); if (o) decor.push(o); } if (CEILING[home.stuff].length) for (let i = 0; i < 70; i++) { const o = spot(-1, () => pick(CEILING[home.stuff])); if (o) decor.push(o); }
  if (home.float.length) for (let i = 0; i < 130; i++) { const x = X0 + 4 + r() * (REGION_W - 10), y = 4 + r() * (MAP_H - 8); if (open(Math.floor(x) - 2, Math.floor(y) - 1, 5, 3)) decor.push({ kind: pick(home.float), x: x * TILE, y: y * TILE, side: 0, region, phase: r() }); } r = dice;
  // Beams that go on and off: from a floor to the ceiling right above it, a few in each region.
  if (!home.room) for (let i = 0, n = 0; i < 700 && n < 9; i++) { const x = X0 + 34 + Math.floor(r() * 126); let y = 3 + Math.floor(r() * (MAP_H - 6)); if (at(x, y)) continue; let a = y, b = y; while (!at(x, a - 1)) a--; while (!at(x, b + 1)) b++; const h = b - a + 1; if (h < 5 || h > 17 || at(x, a - 1) !== SOLID || at(x, b + 1) !== SOLID || [...w.traps, ...traps].some(t => Math.abs(t.x / TILE - x) < 9 && t.y0 < (b + 9) * TILE && t.y1 > (a - 9) * TILE) || w.doors.some(d => d.region === region && Math.hypot(d.x / TILE - x, d.y / TILE - y) < 14)) continue; n++; traps.push({ x: (x + .5) * TILE, y0: a * TILE, y1: (b + 1) * TILE, region, phase: r() }); }
  if (home.heart) decor.push({ kind: 'heart', x: (X0 + (ARENA + END) / 2) * TILE, y: MID * TILE, side: 0, region, phase: 0 });
  w.marks.push(...marks); w.traps.push(...traps); const gate = w.doors.find(d => d.region === region && d.kind === 'arena');
  w.decor[region] = gate ? decor.filter(d => !d.side || Math.abs(d.x - gate.x) > 90 || Math.abs(d.y - gate.y) > gate.long / 2 + 12) : decor; // nothing stands where the gates of the arena shut
}
// Digs the halls, the corridors and the shafts of a region, and shuts its doors. Returns the middle of each cell, in tiles.
// In steel everything has straight edges and cut corners; rock, flesh and crystal are rough.
function dig(w, region, home, r, plan, set) {
  const { tiles, back, mat, traps } = w, X0 = region * REGION_W, phase = r() * 6, built = home.built, wave = (u, p) => built ? 0 : Math.sin(u * .33 + p) * 1.1 + Math.sin(u * .81 + p * 2.3) * .7 + (sharp(home.stuff) ? Math.abs((u * .21 + p) % 2 - 1) * 1.6 - .8 : 0);
  const clear = (x, y, inner) => { if (x < 2 || x >= END || y < 2 || y >= MAP_H - 2) return; const i = y * MAP_W + X0 + x; if (inner && tiles[i] === SOLID) back[i] = 1; tiles[i] = EMPTY; }, off = () => Math.round(r() * 5 - 2.5), mids = plan.use.map((u, i) => [Math.round(2 + (i % COLS + .5) * CELL_W) + (u === 'start' || u === 'dock' ? 0 : off()), MID + (Math.floor(i / COLS) - 2) * CELL_H + (u === 'start' || u === 'dock' ? 0 : off())]);
  // A chamber: `W` × `H` round a point. The larger, the straighter its walls.
  const hall = (cx, cy, W, H, inner, power = 4) => { const p = r() * 6; for (let y = Math.floor(cy - H / 2); y <= cy + H / 2; y++) for (let x = Math.floor(cx - W / 2); x <= cx + W / 2; x++) { const u = Math.abs(x - cx), v = Math.abs(y - cy), step = built ? Math.floor(Math.sin(Math.floor(x / 6) * 2.4 + p) * 1.6 + 1) : 0; if (built ? u <= W / 2 && v <= H / 2 - Math.max(0, step) && u / W + v / H < .88 : (u / (W / 2)) ** power + ((v + 1 + wave(x, p)) / (H / 2)) ** power < 1 && u + wave(y, p + 1) < W / 2 - .5) clear(x, y, inner); } };
  plan.use.forEach((use, i) => { const small = use === 'node' || use === 'pass', [x, y] = mids[i]; hall(x, y, small ? 21 : use === 'start' ? 38 : 30 + r() * 6, small ? 17 : 21 + r() * 5, small, small ? 2.6 : 4); });
  const x1 = ARENA, x2 = END - 1; hall((x1 + x2) / 2, MID - .5, x2 - x1 + 2, HALL * 2, false, 7);
  // Links: from the middle of one cell to that of the next. `at`: the two tiles where a door or a wall that breaks goes.
  const doors = [], link = (a, b, kind) => {
    const [ax, ay] = mids[a], [bx, by] = mids[b], flat = b - a === 1 || a - b === 1, from = flat ? Math.min(ax, bx) : Math.min(ay, by), to = flat ? Math.max(ax, bx) : Math.max(ay, by), first = (flat ? ax < bx : ay < by) ? [ax, ay] : [bx, by], last = first[0] === ax && first[1] === ay ? [bx, by] : [ax, ay], base = u => { const k = u * u * (3 - 2 * u), n = flat ? 1 : 0; return first[n] + (last[n] - first[n]) * k; }, wide = (kind === 'wide' ? 9.5 : kind === 'cracked' ? 4 : 5.5 + r() * 1.5) + (flat ? 0 : 1), bend = r() * 6, amp = built || kind === 'wide' ? 0 : 2.2, shut = flat ? 2 + Math.max(a % COLS, b % COLS) * CELL_W : MID + Math.round((Math.max(Math.floor(a / COLS), Math.floor(b / COLS)) - 2.5) * CELL_H), span = {};
    for (let q = from; q <= to; q++) { const mouth = Math.max(0, Math.sin((q - from) / (to - from) * Math.PI)), c = base((q - from) / (to - from)) + Math.sin((q - from) * .24 + bend) * amp * mouth, lo = Math.round(c - wide + wave(q, phase) * .6), hi = Math.round(c + wide + wave(q, phase + 2) * .6); if (q >= shut - 1 && q <= shut) span[q] = [lo, hi]; for (let k = lo; k <= hi; k++) flat ? clear(q, k, true) : clear(k, q, true); }
    const lo = Math.min(...Object.values(span).map(s => s[0])), hi = Math.max(...Object.values(span).map(s => s[1])), fill = v => { const list = []; for (let q = shut - 1; q <= shut; q++) for (let k = lo; k <= hi; k++) { const x = X0 + (flat ? q : k), y = flat ? k : q; if (tiles[y * MAP_W + x] === EMPTY || v === GATE) { set(x, y, v); back[y * MAP_W + x] = 1; list.push(y * MAP_W + x); } } return list; };
    return { flat, shut, lo, hi, fill, at: { x: (X0 + (flat ? shut : (lo + hi + 1) / 2)) * TILE, y: (flat ? (lo + hi + 1) / 2 : shut) * TILE, long: (hi - lo + 1) * TILE } };
  };
  for (const [a, b, kind] of plan.links) { const l = link(a, b, kind), d = plan.doors.find(q => q.cell === b && q.from === a), way = l.flat ? [Math.sign(mids[b][0] - mids[a][0]), 0] : [0, Math.sign(mids[b][1] - mids[a][1])]; if (kind === 'cracked') l.fill(CRACKED); if (d) doors.push([l, d.kind, b, way]); else if (kind === 'way' && l.flat && r() < .3) traps.push({ x: (X0 + l.shut + .5) * TILE, y0: l.lo * TILE, y1: (l.hi + 1) * TILE, region, phase: r() }); }
  // The gate of the arena: it opens when the missions of the region are done.
  { const y0 = MID - 8, y1 = MID + 7; for (let x = mids[COLS * 2 + COLS - 1][0]; x < ARENA + 5; x++) for (let y = y0; y <= y1; y++) clear(x, y, true); doors.push([{ flat: true, at: { x: (X0 + ARENA - 1) * TILE, y: MID * TILE, long: 16 * TILE }, fill: v => { const list = []; for (let x = ARENA - 2; x < ARENA; x++) for (let y = y0; y <= y1; y++) { const i = y * MAP_W + X0 + x; set(X0 + x, y, v); list.push(i); } return list; } }, 'arena', -1, [1, 0]]); }
  for (const [l, kind, cell, way] of doors) w.doors.push({ id: w.doors.length + region * 10, kind, cell, region, ...l.at, flat: l.flat, way, front: { x: l.at.x - way[0] * 52, y: l.at.y - way[1] * 52 }, tiles: l.fill(GATE), open: false, u: 0 });
  return mids;
}
// An empty map: everything is solid until a region is built.
export function createWorld(seed = 7, kinds = [0], from = 0, theme = null) {
  const w = { seed, theme, lane: null, columns: [], tongues: [], jaws: [], growths: [], claws: [], magnets: [], jets: [], wheels: [], kinds: [], tiles: new Uint8Array(MAP_W * MAP_H).fill(SOLID), back: new Uint8Array(MAP_W * MAP_H), mat: new Uint8Array(MAP_W * MAP_H), hp: new Map(), blind: new Map(), marks: [], decor: [], traps: [], snares: [], doors: [], secrets: [], want: null, version: 0, changed: [] };
  kinds.forEach((kind, leg) => { w.kinds[leg] = kind; if (leg >= from) buildRegion(w, leg, kind); }); return w;
}
export function buildRegion(w, region, kind) {
  const home = STAGES[kind], stuff = home.stuff, natural = !home.built, r = rng(w.seed * 7919 + 3 + region * 6151), { tiles, back, mat, hp, marks, traps } = w, x0 = region * REGION_W; w.kinds[region] = kind;
  const set = (x, y, v) => { tiles[y * MAP_W + x] = v; if (v === CRACKED) hp.set(y * MAP_W + x, 45); if (v === PANEL) hp.set(y * MAP_W + x, 22); };
  const stamp = (rows, x0, y0, extra, made) => rows.forEach((row, y) => [...row].forEach((c, x) => {
    const i = (y0 + y) * MAP_W + x0 + x, px = (x0 + x + .5) * TILE, py = (y0 + y + .5) * TILE; if (c === ' ') return; mat[i] = made; if (c === '#') set(x0 + x, y0 + y, SOLID); else if (c === 'C') { set(x0 + x, y0 + y, CRACKED); back[i] = 1; } else if (c === 'P') set(x0 + x, y0 + y, PANEL); else if (c !== 'B' || rows !== BEACON) back[i] = c === 'W' ? 2 : 1;
    if (c === 'T') marks.push({ kind: 'turret', x: px, y: py, region }); if (c === '*') marks.push({ kind: 'credit', x: px, y: py, region }); if (c === 'B') marks.push({ kind: 'beacon', x: px, y: py, region, turn: extra === 'second' ? 1 : 0 }); if (c === '$') marks.push({ kind: extra, x: px, y: py, region, secret: true });
  }));
  for (let y = 0; y < MAP_H; y++) for (let x = x0; x < x0 + REGION_W; x++) { mat[y * MAP_W + x] = x < x0 + 2 || x >= x0 + END ? home.wall ?? stuff : stuff; tiles[y * MAP_W + x] = SOLID; }
  if (home.lane) { for (let y = 0; y < MAP_H; y++) tiles.fill(SOLID, y * MAP_W + x0, y * MAP_W + x0 + REGION_W); buildLane(w, region, w.seed); return; }
  if (home.room) { if (home.tunnel) bore(w, region); else chamber(w, region, home, r, set, stamp); dress(w, region, rng(w.seed * 104729 + 11 + region * 7)); setSnares(w, region, home); w.version++; return; }
  const plan = layout(r), mids = dig(w, region, home, r, plan, set), bag = shuffle([0, 1, 2, 3, 4, 5], r), put = (kind, x, y, more) => { if (kind !== 'credit' || !tiles[Math.floor(y + .5) * MAP_W + x0 + Math.floor(x + .5)]) marks.push({ kind, x: (x0 + x + .5) * TILE, y: (y + .5) * TILE, region, ...more }); }; let n = 0;
  plan.use.forEach((use, cell) => {
    const [cx, cy] = mids[cell], door = plan.doors.find(d => d.cell === cell), inside = door && w.doors.find(d => d.region === region && d.cell === cell).id; let art, steel = false, rusty = false;
    if (use === 'pass') { put('pass', cx, cy); return; } if (use === 'node') { for (let i = -1; i < 2; i++) put('credit', cx + i * 2, cy); return; } if (use === 'start' || use === 'dock') return;
    // Behind a door the prize is in sight, among credits.
    if (door && use !== 'second') { put(use, cx, cy, { secret: true, door: inside }); for (let i = 0; i < 10; i++) put('credit', cx + Math.cos(i * .628) * 6, cy + Math.sin(i * .628) * 4); return; }
    if (use === 'beacon' || use === 'second') art = BEACON; else if (use === 'chest') art = natural ? blob(r, stuff, true) : VAULT; else if (use !== 'build') art = natural ? blob(r, stuff, true) : NICHE; else if (natural) if (r() < (home.wrecks || 0)) { art = WRECK[n++ % WRECK.length]; rusty = true; } else if (home.passages && r() < .4) art = PASSAGES[Math.floor(r() * PASSAGES.length)]; else if (!home.alive && r() < .22) { art = STATION[bag[n++ % 6]]; steel = true; } else art = blob(r, stuff); else if (r() < (home.wrecks || 0)) { art = WRECK[n++ % WRECK.length]; rusty = true; } else art = STATION[bag[n++ % 6] % STATION.length];
    if (r() < .5 && (!natural || rusty) && art !== BEACON) art = art.map(row => [...row].reverse().join('')); const w2 = Math.max(...art.map(a => a.length)); art = art.map(a => a.padEnd(w2));
    stamp(art, x0 + Math.round(cx - w2 / 2), Math.round(cy - art.length / 2), use, art === BEACON || steel ? 0 : rusty ? 2 : stuff);
  });
  // What opens a door stands in the cell before it, where there is room: its console, or the guard.
  for (const d of w.doors) if (d.region === region && ['console', 'guard'].includes(d.kind)) {
    const big = d.kind === 'guard', from = big ? [d.x / TILE - x0 - d.way[0] * 13, d.y / TILE - d.way[1] * 10] : mids[plan.doors.find(q => q.cell === d.cell).from], free = (x, y) => { for (let a = big ? -4 : -2; a < (big ? 5 : 3); a++) for (let b = -2; b < 3; b++) if (tiles[(y + b) * MAP_W + x0 + x + a]) return false; return true; }; let best = null;
    for (let i = 0; i < 300; i++) { const a = i * 2.4, q = (big ? 0 : 3) + i * .055, x = Math.round(from[0] + Math.cos(a) * q), y = Math.round(from[1] + Math.sin(a) * q * .8); if (free(x, y) && Math.hypot(x + x0 - d.x / TILE, y - d.y / TILE) > 7) { best = [x, y]; if (big || r() < .12) break; } } put(d.kind, ...(best || mids[plan.doors.find(q => q.cell === d.cell).from]), { door: d.id });
  }
  dress(w, region, rng(w.seed * 104729 + 11 + region * 7)); hide(w, region, home, rng(w.seed * 60013 + 29 + region * 17)); setSnares(w, region, home); w.version++;
}
// A secret room: a closed chamber with a prize in the middle and the portals at its end.
export const ROOM = { x0: 8, x1: 92, y0: MID - 14, y1: MID + 14 };
function chamber(w, region, home, r, set, stamp) {
  const x0 = region * REGION_W; for (let y = 2; y < MAP_H - 2; y++) for (let x = 2; x < END; x++) if (!(x < ROOM.x0 - 4 || x >= ROOM.x1 || y < ROOM.y0 + Math.round(Math.sin(x * .21) * 1.4) || y >= ROOM.y1 + Math.round(Math.sin(x * .17 + 2) * 1.4))) set(x0 + x, y, EMPTY);
  const cx = x0 + 44, cy = MID; stamp(['  ############  ', '  WWWW....WWWW  ', ' .............. ', ' .............. ', ' .............. ', ' .............. ', '  WWWW....WWWW  ', '  ############  '], cx - 8, cy - 4, '', home.built ? 0 : home.stuff);
  home.room.forEach(([kind, dx, dy, who]) => w.marks.push({ kind, who, x: (cx + dx + .5) * TILE, y: (cy + dy) * TILE, region, prize: true }));
}
// Fills a region that is left behind: nobody comes back to it.
export function wipe(w, region) { const x0 = region * REGION_W; for (let y = 0; y < MAP_H; y++) w.tiles.fill(SOLID, y * MAP_W + x0, y * MAP_W + x0 + REGION_W); for (const q of [w.hp, w.blind]) for (const key of q.keys()) if (Math.floor(key % MAP_W / REGION_W) === region) q.delete(key); w.decor[region] = []; w.marks = w.marks.filter(m => m.region !== region); w.traps = w.traps.filter(t => t.region !== region); w.doors = w.doors.filter(d => d.region !== region); w.secrets = w.secrets.filter(s => s.region !== region); w.snares = w.snares.filter(s => s.region !== region); w.changed.length = 0; w.version++; }
export const tile = (w, tx, ty) => tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H ? SOLID : w.tiles[ty * MAP_W + tx];
// In the side-scrolling stage what is solid has the shape of the drawing: small cells of CELL units instead of tiles (rules/lane-map.js).
const LANE_AT = LANE_X * TILE, rough = (w, x, y) => {
  const L = w.lane, u = Math.floor((x - LANE_AT) / CELL), v = Math.floor((y - L.top) / CELL), n = Math.floor((x - LANE_AT) / MODULE.step); if (v < 0 || v >= L.high || n >= L.wide) return true;
  if (w.tiles[Math.floor(y / TILE) * MAP_W + Math.floor(x / TILE)] === CRACKED) return true; for (const o of L.isles) if (Math.abs(x - o.x) < o.wide / 2 && Math.abs(y - o.y) < o.high / 2) { const a = Math.floor(((o.flip ? o.x - x : x - o.x) / o.wide + .5) * 48), b = Math.floor(((y - o.y) / o.high + .5) * 48); if (o.bits[b * 6 + (a >> 3)] >> (7 - (a & 7)) & 1) return true; }
  if (L.mirrors && inMirror(L, x, y)) return true; // the crystals of the desert (rules/mirrors.js)
  if (L.hung && inHung(L, x, y)) return true; // what hangs and sways in the flesh (rules/gullet.js)
  if (L.street && y - L.top >= L.street[u]) return true; // the avenue (rules/avenue.js)
  if (L.line) return y - L.top < L.line[0][u] || L.high * CELL - y + L.top < L.line[1][u]; // the stages that are one drawing (rules/strip.js)
  // `low`, whole: the height of the way is no exact number of cells.
  const deep = Math.floor((y - L.top) / MODULE.cell), low = Math.floor((y - L.top - L.high * CELL) / MODULE.cell + 42), m = deep < 42 ? L.tops[L.cols[n].top] : low >= 0 ? L.bottoms[L.cols[n].bottom] : null; if (!m) return false; const i = (deep < 42 ? deep : Math.min(41, low)) * 40 + Math.floor((x - LANE_AT) / MODULE.cell) % 40; return m[i >> 3] >> (7 - (i & 7)) & 1;
};
export const CELL = 5;
// `inside`: the line of the place where the ship is, when it is not the map (rules/belly.js).
export const solidAt = (w, x, y) => w.inside ? w.inside(x, y) : x >= LANE_AT && w.lane ? !!rough(w, x, y) : tile(w, Math.floor(x / TILE), Math.floor(y / TILE)) !== EMPTY;
export const boxHits = (w, x, y, hw, hh) => { if (w.inside) { for (const u of [-hw, 0, hw]) for (const v of [-hh, 0, hh]) if (w.inside(x + u, y + v)) return true; return false; } if (x >= LANE_AT && w.lane) { for (let v = -hh; ; v = Math.min(hh, v + CELL)) { for (let u = -hw; ; u = Math.min(hw, u + CELL)) { if (rough(w, x + u, y + v)) return true; if (u >= hw) break; } if (v >= hh) return false; } } for (let ty = Math.floor((y - hh) / TILE); ty <= Math.floor((y + hh) / TILE); ty++) for (let tx = Math.floor((x - hw) / TILE); tx <= Math.floor((x + hw) / TILE); tx++) if (tile(w, tx, ty)) return true; return false; };
// Moves a box and slides along walls. Returns which sides touched.
export function slide(w, o, dx, dy, hw, hh) { let hit = 0; if (dx) { if (!boxHits(w, o.x + dx, o.y, hw, hh)) o.x += dx; else hit |= 1; } if (dy) { if (!boxHits(w, o.x, o.y + dy, hw, hh)) o.y += dy; else hit |= 2; } return hit; }
export function sight(w, x0, y0, x1, y1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 7); for (let i = 1; i < n; i++) if (solidAt(w, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false; return true; }
export function rayLength(w, x, y, dir, max) { for (let d = 0; d < max; d += 4) if (solidAt(w, x + dir * d, y)) return d; return max; }
// Opens a door: its tiles are gone at once, and the drawing slides after them.
export function lock(w, d) { d.open = false; for (const i of d.tiles) { w.tiles[i] = GATE; w.changed.push(i); } w.version++; }
export function unlock(w, d) { if (d.open) return; d.open = true; for (const i of d.tiles) { w.tiles[i] = EMPTY; w.changed.push(i); } w.version++; }
export function clearTile(w, i) { w.tiles[i] = EMPTY; w.hp.delete(i); w.version++; w.changed.push(i); }
// Steps to reach a tile from every tile near it: enemies use it to go round walls.
export function flow(w, tx, ty, rx = 34, ry = 26, out) {
  const x0 = Math.max(0, tx - rx), y0 = Math.max(0, ty - ry), W = Math.min(MAP_W, tx + rx + 1) - x0, H = Math.min(MAP_H, ty + ry + 1) - y0, dist = out?.dist?.length === W * H ? out.dist : new Int16Array(W * H), queue = []; dist.fill(-1); const s = (ty - y0) * W + tx - x0; dist[s] = 0; queue.push(s);
  for (let q = 0; q < queue.length; q++) { const i = queue[q], x = i % W, y = (i - x) / W, d = dist[i] + 1; if (x && dist[i - 1] < 0 && !w.tiles[(y0 + y) * MAP_W + x0 + x - 1]) { dist[i - 1] = d; queue.push(i - 1); } if (x < W - 1 && dist[i + 1] < 0 && !w.tiles[(y0 + y) * MAP_W + x0 + x + 1]) { dist[i + 1] = d; queue.push(i + 1); } if (y && dist[i - W] < 0 && !w.tiles[(y0 + y - 1) * MAP_W + x0 + x]) { dist[i - W] = d; queue.push(i - W); } if (y < H - 1 && dist[i + W] < 0 && !w.tiles[(y0 + y + 1) * MAP_W + x0 + x]) { dist[i + W] = d; queue.push(i + W); } }
  return { x0, y0, W, H, dist, room: queue.length / dist.length }; // `room`: how much of it is open
}
// Whether that map gets to a point: with it, nothing takes the ship behind a shut door or a wall.
export const arrives = (f, x, y) => { const a = Math.floor(x / TILE) - f.x0, b = Math.floor(y / TILE) - f.y0; return a >= 0 && b >= 0 && a < f.W && b < f.H && f.dist[b * f.W + a] >= 0; };
export function downhill(f, x, y) { // Direction of the next step, or null.
  const tx = Math.floor(x / TILE) - f.x0, ty = Math.floor(y / TILE) - f.y0, at = (a, b) => a < 0 || b < 0 || a >= f.W || b >= f.H ? -1 : f.dist[b * f.W + a]; let best = at(tx, ty), go = null; if (best <= 0) return null;
  for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const d = at(tx + a, ty + b); if (d >= 0 && d < best) { best = d; go = [tx + a, ty + b]; } } if (!go) return null; const dx = (go[0] + f.x0 + .5) * TILE - x, dy = (go[1] + f.y0 + .5) * TILE - y, l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l];
}
