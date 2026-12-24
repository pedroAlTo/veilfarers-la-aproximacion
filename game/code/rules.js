define(['exports', './data'], (function (exports, data) { 'use strict';

  // The map: a row of closed regions, one for each leg of the run, and portals between them. A region is built when its
  // portal is taken: `w.kinds[leg]` says which one of STAGES it is. Each one is a grid of places where structures are
  // built, and the gaps between places always stay open, so everything can be reached. No drawing here.
  const LEGS = 24, TILE = 16, REGION_W = 216, MAP_W = REGION_W * LEGS, MAP_H = 64, MID = MAP_H / 2, TOP = 8, SLOT_W = 24, SLOT_H = 16;
  const EMPTY = 0, SOLID = 1, CRACKED = 2, PANEL = 3;
  const WORLD_H = MAP_H * TILE;
  // Inside a region, away from its walls.
  const within = (leg, x, y, m = 40) => x > leg * REGION_W * TILE + m && x < (leg * REGION_W + 212) * TILE - m && y > m && y < WORLD_H - m;
  const arena = r => ({ x0: (r * REGION_W + 168) * TILE, x1: (r * REGION_W + 212) * TILE, y0: 3 * TILE, y1: (MAP_H - 3) * TILE });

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
  const rng = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const shuffle = (list, r) => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
  // Rocks and Veil crystal are grown, not drawn: a rough blob with a tunnel or a closed cave.
  function blob(r, stuff, hidden) {
    const w = 12 + Math.floor(r() * 7), h = 7 + Math.floor(r() * 4), rows = [], phase = r() * 6, cx = (w - 1) / 2, cy = (h - 1) / 2, tunnel = !hidden && r() < .55, bend = r() * 3;
    for (let y = 0; y < h; y++) { let row = ''; for (let x = 0; x < w; x++) { const u = (x - cx) / (w / 2), v = (y - cy) / (h / 2), a = Math.atan2(v, u), d = sharp(stuff) ? Math.abs(u) * .8 + Math.abs(v) * .75 : Math.hypot(u, v), edge = .92 + Math.sin(a * 3 + phase) * .1 + Math.sin(a * 5 + phase * 2) * .07; let c = d < edge ? '#' : ' '; if (c === '#' && tunnel && Math.abs(y - cy - Math.sin(x * .5 + bend) * 1.2) < 1.3) c = '.'; if (hidden && Math.abs(x - cx) < 3 && Math.abs(y - cy) < 1.6) c = '.'; row += c; } rows.push(row); }
    if (hidden) { const y = Math.round(cy), side = r() < .5; let row = [...rows[y]], next = [...rows[Math.min(h - 1, y + 1)]]; for (const line of [row, next]) for (let x = side ? 0 : Math.floor(cx); x <= (side ? Math.ceil(cx) : w - 1); x++) if (line[x] === '#') line[x] = 'C'; row[Math.round(cx)] = '$'; rows[y] = row.join(''); if (y + 1 < h) rows[y + 1] = next.join(''); }
    else if (tunnel && r() < .7) { const y = Math.round(cy + Math.sin(cx * .5 + bend) * 1.2), row = [...rows[y]], x = Math.round(cx); row[x] = row[x - 1] = '*'; rows[y] = row.join(''); } return rows;
  }
  // Scenery that does not block the way: [drawing, width, height] in tiles, by material. It stands on floors or hangs from ceilings.
  const FLOOR = { 0: [['coil', 3, 4], ['tube', 3, 4], ['boiler', 4, 4], ['torch', 4, 4], ['cube', 2, 2], ['crateface', 2, 2], ['spiral', 4, 5], ['crane2', 5, 5], ['vessel', 5, 4]], 1: [['crystals', 3, 4], ['ruins', 4, 4], ['amethyst', 2, 2], ['rubble', 2, 2], ['rubble', 2, 2]], 2: [['torch', 4, 4], ['rubble', 2, 2], ['cube', 2, 2]], 3: [['crystals', 3, 4], ['spikes', 3, 3], ['gemfloor', 3, 2], ['bluetorch', 4, 4], ['bluecube', 2, 2], ['obelisk', 4, 4], ['arch', 3, 4], ['pedestal', 2, 3], ['pedestal2', 3, 3], ['glasspillar', 2, 4], ['glasspillar2', 2, 4], ['amethyst', 2, 2], ['monolith', 5, 6], ['gemarch', 6, 5]], 4: [['teeth', 4, 2], ['tentacles', 3, 4], ['geyser', 3, 4], ['geyser2', 3, 4], ['roe', 3, 2], ['tumour', 3, 2], ['clutch', 5, 4]], 5: [['spikes', 3, 3], ['glasspillar', 2, 4], ['crystals', 3, 4]], 6: [['torch', 4, 4], ['boiler', 4, 4]], 7: [], 8: [], 9: [['clutch', 5, 4]], 10: [['coil', 3, 4], ['tube', 3, 4], ['bluecube', 2, 2]], 11: [] };
  const CEILING = { 0: [['column', 3, 5], ['column2', 3, 5], ['catwalk', 6, 4]], 1: [['roots', 5, 5]], 2: [['catwalk', 6, 4]], 3: [['icicles', 3, 3], ['gemceil', 3, 2], ['gemceil', 3, 2], ['column2', 3, 5]], 4: [['glands', 4, 2], ['glands', 4, 2], ['drip', 5, 5]], 5: [['icicles', 3, 3], ['icicles', 3, 3]], 6: [], 7: [['roots', 5, 5]], 8: [['column', 3, 5]], 9: [['glands', 4, 2]], 10: [['column2', 3, 5]], 11: [] };
  // The four large pieces of each place (art/entornos), by material: as they are, small, and hanging from the ceiling.
  const ART = ['01', '02', '12', '04', '03', '05', '06', '07', '08', '09', '10', '11'];
  ART.forEach((n, m) => { for (let i = 1; i < 5; i++) { FLOOR[m].push([`p${n}_${i}`, 5, 5], [`p${n}_${i}`, 5, 5], [`p${n}_${i}s`, 3, 3]); if (m !== 8) CEILING[m].push([`p${n}_${i}h`, 4, 5]); } });
  // Large pieces that float behind everything, with the room they need. Each region says which ones it has (`large`).
  const LARGE = { dishrock: [8, 7], drillrock: [9, 8], gemmine: [8, 7], ruinisle: [8, 8] };
  // Also places what does matter there: turrets on floors and ceilings, mines, and things that explode.
  function dress(w, region, r) {
    const decor = [], marks = [], traps = [], home = data.STAGES[w.kinds[region]], X0 = region * REGION_W, used = new Uint8Array(REGION_W * MAP_H), own = (x, y) => y * REGION_W + x - X0, at = (x, y) => x < 0 || y < 0 || x >= MAP_W || y >= MAP_H ? SOLID : w.tiles[y * MAP_W + x], pick = list => list[Math.floor(r() * list.length)], open = (x0, y0, W, H) => { for (let y = y0; y < y0 + H; y++) for (let x = x0; x < x0 + W; x++) if (x < X0 || x >= X0 + REGION_W || at(x, y) || used[own(x, y)]) return false; return true; }, take = (x0, y0, W, H) => { for (let y = y0; y < y0 + H; y++) for (let x = x0; x < x0 + W; x++) used[own(x, y)] = 1; }, whole = (x0, y, W) => { for (let x = x0; x < x0 + W; x++) if (at(x, y) !== SOLID) return false; return true; };
    // A place for something W × H tiles on a floor (side 1) or under a ceiling (side -1). Rough ground may rise one step under what is wide.
    const spot = (side, sizeOf) => { for (let i = 0; i < 50; i++) { const x = X0 + 26 + Math.floor(r() * 180); let y = 2 + Math.floor(r() * (MAP_H - 4)); while (y > 0 && y < MAP_H - 1 && !at(x, y)) y += side; if (at(x, y) !== SOLID || at(x, y - side)) continue; const s = sizeOf(w.mat[y * MAP_W + x]); if (!s) continue; const [kind, W, H] = s, top = side > 0 ? y - H : y + 1, step = W > 4 && w.mat[y * MAP_W + x] ? 1 : 0; if (!whole(x, y, W) || !open(x, side > 0 ? top : top + step, W, H - step)) continue; take(x, top, W, H); return { kind, x: (x + W / 2) * TILE, y: (side > 0 ? y : y + 1) * TILE, side, region, phase: r() }; } return null; };
    const add = (n, side, kind, W, H) => { for (let i = 0; i < n; i++) { const o = spot(side, () => [kind, W, H]); if (o) marks.push(o); } };
    if (!home.room) { add(9, 1, 'floorgun', 3, 3); add(8, -1, 'ceilgun', 3, 3); add(11, 1, 'barrel', 1, 2); if (home.alive) add(3, 1, 'nest', 3, 3); for (let i = 0; i < 15; i++) { const x = X0 + 30 + Math.floor(r() * 170), y = 4 + Math.floor(r() * (MAP_H - 8)); if (open(x - 1, y - 1, 3, 3)) { take(x - 1, y - 1, 3, 3); marks.push({ kind: 'mine', x: (x + .5) * TILE, y: (y + .5) * TILE, region }); } } }
    // Scenery has dice of its own (`r` from here to `dice`): adding a drawing does not move what matters.
    const dice = r; r = rng(w.seed * 31337 + 5 + region * 13); if (home.large) for (let i = 0, n = 0; i < 160 && n < 6; i++) { const kind = pick(home.large), [W, H] = LARGE[kind], x = X0 + 14 + Math.floor(r() * 150), y = 4 + Math.floor(r() * (MAP_H - 8 - H)); if (!open(x, y, W, H)) continue; n++; take(x, y, W, H); decor.push({ kind, x: (x + W / 2) * TILE, y: (y + H / 2) * TILE, side: 0, region, phase: r(), far: true }); }
    for (let i = 0; i < 56; i++) { const o = spot(1, m => pick(FLOOR[m])); if (o) decor.push(o); } for (let i = 0; i < 40; i++) { const o = spot(-1, m => pick(CEILING[m])); if (o) decor.push(o); }
    for (let i = 0; i < 52; i++) { const x = X0 + 4 + r() * (REGION_W - 10), y = 4 + r() * (MAP_H - 8); if (open(Math.floor(x) - 2, Math.floor(y) - 1, 5, 3)) decor.push({ kind: pick(home.float), x: x * TILE, y: y * TILE, side: 0, region, phase: r() }); } r = dice;
    // Beams that go on and off: from a floor to the ceiling right above it, a few in each region.
    if (!home.room) for (let i = 0, n = 0; i < 260 && n < 5; i++) { const x = X0 + 34 + Math.floor(r() * 126); let y = 3 + Math.floor(r() * (MAP_H - 6)); if (at(x, y)) continue; let a = y, b = y; while (!at(x, a - 1)) a--; while (!at(x, b + 1)) b++; const h = b - a + 1; if (h < 5 || h > 15 || at(x, a - 1) !== SOLID || at(x, b + 1) !== SOLID || [...w.traps, ...traps].some(t => Math.abs(t.x / TILE - x) < 9)) continue; n++; traps.push({ x: (x + .5) * TILE, y0: a * TILE, y1: (b + 1) * TILE, region, phase: r() }); }
    if (home.heart) decor.push({ kind: 'heart', x: (X0 + 190) * TILE, y: MID * TILE, side: 0, region, phase: 0 });
    w.marks.push(...marks); w.traps.push(...traps); w.decor[region] = decor;
  }
  // The middle of each region is one large piece that has to be crossed: a lock with lasers, or a mass with tunnels.
  function middle(region, home, r, set, back, mat, traps) {
    const x0 = region * REGION_W + 73, doors = [0, 1, 2].map(i => TOP + 8 + i * SLOT_H), dig = (x, y) => { set(x, y, EMPTY); back[y * MAP_W + x] = 1; mat[y * MAP_W + x] = home.stuff; }, trap = (x, a, b) => traps.push({ x: (x + .5) * TILE, y0: a * TILE, y1: b * TILE, region, phase: r() });
    if (home.built) {
      const skip = Math.floor(r() * 3), other = (skip + 1 + Math.floor(r() * 2)) % 3;
      for (const [x, shut] of [[x0 + 1, skip], [x0 + 17, other]]) { for (let y = 2; y < MAP_H - 2; y++) for (let i = 0; i < 4; i++) set(x + i, y, SOLID); doors.forEach((d, i) => { if (i === shut) { for (let y = d - 2; y < d + 2; y++) for (let q = 0; q < 4; q++) set(x + q, y, CRACKED); return; } for (let y = d - 4; y < d + 4; y++) for (let q = 0; q < 4; q++) dig(x + q, y); trap(x + 1, d - 4, d + 4); }); }
      return;
    }
    const W = 21, bend = r() * 6; for (let x = 0; x < W; x++) for (let y = 2; y < MAP_H - 2; y++) set(x0 + x, y, SOLID);
    doors.forEach((d, i) => { const wide = 3.4 + r() * 1.4, amp = 1.5 + r() * 2.5, mouth = x => wide + Math.max(0, 3 - Math.min(x, W - 1 - x)) * .9; let from = 0, to = 0; for (let x = 0; x < W; x++) { const c = d + Math.sin(x * .32 + bend + i * 2) * amp, a = Math.round(c - mouth(x)), b = Math.round(c + mouth(x)); for (let y = a; y < b; y++) dig(x0 + x, y); if (x === (i % 2 ? 6 : 13)) { from = a; to = b; } } trap(x0 + (i % 2 ? 6 : 13), from, to); });
    // Short cuts between tunnels, closed with walls that break.
    for (let i = 0; i < 2; i++) { const x = x0 + 8 + Math.floor(r() * 4); for (let y = doors[i]; y < doors[i + 1]; y++) for (let q = 0; q < 3; q++) set(x + q, y, CRACKED_IF); }
  }
  const CRACKED_IF = 99; // Becomes a cracked wall only where there was rock.
  // The floor and the ceiling are not flat: steps of steel in the station, rough rock, flesh or crystal in the rest.
  function relief(region, home, r, set) {
    const a = r() * 6, b = r() * 6; let high = 0, low = 0, left = 0;
    for (let i = 2; i < REGION_W - 4; i++) { const x = region * REGION_W + i, edge = Math.min(1, i / 14, Math.max(.25, (REGION_W - 10 - i) / 40)); if (home.built) { if (left-- <= 0) { left = 5 + Math.floor(r() * 9); high = Math.floor(r() * 5); low = Math.floor(r() * 5); } } else { const wave = p => 2.6 + Math.sin(i * .11 + p) * 1.6 + Math.sin(i * .31 + p * 2) * 1.1 + (sharp(home.stuff) ? Math.abs((i * .13 + p) % 2 - 1) * 2 - 1 : 0); high = Math.round(wave(a)); low = Math.round(wave(b)); } if (i < 20) continue; for (let y = 0; y < Math.min(5, Math.round(high * edge)); y++) set(x, 2 + y, SOLID); for (let y = 0; y < Math.min(5, Math.round(low * edge)); y++) set(x, MAP_H - 3 - y, SOLID); }
  }
  // An empty map: everything is solid until a region is built.
  function createWorld(seed = 7, kinds = [0], from = 0, plain = false) {
    const w = { seed, kinds: [], tiles: new Uint8Array(MAP_W * MAP_H).fill(SOLID), back: new Uint8Array(MAP_W * MAP_H), mat: new Uint8Array(MAP_W * MAP_H), hp: new Map(), marks: [], decor: [], traps: [], version: 0, changed: [] };
    kinds.forEach((kind, leg) => { w.kinds[leg] = kind; if (leg >= from) buildRegion(w, leg, kind, plain); }); return w;
  }
  // `plain`: only the buildings, for the far background.
  function buildRegion(w, region, kind, plain = false) {
    const home = data.STAGES[kind], stuff = home.stuff, natural = !home.built, r = rng(w.seed * 7919 + 3 + region * 6151), { tiles, back, mat, hp, marks, traps } = w, x0 = region * REGION_W; w.kinds[region] = kind;
    const set = (x, y, v) => { if (v === CRACKED_IF) { if (tiles[y * MAP_W + x] !== SOLID) return; v = CRACKED; back[y * MAP_W + x] = 1; } tiles[y * MAP_W + x] = v; if (v === CRACKED) hp.set(y * MAP_W + x, 45); if (v === PANEL) hp.set(y * MAP_W + x, 22); };
    const stamp = (rows, x0, y0, extra, made) => rows.forEach((row, y) => [...row].forEach((c, x) => {
      const i = (y0 + y) * MAP_W + x0 + x, px = (x0 + x + .5) * TILE, py = (y0 + y + .5) * TILE; if (c === ' ') return; mat[i] = made; if (c === '#') set(x0 + x, y0 + y, SOLID); else if (c === 'C') { set(x0 + x, y0 + y, CRACKED); back[i] = 1; } else if (c === 'P') set(x0 + x, y0 + y, PANEL); else if (c !== 'B' || rows !== BEACON) back[i] = c === 'W' ? 2 : 1;
      if (c === 'T') marks.push({ kind: 'turret', x: px, y: py, region }); if (c === '*') marks.push({ kind: 'credit', x: px, y: py, region }); if (c === 'B') marks.push({ kind: 'beacon', x: px, y: py, region, turn: extra === 'second' ? 1 : 0 }); if (c === '$') marks.push({ kind: extra, x: px, y: py, region, secret: true });
    }));
    for (let y = 0; y < MAP_H; y++) for (let x = x0; x < x0 + REGION_W; x++) { mat[y * MAP_W + x] = x < x0 + 2 || x >= x0 + 212 ? home.wall ?? stuff : stuff; tiles[y * MAP_W + x] = y < 2 || y >= MAP_H - 2 || x < x0 + 2 || x >= x0 + 212 ? SOLID : EMPTY; }
    if (home.room) { chamber(w, region, home, r, set, stamp); dress(w, region, rng(w.seed * 104729 + 11 + region * 7)); w.version++; return; }
    const taken = new Map(), rows = shuffle([0, 1, 2], r), key = (c, l) => c * 3 + l; taken.set(key(0, 1), null); if (!plain) { relief(region, home, r, set); middle(region, home, r, set, back, mat, traps); } for (let i = 0; i < 3; i++) taken.set(key(3, i), null); // column 3 is the large piece
    rows.forEach((row, i) => taken.set(key([1, 4, 6][i] + (i < 2 && r() < .5 ? 1 : 0), row), 'beacon'));
    // Three more places for the second mission of the region.
    for (const cols of [[0, 1, 2], [4, 5], [5, 6]]) { const spots = shuffle(cols.flatMap(c => [0, 1, 2].map(l => key(c, l))).filter(k => !taken.has(k)), r); if (spots.length) taken.set(spots[0], 'second'); }
    let free = shuffle(Array.from({ length: 21 }, (_, i) => i).filter(i => !taken.has(i)), r); ['chest', 'relic', 'log', 'hulk'].forEach((kind, i) => taken.set(free[i], kind)); free.slice(4).forEach(i => taken.set(i, r() < (plain ? .42 : .82) ? 'build' : null));
    const bag = shuffle([0, 1, 2, 3, 4, 5], r); let n = 0;
    for (const [slot, use] of taken) {
      if (!use) continue; let art, steel = false, rusty = false;
      if (use === 'beacon' || use === 'second') art = BEACON; else if (use === 'chest') art = natural ? blob(r, stuff, true) : VAULT; else if (use !== 'build') art = natural ? blob(r, stuff, true) : NICHE; else if (natural) if (r() < (home.wrecks || 0)) { art = WRECK[n++ % WRECK.length]; rusty = true; } else if (home.passages && r() < .4) art = data.PASSAGES[Math.floor(r() * data.PASSAGES.length)]; else if (!home.alive && r() < .22) { art = STATION[bag[n++ % 6]]; steel = true; } else art = blob(r, stuff); else if (r() < (home.wrecks || 0)) { art = WRECK[n++ % WRECK.length]; rusty = true; } else art = STATION[bag[n++ % 6] % STATION.length];
      if (r() < .5 && (!natural || rusty) && art !== BEACON) art = art.map(row => [...row].reverse().join('')); const w = Math.max(...art.map(a => a.length)); art = art.map(a => a.padEnd(w)); const gapX = SLOT_W - w - 4, gapY = SLOT_H - art.length - 4;
      stamp(art, x0 + Math.floor(slot / 3) * SLOT_W + 2 + Math.floor(r() * (gapX + 1)), TOP + (slot % 3) * SLOT_H + 2 + Math.floor(r() * (gapY + 1)), use, art === BEACON || steel ? 0 : rusty ? 2 : stuff);
    }
    dress(w, region, rng(w.seed * 104729 + 11 + region * 7)); w.version++;
  }
  // A secret room: a closed chamber with a prize in the middle and the portals at its end.
  const ROOM = { x0: 8, x1: 92, y0: 18, y1: 46 };
  function chamber(w, region, home, r, set, stamp) {
    const x0 = region * REGION_W; for (let y = 2; y < MAP_H - 2; y++) for (let x = 2; x < 212; x++) if (x < ROOM.x0 - 4 || x >= ROOM.x1 || y < ROOM.y0 + Math.round(Math.sin(x * .21) * 1.4) || y >= ROOM.y1 + Math.round(Math.sin(x * .17 + 2) * 1.4)) set(x0 + x, y, SOLID);
    const cx = x0 + 44, cy = MID; stamp(['  ############  ', '  WWWW....WWWW  ', ' .............. ', ' .............. ', ' .............. ', ' .............. ', '  WWWW....WWWW  ', '  ############  '], cx - 8, cy - 4, '', home.built ? 0 : home.stuff);
    home.room.forEach(([kind, dx, dy, who]) => w.marks.push({ kind, who, x: (cx + dx + .5) * TILE, y: (cy + dy) * TILE, region, prize: true }));
  }
  // Fills a region that is left behind: nobody comes back to it.
  function wipe(w, region) { const x0 = region * REGION_W; for (let y = 0; y < MAP_H; y++) w.tiles.fill(SOLID, y * MAP_W + x0, y * MAP_W + x0 + REGION_W); for (const key of w.hp.keys()) if (Math.floor(key % MAP_W / REGION_W) === region) w.hp.delete(key); w.decor[region] = []; w.marks = w.marks.filter(m => m.region !== region); w.traps = w.traps.filter(t => t.region !== region); w.changed.length = 0; w.version++; }
  const tile = (w, tx, ty) => tx < 0 || ty < 0 || tx >= MAP_W || ty >= MAP_H ? SOLID : w.tiles[ty * MAP_W + tx];
  const solidAt = (w, x, y) => tile(w, Math.floor(x / TILE), Math.floor(y / TILE)) !== EMPTY;
  const boxHits = (w, x, y, hw, hh) => { for (let ty = Math.floor((y - hh) / TILE); ty <= Math.floor((y + hh) / TILE); ty++) for (let tx = Math.floor((x - hw) / TILE); tx <= Math.floor((x + hw) / TILE); tx++) if (tile(w, tx, ty)) return true; return false; };
  // Moves a box and slides along walls. Returns which sides touched.
  function slide(w, o, dx, dy, hw, hh) { let hit = 0; if (dx) { if (!boxHits(w, o.x + dx, o.y, hw, hh)) o.x += dx; else hit |= 1; } if (dy) { if (!boxHits(w, o.x, o.y + dy, hw, hh)) o.y += dy; else hit |= 2; } return hit; }
  function sight(w, x0, y0, x1, y1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 7); for (let i = 1; i < n; i++) if (solidAt(w, x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false; return true; }
  function rayLength(w, x, y, dir, max) { for (let d = 0; d < max; d += 4) if (solidAt(w, x + dir * d, y)) return d; return max; }
  function clearTile(w, i) { w.tiles[i] = EMPTY; w.hp.delete(i); w.version++; w.changed.push(i); }
  // Steps to reach a tile from every tile near it: enemies use it to go round walls.
  function flow(w, tx, ty, rx = 34, ry = 26, out) {
    const x0 = Math.max(0, tx - rx), y0 = Math.max(0, ty - ry), W = Math.min(MAP_W, tx + rx + 1) - x0, H = Math.min(MAP_H, ty + ry + 1) - y0, dist = out?.dist?.length === W * H ? out.dist : new Int16Array(W * H), queue = []; dist.fill(-1); const s = (ty - y0) * W + tx - x0; dist[s] = 0; queue.push(s);
    for (let q = 0; q < queue.length; q++) { const i = queue[q], x = i % W, y = (i - x) / W, d = dist[i] + 1; if (x && dist[i - 1] < 0 && !w.tiles[(y0 + y) * MAP_W + x0 + x - 1]) { dist[i - 1] = d; queue.push(i - 1); } if (x < W - 1 && dist[i + 1] < 0 && !w.tiles[(y0 + y) * MAP_W + x0 + x + 1]) { dist[i + 1] = d; queue.push(i + 1); } if (y && dist[i - W] < 0 && !w.tiles[(y0 + y - 1) * MAP_W + x0 + x]) { dist[i - W] = d; queue.push(i - W); } if (y < H - 1 && dist[i + W] < 0 && !w.tiles[(y0 + y + 1) * MAP_W + x0 + x]) { dist[i + W] = d; queue.push(i + W); } }
    return { x0, y0, W, H, dist };
  }
  function downhill(f, x, y) { // Direction of the next step, or null.
    const tx = Math.floor(x / TILE) - f.x0, ty = Math.floor(y / TILE) - f.y0, at = (a, b) => a < 0 || b < 0 || a >= f.W || b >= f.H ? -1 : f.dist[b * f.W + a]; let best = at(tx, ty), go = null; if (best <= 0) return null;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const d = at(tx + a, ty + b); if (d >= 0 && d < best) { best = d; go = [tx + a, ty + b]; } } if (!go) return null; const dx = (go[0] + f.x0 + .5) * TILE - x, dy = (go[1] + f.y0 + .5) * TILE - y, l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l];
  }

  // How the enemies of each place attack. All of them give a warning: a pause, a line or a light that grows.
  const nose = f => f.x + f.dir * data.FOES[f.kind].size[0] * .42, look = f => data.FOES[f.kind].look === 'veil' ? 'veil' : 'ember', quick = g => 1 + .014 * g.threat;
  const ready$1 = (g, f, dt) => (f.wait -= dt) < 0 && f.clear && seen(g, f, -50);
  const face = (g, f) => { f.dir = Math.sign(g.mark.x - f.x) || 1; };
  // The large ones leave room to each other, so that each can be told apart.
  function spread(g, f, dt) { const [w, h] = data.FOES[f.kind].size; if (w < 60) return; for (const o of g.foes) { const s = data.FOES[o.kind].size; if (o === f || o.gone || !s || s[0] < 60) continue; const dx = f.x - o.x, dy = f.y - o.y, X = (w + s[0]) * .45, Y = (h + s[1]) * .55; if (Math.abs(dx) < X && Math.abs(dy) < Y) walk(g, f, (Math.sign(dx) || 1) * 16 * dt, (Math.sign(dy) || (f.id > o.id ? 1 : -1)) * 52 * dt); } }
  // Goes near the ship and stays at `gap` from it, on its height.
  function hover(g, f, dt, v, gap) { spread(g, f, dt); const d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (d > gap || !f.clear) { chase(g, f, v, dt); return; } face(g, f); heading(g, f); walk(g, f, d < gap * .7 ? -f.dir * v * dt : 0, Math.sign(g.mark.y - f.y) * v * .45 * dt); }
  // Those that shoot. `wind`: seconds of warning; then `n` rounds, one every `beat`; then it rests.
  const shoot = (g, f, a, v, r, y = 0, back = 0) => bullet(g, nose(f) - f.dir * back, f.y + y, a, v * quick(g), r, look(f));
  const GUNS = {
    pulse: { gap: 135, wind: .5, n: 1, beat: 0, rest: 3.8, round: (g, f) => shoot(g, f, aim(g, f), 150, 4) },
    // Two at a time, over and under its axis: between them there is room.
    twin: { gap: 165, wind: .45, n: 2, beat: .28, rest: 3, round: (g, f) => { for (const y of [-1, 1]) shoot(g, f, f.a, 128, 3.5, y * data.FOES[f.kind].size[1] * .36); } },
    fan: { gap: 185, wind: .8, n: 1, beat: 0, rest: 3.3, round: (g, f) => { for (let i = -2; i < 3; i++) shoot(g, f, aim(g, f) + i * .22, 112, 4); } },
    sway: { gap: 170, wind: .5, n: 3, beat: .3, rest: 3.2, round: (g, f) => { const b = shoot(g, f, f.a, 98, 4.5); if (b) b.sway = 95; } },
    barrage: { gap: 200, wind: .6, n: 3, beat: .2, rest: 3.2, round: (g, f, i) => shoot(g, f, aim(g, f), 145, 5, -14, i * 18) },
    burst: { gap: 95, wind: .6, n: 1, beat: 0, rest: 3.6, round: (g, f) => { for (let i = 0; i < 8; i++) bullet(g, f.x, f.y, i * Math.PI / 4 + f.seed, 86 * quick(g), 3, look(f)); } },
    // They stop in the air and stay there for a while.
    mines: { gap: 160, wind: .4, n: 3, beat: .25, rest: 4.6, round: (g, f, i) => { const b = bullet(g, f.x, f.y + 10, aim(g, f) + (i - 1) * .55, 190, 5.5, look(f)); if (b) b.brake = 1.7; } },
  };
  const gunner = k => (g, f, dt, v) => {
    if (f.wind > 0) { face(g, f); if ((f.wind -= dt) <= 0) { f.a = aim(g, f); f.left = k.n; f.beat = 0; } return; }
    if (f.left > 0) { if ((f.beat -= dt) <= 0) { f.beat = k.beat; k.round(g, f, k.n - f.left); f.left--; } return; }
    hover(g, f, dt, v, k.gap); if (ready$1(g, f, dt)) { f.wait = k.rest; f.wind = f.full = k.wind; }
  };
  // Those that throw themselves at the ship: a line shows the way, they step back and go.
  const rusher = ({ mark, back, speed, time, rest }) => (g, f, dt, v) => {
    if (f.dash > 0) { f.dash -= dt; if (walk(g, f, Math.cos(f.a) * speed * dt, Math.sin(f.a) * speed * dt)) f.dash = 0; return; }
    if (f.mark > 0) { walk(g, f, -Math.cos(f.a) * back * dt, -Math.sin(f.a) * back * dt); if ((f.mark -= dt) <= 0) f.dash = time; return; }
    chase(g, f, v, dt, .2); if (ready$1(g, f, dt)) { f.wait = rest; f.mark = mark; f.a = aim(g, f); face(g, f); }
  };
  const HABITS = {
    ...Object.fromEntries(Object.entries(GUNS).map(([id, k]) => [id, gunner(k)])),
    charge: rusher({ mark: .6, back: 42, speed: 265, time: .62, rest: 3.1 }), ram: rusher({ mark: .7, back: 0, speed: 205, time: 1.5, rest: 3.8 }),
    // Crosses the screen in wide curves and comes back.
    wave(g, f, dt, v) { heading(g, f); if (!f.clear) { chase(g, f, v, dt); return; } const d = g.mark.x - f.x; if (Math.sign(d) !== f.dir && Math.abs(d) > 170) f.dir *= -1; if (walk(g, f, f.dir * v * dt, (Math.cos(f.t * 3.1 + f.seed) * 105 + Math.max(-1, Math.min(1, (g.mark.y - f.y) / 40)) * 34) * dt) & 1) f.dir *= -1; },
    // Gives birth to three, and not for ever.
    mother(g, f, dt, v) { if (f.wind > 0) { if ((f.wind -= dt) <= 0 && g.foes.length < 400) for (let i = -1; i < 2; i++) spawn(g, data.FOES[f.kind].lays, f.x, f.y + i * 13, { dir: f.dir, wait: .8 + i * .3, plain: true, child: true }); return; } hover(g, f, dt, v, 190); if (ready$1(g, f, dt) && (f.born || 0) < 4) { f.wait = 5.4; f.wind = f.full = .7; f.born = (f.born || 0) + 1; } },
    // A thin line first, and then the beam. The walls stop it, and to destroy it in time puts it out.
    ray(g, f, dt, v) { if (f.wind > 0) { f.wind -= dt; return; } hover(g, f, dt, v, 230); if (Math.abs(g.mark.y - f.y) < 26 && g.lashes.length < 5 && ready$1(g, f, dt)) { const x = nose(f), len = rayLength(g.world, x, f.y, f.dir, 620); if (len < 60) return; f.wait = 4.6; f.wind = f.full = 1.2; g.lashes.push({ x, y: f.y, h: 6, dir: f.dir, len, by: f, t: 0, warn: .85, life: 1.25, dmg: .6, look: data.FOES[f.kind].look }); } },
  };

  // What has to be done in each region before its boss shows up. Three steps in all of them: `g.beacons[region]` counts them.
  const STEPS = 3, RELAY = { reach: 120, time: 9 }, MAST = { reach: 170, time: 13 }, PROBE = { reach: 200, need: r => 7 + r * 8 };
  const dock = r => ({ x: (r * REGION_W + 170) * TILE, y: MID * TILE }); // Where the shuttle waits and the freighter goes.
  const away = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

  const ROUNDS = 2; // missions in each region
  // Two different missions in each region, never the same one twice in a row. The first of all is a simple one.
  function pickMissions(rng) {
    const all = Object.keys(data.MISSIONS), mix = list => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
    const first = mix(all.filter(id => data.MISSIONS[id].first))[0]; const out = [first]; let bag = mix(all.filter(id => id !== first)); while (out.length < LEGS * ROUNDS) { if (!bag.length) bag = mix([...all]); const i = Math.max(0, bag.findIndex(id => id !== out.at(-1) && (out.length !== 1 || data.MISSIONS[id].first))); out.push(bag.splice(i, 1)[0]); } return out;
  }
  // Places what the current mission of a region needs.
  function setMission(g, region) {
    g.missions[region] = g.plan[(region * ROUNDS + g.round[region]) % g.plan.length]; const since = depth(g, region) * data.REGION_TIME, names = g.names.length ? g.names : (g.names = [...data.ACES]); {
      const id = g.missions[region], sites = g.world.marks.filter(m => m.kind === 'beacon' && m.region === region && m.turn === g.round[region]);
      for (const m of sites) {
        const at = { x: m.x, y: m.y, region, t: 0, still: true };
        if (id === 'beacons') g.items.push({ ...at, kind: 'beacon' }); if (id === 'relay') g.items.push({ ...at, kind: 'relay', charge: 0 }); if (id === 'rescue') g.items.push({ ...at, kind: 'capsule' }); if (id === 'escort') g.items.push({ ...at, kind: g.rng() < .5 ? 'repair' : 'pulse' });
        if (id === 'defend') { const hp = 150 * Math.sqrt(data.RISE.hp(since)); g.items.push({ ...at, kind: 'mast', charge: 0, hp, maxHp: hp, lost: 0, flash: 0 }); } if (id === 'harvest') g.items.push({ ...at, kind: 'probe', charge: 0 }); if (id === 'charge') g.items.push({ ...at, kind: 'bomb' });
        if (id === 'courier') spawn(g, 'courier', m.x, m.y, { region, goal: true, plain: true }); if (id === 'rifts') spawn(g, 'rift', m.x, m.y, { region, goal: true, shut: true });
        if (id === 'sabotage') spawn(g, 'generator', m.x, m.y, { region, goal: true });
        if (id === 'hunt') { const f = spawn(g, one(g, home(g, region).elites), m.x, m.y, { region, goal: true, asleep: true }); f.name = names.splice(Math.floor(g.rng() * names.length), 1)[0] || 'As'; f.hp = f.maxHp = data.FOES[f.kind].hp * data.RISE.hp(since + 45) * 1.15; }
      }
      // The shuttle waits by the gate; for the unstable charges, in the empty place that is nearest to all of them.
      if (id === 'charge') { const free = g.world.marks.filter(m => m.kind === 'beacon' && m.region === region && m.turn !== g.round[region]), far = m => sites.reduce((n, q) => n + away(m, q), 0); g.depot = free.length ? free.reduce((a, b) => far(b) < far(a) ? b : a) : dock(region); for (const o of g.items) if (o.lit && away(o, g.depot) < 20) o.gone = true; }
      if (id === 'rescue' || id === 'charge') { const { x, y } = id === 'charge' ? g.depot : dock(region); g.items.push({ kind: 'shuttle', x, y, region, t: 0, still: true }); }
    }
  }
  function advance(g, region, x, y) {
    const n = ++g.beacons[region]; g.steps++; for (let i = 0; i < 8; i++) shard(g, x + (g.rng() - .5) * 30, y + (g.rng() - .5) * 20, 1.5 + grade(g, region) * 2); g.credits += 3; earn(g, data.CORES.step, x, y); if (n === STEPS) { earn(g, data.CORES.mission, x, y); emit(g, 'missiondone', { id: g.missions[region] }); } emit(g, 'beacon', { x, y, count: n, mission: g.missions[region] });
    if (n >= STEPS && g.round[region] < ROUNDS - 1) { g.round[region]++; g.beacons[region] = 0; g.hauler = null; setMission(g, region); emit(g, 'mission', { region, id: g.missions[region] }); }
  }
  // Items of the missions. True when the item is one of them.
  function missionItem(g, o, dt) {
    const p = g.player, d = away(o, p);
    if (o.kind === 'beacon') { if (d < 32 && !o.lit) { o.lit = true; advance(g, o.region, o.x, o.y); } return true; }
    if (o.kind === 'relay') { if (o.lit) return true; o.near = d < RELAY.reach; if (o.near) { if (!o.charge) emit(g, 'relay', { x: o.x, y: o.y }); o.charge += dt / RELAY.time; g.heat = 1.55; } else o.charge = Math.max(0, o.charge - dt * .04); if (o.charge >= 1) { o.lit = true; advance(g, o.region, o.x, o.y); } return true; }
    if (o.kind === 'capsule') { if (d < 24 && o.t > 1.4) { o.gone = true; g.cargo++; emit(g, 'capsule', { x: o.x, y: o.y, count: g.cargo }); } return true; }
    if (o.kind === 'mast') {
      if (o.lit) return true; o.flash -= dt; if (o.lost > 0) { o.near = false; if ((o.lost -= dt) <= 0) o.hp = o.maxHp; return true; } o.near = d < MAST.reach; if (!o.near) { o.hp = Math.min(o.maxHp, o.hp + o.maxHp * .03 * dt); return true; }
      if (!o.charge) emit(g, 'mast', { x: o.x, y: o.y }); o.charge += dt / MAST.time; g.heat = 1.7; if (o.charge >= 1) { o.lit = true; advance(g, o.region, o.x, o.y); } return true;
    }
    if (o.kind === 'probe') { if (o.lit) return true; o.near = d < PROBE.reach; if (o.near) { g.heat = 1.6; if (!o.told) { o.told = true; emit(g, 'probe', { x: o.x, y: o.y }); } } if (o.charge >= .999) { o.lit = true; advance(g, o.region, o.x, o.y); } return true; }
    if (o.kind === 'bomb') { if (d < 24 && o.t > 1 && !g.load) { o.gone = true; const to = g.items.find(q => q.kind === 'shuttle' && q.region === o.region && !q.gone) || dock(o.region), m = flow(g.world, Math.floor(to.x / TILE), Math.floor(to.y / TILE), 172, 64), n = m.dist[(Math.floor(o.y / TILE) - m.y0) * m.W + Math.floor(o.x / TILE) - m.x0] || 0, life = 18 + Math.max(n, Math.hypot(to.x - o.x, to.y - o.y) / TILE) * TILE / 95; g.load = { t: 0, life, x: o.x, y: o.y, region: o.region }; emit(g, 'loaded', { x: o.x, y: o.y, life }); } return true; }
    if (o.kind === 'shuttle') { if (d < 60 && g.load && g.here === o.region) { g.load = null; o.gone = g.beacons[o.region] + 1 >= STEPS; advance(g, o.region, o.x, o.y); } if (d < 60 && g.cargo && g.here === o.region) { const n = g.cargo; g.cargo = 0; o.gone = g.beacons[o.region] + n >= STEPS; for (let i = 0; i < n; i++) advance(g, o.region, o.x, o.y); } return true; }
    return false;
  }
  function dropCapsule(g) { if (!g.cargo) return; g.cargo--; g.items.push({ kind: 'capsule', x: g.player.x, y: g.player.y, region: g.here, t: 0, still: true }); emit(g, 'dropped'); }
  // The unstable charge on board: it goes off when its time ends, and another one is waiting where it was.
  function stepLoad(g, dt) { const l = g.load; if (!l) return; if ((l.t += dt) < l.life) return; const p = g.player; g.load = null; g.items.push({ kind: 'bomb', x: l.x, y: l.y, region: l.region, t: 0, still: true }); emit(g, 'boom', { x: p.x, y: p.y, r: 40, kind: 'cargo' }); emit(g, 'burnt'); p.inv = 0; hurt(g, 26, 'charge'); blast(g, p.x, p.y, 130, 120); }
  // What enemies go for instead of the ship: the freighter, or the mast that is being defended.
  const ward = g => g.hauler ? g.hauler.lost > 0 ? null : g.hauler : g.missions[g.here] === 'defend' && g.items.find(o => o.kind === 'mast' && o.near && !o.lit && !(o.lost > 0)) || null;
  function hitMast(g, o, amount) { o.hp -= amount; o.flash = .1; if (o.hp <= 0) { o.lost = 4; o.charge = 0; emit(g, 'boom', { x: o.x, y: o.y, r: 26, kind: 'cargo' }); emit(g, 'fallen'); } }
  // Whoever dies in the circle of a probe charges it. Those that fall further away, with the ship inside, count less: strong ships let nobody come close.
  function reap(g, f) { if (g.missions[g.here] !== 'harvest' || !data.FOES[f.kind].xp) return; const o = g.items.find(q => q.kind === 'probe' && !q.lit && (q.near || away(q, f) < PROBE.reach)); if (!o) return; o.charge += (away(o, f) < PROBE.reach ? 1 : .35) * (data.FOES[f.kind].elite ? 6 : f.champ ? 3 : 1) / PROBE.need(grade(g)); emit(g, 'reap', { x: f.x, y: f.y, to: o }); }
  // The freighter of the escort: it follows the open way to the gate while the ship is near.
  function stepHauler(g, dt) {
    const r = g.here, h = g.hauler; if (g.missions[r] !== 'escort' || g.beacons[r] >= STEPS) { if (h && h.region !== r) g.hauler = null; return; }
    if (!h) { const max = 240 * Math.sqrt(data.RISE.hp(clock(g))); const from = g.world.marks.filter(m => m.kind === 'beacon' && m.region === r && m.turn === g.round[r]).reduce((a, m) => m.x < a.x ? m : a); g.hauler = { x: from.x, y: from.y, dir: 1, hp: max, maxHp: max, region: r, t: 0, wait: 0, back: null, version: -1, flash: 0 }; return; }
    h.t += dt; h.flash -= dt; if (h.lost > 0) { if ((h.lost -= dt) <= 0) { h.x = h.back.x; h.y = h.back.y; h.hp = h.maxHp; } return; }
    if (h.version !== g.world.version && (h.wait -= dt) <= 0) { const to = dock(r); h.wait = 1; h.version = g.world.version; h.map = flow(g.world, Math.floor(to.x / TILE), Math.floor(to.y / TILE), 172, 64); h.back ||= { x: h.x, y: h.y }; h.full ||= Math.max(1, steps(h)); }
    if (!h.map) return; h.moving = away(h, g.player) < 270; if (h.moving) { const d = downhill(h.map, h.x, h.y); if (d) { h.vx = (h.vx || 0) + (d[0] * 60 - (h.vx || 0)) * Math.min(1, 5 * dt); h.vy = (h.vy || 0) + (d[1] * 60 - (h.vy || 0)) * Math.min(1, 5 * dt); slide(g.world, h, h.vx * dt, h.vy * dt, 7, 6); if (Math.abs(h.vx) > 12) h.dir = Math.sign(h.vx); } const now = steps(h); if (now > 0) h.left = now; else if (away(h, dock(r)) < 40) h.left = 0; const done = 1 - (h.left ?? h.full) / h.full, next = (g.beacons[r] + 1) / STEPS; if (done >= next - .012) { h.back = { x: h.x, y: h.y }; h.hp = Math.min(h.maxHp, h.hp + h.maxHp * .4); advance(g, r, h.x, h.y); if (!g.hauler) return; } }
  }
  const steps = h => { const x = Math.floor(h.x / TILE) - h.map.x0, y = Math.floor(h.y / TILE) - h.map.y0; return x < 0 || y < 0 || x >= h.map.W || y >= h.map.H ? 0 : Math.max(0, h.map.dist[y * h.map.W + x]); };
  function hitHauler(g, amount) { const h = g.hauler; if (!h || h.lost > 0) return; h.hp -= amount; h.flash = .1; if (h.hp <= 0) { h.lost = 3; emit(g, 'boom', { x: h.x, y: h.y, r: 26, kind: 'cargo' }); emit(g, 'lost'); } }
  // Where to go now: the nearest pending step.
  function goalOf(g) {
    const p = g.player, r = g.here, id = g.missions[r], pick = (list, kind) => { if (!list.length) return null; const o = list.reduce((a, b) => away(b, p) < away(a, p) ? b : a); return { x: o.x, y: o.y, kind, of: o }; };
    const site = { beacons: 'beacon', relay: 'relay', defend: 'mast', harvest: 'probe' }[id]; if (site) return pick(g.items.filter(o => o.kind === site && !o.lit && o.region === r), id);
    if (id === 'charge') { const to = g.items.find(o => o.kind === 'shuttle' && o.region === r) || dock(r); return !g.load && pick(g.items.filter(o => o.kind === 'bomb' && o.region === r && !o.gone), 'bomb') || { x: to.x, y: to.y, kind: 'shuttle' }; }
    if (['sabotage', 'hunt', 'courier', 'rifts'].includes(id)) return pick(g.foes.filter(f => f.goal && f.region === r && !f.gone), id); if (id === 'rescue') return pick(g.items.filter(o => o.kind === 'capsule' && o.region === r && !o.gone), 'capsule') || { ...dock(r), kind: 'shuttle' };
    const h = g.hauler; return h ? { x: h.x, y: h.y, kind: 'escort', of: h } : { ...dock(r), kind: 'shuttle' };
  }

  // The Devourer: at thirty minutes, and ten more for each region left behind, it comes for the ship and does not stop. Walls do not hold it and it goes through the
  // portals. Its hide turns almost everything away; it has to be cracked, and killed while it is open. Numbers in data/routes.js.
  // It wakes a minute before, arrives, and follows the ship to the next leg a few seconds later.
  function stepHunt(g, dt) {
    if (g.beast || g.slain) return; const left = g.doom - g.time;
    if (!g.woken && left < data.DEVOURER.warn && g.time > 1) { g.woken = true; emit(g, 'wake', { left: Math.ceil(left) }); } if (left > 0) return;
    g.scent ||= { wait: 0 }; if ((g.scent.wait -= dt) > 0) return; const s = g.scent, p = g.player, first = s.hp == null, x = p.x - p.dir * (g.view.w + 170), f = spawn(g, 'devourer', x, clamp(p.y, 90, 900), { plain: true, crack: s.crack || 0, open: 0, inhale: 0, wait: 2.4, a: p.dir > 0 ? 0 : Math.PI, dir: p.dir });
    if (!first) { f.hp = s.hp; f.t = s.t; } g.beast = f; g.scent = null; g.event = null; for (const o of g.foes) if (o.kind === 'keeper') o.gone = true; emit(g, first ? 'beast' : 'beastback', { x: f.x, y: f.y });
  }
  // Every region left behind puts it further away, until it has arrived.
  function shake(g) { if (g.beast || g.slain || g.scent) return; const more = data.DEVOURER.extra + data.DEVOURER.perk * (g.perks.trail || 0), lost = g.woken; g.doom += more; g.woken = false; emit(g, 'trail', { more, lost }); }
  // How much of a blow gets through, and what it does to the hide.
  function crack(g, f, crit, id) {
    if (f.open > 0) return 1; const k = g.scale ? data.DEVOURER.scale : 1; f.crack += k * (id === 'dark' ? data.DEVOURER.dark : id === 'reflect' ? data.DEVOURER.bite : crit ? data.DEVOURER.crit : 0);
    if (f.crack >= 1) { f.crack = 0; f.open = data.DEVOURER.open; f.dash = f.mark = f.inhale = 0; emit(g, 'beastopen', { x: f.x, y: f.y }); return 1; } return data.DEVOURER.closed;
  }
  function slay(g, f) {
    g.beast = null; g.slain = true; g.bullets.length = g.lashes.length = g.zones.length = 0; g.player.hull = stats(g).hull; for (let i = 0; i < 8; i++) drop(g, f.x + Math.cos(i * .785) * 60, f.y + Math.sin(i * .785) * 36, 'core', data.CORES.devourer / 8);
    const p = g.player, inside = within(g.here, f.x, f.y, 90), x = inside ? f.x : p.x, y = inside ? f.y : p.y; drop(g, p.x + p.dir * 40, p.y, 'jewel'); tearPortal(g, data.STAGE.maw, x, y); emit(g, 'slain', { x: f.x, y: f.y });
  }
  const THINK$1 = {
    devourer(g, f, dt, v) {
      const p = g.mark || g.player, d = Math.hypot(p.x - f.x, p.y - f.y), rage = f.hp < f.maxHp * .5, deep = 1 + Math.min(.7, f.t / 260), go = (a, k) => { f.x += Math.cos(a) * k * dt; f.y += Math.sin(a) * k * dt; }; f.wait -= dt; f.phase = rage ? 2 : 1;
      if (f.open > 0) { f.open -= dt; f.core = true; go(aim(g, f), v * .3); if (Math.abs(p.x - f.x) > 40) f.dir = Math.sign(p.x - f.x); if (f.open <= 0) { f.core = false; f.wait = .8; emit(g, 'beastshut', { x: f.x, y: f.y }); } if (f.wait < 0) { f.wait = 1.5; for (let i = 0; i < 9; i++) bullet(g, f.x, f.y, aim(g, f) + (i - 4) * .3, 96, 4, 'veil'); } return; }
      f.crack = Math.max(0, f.crack - data.DEVOURER.mend * dt); f.hp = Math.min(f.maxHp, f.hp + f.maxHp * data.DEVOURER.heal * dt);
      if (f.dash > 0) { f.dash -= dt; go(f.a, 380 * deep); return; } if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) { f.dash = .95; emit(g, 'lash'); } return; }
      if (f.inhale > 0) { f.inhale -= dt; f.dir = Math.sign(p.x - f.x) || 1; go(aim(g, f), v * .5); if ((f.puff = (f.puff || 0) - dt) < 0) { f.puff = .3; f.turn = (f.turn || 0) + .5; for (let i = 0; i < 4; i++) bullet(g, f.x, f.y, f.turn + i * 1.5708, 84, 4, 'veil'); } return; }
      // It turns slowly: whoever flies round it gets behind its jaws.
      f.a = turnTo(f.a ?? aim(g, f), aim(g, f), (d > 420 ? 3 : 1.25) * dt); go(f.a, v * deep * (d > 640 ? 2.6 : d > 330 ? 1.5 : 1)); if (Math.abs(Math.cos(f.a)) > .15) f.dir = Math.sign(Math.cos(f.a)); if (f.wait > 0 || d > 620) return;
      const n = f.beat = (f.beat || 0) + 1, act = n % 5, mouth = f.x + f.dir * 130;
      if (act === 1 || act === 3 && rage) { f.mark = rage ? .65 : .85; f.a = aim(g, f); f.dir = Math.sign(Math.cos(f.a)) || 1; f.wait = rage ? 1.1 : 1.8; emit(g, 'warn'); }
      else if (act === 2) { f.dir = Math.sign(p.x - f.x) || 1; for (const q of rage ? [-70, 0, 70] : [0]) g.lashes.push({ y: p.y + q, h: rage ? 16 : 24, t: 0, warn: 1.1, life: 1.9, x: f.x + f.dir * 130, dir: f.dir, look: 'green', dmg: 1.3 }); emit(g, 'warn'); f.wait = 2.6; }
      else if (act === 3) { for (let i = 0; i < 6; i++) spawn(g, i % 2 ? 'spore' : 'parasite', mouth, f.y + (i - 2.5) * 16, { a: aim(g, f) + (i - 2.5) * .4, dir: f.dir, wave: 30, plain: true }); f.wait = 1.7; }
      else if (act === 4) { f.inhale = 3; emit(g, 'gravity'); f.wait = 1; }
      else { const m = 30, hole = Math.floor(g.rng() * m); for (const w of rage ? [0, 1] : [0]) for (let i = 0; i < m; i++) if ((i - hole + w * 9 + m) % m > 4) bullet(g, f.x, f.y, i / m * 6.2832, 104 - w * 26, 4, 'veil'); f.wait = 1.5; }
    },
  };

  // The way of the run: which two portals open after each boss, and what happens on going through one.
  // `g.route[leg]` is the region of each leg, and `g.depths[leg]` its step: how hard it is. The way back does not exist.
  // `hold`: seconds inside before it takes the ship, so that whoever flies past at full speed does not go in by accident.
  const PORTAL = { w: 34, h: 58, wait: 1.1, hold: .45 };
  const MAIN = [0, 1, 2, 3]; // The way a test or a tool takes when it does not say.
  const home = (g, leg = g.here) => data.STAGES[g.route[leg]];
  const depth = (g, leg = g.here) => g.depths[leg], grade = (g, leg = g.here) => data.gradeAt(g.depths[leg]), crowdOf = g => home(g).room ? [0, 0] : data.crowdAt(depth(g));
  const bossLife = (kind, d) => data.FOES[kind].hp * data.bossAt(d) / data.BOSS_HP[Math.min(data.FOES[kind].at, 3)];
  const regions = route => route.filter(k => !data.STAGES[k].room);
  const depthsOf = route => route.map((_, i) => data.STAGES[route[i]].room ? regions(route.slice(0, i)).length : regions(route.slice(0, i + 1)).length - 1);
  const dice = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  // The secret way that the regions taken so far have opened, if there is one that has not been used.
  function secretOf(route) { const names = regions(route).map(k => data.STAGES[k].id), hit = data.SECRETS.find(s => !route.includes(data.STAGE[s.to]) && s.path.length <= names.length && s.path.every((id, i) => names[names.length - s.path.length + i] === id)); return hit && !data.STAGES[route.at(-1)].room ? data.STAGE[hit.to] : null; }
  // Where the two portals of this leg lead: { to: region or 'win', secret }.
  function choices(g) {
    const route = g.route, next = regions(route).length, r = dice(g.seed * 97 + next * 13 + 5), last = regions(route).slice(-2), fits = s => s.at && (next < data.WAY ? s.at.includes(next) : s.at.some(n => n > 0)) || s.needs && g.known[s.needs] && next > data.WAY;
    if (route.length >= LEGS - 2) return [{ to: 'win' }]; let pool = data.STAGES.map((s, i) => i).filter(i => !data.STAGES[i].room && fits(data.STAGES[i])), fresh = pool.filter(i => !last.includes(i)); if (fresh.length >= data.OPTIONS) pool = fresh; for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    // The secret region comes first of all once it is open. If a step had a single region, any other one fills the gap.
    pool.sort((a, b) => !!data.STAGES[b].needs && !route.includes(b) ? 1 : !!data.STAGES[a].needs && !route.includes(a) ? -1 : 0); if (pool.length < data.OPTIONS) pool.push(...data.STAGES.map((s, i) => i).filter(i => data.STAGES[i].at && !data.STAGES[i].at.includes(0) && !pool.includes(i)));
    const out = next < data.WAY ? pool.slice(0, data.OPTIONS).map(to => ({ to })) : [{ to: 'win' }, { to: pool[0] }], hidden = secretOf(route); if (hidden != null) out[1] = { to: hidden, secret: true }; return r() < .5 ? out : out.reverse();
  }
  function openPortals(g, leg = g.here) { const x = (leg * REGION_W + (home(g, leg).room ? ROOM.x1 - 7 : 203)) * TILE, all = choices(g), gap = home(g, leg).room ? 7 : 13; all.forEach((o, i) => g.portals.push({ ...o, x, y: (MID + (all.length > 1 ? (i ? gap : -gap) : 0)) * TILE, leg, t: 0 })); }
  // A portal in the open, near a point the ship can reach.
  function tearPortal(g, to, x, y) { const p = g.player, m = g.flow; let best = null; for (let i = 0; i < 90; i++) { const a = i * 2.4, d = 60 + i * 3, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * .8, tx = Math.floor(px / TILE) - m.x0, ty = Math.floor(py / TILE) - m.y0, k = tx >= 0 && ty >= 0 && tx < m.W && ty < m.H ? m.dist[ty * m.W + tx] : -1; if (k < 0 || solid(g, px, py - 40) || solid(g, px, py + 40) || Math.hypot(px - p.x, py - p.y) < 90) continue; best = [px, py]; break; } best ||= [p.x + p.dir * 100, p.y]; g.portals.push({ to, secret: false, torn: true, x: best[0], y: best[1], leg: g.here, t: 0 }); }
  function stepPortals(g, dt) { const p = g.player; for (const o of g.portals) { o.t += dt; const inside = o.t > PORTAL.wait && ((p.x - o.x) / PORTAL.w) ** 2 + ((p.y - o.y) / PORTAL.h) ** 2 < .9; o.held = inside ? (o.held || 0) + dt : Math.max(0, (o.held || 0) - dt * 2); if (o.held > PORTAL.hold) { cross(g, o); return; } } }
  // Everything of the leg that is left behind disappears, and the next one is built.
  function cross(g, o) {
    const p = g.player; if (o.to === 'win') { g.state = 'win'; emit(g, 'win'); return; } if (!home(g).room) shake(g); const old = g.here, leg = old + 1, beast = g.beast; g.route.push(o.to); g.depths = depthsOf(g.route); const s = data.STAGES[o.to];
    buildRegion(g.world, leg, o.to); wipe(g.world, old); g.here = leg; g.stage = leg; g.portals.length = 0; g.foes.length = g.shots.length = g.bullets.length = g.items.length = g.lines.length = g.beams.length = g.lashes.length = g.zones.length = g.darks.length = 0;
    p.x = (leg * REGION_W + (s.room ? ROOM.x0 + 4 : 12)) * TILE; p.y = MID * TILE; p.dir = 1; p.vx = 54; p.vy = 0; p.inv = Math.max(p.inv, 1.4); p.trail.length = 0; for (const q of [...g.options, ...g.allies]) { q.x = p.x - 20; q.y = p.y; } g.shards = g.shards.filter(q => q.pulled); for (const q of g.shards) { q.x = p.x - 60 - g.rng() * 60; q.y = p.y + (g.rng() - .5) * 90; }
    Object.assign(g, { stay: 0, eventWait: 16, event: null, dark: 0, cargo: 0, load: null, hauler: null, depot: null, decoy: null, pull: 0, warned: false, note: 0, spawnWait: 1.2 }); g.round[leg] = g.beacons[leg] = g.bossOf[leg] = 0; g.flow = flow(g.world, Math.floor(p.x / TILE), MID, 42, 30); g.flowWait = .22;
    if (beast && !beast.gone) { g.beast = null; g.scent = { hp: beast.hp, t: beast.t, crack: beast.crack, wait: 6 }; }
    settle(g, leg); emit(g, 'cross', { x: p.x, y: p.y, to: o.to, secret: !!o.secret }); emit(g, 'stage', { index: leg, kind: o.to, depth: g.depths[leg] }); arrive(g, leg);
  }
  // What a leg starts with: its first mission, or in a secret room the portals at its end.
  function arrive(g, leg) { if (home(g, leg).room) { g.bossOf[leg] = 2; g.beacons[leg] = STEPS; openPortals(g, leg); } else setMission(g, leg); }
  const nextPortal = g => g.portals.reduce((a, b) => !a || Math.hypot(b.x - g.player.x, b.y - g.player.y) < Math.hypot(a.x - g.player.x, a.y - g.player.y) ? b : a, null);

  // The surprises of the way: one at a time, with a pause between them. All the numbers are in src/datos.
  const zone$1 = (g, x, y, r, warn, look, dmg) => g.zones.push({ x, y, r, warn, t: 0, life: warn + .4, look, dmg });
  const START = {
    // A wall of fast ones that crosses the whole screen, with a gap.
    swarm(g) { const p = g.player, dir = g.rng() < .6 ? -p.dir : p.dir, rows = Math.floor(g.view.h * 2 / 26), gap = 2 + Math.floor(g.rng() * (rows - 6)), kind = home(g).rush; for (let wave = 0; wave < 3; wave++) for (let i = 0; i < rows; i++) { if (Math.abs(i - gap - wave * 2) < 3) continue; const x = p.x - dir * (g.view.w + 50 + wave * 70 + g.rng() * 20), y = p.y - g.view.h + 13 + i * 26; if (within(g.here, x, y, 30) && !boxHits(g.world, x, y, 7, 7)) spawn(g, kind, x, y, { dir, wave: 8, phase: i, rush: true, plain: true }); } },
    // A closed ring that shrinks towards the ship.
    ring(g) { const p = g.player, n = 26 + Math.round(grade(g) * 5), R = Math.min(g.view.w, g.view.h) * .98, kind = home(g).veil ? 'swarmer' : 'scout'; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, x = p.x + Math.cos(a) * R * 1.15, y = p.y + Math.sin(a) * R; if (within(g.here, x, y, 30) && !boxHits(g.world, x, y, 7, 7)) { const f = spawn(g, kind, x, y, { plain: true }); f.hp *= 1.8; f.maxHp = f.hp; } } },
    convoy(g) { const p = g.player; g.event.left = 3; for (let i = 0; i < 3; i++) for (let k = 0; k < 20; k++) { const x = p.x + p.dir * (g.view.w * .55 + i * 80), y = p.y + (g.rng() - .5) * g.view.h * 1.2; if (within(g.here, x, y, 60) && !boxHits(g.world, x, y, 14, 10)) { const f = spawn(g, 'cargo', x, y, { dir: p.dir, convoy: true }); f.hp *= 1.6; f.maxHp = f.hp; break; } if (k === 19) g.event.left--; } },
    allies(g) { const p = g.player; g.allies = [0, 1].map(i => ({ x: p.x - p.dir * (g.view.w + 40), y: p.y + (i ? 60 : -60), dir: p.dir, side: i ? 1 : -1, wait: i * .2, t: 0 })); },
  };
  const RUN$1 = {
    meteors(g, e) { const p = g.player; if (e.beat(.3)) { const near = g.rng() < .4; zone$1(g, p.x + (near ? p.vx * .8 + (g.rng() - .5) * 90 : (g.rng() - .5) * g.view.w * 1.7), p.y + (near ? p.vy * .6 + (g.rng() - .5) * 70 : (g.rng() - .5) * g.view.h * 1.7), 24 + g.rng() * 20, 1.05, 'rock', 20); } },
    acid(g, e) { const p = g.player; if (e.beat(.42)) { zone$1(g, p.x + p.vx * (.4 + g.rng() * .8), p.y + (g.rng() - .5) * 120, 34 + g.rng() * 14, 1, 'acid', 18); zone$1(g, p.x + (g.rng() - .5) * g.view.w * 1.6, p.y + (g.rng() - .5) * g.view.h * 1.6, 40, 1.2, 'acid', 18); } },
    storm(g, e) { const p = g.player; if (e.beat(.9)) for (let i = 0; i < 4; i++) zone$1(g, p.x + p.vx * i * .45, p.y + p.vy * i * .45 + (g.rng() - .5) * 26 * i, 26, .7 + i * .14, 'bolt', 19); },
    barrage(g, e) { const p = g.player; if (e.beat(1.9)) { const dir = g.rng() < .5 ? 1 : -1, n = 3 + Math.floor(g.rng() * 2), first = g.rng() * 60 - 30; for (let i = 0; i < n; i++) { const y = p.y + first + (i - (n - 1) / 2) * 74; g.lashes.push({ y, h: 11, t: 0, warn: 1.05 + i * .12, life: 1.6 + i * .12, x: p.x - dir * (g.view.w + 40), dir, look: 'gold' }); } emit(g, 'warn'); } },
    blackout(g, e) { g.dark = 1; if (e.beat(3.4)) for (let i = 0; i < 3; i++) { const p = g.player, a = g.rng() * 6.28, x = p.x + Math.cos(a) * g.view.w * .8, y = p.y + Math.sin(a) * g.view.h * .9; if (!solid(g, x, y)) spawn(g, home(g).veil ? 'spore' : 'seeker', x, y, { a: a + 3.14, plain: true }); } },
    fever(g) { g.fever = .2; g.heat = Math.max(g.heat, 1.35); },
  };
  function startEvent(g, id) { const beats = { n: 0 }; g.event = { id, t: 0, life: data.EVENTS[id].life, beat: gap => { if (g.event.t < beats.n) return false; beats.n = g.event.t + gap; return true; } }; g.recent = [id, ...g.recent].slice(0, 3); emit(g, 'event', { id }); START[id]?.(g); }
  function stepEvents(g, dt, busy) {
    g.dark = Math.max(0, (g.dark || 0) - dt * .8); g.fever = Math.max(0, (g.fever || 0) - dt); const e = g.event;
    if (e) { e.t += dt; if (e.id === 'convoy') { const left = g.foes.filter(f => f.convoy && !f.gone).length; if (!left) e.t = e.life; } if (e.t < e.life && !busy) { RUN$1[e.id]?.(g, e); return; } g.event = null; g.eventWait = 20 + g.rng() * 14; emit(g, 'calm', { id: e.id }); }
    if (busy) return; if ((g.eventWait -= dt) <= 0) { const list = Object.entries(data.EVENTS).filter(([id]) => !g.recent.includes(id)); let n = g.rng() * list.reduce((s, [, v]) => s + v.odds[home(g).sky], 0); for (const [id, v] of list) if ((n -= v.odds[home(g).sky]) <= 0) { startEvent(g, id); break; } }
  }
  function stepAllies(g, dt, fire) { const p = g.player; for (const a of g.allies) { a.t += dt; a.dir = p.dir; const leaving = a.t > (a.life || data.EVENTS.allies.life), tx = leaving ? a.x + 400 * a.dir : p.x - p.dir * (a.back || 34), ty = p.y + a.side * 52, k = 1 - Math.exp(-3.4 * dt); a.x += (tx - a.x) * k; a.y += (ty - a.y) * k; if (Math.abs(a.x - p.x) > g.view.w + 80 && leaving) a.gone = true; if (!leaving && (a.wait -= dt) <= 0) { a.wait = .3; fire(a); } } if (g.allies.some(a => a.gone)) g.allies = g.allies.filter(a => !a.gone); }

  // The bosses of the other ways. Those of the first way are in game.js, next to the rest of the enemies.
  const lane = (g, f, y, warn, h = 10, look = 'veil', from = 90, dir = f.dir) => g.lashes.push({ y, h, t: 0, warn, life: warn + .5, x: f.x + dir * from, dir, look }), zone = (g, x, y, r, warn, look, dmg) => g.zones.push({ x, y, r, warn, t: 0, life: warn + .4, look, dmg });
  const ring = (g, x, y, n, v, look, gap = 0, turn = 0, extra) => { const hole = Math.floor(g.rng() * n); for (let i = 0; i < n; i++) { if (gap && (i - hole + n) % n < gap) continue; const b = bullet(g, x, y, turn + i / n * 6.2832, v, 4, look); if (b && extra) Object.assign(b, extra); } };
  const ENGINES = {
    // Throws the wrecks it is made of; then turns its magnet on; at the end it fires on both sides and drops hulls.
    colossus(g, f, dt) {
      const step = phase(g, f); g.pull = step > 1 && f.t % 8 < 3.6 ? 60 : 0; if (!keep(g, f, dt, 195, 42)) return; const n = f.beat = (f.beat || 0) + 1, m = g.mark, nose = f.x + f.dir * 80;
      if (n % 5 === 0) { for (let i = 0; i < 5 + step * 2; i++) zone(g, m.x + (g.rng() - .5) * 340 + (i ? 0 : m.vx || 0), m.y + (i ? (g.rng() - .5) * 240 : 0), 26 + g.rng() * 14, 1 + i * .12, 'rock', 20); f.wait = 1.5; }
      else if (step > 1 && n % 5 === 2) { emit(g, 'gravity'); ring(g, f.x, f.y, 22, 84, 'ember', 4, f.t); f.wait = 1; }
      else if (step > 2 && n % 5 === 3) { for (const d of [-46, 46]) { lane(g, f, m.y + d, 1, 11, 'gold'); lane(g, f, m.y + d, 1, 11, 'gold', 90, -f.dir); } emit(g, 'warn'); for (let i = 0; i < 2; i++) spawn(g, 'boulder', f.x, f.y + (i ? 60 : -60), { plain: true, vx: f.dir * 60, vy: (i ? 1 : -1) * 26 }); f.wait = 1.7; }
      else { const c = 5 + step; for (let i = 0; i < c; i++) bullet(g, nose, f.y + (i % 2 ? 14 : -14), aim(g, f) + (i - (c - 1) / 2) * .13, 108 + (i % 3) * 16, 4); f.wait = .8; }
    },
    // Fans of shards; then it jumps to the other side of the ship; at the end its light goes through the whole hall.
    quartz(g, f, dt) {
      const step = phase(g, f); if (!keep(g, f, dt, 190, 50)) return; const n = f.beat = (f.beat || 0) + 1, m = g.mark, a = arena(f.region);
      if (step > 1 && n % 6 === 0) { emit(g, 'jump', { x: f.x, y: f.y }); const x = clamp(m.x - f.dir * -210, a.x0 + 130, a.x1 - 130); f.x = Math.abs(x - m.x) < 120 ? clamp(m.x + f.dir * 210, a.x0 + 130, a.x1 - 130) : x; f.y = clamp(m.y, a.y0 + 60, a.y1 - 60); f.dir = Math.sign(m.x - f.x) || 1; f.turning = 0; emit(g, 'jump', { x: f.x, y: f.y }); f.wait = .75; }
      else if (n % 6 === 3) { const y = m.y; (step > 2 ? [-90, -45, 0, 45, 90] : [-50, 0, 50]).forEach((d, i) => lane(g, f, y + d, .95 + i * .13, 8)); emit(g, 'warn'); f.wait = 1.7; }
      else if (step > 2 && n % 6 === 5) { ring(g, f.x, f.y, 24, 112, 'veil', 0, f.t, { warp: 1.4 }); f.wait = 1.2; }
      else if (n % 6 === 4) { for (let i = 0; i < 1 + step; i++) spawn(g, 'hunter', f.x + f.dir * 40, f.y + (i - step / 2) * 40, { a: aim(g, f) + (i - step / 2) * .7, plain: true }); f.wait = .8; }
      else { for (let i = 0; i < 7; i++) bullet(g, f.x + f.dir * 70, f.y, aim(g, f) + (i - 3) * .17, i % 2 ? 128 : 100, 4, 'veil'); f.wait = .85; }
    },
    // Its spheres throw shots that curve; then the bolts go round the ship; at the end it turns both ways at once.
    engine(g, f, dt) {
      const step = phase(g, f); f.core = step > 1; if (!keep(g, f, dt, 210, 38)) return; const n = f.beat = (f.beat || 0) + 1, m = g.mark; f.turn = (f.turn || 0) + .27;
      if (step === 1) { if (n % 6 === 5) { for (const d of [-36, 36]) lane(g, f, m.y + d, 1, 10, 'gold'); emit(g, 'warn'); f.wait = 1.6; } else { ring(g, f.x, f.y, 10, 104, 'ember', 0, f.turn, { curve: n % 2 ? .9 : -0.9 }); f.wait = .72; } }
      if (step === 2) { if (n % 5 === 0) { for (let i = 0; i < 9; i++) { const a = f.t + i * .698; zone(g, m.x + Math.cos(a) * 78, m.y + Math.sin(a) * 78, 27, .75 + i * .13, 'bolt', 20); } f.wait = 1.6; } else { for (let i = 0; i < 6; i++) { const b = bullet(g, f.x, f.y, f.turn + i * 1.0472, 92, 4); if (b) b.curve = .7; } f.wait = .42; } }
      if (step === 3) { if (n % 7 === 0) { const y = m.y; [-84, -28, 28, 84].forEach((d, i) => lane(g, f, y + d, .85 + i * .15, 10, 'gold')); emit(g, 'warn'); f.wait = 1.7; } else if (n % 7 === 4) { for (let i = 0; i < 4; i++) spawn(g, 'escort', f.x + (i - 1.5) * 40, f.y + (i % 2 ? 60 : -60), { a: aim(g, f), plain: true }); f.wait = .7; } else { for (let i = 0; i < 12; i++) { const b = bullet(g, f.x, f.y, f.turn + i * .5236, i % 2 ? 108 : 86, 4); if (b) b.curve = i % 2 ? .8 : -0.8; } f.wait = .78; } }
    },
    // It does not move: every beat of the heart is a ring. Then the walls answer, and at the end it lashes to both sides.
    heart(g, f, dt) {
      const step = phase(g, f), a = arena(f.region), m = g.mark; f.x += ((a.x0 + a.x1) / 2 - f.x) * Math.min(1, dt * 3); f.y += (MID * TILE - f.y) * Math.min(1, dt * 3); f.core = step > 1; g.pull = step > 1 && f.t % 10 < 3 ? 48 : 0; if (Math.abs(m.x - f.x) > 60) f.dir = Math.sign(m.x - f.x); f.wait -= dt; if (f.wait > 0 || Math.abs(m.x - f.x) > 620) return;
      const n = f.beat = (f.beat || 0) + 1; f.thump = f.t; if (n % 3 === 1) ring(g, f.x, f.y, 26 + step * 3, 96, 'veil', 5, f.t);
      if (n % 6 === 3) { for (let i = 0; i < 4 + step; i++) spawn(g, i % 2 ? 'spore' : 'parasite', f.x + (i % 2 ? 60 : -60), f.y + (i - 2) * 26, { a: aim(g, f) + (i - 2) * .5, dir: Math.sign(m.x - f.x) || 1, wave: 30, plain: true }); f.wait = 1; return; }
      if (step > 1 && n % 6 === 5) { for (let i = 0; i < 7; i++) zone(g, m.x + (m.vx || 0) * i * .22, m.y + (g.rng() - .5) * 150, 34, .9 + i * .12, 'acid', 20); f.wait = 1.4; return; }
      if (step > 2 && n % 6 === 0) { for (const d of [-60, 0, 60]) for (const q of [-1, 1]) lane(g, f, m.y + d, 1, 12, 'veil', 60, q); emit(g, 'warn'); f.wait = 1.6; return; }
      if (n % 3 === 2) for (let i = 0; i < 9; i++) bullet(g, f.x, f.y, aim(g, f) + (i - 4) * .16, 116, 4, 'veil'); f.wait = step > 2 ? .7 : .9;
    },
  };

  // The special power of each ship, and what some of them do by themselves. It is charged with Hope, by destroying enemies.
  const all = (g, f) => { for (const o of [...g.foes]) if (!o.gone) f(o); }, boost = g => 1 + g.level * .085;
  function usePower(g) {
    if (g.hope < 100 || g.state !== 'play') return false; const p = g.player, { life } = data.SHIPS[g.ship].power; g.hope = 0; g.special = life ? { id: g.ship, t: 0, life, beat: 0, x: p.x + p.dir * 150, y: p.y } : null; emit(g, 'nova', { x: p.x, y: p.y, ship: g.ship });
    p.inv = Math.max(p.inv, life ? 1 : 2); if (g.ship === 'vanguard') { g.bullets.length = 0; all(g, f => { if (seen(g, f, 0)) strike(g, f, data.FOES[f.kind].boss ? 260 + g.level * 14 : 130 + g.level * 14, 'nova'); }); } if (g.ship === 'phantom') g.decoy = { x: p.x, y: p.y, vx: 0, vy: 0 }; if (g.ship === 'weaver') g.special.x = p.x + p.dir * 150;
    if (g.ship === 'bloom') p.hull = Math.min(stats(g).hull, p.hull + 35); if (g.ship === 'eclipse') for (const b of g.bullets) { b.gone = true; const v = Math.hypot(b.vx, b.vy) || 1; g.shots.push({ id: 'cannon', kind: 'pulse', x: b.x, y: b.y, vx: -b.vx / v * 330, vy: -b.vy / v * 330, r: 4, dmg: 34 * boost(g), pierce: 2 }); }
    // Back to where it was five seconds ago, with the hull it had then.
    if (g.ship === 'chronos') { const was = g.past?.[0]; blast(g, p.x, p.y, 120, 90 * boost(g), 'nova'); if (was) { g.lines.push({ path: [[p.x, p.y], [was.x, was.y]], t: 0, life: .5 }); p.x = was.x; p.y = was.y; p.vx = p.vy = 0; p.hull = Math.max(p.hull, was.hull); blast(g, p.x, p.y, 120, 90 * boost(g), 'nova'); } g.past = []; }
    if (g.ship === 'hive') g.special.bees = Array.from({ length: 10 }, (_, i) => ({ x: p.x, y: p.y, a: i * .628, wait: i * .05 })); if (g.ship === 'magma') g.special.pools = []; if (g.ship === 'ark') g.special.held = new Map();
    if (g.ship === 'bulwark') g.allies = [0, 1, 2, 3].map(i => ({ x: p.x - p.dir * (g.view.w + 30 + i * 26), y: p.y + (i % 2 ? 60 : -60), dir: p.dir, side: (i % 2 ? 1 : -1) * (i < 2 ? 1 : 1.9), back: i < 2 ? 34 : 64, wait: i * .07, t: 0, life })); return true;
  }
  const RUN = {
    skarrh(g, s, beat) { const p = g.player; if (beat(.09)) for (let i = 0; i < 8; i++) { const a = s.t * 2.6 + i * .7854; g.shots.push({ id: 'cannon', kind: 'pulse', x: p.x + Math.cos(a) * 18, y: p.y + Math.sin(a) * 12, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, r: 4, dmg: 17 * boost(g), pierce: 1, gold: true }); } },
    bastion(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .15); for (const b of g.bullets) if (!b.gone && (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 3600) { b.gone = true; const v = Math.hypot(b.vx, b.vy) || 1; g.shots.push({ id: 'cannon', kind: 'pulse', x: b.x, y: b.y, vx: -b.vx / v * 380, vy: -b.vy / v * 380, r: 4, dmg: 30 * boost(g), pierce: 1, gold: true }); emit(g, 'block', { x: b.x, y: b.y }); } if (beat(.2)) all(g, f => { if (near(f, p.x, p.y, 52)) strike(g, f, 42 * boost(g), 'nova'); }); },
    tempest(g, s, beat) { const p = g.player; if (!beat(.16)) return; const done = new Set(); for (let i = 0; i < 6; i++) { const f = closest(g, p.x, p.y, 330, done); if (!f) break; done.add(f); g.lines.push({ path: [[p.x, p.y], [(p.x + f.x) / 2 + (g.rng() - .5) * 40, (p.y + f.y) / 2 + (g.rng() - .5) * 40], [f.x, f.y]], t: 0, life: .16 }); strike(g, f, 24 * boost(g), 'nova', true); } if (done.size) emit(g, 'arc'); for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 4900) b.gone = true; },
    // Nothing stops it but solid rock.
    ironbore(g, s, beat, dt) { const p = g.player; p.inv = Math.max(p.inv, .15); for (const a of [22, 34, 44]) for (const b of [-14, 0, 14]) hitTile(g, p.x + p.dir * a, p.y + b, 99); slide(g.world, p, p.dir * 250 * dt, 0, 15, 7); if (beat(.1)) all(g, f => { if (near(f, p.x + p.dir * 16, p.y, 38)) strike(g, f, 40 * boost(g), 'nova'); }); },
    bloom(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .15); if (beat(.3)) for (let i = 0; i < 16; i++) { const a = i * .3927 + s.t; g.shots.push({ id: 'cannon', kind: 'pulse', x: p.x + Math.cos(a) * 18, y: p.y + Math.sin(a) * 12, vx: Math.cos(a) * 360, vy: Math.sin(a) * 360, r: 5, dmg: 30 * boost(g), pierce: 4, gold: true }); } },
    ouroboros(g, s, beat) { const p = g.player, R = 104; p.inv = Math.max(p.inv, .15); for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < R * R) { b.gone = true; emit(g, 'block', { x: b.x, y: b.y }); } const hit = beat(.25); all(g, f => { const i = data.FOES[f.kind]; if (!near(f, p.x, p.y, R - 6)) return; if (!i.fixed && !i.boss && !i.elite && !data.FOES[f.kind].lone) { const dx = f.x - p.x, dy = f.y - p.y, d = Math.hypot(dx, dy) || 1, k = Math.min(9, R + 6 - d); if (k > 0 && !boxHits(g.world, f.x + dx / d * k, f.y + dy / d * k, 5, 5)) { f.x += dx / d * k; f.y += dy / d * k; } } if (hit) strike(g, f, 16 * boost(g), 'nova', true); }); },
    // Nobody can fire; bosses take longer between attacks.
    eclipse(g, s, beat, dt) { all(g, f => { f.wait = data.FOES[f.kind].boss ? f.wait + dt * .5 : Math.max(f.wait, .35); }); },
    cryos(g, s, beat, dt) { for (const b of g.bullets) { b.x -= b.vx * dt * .7; b.y -= b.vy * dt * .7; } const hit = beat(.25); all(g, f => { if (!seen(g, f, 0)) return; if (!data.FOES[f.kind].lone) f.slow = Math.max(f.slow, .3); if (hit) strike(g, f, 7 * boost(g), 'nova', true); }); },
    seraph(g, s, beat) { const p = g.player; if (!beat(.12)) return; s.done = new Set(); for (const k of [-1, 1]) { const y = p.y + k * 16, f = closest(g, p.x, y, 400, s.done); if (f) s.done.add(f); const a = f ? Math.atan2(f.y - y, f.x - p.x) : (p.dir > 0 ? 0 : Math.PI) + k * .3; g.shots.push({ id: 'cannon', kind: 'pulse', x: p.x, y, vx: Math.cos(a) * 430, vy: Math.sin(a) * 430, r: 4, dmg: 24 * boost(g), pierce: 2 }); } },
    // From prey to prey, always to a free place beside it.
    ronin(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .4); if (!beat(.13)) return; s.done ||= new Set(); const f = closest(g, p.x, p.y, 460, s.done) || closest(g, p.x, p.y, 460); if (!f) return; s.done.add(f); const from = [p.x, p.y], side = [1, -1].find(k => !boxHits(g.world, f.x - k * 30, f.y, 15, 8)); if (side && !data.FOES[f.kind].boss) { p.x = f.x - side * 30; p.y = f.y; p.dir = side; p.vx = side * 60; p.vy = 0; } g.lines.push({ path: [from, [f.x, f.y]], t: 0, life: .22 }); strike(g, f, 95 * boost(g), 'nova'); emit(g, 'arc'); },
    devourer(g, s, beat) { const p = g.player, len = s.len = 24 + rayLength(g.world, p.x + p.dir * 24, p.y, p.dir, g.view.w * 2), inside = (x, y, r) => (x - p.x) * p.dir > -10 && (x - p.x) * p.dir < len + r && Math.abs(y - p.y) < 30 + r; for (const b of g.bullets) if (inside(b.x, b.y, 3)) b.gone = true; if (beat(.1)) { hitTile(g, p.x + p.dir * (len + 6), p.y, 20); all(g, f => { if (inside(f.x, f.y, data.FOES[f.kind].r)) strike(g, f, 20 * boost(g), 'nova', true); }); } },
    helios(g, s, beat) { const p = g.player; for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 6400) b.gone = true; if (beat(.5)) { s.pulse = s.t; all(g, f => { if (near(f, p.x, p.y, 175)) strike(g, f, 46 * boost(g), 'nova', true); }); emit(g, 'flare', { x: p.x, y: p.y }); } },
    // A cone in front of the ship: it pushes, hurts and clears the bullets.
    leviatan(g, s, beat, dt) { const p = g.player, inside = (x, y, r) => { const e = (x - p.x) * p.dir; return e > -10 && e < 350 && Math.abs(y - p.y) < 22 + e * .5 + r; }; for (const b of g.bullets) if (inside(b.x, b.y, 3)) b.gone = true; const hit = beat(.12); all(g, f => { const i = data.FOES[f.kind]; if (!inside(f.x, f.y, i.r)) return; if (!i.fixed && !i.boss && !data.FOES[f.kind].lone) { const v = (i.elite ? 40 : 190) * dt * p.dir; if (!boxHits(g.world, f.x + v, f.y, 6, 6)) f.x += v; } if (hit) strike(g, f, 19 * boost(g), 'nova', true); }); },
    singularity(g, s, beat, dt) { const p = g.player; s.holes = [0, 1, 2].map(i => { const a = s.t * 2.1 + i * 2.0944; return { x: p.x + Math.cos(a) * 112, y: p.y + Math.sin(a) * 92 }; }); const hit = beat(.15); for (const h of s.holes) { for (const b of g.bullets) if ((b.x - h.x) ** 2 + (b.y - h.y) ** 2 < 2700) b.gone = true; all(g, f => { const i = data.FOES[f.kind], dx = h.x - f.x, dy = h.y - f.y, d = Math.hypot(dx, dy) || 1; if (d < 130 && !i.fixed && !i.boss && !i.elite && !data.FOES[f.kind].lone) { const v = Math.min(d, 230 * dt); f.x += dx / d * v; f.y += dy / d * v; f.slow = .2; } if (hit && near(f, h.x, h.y, 40)) strike(g, f, 17 * boost(g), 'nova', true); }); } },
    magma(g, s, beat) { const p = g.player; if (beat(.12)) { s.pools.push({ x: p.x - p.dir * 26, y: p.y, t: s.t }); if (s.pools.length > 34) s.pools.shift(); all(g, f => { if (s.pools.some(q => near(f, q.x, q.y, 34))) strike(g, f, 17 * boost(g), 'nova', true); }); } for (const b of g.bullets) if (s.pools.some(q => (b.x - q.x) ** 2 + (b.y - q.y) ** 2 < 900)) b.gone = true; },
    prismatic(g, s, beat) { const p = g.player, turn = s.t * 1.25; const across = (x, y) => { const dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy); if (d > 270) return 1e9; const a = (Math.atan2(dy, dx) - turn) % 1.0472, q = Math.min(Math.abs(a), 1.0472 - Math.abs(a)); return Math.sin(q) * d; }; for (const b of g.bullets) if (across(b.x, b.y) < 9) b.gone = true; if (beat(.1)) all(g, f => { if (across(f.x, f.y) < data.FOES[f.kind].r + 8) strike(g, f, 21 * boost(g), 'nova', true); }); },
    mantis(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .15); if (!beat(.2)) return; s.n = (s.n || 0) + 1; s.cut = s.t; const side = s.side = p.dir * (s.n % 3 ? 1 : -1), inside = (x, y, r) => (x - p.x) * side > -16 && (x - p.x) ** 2 + (y - p.y) ** 2 < (128 + r) ** 2; for (const b of g.bullets) if (inside(b.x, b.y, 0)) b.gone = true; all(g, f => { if (inside(f.x, f.y, data.FOES[f.kind].r)) strike(g, f, 52 * boost(g), 'nova'); }); emit(g, 'slash'); },
    // Three shots along the whole screen. Walls do not stop them.
    railgun(g, s, beat) { const p = g.player; if (!beat(.5)) return; s.shot = s.t; s.from = [p.x, p.y, p.dir]; const len = g.view.w * 2, inside = (x, y, r) => (x - p.x) * p.dir > -10 && (x - p.x) * p.dir < len && Math.abs(y - p.y) < 20 + r; for (const b of g.bullets) if (inside(b.x, b.y, 3)) b.gone = true; for (let d = 20; d < len; d += 12) for (const k of [-12, 0, 12]) hitTile(g, p.x + p.dir * d, p.y + k, 200); all(g, f => { if (inside(f.x, f.y, data.FOES[f.kind].r)) strike(g, f, 230 * boost(g), 'nova'); }); p.vx -= p.dir * 90; emit(g, 'rail'); },
    scrap(g) { const p = g.player; for (const b of g.bullets) if (!b.gone && seen(g, b, 0)) { b.gone = true; if (g.shards.length < 400) g.shards.push({ x: b.x, y: b.y, value: .5, t: 0, vx: 0, vy: 0, pulled: true }); } for (const q of g.shards) if (seen(g, q, 0)) q.pulled = true; for (const o of g.items) if (!o.still && seen(g, o, 0)) { const dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy) || 1; o.x += dx / d * 5; o.y += dy / d * 5; } },
    hive(g, s, beat, dt) { const p = g.player; s.bees.forEach((b, i) => { b.wait -= dt; const f = !b.to || b.to.gone || !seen(g, b.to, 0) ? b.to = closest(g, b.x, b.y, 420) : b.to, tx = f ? f.x : p.x + Math.cos(s.t * 3 + i * .628) * 46, ty = f ? f.y : p.y + Math.sin(s.t * 3 + i * .628) * 34, a = Math.atan2(ty - b.y, tx - b.x) + Math.sin(s.t * 11 + i) * .5, d = Math.hypot(tx - b.x, ty - b.y), v = Math.min(d + 20, 330) * dt; b.a = a; b.x += Math.cos(a) * v; b.y += Math.sin(a) * v; if (f && b.wait <= 0 && near(f, b.x, b.y, 8)) { b.wait = .3; strike(g, f, 25 * boost(g), 'nova', true); b.to = null; } }); },
    // Whoever is near stays where it is, and the roots feed on it.
    ark(g, s, beat) { const p = g.player, hit = beat(.4); all(g, f => { const i = data.FOES[f.kind]; if (!near(f, p.x, p.y, 230)) return; if (!i.fixed && !i.boss && !i.elite && !data.FOES[f.kind].lone) { const at = s.held.get(f); if (at) [f.x, f.y] = at; else s.held.set(f, [f.x, f.y]); } if (hit) strike(g, f, 24 * boost(g), 'nova', true); }); for (const f of s.held.keys()) if (f.gone) s.held.delete(f); },
    orrery(g, s, beat) { const p = g.player; s.planets = [0, 1, 2, 3, 4].map(i => { const a = s.t * (4.2 - i * .55) + i * 2.4, r = (46 + i * 31) * Math.min(1, s.t * 3); return { x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r * .85, r: 9 + i * 2.2, a }; }); for (const b of g.bullets) if (s.planets.some(q => (b.x - q.x) ** 2 + (b.y - q.y) ** 2 < (q.r + 5) ** 2)) b.gone = true; if (beat(.09)) all(g, f => { if (s.planets.some(q => near(f, q.x, q.y, q.r))) strike(g, f, 32 * boost(g), 'nova', true); }); },
    nautilus(g, s, beat) { const p = g.player; if (!beat(.28)) return; const done = new Set(); s.at = s.t; s.grabs = []; for (let i = 0; i < 6; i++) { const f = closest(g, p.x, p.y, 270, done); if (!f) break; done.add(f); s.grabs.push([f.x, f.y]); const i2 = data.FOES[f.kind]; if (!i2.fixed && !i2.boss && !i2.elite && !data.FOES[f.kind].lone) { const dx = p.x - f.x, dy = p.y - f.y, d = Math.hypot(dx, dy) || 1; if (d > 60 && !boxHits(g.world, f.x + dx / d * 16, f.y + dy / d * 16, 5, 5)) { f.x += dx / d * 16; f.y += dy / d * 16; } } strike(g, f, 58 * boost(g), 'nova'); } if (done.size) emit(g, 'slash'); },
    // The light looks for the strongest one that has not been judged yet.
    obelisk(g, s, beat) { if (!beat(.2)) return; s.done ||= []; let best = null; for (const f of g.foes) if (!f.gone && seen(g, f, -20) && f.kind !== 'keeper' && !s.done.includes(f) && (!best || f.hp > best.hp)) best = f; if (!best) { s.done.length = 0; return; } s.done.push(best); if (s.done.length > 5) s.done.shift(); (s.rays ||= []).push({ x: best.x, y: best.y, t: s.t }); if (s.rays.length > 5) s.rays.shift(); strike(g, best, 130 * boost(g), 'nova'); blast(g, best.x, best.y, 42, 48 * boost(g), 'nova'); },
    claw(g, s, beat) { const p = g.player; if (!beat(.45)) return; const f = closest(g, p.x, p.y, 290); if (!f) return; const i = data.FOES[f.kind], from = [f.x, f.y], to = [p.x + p.dir * 92, p.y]; if (!i.fixed && !i.boss && !i.elite && !data.FOES[f.kind].lone && !boxHits(g.world, to[0], to[1], 5, 5)) [f.x, f.y] = to; s.grab = { from, to, t: s.t }; strike(g, f, 210 * boost(g), 'nova'); blast(g, ...to, 60, 80 * boost(g), 'nova'); },
    diamond(g, s, beat) { const p = g.player, across = (x, y) => { const dx = (x - p.x) * p.dir, dy = y - p.y, d = Math.hypot(dx, dy); if (dx < 0 || d > 520) return 1e9; const a = Math.atan2(dy, dx), k = Math.max(-3, Math.min(3, Math.round(a / .15))); return Math.abs(Math.sin(a - k * .15)) * d; }; for (const b of g.bullets) if (across(b.x, b.y) < 9) b.gone = true; if (beat(.1)) all(g, f => { if (across(f.x, f.y) < data.FOES[f.kind].r + 7) strike(g, f, 19 * boost(g), 'nova', true); }); },
    // The engine runs people over, and so do the cars behind it.
    loco(g, s, beat, dt) { const p = g.player; p.inv = Math.max(p.inv, .15); slide(g.world, p, p.dir * 170 * dt, 0, 15, 7); s.cars = [1, 2, 3, 4, 5, 6].map(i => p.trail[Math.min(p.trail.length - 1, i * 9)]).filter(Boolean); if (beat(.1)) all(g, f => { if (near(f, p.x + p.dir * 14, p.y, 36)) strike(g, f, 44 * boost(g), 'nova'); else if (s.cars.some(([x, y]) => near(f, x, y, 17))) strike(g, f, 26 * boost(g), 'nova', true); }); },
    angler(g, s, beat) { const p = g.player, x = p.x + p.dir * 78, y = p.y; for (const b of g.bullets) if ((b.x - x) ** 2 + (b.y - y) ** 2 < 4900) b.gone = true; if (!beat(.42)) return; s.bite = s.t; let fed = 0; all(g, f => { if (!near(f, x, y, 72)) return; strike(g, f, 120 * boost(g), 'nova'); if (f.gone) fed++; }); p.hull = Math.min(stats(g).hull, p.hull + Math.min(6, fed)); emit(g, 'slash'); },
    crane(g, s, beat) { const p = g.player, R = 34 + 170 * Math.abs(Math.sin(s.t * 1.5708)); s.blades = Array.from({ length: 8 }, (_, i) => { const a = s.t * 4.4 + i * .7854; return { x: p.x + Math.cos(a) * R, y: p.y + Math.sin(a) * R * .85, a }; }); for (const b of g.bullets) if (s.blades.some(q => (b.x - q.x) ** 2 + (b.y - q.y) ** 2 < 256)) b.gone = true; if (beat(.07)) all(g, f => { if (s.blades.some(q => near(f, q.x, q.y, 13))) strike(g, f, 34 * boost(g), 'nova', true); }); },
    legion(g, s, beat) { const p = g.player, R = 142 * Math.min(1, s.t * 3, (s.life - s.t) * 3); p.inv = Math.max(p.inv, .15); s.parts = Array.from({ length: 8 }, (_, i) => { const a = s.t * 1.5 + i * .7854; return { x: p.x + Math.cos(a) * R, y: p.y + Math.sin(a) * R, a }; }); for (const b of g.bullets) if (Math.abs(Math.hypot(b.x - p.x, b.y - p.y) - R) < 12) b.gone = true; if (!beat(.12)) return; all(g, f => { const d = Math.hypot(f.x - p.x, f.y - p.y), r = data.FOES[f.kind].r; if (Math.abs(d - R * .96) < 13 + r) strike(g, f, 30 * boost(g), 'nova', true); }); s.n = (s.n || 0) + 1; const q = s.parts[s.n * 3 % 8], f = closest(g, q.x, q.y, 220); if (f) { g.lines.push({ path: [[q.x, q.y], [f.x, f.y]], t: 0, life: .14 }); strike(g, f, 60 * boost(g), 'nova'); } },
    phantom(g) { g.player.inv = Math.max(g.player.inv, .15); },
    solaris(g, s, beat) { const p = g.player; for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 11000) b.gone = true; if (beat(.15)) all(g, f => { if (near(f, p.x, p.y, 128)) strike(g, f, 13 * boost(g), 'nova', true); }); },
    weaver(g, s, beat, dt) { for (const b of g.bullets) { const dx = s.x - b.x, dy = s.y - b.y, d = Math.hypot(dx, dy) || 1; if (d < 34) b.gone = true; else if (d < 300) { b.vx += dx / d * 900 * dt; b.vy += dy / d * 900 * dt; } } all(g, f => { const i = data.FOES[f.kind], dx = s.x - f.x, dy = s.y - f.y, d = Math.hypot(dx, dy) || 1; if (d < 330 && !i.fixed && !i.boss && !data.FOES[f.kind].lone) { const v = Math.min(d, (i.elite ? 60 : 210) * dt); f.x += dx / d * v; f.y += dy / d * v; f.slow = .3; } }); if (beat(.2)) all(g, f => { if (near(f, s.x, s.y, 70)) strike(g, f, 11 * boost(g), 'nova', true); }); if (s.t >= s.life) { blast(g, s.x, s.y, 170, 150 * boost(g), 'nova'); emit(g, 'collapse', { x: s.x, y: s.y }); } },
  };
  function stepPower(g, dt) { const s = g.special; if (!s) return; s.t += dt; RUN[s.id]?.(g, s, gap => { if (s.t < s.beat) return false; s.beat = s.t + gap; return true; }, dt); if (s.t >= s.life) { g.special = null; g.decoy = null; emit(g, 'spent'); } }
  const frozen = g => g.special?.id === 'prism' || g.special?.id === 'chronos';
  // What some ships do all the time.
  function habits(g, dt) {
    const p = g.player; if (g.ship === 'chronos') { g.past ||= []; if ((g.tick = (g.tick || 0) - dt) <= 0) { g.tick = .25; g.past.push({ x: p.x, y: p.y, hull: p.hull }); if (g.past.length > 20) g.past.shift(); } }
    if (g.ship === 'loco') g.steam = Math.min(.3, g.steam + dt * .01);
    if (g.ship === 'magma' && (g.tick = (g.tick || 0) - dt) <= 0) { g.tick = .25; all(g, f => { if (near(f, p.x, p.y, 20)) strike(g, f, 11 * boost(g), 'nova', true); }); }
  }

  // The evolutions of two upgrades. Their numbers are in data/modules.js; the drawing, in draw/fusion-show.js.
  // What an evolution gives now, or null. `levelOf`: of anything on board. `ready`: its two parts are at the top and it can be offered. `mates`: what each part makes, and with whom.
  const levelOf = (g, id) => g.weapons[id] || g.modules[id] || g.fused[id] || 0;
  const rank = (g, id) => g.fused[id] ? data.FUSIONS[id].ranks[g.fused[id] - 1] : null;
  const ready = (g, id) => !g.fused[id] && data.FUSIONS[id].of.every(m => levelOf(g, m) === data.MAX_LEVEL);
  const mates = id => Object.keys(data.FUSIONS).filter(f => data.FUSIONS[f].of.includes(id)).map(f => [f, data.FUSIONS[f].of.find(m => m !== id)]);
  const strength = g => 1 + g.level * .085;

  // Mega Reload: an area attack that hits several adds 0.1 %, up to what its rank allows.
  function several(g, n) { const r = n > 1 && rank(g, 'megareload'); if (r) g.surge = Math.min(r.most, (1 + g.surge) * 1.001 - 1); }
  // Black Matter: a critical hit leaves a burst that keeps exploding. Its own blasts do not open more.
  function openDark(g, f) { const r = rank(g, 'darkmatter'); if (!r || g.darks.length > 7 || g.time - g.lastDark < .25) return; g.lastDark = g.time; g.darks.push({ x: f.x, y: f.y, t: 0, beat: .12, n: 0, life: r.life, r: r.area * stats(g).area, dmg: r.dmg }); }
  // Energy Reflector: what is kept from a hit goes from one enemy to the next. Returns the damage that is left.
  function reflect(g, loss) {
    const r = rank(g, 'reflector'); if (!r) return loss; const kept = loss * r.absorb, done = new Set(), path = [[g.player.x, g.player.y]]; let [x, y] = path[0];
    while (done.size < r.chain) { const f = closest(g, x, y, done.size ? 190 : 420, done); if (!f) break; done.add(f); ({ x, y } = f); path.push([x, y]); }
    for (const f of done) strike(g, f, kept * 12 * strength(g), 'reflect'); if (done.size) { g.lines.push({ path, t: 0, life: .32, gold: true }); emit(g, 'reflect', { x: g.player.x, y: g.player.y }); } return loss - kept;
  }
  // Dynamic Shields: how much faster they recharge for the distance flown since the last stop.
  const flight = g => { const r = rank(g, 'dynamic'); return r ? 1 + r.most * Math.min(1, g.run / data.FAR) : 1; };
  function travel(g, moved, dt) { if (moved < 26 * dt) { if ((g.stuck += dt) > .35) g.run = 0; } else { g.stuck = 0; g.run += moved; } }
  // Every crystal picked up. The pulses of those that come together become one, stronger.
  function gather(g) { const r = rank(g, 'lifesupport'); if (r) { const p = g.player, most = stats(g).hull; p.hull = Math.min(most, p.hull + most * r.heal); } if (g.fused.megamagnet) g.gulp++; }

  // Cluster Launchers: two wingmen in turn launch a missile each. What it hits makes it burst into two smaller ones, which seek
  // another enemy and burst too, as many times as its rank allows (`left`). There is a limit to how many fly at once.
  const SALVO = 2.4, MICRO = { most: 70, dmg: .5, blast: .72, fade: .85 };
  function launch(g, r) { const p = g.player; for (let i = 0; i < 2; i++) { const o = g.options[(g.salvo + i) % g.options.length] || p; g.shots.push({ id: 'cluster', kind: 'missile', x: o.x, y: o.y, a: (p.dir > 0 ? 0 : Math.PI) + (i ? 1 : -1) * .8, speed: 110, vx: 0, vy: 0, r: 4, dmg: r.dmg, blast: r.blast, life: 3.4, left: r.splits }); } g.salvo += 2; emit(g, 'missile'); }
  function split(g, q) {
    if (g.shots.reduce((n, o) => n + (o.id === 'micro'), 0) >= MICRO.most) return; const first = q.id !== 'micro', turn = g.rng() * 6.2832, near = closest(g, q.x, q.y, 60), skip = new Set(near && data.FOES[near.kind].hp < 900 ? [near] : []);
    for (let i = 0; i < 2; i++) g.shots.push({ id: 'micro', kind: 'missile', x: q.x, y: q.y, a: turn + i * 3.1416, speed: 190, vx: 0, vy: 0, r: 3, dmg: q.dmg * (first ? MICRO.dmg : MICRO.fade), blast: q.blast * (first ? MICRO.blast : 1), life: 1.1, arm: .16, left: q.left - 1, skip });
  }
  function stepFusions(g, dt) {
    const cluster = rank(g, 'cluster'); if (cluster && (g.salvoWait -= dt) <= 0) { g.salvoWait = SALVO * stats(g).cooldown; launch(g, cluster); }
    const magnet = rank(g, 'megamagnet'), p = g.player; g.gulpWait -= dt;
    if (magnet && g.gulp && g.gulpWait <= 0) { const reach = magnet.reach * stats(g).area, k = Math.min(5, g.gulp); g.gulp = 0; g.gulpWait = .12; let n = 0; for (const f of [...g.foes]) if (!f.gone && near(f, p.x, p.y, reach)) { n++; strike(g, f, magnet.dmg * k, 'pulse', true); } several(g, n); emit(g, 'pulsing', { x: p.x, y: p.y, r: reach }); }
    for (const d of g.darks) { d.t += dt; if (d.t >= d.life) { d.gone = true; continue; } if (d.t < d.beat) continue; d.beat = d.t + .32; d.n++; d.last = d.t; let n = 0; for (const f of [...g.foes]) if (!f.gone && near(f, d.x, d.y, d.r)) { n++; strike(g, f, d.dmg, 'dark', true); } several(g, n); }
    if (g.darks.some(d => d.gone)) g.darks = g.darks.filter(d => !d.gone);
  }

  // The rules, without drawing or sound, so tests and the balance pilot run them in Node.
  // World units are pixels; y grows downwards. The ship always moves forward, in the direction `player.dir`.
  const STEP = 1 / 60, HOPE_MAX = 100, FEAR_MAX = 100, BEACONS = 3, CRUISE = 54, PACE = 1.14, TRAP = 4.4;

  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const mulberry = seed => () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const needFor = level => Math.round(4 + level * 4.2 + level * level * .62);
  const emit = (g, type, data = {}) => g.events.push({ type, ...data });
  const one = (g, list) => Array.isArray(list) ? list[Math.floor(g.rng() * list.length)] : list;
  const turnTo = (a, to, most) => { const d = Math.atan2(Math.sin(to - a), Math.cos(to - a)); return a + clamp(d, -most, most); };

  const solid = (g, x, y) => solidAt(g.world, x, y);
  // `route`: the regions taken so far, one for each leg. `stage`: how many legs are already behind. `known`: what was done in other games.
  function newGame({ seed = 7, stage = 0, ship = 'vanguard', missions, perks = {}, found = [], route, known = {} } = {}) {
    const way = route ? [...route] : Array.from({ length: stage + 1 }, (_, i) => MAIN[i] ?? 1 + i % 3); stage = way.length - 1; const depths = depthsOf(way), step = depths[stage], world = createWorld(seed, way, stage), none = () => Array(LEGS).fill(0), g = {
      seed, world, ship, perks, found, known, route: way, depths, portals: [], rng: mulberry(seed), time: 0, head: step * data.REGION_TIME, threat: 1, sweep: 0, stage, here: stage, stay: 0, state: 'play', ids: 0, events: [], view: { w: 480, h: 270 },
      player: { x: (stage * REGION_W + 9) * TILE, y: MID * TILE, vx: CRUISE, vy: 0, dir: 1, turn: 0, hull: data.SHIPS[ship].hull, inv: 1, charges: 0, recharge: 0, trail: [] },
      weapons: { ...data.SHIPS[ship].start }, evolved: {}, power: {}, modules: {}, fused: {}, gulp: 0, gulpWait: 0, darks: [], lastDark: -9, surge: 0, salvo: 0, salvoWait: 1, turret: null, run: 0, stuck: 0, timers: {}, orbit: 0, over: 0,
      foes: [], shots: [], bullets: [], shards: [], items: [], lines: [], beams: [], lashes: [], pearls: [], options: [], zones: [], allies: [],
      plan: missions || pickMissions(mulberry(seed * 31 + 5)), missions: [], round: none(), names: [], event: null, eventWait: 24, recent: [], dark: 0, fever: 0, heat: 1, cargo: 0, load: null, hauler: null, cores: 0, dust: 0, free: perks.reroll || 0, revived: false, steam: 0, steps: 0, special: null, decoy: null, mark: null, meal: 0,
      level: 1, xp: 0, pending: ['level'], credits: 0, hope: 0, fear: 0, kills: 0, spawnWait: 1, crateWait: 16, pull: 0, offers: null, shop: null, rerolls: 0, extras: 0, taken: false, beast: null, scent: null, woken: false, doom: data.DEVOURER.at, slain: false, scale: false,
      beacons: none(), bossOf: none(), secrets: 0, secretTotal: 0, note: 0, flow: null, flowWait: 0,
    };
    for (let i = 0; i < stage; i++) { g.bossOf[i] = 2; g.beacons[i] = BEACONS; } for (let i = 0; i < step * 7; i++) g.pending.push('level'); g.level += step * 7; settle(g, stage); arrive(g, stage);
    g.player.charges = stats(g).charges; g.player.hull = stats(g).hull; emit(g, 'stage', { index: stage, kind: way[stage], depth: step }); g.fresh = true; return g;
  }
  // Puts in a leg what its map asks for. Turrets drawn inside structures stand on the floor or hang from the ceiling when there is one.
  function settle(g, leg) {
    const { world } = g, { guns, elites } = home(g, leg), GUN = { floorgun: 0, ceilgun: 1, mine: 2, barrel: 3 }, seat = (kind, x, y, side) => spawn(g, kind, x, y - side * (data.FOES[kind].seat || 0));
    for (const m of world.marks) {
      if (m.region !== leg || m.kind === 'beacon') continue; if (m.secret) g.secretTotal++;
      if (m.kind === 'turret') { if (!guns || g.foes.some(f => Math.abs(f.x - m.x) < 40 && Math.abs(f.y - m.y) < 24)) continue; if (solidAt(world, m.x, m.y + TILE)) seat(one(g, guns[0]), m.x, m.y + TILE / 2, 1); else if (solidAt(world, m.x, m.y - TILE)) seat(guns[1], m.x, m.y - TILE / 2, -1); else spawn(g, 'turret', m.x, m.y); }
      else if (m.kind in GUN) seat(one(g, guns[GUN[m.kind]]), m.x, m.y, m.side || 0); else if (m.kind === 'nest') seat('spores', m.x, m.y, 1); else if (m.kind === 'sleeper') spawn(g, m.who, m.x, m.y, { asleep: true, region: leg, plain: true }); else if (m.kind === 'guard') { const f = spawn(g, one(g, elites), m.x, m.y, { asleep: true, region: leg }); f.hp = f.maxHp = data.FOES[f.kind].hp * data.RISE.hp(depth(g, leg) * data.REGION_TIME) * 1.2; }
      else if (m.kind === 'hulk') { const id = Object.keys(data.SHIPS).find(k => data.SHIPS[k].found === g.route[leg] && !g.found.includes(k)); g.items.push({ ...m, t: 0, still: true, ...(id ? { ship: id } : {}) }); } else g.items.push({ ...m, t: 0, still: true, value: 5 });
    }
  }

  // ── What the ship is made of ───────────────────────────────────────────────────────────────
  const mod = (g, id) => g.modules[id] || 0;
  // The class of ship, its modules, and what was bought in the workshop (`perks`).
  const stats = g => { const c = data.SHIPS[g.ship], own = id => g.ship === id, perk = id => g.perks[id] || 0, low = own('legion') && g.player.hull < c.hull / 2; return {
    damage: c.damage * (1 + (own('loco') ? g.steam : own('obelisk') ? .025 * g.steps : 0)) * (own('devourer') ? 1.5 - .5 * Math.min(1, g.player.hull / data.SHIPS.devourer.hull) : 1) * (1 + .1 * mod(g, 'damage')) * (1 + .06 * perk('damage')) * (g.special?.id === 'phantom' ? 2 : 1), cooldown: (1 - .07 * mod(g, 'haste')) / (1 + g.surge) * (1 - .04 * perk('haste')) * (g.over > 0 ? .5 : 1) * (own('helios') && g.player.hull >= data.SHIPS.helios.hull ? .85 : own('legion') && low ? .8 : 1), area: ((own('solaris') ? 1.2 : 1) + .1 * mod(g, 'area') + .05 * perk('area')) * (1 + g.surge), speed: 166 * c.speed * (1 + (own('loco') ? g.steam : own('legion') && low ? .25 : 0)) * (1 + .09 * mod(g, 'speed')) * (1 + .04 * perk('speed')),
    hull: c.hull + 25 * mod(g, 'hull') + 10 * perk('hull'), armour: 1.5 * mod(g, 'armour') + perk('armour'), reach: 52 * (1 + .6 * mod(g, 'magnet')) * (1 + .25 * perk('magnet')) * (own('ouroboros') ? 1.6 : 1), sweep: [0, 0, 0, 20, 14, 8][mod(g, 'magnet')], learn: (own('vanguard') ? 1.1 : 1) + .1 * mod(g, 'learn') + .05 * perk('learn'), crit: (own('skarrh') ? .14 : own('prismatic') ? .16 : .06) + .05 * mod(g, 'crit') + .03 * perk('crit'), critical: (own('ronin') ? 3 : 2) + .2 * perk('critical'),
    charges: [0, 1, 1, 2, 2, 3][mod(g, 'shield')] + own('bastion') + perk('shield'), recharge: [14, 9, 6.5, 6.5, 4.8, 4.8][mod(g, 'shield')], safe: own('phantom') ? 1.3 : .65, regen: .1 * perk('regen') + (own('bloom') ? .25 : 0), greed: 1 + .15 * perk('greed') + (own('scrap') ? .4 : 0), hope: 1 + .12 * mod(g, 'hope') + .1 * perk('hope') + (own('chronos') ? .25 : 0), slots: data.MODULE_SLOTS + own('bulwark'),
  }; };
  // Cores: what the workshop is paid with. Whole ones are told to the game, which keeps them at once.
  function earn(g, n, x = g.player.x, y = g.player.y) { g.dust += n * stats(g).greed; const whole = Math.floor(g.dust + 1e-6); if (whole > 0) { g.dust -= whole; g.cores += whole; emit(g, 'cores', { n: whole, x, y }); } }
  const weaponStats = (g, id) => g.evolved[id] ? data.WEAPONS[id].evolution : data.WEAPONS[id].levels[g.weapons[id] - 1];

  // ── Offers ─────────────────────────────────────────────────────────────────────────────────
  // { kind: 'weapon' | 'module' | 'evolution' of a weapon | 'fusion' of two upgrades, id, tier, from, to, power }. Rarity says how many levels it gives.
  function rollTier(g, least = 0, boost = 1) { const odds = data.TIERS.map((t, i) => i < least ? 0 : t.odds * (i ? (1 + Math.min(4, grade(g)) * .3) * (g.ship === 'prism' ? 2 : 1) * (1 + .2 * (g.perks.luck || 0)) * (1 + .15 * mod(g, 'luck')) * boost : 1) * (least && i === 3 ? 8 : 1)); let n = g.rng() * odds.reduce((a, b) => a + b, 0); for (let i = 0; i < 4; i++) if ((n -= odds[i]) <= 0 && odds[i]) return i; return least; }
  function makeOffers(g, count = 3, least = 0, boost = 1) {
    const pool = [], owned = Object.keys(g.weapons), fitted = Object.keys(g.modules);
    for (const [id, w] of Object.entries(data.WEAPONS)) { const level = g.weapons[id] || 0; if (level === data.MAX_LEVEL && !g.evolved[id] && g.modules[w.needs]) pool.push([{ kind: 'evolution', id }, 40]); else if (level) pool.push([{ kind: 'weapon', id }, level < data.MAX_LEVEL ? 3.2 : .7]); else if (owned.length < data.WEAPON_SLOTS) pool.push([{ kind: 'weapon', id }, (owned.length < 3 ? 2.4 : 1.2) * (w.evolution ? 1 : .5)]); }
    for (const id of Object.keys(data.MODULES)) { const level = g.modules[id] || 0, wanted = owned.some(w => data.WEAPONS[w].needs === id); if (level && level < data.MAX_LEVEL) pool.push([{ kind: 'module', id }, mates(id).some(([, m]) => levelOf(g, m)) ? 2.3 : 1.7]); else if (!level && fitted.length < stats(g).slots) pool.push([{ kind: 'module', id }, wanted ? 2.2 : id === 'magnet' ? 1.8 : 1]); }
    for (const id of Object.keys(data.FUSIONS)) if (ready(g, id)) pool.push([{ kind: 'fusion', id }, 40]); else if (g.fused[id] < data.MAX_LEVEL) pool.push([{ kind: 'fusion', id }, 2.4]);
    const out = [];
    while (out.length < count && pool.length) {
      let pick = g.rng() * pool.reduce((s, e) => s + e[1], 0), i = 0; while (i < pool.length - 1 && (pick -= pool[i][1]) > 0) i++; const o = pool.splice(i, 1)[0][0]; if (o.kind === 'evolution') { out.push({ ...o, tier: 2, from: 5, to: 6, power: 0 }); continue; } if (o.kind === 'fusion' && !g.fused[o.id]) { out.push({ ...o, tier: 2, from: 0, to: 1, power: 0 }); continue; }
      const from = (o.kind === 'weapon' ? g.weapons : o.kind === 'fusion' ? g.fused : g.modules)[o.id] || 0; let tier = rollTier(g, least, boost); if (o.kind !== 'weapon') while (tier > 0 && data.TIERS[tier].gain > data.MAX_LEVEL - from + (tier === 3 ? 4 : 0)) tier--; const sum = from + data.TIERS[tier].gain, to = Math.min(data.MAX_LEVEL, sum); out.push({ ...o, tier, from, to, power: o.kind === 'weapon' ? sum - to : 0 });
    }
    return out;
  }
  const rerollCost = g => g.free > 0 ? 0 : 5 + 5 * g.rerolls, extraCost = g => 25 + 20 * g.extras;
  const LEAST = { level: 0, chest: 1, relic: 2, jewel: 1 };
  const deal = g => makeOffers(g, g.rich ? data.RICH.offers : g.ship === 'orrery' ? 4 : 3, LEAST[g.shop], g.rich ? data.RICH.boost : 1);
  function openShop(g) { g.state = 'shop'; g.taken = false; g.shop = g.pending[0]; g.rich = g.shop === 'jewel' || g.rng() < data.RICH.chance * (g.ship === 'diamond' ? 10 : 1); g.offers = deal(g); emit(g, 'levelup', { kind: g.shop, rich: g.rich, tier: Math.max(...g.offers.map(o => o.tier)) }); }
  function apply(g, o) {
    if (o.kind === 'fusion') { g.fused[o.id] = o.to; emit(g, 'fusion', { id: o.id, rank: o.to, x: g.player.x, y: g.player.y }); }
    if (o.kind === 'evolution') g.evolved[o.id] = true; if (o.kind === 'weapon') { g.weapons[o.id] = o.to; g.power[o.id] = (g.power[o.id] || 0) + o.power; }
    if (o.kind === 'module') { const before = stats(g); g.modules[o.id] = o.to; const now = stats(g); g.player.hull += now.hull - before.hull; g.player.charges += now.charges - before.charges; }
  }
  // The first choice is free. Any other in the same visit is paid with credits.
  function buy(g, index) { const o = g.offers?.[index]; if (!o || o.sold) return false; if (g.taken) { if (g.credits < extraCost(g)) return false; g.credits -= extraCost(g); g.extras++; } apply(g, o); o.sold = true; g.taken = true; if (g.offers.every(x => x.sold) || g.credits < extraCost(g)) leaveShop(g); return true; }
  function reroll(g) { if (g.state !== 'shop' || g.taken || g.credits < rerollCost(g)) return false; if (g.free > 0) g.free--; else { g.credits -= rerollCost(g); g.rerolls++; } g.offers = deal(g); return true; }
  function leaveShop(g) { if (!g.taken) return; g.offers = null; g.state = 'play'; g.pending.shift(); g.player.inv = Math.max(g.player.inv, .8); }

  // ── Damage ─────────────────────────────────────────────────────────────────────────────────
  const clock = g => g.time + g.head; // A region tried again keeps the strength its enemies had.
  function spawn(g, kind, x, y, extra = {}) {
    // Fixed ones are born with the map, so they grow by step. A boss is stronger the later the ship reaches it.
    const f = data.FOES[kind], late = depth(g), champ = !f.boss && !f.elite && !f.fixed && f.dmg > 0 && f.xp > 0 && !f.lone && !extra.plain && g.rng() < Math.min(.16, data.RISE.champion * (g.threat - 2)), hp = (f.boss ? bossLife(kind, late) * (1 + clamp((clock(g) - data.REGION_TIME * (late + 1)) / 400, -0.15, 1.2)) : f.lone ? f.hp : f.hp * (f.fixed ? f.blast ? 1 : data.RISE.hp(late * data.REGION_TIME) : data.RISE.hp(clock(g)))) * (champ ? 3 : 1);
    const foe = { id: ++g.ids, kind, x, y, hp, maxHp: hp, t: 0, dir: x > (g.player?.x || 0) ? -1 : 1, wait: 1 + g.rng() * 1.5, flash: 0, seed: g.rng() * 6.28, slow: 0, pearl: 0, champ, ...extra }; g.foes.push(foe); return foe;
  }
  const boss = g => g.foes.find(f => data.FOES[f.kind].boss) || null;
  const near = (f, x, y, r) => { const info = data.FOES[f.kind], R = info.r + r; if (!info.parts) return (f.x - x) ** 2 + (f.y - y) ** 2 < R * R; return Math.abs(f.y - y) < R && info.parts.some(p => (f.x + p * f.dir - x) ** 2 + (f.y - y) ** 2 < R * R); };
  const seen = (g, f, extra = 24) => Math.abs(f.x - g.player.x) < g.view.w + extra + 40 && Math.abs(f.y - g.player.y) < g.view.h + extra + 40;
  function strike(g, f, amount, id, quiet) {
    if (f.gone) return; if (f.kind === 'keeper') { if (g.rng() < .15) emit(g, 'block', { x: f.x, y: f.y }); return; } if (f.shut) { if (g.rng() < .3) emit(g, 'block', { x: f.x, y: f.y }); return; } if (f.asleep) f.asleep = false; const s = stats(g), info = data.FOES[f.kind], crit = g.rng() < s.crit, d = amount * s.damage * (g.ship === 'ironbore' && (info.elite || info.boss) || g.ship === 'mantis' && near(f, g.player.x, g.player.y, 130) ? g.ship === 'mantis' ? 1.3 : 1.25 : 1) * (1 + data.POWER * (g.power[id] || 0)) * (crit ? s.critical : 1) * (f.core ? 1.25 : 1) * (f.kind === 'devourer' ? crack(g, f, crit, id) : 1) * (.9 + g.rng() * .2); f.hp -= d; f.flash = .08; if (crit && g.ship === 'crane') g.hope = Math.min(HOPE_MAX, g.hope + .4); if (g.ship === 'cryos' && !info.lone && g.rng() < .2) f.slow = Math.max(f.slow, .9); if (g.ship === 'leviatan' && f.hp < f.maxHp * .2 && !info.elite && !info.boss && !info.fixed && !info.lone) f.hp = 0;
    if (!quiet || crit) emit(g, 'number', { x: f.x, y: f.y - data.FOES[f.kind].r, value: Math.round(d), crit }); if (crit && id !== 'dark') openDark(g, f); if (f.hp <= 0) destroy(g, f);
  }
  function shard(g, x, y, value) { if (g.shards.length > 420) { g.shards[Math.floor(g.rng() * g.shards.length)].value += value; return; } if (!solidAt(g.world, x, y)) g.shards.push({ x, y, value, t: 0, vx: (g.rng() - .5) * 40, vy: (g.rng() - .5) * 40 }); else g.shards.push({ x, y, value, t: 0, vx: 0, vy: 0, pulled: true }); }
  function destroy(g, f) {
    const info = data.FOES[f.kind]; f.gone = true; g.kills++; if (f.kind === 'devourer') slay(g, f); g.hope = Math.min(HOPE_MAX, g.hope + (info.elite || info.boss ? 22 : .62) * stats(g).hope); if (g.ship === 'weaver' && ++g.meal % 12 === 0) g.player.hull = Math.min(stats(g).hull, g.player.hull + 1); if (g.ship === 'singularity' && !info.blast && g.rng() < .1) { g.implode = (g.implode || 0) + 1; if (g.implode < 4) blast(g, f.x, f.y, 46, 26 * (1 + g.level * .085)); g.implode--; } if (g.ship === 'ark' && info.xp && g.rng() < .008) drop(g, f.x, f.y - 6, 'repair'); if (f.goal) advance(g, f.region, f.x, f.y); reap(g, f); if (info.boss || info.elite) drop(g, f.x + 18, f.y, 'core', info.boss ? data.CORES.boss : data.CORES.elite); else if (f.champ && g.rng() < data.CORES.champ) drop(g, f.x, f.y - 8, 'core', 1); if (f.convoy && g.event?.id === 'convoy') { for (let i = 0; i < 3; i++) drop(g, f.x + (i - 1) * 14, f.y, 'credit'); if (--g.event.left <= 0) drop(g, f.x, f.y - 16, 'chest'); } if (f.kind === 'generator') for (let i = 0; i < 4; i++) drop(g, f.x + (g.rng() - .5) * 40, f.y + (g.rng() - .5) * 26, 'credit'); emit(g, 'boom', { x: f.x, y: f.y, r: info.r, kind: f.kind });
    if (info.xp >= 20) for (let i = 0; i < 10; i++) shard(g, f.x + (g.rng() - .5) * 50, f.y + (g.rng() - .5) * 40, info.xp / 10); else if (info.xp) shard(g, f.x, f.y, info.xp * (f.champ ? 5 : 1)); if (info.splits) for (let i = -1; i < 2; i++) spawn(g, info.splits, f.x, f.y + i * 12, { dir: f.dir, wave: 40 + i * 30, plain: true }); if (info.blast) blast(g, f.x, f.y, info.blast, 55 * data.RISE.hp(clock(g)) / stats(g).damage);
    if (f.kind === 'crate') drop(g, f.x, f.y, pickItem(g)); else if (info.elite || info.boss) drop(g, f.x, f.y, 'chest'); else if (f.champ || g.rng() < (info.xp ? .08 : 0)) drop(g, f.x, f.y, 'credit');
    if (info.boss) { g.bullets.length = g.lashes.length = 0; g.pull = 0; g.bossOf[f.region] = 2; for (const o of g.foes) if (!o.gone && !data.FOES[o.kind].fixed && seen(g, o) && o.kind !== 'devourer') { o.gone = true; emit(g, 'boom', { x: o.x, y: o.y, r: 6, kind: o.kind }); } for (const q of g.shards) q.pulled = true; openPortals(g, f.region); g.player.hull = Math.min(stats(g).hull, g.player.hull + 40); g.zones.length = 0; emit(g, 'gate', { region: f.region, kind: g.route[f.region] }); }
  }
  function pickItem(g) { const list = Object.entries(data.ITEMS); let n = g.rng() * list.reduce((s, [, i]) => s + i.weight, 0); for (const [id, i] of list) if ((n -= i.weight) <= 0) return id; return 'repair'; }
  const drop = (g, x, y, kind, value = 1) => g.items.push({ x, y, kind, value, t: 0 });
  function hitTile(g, x, y, dmg) { const i = Math.floor(y / TILE) * MAP_W + Math.floor(x / TILE), hp = g.world.hp.get(i); if (hp == null) return; if (hp > dmg) { g.world.hp.set(i, hp - dmg); g.world.changed.push(i); return; } const panel = g.world.tiles[i] === PANEL; clearTile(g.world, i); emit(g, 'crumble', { x: (i % MAP_W + .5) * TILE, y: (Math.floor(i / MAP_W) + .5) * TILE, panel }); if (panel && g.rng() < .12) drop(g, (i % MAP_W + .5) * TILE, (Math.floor(i / MAP_W) + .5) * TILE, 'credit'); }
  function hurt(g, amount, why = '') {
    const p = g.player; if (p.inv > 0 || g.state !== 'play') return false; g.fear = Math.min(FEAR_MAX, g.fear + 4); dropCapsule(g);
    if (p.charges > 0) { p.charges--; p.recharge = stats(g).recharge; p.inv = stats(g).safe + .2; emit(g, 'shield', { x: p.x, y: p.y }); return true; }
    p.hull -= reflect(g, Math.max(2, amount - stats(g).armour)); p.inv = stats(g).safe; g.steam = 0; if (g.ship === 'nautilus') { for (const f of g.foes) if (near(f, p.x, p.y, 210)) f.slow = Math.max(f.slow, 2.5); for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 32400) b.gone = true; emit(g, 'ink', { x: p.x, y: p.y }); } emit(g, 'hull', { x: p.x, y: p.y, why, amount }); if (p.hull <= 0 && g.perks.revive && !g.revived) { g.revived = true; p.hull = stats(g).hull / 2; p.inv = 3; g.bullets.length = 0; blast(g, p.x, p.y, 150, 200 * data.RISE.hp(clock(g)) / stats(g).damage); emit(g, 'revive', { x: p.x, y: p.y }); } if (p.hull <= 0) { p.hull = 0; g.state = 'over'; emit(g, 'boom', { x: p.x, y: p.y, r: 24, kind: 'player' }); emit(g, 'over'); } return true;
  }
  const bullet = (g, x, y, a, speed, r = 3, look = 'ember') => { const v = speed * (g.ship === 'eclipse' ? .85 : 1); if (g.bullets.length < 340) { const b = { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r, look, t: 0, from: g.shooter, dmg: (6 + grade(g) * 2.4) * data.RISE.blow(g.threat) }; g.bullets.push(b); return b; } };
  const aim = (g, f) => { const m = g.mark || g.player; return Math.atan2(m.y - f.y, m.x - f.x); };
  const closest = (g, x, y, reach, skip) => { let best = null, d = reach * reach; for (const f of g.foes) { if (f.gone || skip?.has(f) || !seen(g, f, -20)) continue; const e = (f.x - x) ** 2 + (f.y - y) ** 2; if (e < d) { d = e; best = f; } } return best; };
  function blast(g, x, y, r, dmg, id) { let n = 0; emit(g, 'blast', { x, y, r, small: id === 'micro' }); for (const f of g.foes) if (!f.gone && near(f, x, y, r)) { n++; strike(g, f, dmg, id); } several(g, n); for (let a = -r; a <= r; a += TILE * .7) for (let b = -r; b <= r; b += TILE * .7) if (a * a + b * b < r * r) hitTile(g, x + a, y + b, dmg * .5); return n; }
  // A missile that reaches something. Those of a cluster leave smaller ones behind.
  function explode(g, q, s) { q.gone = true; const n = blast(g, q.x, q.y, q.blast * s.area, q.dmg, q.id); if (q.left && n) split(g, q); }
  // The barrier vessel stops what comes from the front.
  const shielded = (f, dir) => (data.FOES[f.kind].guard || f.guard) && dir === -f.dir;

  // ── Weapons: all fire on their own ─────────────────────────────────────────────────────────
  const FIRE = {
    cannon(g, w) { const p = g.player, d = p.dir; for (let i = 0; i < w.shots; i++) { const k = i - (w.shots - 1) / 2, a = w.fan ? k * w.fan / (w.shots - 1) : 0; g.shots.push({ id: 'cannon', kind: 'pulse', x: p.x + d * 16, y: p.y + k * 5, vx: Math.cos(a) * 400 * d, vy: Math.sin(a) * 400, r: 3, dmg: w.dmg, pierce: (w.pierce || 0) + (g.ship === 'railgun'), gold: !!w.fan }); } emit(g, 'shot'); },
    laser(g, w, s) { const p = g.player, width = w.width * s.area; for (const back of w.rear ? [1, -1] : [1]) { const dir = p.dir * back, len = rayLength(g.world, p.x + dir * 14, p.y, dir, Math.min(560, g.view.w + 60)); hitTile(g, p.x + dir * (16 + len), p.y, w.dmg); g.beams.push({ back, len, width, t: 0, life: w.steady ? .15 : .22, steady: w.steady }); let n = 0; for (const f of g.foes) { const e = (f.x - p.x) * dir, r = data.FOES[f.kind].r; if (!f.gone && e > -r && e < len + 14 + (data.FOES[f.kind].parts ? 60 : r) && Math.abs(f.y - p.y) < r + width / 2) { n++; strike(g, f, w.dmg * (shielded(f, dir) ? .4 : 1), 'laser', w.steady); } } several(g, n); } if (!w.steady) emit(g, 'laser'); },
    // The turret has gone to the side of the hull that looks where the ship is heading.
    turret(g, w) { const t = g.turret, c = Math.cos(t.a), s = Math.sin(t.a); t.kick = 1; t.side = -(t.side || 1); if (solidAt(g.world, t.x, t.y)) return; for (let i = 0; i < w.barrels; i++) { const k = w.barrels > 1 ? (i - .5) * 5 : 0, a = t.a + (g.rng() - .5) * .09; g.shots.push({ id: 'turret', kind: 'round', x: t.x + c * 9 - s * k, y: t.y + s * 9 + c * k, vx: Math.cos(a) * 540, vy: Math.sin(a) * 540, r: 2.5, dmg: w.dmg, pierce: +(g.ship === 'railgun') }); } emit(g, 'rattle'); },
    missile(g, w) { const p = g.player; for (let i = 0; i < w.shots; i++) g.shots.push({ id: 'missile', kind: 'missile', x: p.x - p.dir * 4, y: p.y, a: (p.dir > 0 ? 0 : Math.PI) + (i % 2 ? 1 : -1) * (.7 + (i >> 1) * .35), speed: 90, vx: 0, vy: 0, r: 4, dmg: w.dmg, blast: w.blast, life: 3.2 }); emit(g, 'missile'); },
    option(g, w) { for (const o of g.options) { let a = g.player.dir > 0 ? 0 : Math.PI; if (w.aim) { const f = closest(g, o.x, o.y, 360); if (f) a = Math.atan2(f.y - o.y, f.x - o.x); } if (!solidAt(g.world, o.x, o.y)) g.shots.push({ id: 'option', kind: 'dot', x: o.x, y: o.y, vx: Math.cos(a) * 370, vy: Math.sin(a) * 370, r: 3, dmg: w.dmg, pierce: (w.pierce || 0) + (g.ship === 'railgun'), gold: !!w.aim }); } },
    field(g, w, s) { const p = g.player, r = w.radius * s.area; let n = 0; for (const f of g.foes) if (!f.gone && near(f, p.x, p.y, r)) { n++; strike(g, f, w.dmg, 'field', true); if (w.slow) f.slow = .5; } several(g, n); },
    arc(g, w, s) { const done = new Set(), reach = w.reach * s.area; let x = g.player.x, y = g.player.y; const path = [[x, y]]; for (let i = 0; i < w.jumps + (g.ship === 'tempest' ? 2 : 0); i++) { const f = closest(g, x, y, i ? reach * .75 : reach, done); if (!f) break; done.add(f); x = f.x; y = f.y; path.push([x, y]); } for (const f of done) strike(g, f, w.dmg, 'arc'); several(g, done.size); if (path.length > 1) { g.lines.push({ path, t: 0, life: .2 }); emit(g, 'arc'); } else g.timers.arc = .15; },
  };
  function stepWeapons(g, dt) {
    const s = stats(g), p = g.player; g.over = Math.max(0, g.over - dt); p.trail.unshift([p.x, p.y]); if (p.trail.length > 90) p.trail.length = 90;
    for (const id of Object.keys(g.weapons)) {
      const w = weaponStats(g, id);
      if (id === 'option') { while (g.options.length < w.count) g.options.push({ x: p.x, y: p.y }); g.options.forEach((o, i) => { const back = p.trail[Math.min(p.trail.length - 1, (i + 1) * 10)], side = (i % 2 ? 1 : -1) * (20 + 9 * (i >> 1)), k = 1 - Math.exp(-14 * dt); o.x += (back[0] - p.dir * (6 + (i >> 1) * 10) - o.x) * k; o.y += (back[1] + side - o.y) * k; }); }
      if (id === 'turret') { const t = g.turret ||= { a: p.dir > 0 ? 0 : Math.PI, kick: 0 }; t.a = turnTo(t.a, Math.atan2(p.vy, p.vx), 9 * dt); t.kick = Math.max(0, t.kick - dt * 12); t.x = p.x + Math.cos(t.a) * 19; t.y = p.y + Math.sin(t.a) * 13; }
      if (id === 'pearl') {
        g.orbit += w.spin * dt * (g.over > 0 ? 1.6 : 1); g.pearls.length = 0;
        for (let i = 0; i < w.count; i++) { const outer = w.double && i % 2, n = w.double ? Math.ceil(w.count / 2) : w.count, a = (outer ? -1 : 1) * g.orbit + (w.double ? i >> 1 : i) / n * 6.2832, r = w.radius * s.area * (outer ? 1.6 : 1); g.pearls.push({ x: p.x + Math.cos(a) * r, y: p.y + Math.sin(a) * r }); }
        for (const q of g.pearls) { for (const f of g.foes) if (!f.gone && f.pearl <= 0 && near(f, q.x, q.y, 6)) { f.pearl = .4; strike(g, f, w.dmg, 'pearl'); } for (const b of g.bullets) if ((b.x - q.x) ** 2 + (b.y - q.y) ** 2 < 100) { b.gone = true; emit(g, 'block', { x: b.x, y: b.y }); } } continue;
      }
      g.timers[id] = (g.timers[id] ?? .3) - dt; if (g.timers[id] <= 0) { g.timers[id] = w.cd * s.cooldown * (id === 'option' && g.ship === 'hive' ? .75 : 1); FIRE[id](g, w, s); }
    }
    for (const q of g.shots) {
      if (q.kind === 'missile') { q.life -= dt; q.arm -= dt; q.speed = Math.min(250, q.speed + 260 * dt); if (!q.target || q.target.gone) q.target = closest(g, q.x, q.y, q.id === 'micro' ? 240 : 420, q.skip); if (q.target) q.a = turnTo(q.a, Math.atan2(q.target.y - q.y, q.target.x - q.x), 7 * dt); q.vx = Math.cos(q.a) * q.speed; q.vy = Math.sin(q.a) * q.speed; }
      q.x += q.vx * dt; q.y += q.vy * dt; const wall = solidAt(g.world, q.x, q.y); if (q.blast && (wall || q.life <= 0)) { explode(g, q, s); continue; } if (wall) { q.gone = true; hitTile(g, q.x, q.y, q.dmg); emit(g, 'spark', { x: q.x - q.vx * dt, y: q.y, wall: true }); continue; } if (Math.abs(q.x - p.x) > g.view.w + 40 || Math.abs(q.y - p.y) > g.view.h + 40) { q.gone = true; continue; }
      if (q.arm > 0) continue; for (const f of g.foes) if (!f.gone && !q.hit?.has(f.id) && near(f, q.x, q.y, q.r)) { if (q.blast) { explode(g, q, s); break; } const stopped = shielded(f, Math.sign(q.vx)); strike(g, f, q.dmg * (stopped ? data.FOES[f.kind].boss ? .35 : .15 : 1), q.id, stopped); emit(g, stopped ? 'block' : 'spark', { x: q.x, y: q.y }); if (stopped) { q.gone = true; break; } if (q.pierce-- > 0) (q.hit ||= new Set()).add(f.id); else { q.gone = true; break; } }
    }
    for (const list of [g.beams, g.lines]) for (const b of list) if ((b.t += dt) > b.life) b.gone = true;
  }

  // ── Enemies ────────────────────────────────────────────────────────────────────────────────
  function walk(g, f, dx, dy) { if (data.FOES[f.kind].boss) { f.x += dx; f.y += dy; return 0; } const r = Math.min(7, data.FOES[f.kind].r * .7); if (boxHits(g.world, f.x, f.y, r, r)) { f.x += dx; f.y += dy; return 0; } return slide(g.world, f, dx, dy, r, r); }
  // Straight to the ship when it can see it; round the walls when it cannot.
  function heading(g, f) { if ((f.look = (f.look || 0) - 1) <= 0) { f.look = 14; f.clear = sight(g.world, f.x, f.y, g.mark.x, g.mark.y); } if (!f.clear && g.flow) { const d = downhill(g.flow, f.x, f.y); if (d) return Math.atan2(d[1], d[0]); } return aim(g, f); }
  function chase(g, f, speed, dt, wobble = 0) { const a = heading(g, f) + Math.sin(f.t * 5 + f.seed) * wobble; if (Math.abs(Math.cos(a)) > .2) f.dir = Math.sign(Math.cos(a)); return walk(g, f, Math.cos(a) * speed * dt, Math.sin(a) * speed * dt); }
  const volley = (g, f, gun, x, y, r = gun.r || 3) => { for (let i = 0; i < gun.n; i++) bullet(g, x, y, aim(g, f) + (i - (gun.n - 1) / 2) * gun.fan, gun.v * 1.12 * (1 + .014 * g.threat), r, gun.look); };
  const THINK = {
    brood(g, f, dt, v) { chase(g, f, v, dt, .35); },
    dart(g, f, dt, v) { const hit = walk(g, f, f.dir * v * (f.rush ? 1.7 : 1) * dt, Math.cos(f.t * 2.6 + (f.phase || 0)) * (f.wave ?? 40) * dt); if (f.rush) { if (Math.sign(f.x - g.mark.x) === f.dir && Math.abs(f.x - g.mark.x) > g.view.w + 80) f.gone = true; if (hit & 1) f.y += (f.phase % 2 ? 1 : -1) * 60 * dt; } else if (hit & 1 || (Math.abs(f.x - g.mark.x) > g.view.w + 60 && Math.sign(f.x - g.mark.x) === f.dir)) f.dir *= -1; },
    // Comes close, keeps its distance and fires its gun.
    gunship(g, f, dt, v) { const { gun } = data.FOES[f.kind], d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (d > gun.gap || !f.clear) chase(g, f, v, dt); else { f.dir = Math.sign(g.mark.x - f.x) || 1; heading(g, f); walk(g, f, d < gun.gap * .7 ? -f.dir * v * dt : 0, Math.sign(g.mark.y - f.y) * v * .35 * dt); } if ((f.wait -= dt) < 0 && f.clear && seen(g, f, -50)) { f.wait = gun.wait; volley(g, f, gun, f.x + f.dir * 16, f.y + 3); } },
    // Lays small mines that follow the ship.
    layer(g, f, dt, v) { const d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (d > 150 || !f.clear) chase(g, f, v, dt); else { heading(g, f); f.dir = Math.sign(g.mark.x - f.x) || 1; walk(g, f, -f.dir * v * dt, Math.sin(f.t + f.seed) * v * .5 * dt); } if ((f.wait -= dt) < 0 && seen(g, f, -50)) { f.wait = 4.2; for (let i = 0; i < data.FOES[f.kind].drops; i++) spawn(g, data.FOES[f.kind].lays, f.x + f.dir * 8, f.y + 6, { a: aim(g, f) + (i - 1) * .9 }); } },
    hunter(g, f, dt, v) { f.a = turnTo(f.a ?? aim(g, f), heading(g, f), 2.2 * dt); if (walk(g, f, Math.cos(f.a) * v * dt, Math.sin(f.a) * v * dt)) f.a = turnTo(f.a, heading(g, f), 9 * dt); if (Math.abs(Math.cos(f.a)) > .15) f.dir = Math.sign(Math.cos(f.a)); },
    // Stops, marks its line and charges.
    xiphos(g, f, dt, v) { f.wait -= dt; if (f.dash > 0) { f.dash -= dt; if (walk(g, f, Math.cos(f.a) * 240 * dt, Math.sin(f.a) * 240 * dt)) f.dash = 0; } else if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) f.dash = .7; } else { chase(g, f, v, dt); if (f.wait < 0 && f.clear && seen(g, f, -60)) { f.wait = 3; f.mark = .6; f.a = aim(g, f); f.dir = Math.sign(Math.cos(f.a)) || 1; } } },
    krill(g, f, dt, v) { chase(g, f, v, dt); if ((f.wait -= dt) < 0 && seen(g, f, -40)) { f.wait = 3.2; for (let i = 0; i < 8; i++) bullet(g, f.x, f.y, i * Math.PI / 4 + f.t, 60, 3, 'veil'); } },
    turret(g, f, dt) { const { gun } = data.FOES[f.kind]; f.dir = Math.sign(g.mark.x - f.x) || 1; if ((f.wait -= dt) < 0) { f.wait = gun.wait; if (Math.hypot(g.mark.x - f.x, g.mark.y - f.y) < 330 && sight(g.world, f.x, f.y, g.mark.x, g.mark.y)) volley(g, f, gun, f.x + f.dir * 8, f.y - 3); } },
    // Wakes up when the ship is near, and bursts.
    mine(g, f, dt) { const d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) { f.gone = true; emit(g, 'boom', { x: f.x, y: f.y, r: 16, kind: f.kind }); for (let i = 0; i < 12; i++) bullet(g, f.x, f.y, i * .5236, 92, 3, data.FOES[f.kind].look); } } else if (d < 84) { f.mark = .7; f.a = 0; } },
    nest(g, f, dt) { if ((f.wait -= dt) < 0) { f.wait = 3.4; if (Math.hypot(g.mark.x - f.x, g.mark.y - f.y) < 360 && g.foes.length < 420) for (let i = 0; i < 2; i++) spawn(g, 'swarmer', f.x + (i ? 8 : -8), f.y - 14); } },
    still() {},
    // Sabotage: rings of fire while the ship is near.
    generator(g, f, dt) { const { gun } = data.FOES[f.kind]; if ((f.wait -= dt) < 0) { f.wait = gun.wait; if (Math.hypot(g.mark.x - f.x, g.mark.y - f.y) < 330) { f.turn = (f.turn || 0) + .31; for (let i = 0; i < gun.n; i++) bullet(g, f.x, f.y, f.turn + i * gun.fan, gun.v, 3.5, home(g).veil ? 'veil' : 'ember'); } } },
    // Waits, and runs away from the ship by the longest way. It stops for breath from time to time.
    courier(g, f, dt, v) {
      const d = Math.hypot(g.player.x - f.x, g.player.y - f.y); if (!f.run && d > 250) { walk(g, f, 0, Math.sin(f.t * 2 + f.seed) * 14 * dt); return; } if (!f.run) { f.run = 1; f.puff = 5; emit(g, 'courier', { x: f.x, y: f.y }); } if (d > 640) { f.run = 0; return; }
      if ((f.puff -= dt) < -1.6) f.puff = 5; if (f.puff < 0) { f.dir = Math.sign(g.player.x - f.x) || 1; return; } const m = g.flow, x0 = f.region * REGION_W * TILE + 90, x1 = x0 + 150 * TILE;
      if ((f.think = (f.think || 0) - dt) <= 0) { f.think = .16; let best = -1e9; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832, x = f.x + Math.cos(a) * 52, y = f.y + Math.sin(a) * 52, tx = Math.floor(x / TILE) - m.x0, ty = Math.floor(y / TILE) - m.y0; if (x < x0 || x > x1 || y < 50 || y > WORLD_H - 50 || boxHits(g.world, x, y, 8, 8) || !sight(g.world, f.x, f.y, x, y)) continue; const far = tx >= 0 && ty >= 0 && tx < m.W && ty < m.H ? m.dist[ty * m.W + tx] : 60, k = (far < 0 ? 0 : far) + Math.hypot(x - g.player.x, y - g.player.y) / 26 + Math.cos(a - (f.a ?? a)) * 1.6; if (k > best) { best = k; f.a = a; } } if ((f.wait -= .16) < 0) { f.wait = 2.4; spawn(g, home(g).veil ? 'spore' : 'seeker', f.x, f.y, { a: aim(g, f), plain: true }); } }
      if (Math.abs(Math.cos(f.a || 0)) > .2) f.dir = Math.sign(Math.cos(f.a)); walk(g, f, Math.cos(f.a || 0) * v * dt, Math.sin(f.a || 0) * v * dt);
    },
    // A crack in the Veil: shut it cannot be hurt; open it lets enemies in.
    rift(g, f, dt) { const d = Math.hypot(g.player.x - f.x, g.player.y - f.y); if (d > 420) { f.shut = true; f.wait = .8; return; } if ((f.wait -= dt) < 0) { f.shut = !f.shut; f.wait = f.shut ? 1.8 : 4.2; if (!f.shut) { emit(g, 'rift', { x: f.x, y: f.y }); const mix = home(g); for (let i = 0; i < 4 + grade(g) * 2; i++) { const a = i * 1.7, x = f.x + Math.cos(a) * 26, y = f.y + Math.sin(a) * 22; if (!solidAt(g.world, x, y)) spawn(g, pickFoe(g, mix), x, y, { plain: true }); } } } },
    cargo(g, f, dt, v) { const hit = walk(g, f, f.dir * v * dt, Math.sin(f.t * 1.3 + f.seed) * 16 * dt); if (hit & 1) { f.up ||= f.y > MID * TILE ? -1 : 1; walk(g, f, 0, f.up * v * dt); } else f.up = 0; if (g.event?.id !== 'convoy') { f.convoy = false; if (!seen(g, f)) f.gone = true; } },
    // It comes when the ship stays too long. Nothing stops it, and it is faster every second.
    keeper(g, f, dt, v) { const rush = 1 + f.t / 38, a = f.a = turnTo(f.a ?? aim(g, f), aim(g, f), 1.6 * rush * dt), k = v * Math.min(6, rush); f.dir = Math.cos(a) < 0 ? -1 : 1; f.x += Math.cos(a) * k * dt; f.y += Math.sin(a) * k * dt; },
    rock(g, f, dt, v) { f.vx ??= Math.cos(f.seed) * v; f.vy ??= Math.sin(f.seed) * v; const hit = walk(g, f, f.vx * dt, f.vy * dt); if (hit & 1) f.vx *= -1; if (hit & 2) f.vy *= -1; },
    elite(g, f, dt, v) { const info = data.FOES[f.kind], { gun } = info, d = Math.hypot(g.mark.x - f.x, g.mark.y - f.y); if (d > 150 || !f.clear || info.parts == null) chase(g, f, v, dt); else { heading(g, f); f.dir = Math.sign(g.mark.x - f.x) || 1; walk(g, f, d < 110 ? -f.dir * v * dt : 0, Math.sign(g.mark.y - f.y) * v * .6 * dt); } if ((f.wait -= dt) < 0 && seen(g, f, -40)) { f.wait = gun.wait; volley(g, f, gun, f.x + f.dir * (info.parts ? 44 : 0), f.y, 4); if (info.brings && (f.beat = (f.beat || 0) + 1) % 2) for (let i = 0; i < 3; i++) spawn(g, info.brings, f.x - f.dir * 20, f.y + (i - 1) * 18); } },
    // Aimed bursts and fans; then its prow marks lanes; at the end, rings with gaps and parasites.
    kryx(g, f, dt) {
      const step = phase(g, f); if (!keep(g, f, dt, 165, 60)) return; const n = f.beat = (f.beat || 0) + 1, nose = f.x + f.dir * 48, face = f.dir > 0 ? 0 : Math.PI, brood = c => { for (let i = 0; i < c; i++) spawn(g, 'parasite', f.x - f.dir * 40, f.y + (i - c / 2) * 24, { wave: 20, dir: f.dir, plain: true }); };
      if (step > 1 && n % 6 === 3) { for (const d of step > 2 ? [-52, 0, 52] : [-26, 26]) g.lashes.push({ y: g.mark.y + d, h: 10, t: 0, warn: 1.05, life: 1.5, x: nose, dir: f.dir, look: 'veil' }); emit(g, 'warn'); f.wait = 1.4; } else if (step > 2 && n % 6 === 4) { const gap = Math.floor(g.rng() * 26); for (let i = 0; i < 26; i++) if ((i - gap + 26) % 26 > 3) bullet(g, f.x, f.y, i / 26 * 6.2832, 92, 4, 'veil'); f.wait = 1.1; }
      else if (n % 6 < 3) { for (const i of step > 1 ? [-2, -1, 0, 1, 2] : [-1, 0, 1]) bullet(g, nose, f.y, aim(g, f) + i * .16, 134); f.wait = .5; } else if (n % 6 < 5) { const c = 8 + step; for (let i = 0; i < c; i++) bullet(g, nose, f.y, face + (i / (c - 1) - .5) * 2, 88, 4); f.wait = 1.05; } else { brood(3 + step); f.wait = 1.2; }
    },
    // Broadside: marks lanes and fires along them. Then it opens its hangar, and at the end it raises a shield in front.
    goliath(g, f, dt) {
      const step = phase(g, f); f.guard = step > 2 && f.t % 10 < 5; if (!keep(g, f, dt, 205, 46)) return; const n = f.beat = (f.beat || 0) + 1, lane = (y, warn) => g.lashes.push({ y, h: 10, t: 0, warn, life: warn + .5, x: f.x + f.dir * 96, dir: f.dir, look: 'gold' });
      if (n % 5 === 0) { const y = g.mark.y; for (const d of step > 1 ? [-60, 60] : [-44, 44]) lane(y + d, 1); lane(y, 1.5); emit(g, 'warn'); f.wait = 2.2; } else if (step > 1 && n % 5 === 2) { for (let i = 0; i < 3; i++) spawn(g, 'escort', f.x - f.dir * 40, f.y + 20 + i * 12, { a: aim(g, f) + (i - 1) * .7, plain: true }); f.wait = .9; } else { for (let i = 0; i < 6; i++) bullet(g, f.x + f.dir * (70 - i * 26), f.y - 18, aim(g, f) + (i - 2.5) * .1, 112); f.wait = step > 2 ? .6 : .85; }
    },
    // Fires plasma, then opens its ribs (more damage reaches it), and at the end lashes with its tentacles.
    titan(g, f, dt) {
      const step = phase(g, f); f.core = step > 1; if (!keep(g, f, dt, 215, 42)) return; const n = f.beat = (f.beat || 0) + 1, mouth = f.x + f.dir * 118, my = f.y + 12, lash = (y, h, warn) => g.lashes.push({ y, h, t: 0, warn, life: warn + .5, x: mouth, dir: f.dir, look: 'veil' }), spores = c => { for (let i = 0; i < c; i++) spawn(g, 'spore', f.x - f.dir * 20, f.y - 40 + i * 22, { a: aim(g, f) + (i - (c - 1) / 2) * .6, plain: true }); };
      if (step === 1) { if (n % 6 === 4) { lash(g.mark.y, 17, 1.1); emit(g, 'warn'); f.wait = 1.8; } else if (n % 6 === 5) { spores(3); f.wait = 1.1; } else { for (let i = 0; i < 9; i++) bullet(g, mouth, my, aim(g, f) + (i - 4) * .15, 108, 4, 'veil'); f.wait = .95; } }
      if (step === 2) { if (n % 12 === 0) { lash(g.mark.y, 17, 1); emit(g, 'warn'); f.wait = 1.2; } else if (n % 12 === 6) { spores(4); f.wait = .6; } else { f.turn = (f.turn || 0) + .37; for (let i = 0; i < 6; i++) bullet(g, f.x, f.y, f.turn + i * 1.0472, 78, 4, 'veil'); f.wait = .4; } }
      if (step === 3) { if (n % 4 < 2) { const y = g.mark.y; for (const d of n % 8 < 4 ? [-64, 0, 64] : [-34, 34]) lash(y + d, 11, .9); emit(g, 'warn'); f.wait = 1.25; } else if (n % 4 === 2) { spores(4); f.wait = .8; } else { for (let i = 0; i < 13; i++) bullet(g, mouth, my, aim(g, f) + (i - 6) * .16, 112, 4, 'veil'); f.wait = .9; } }
    },
    // Prism beams; then its core pulls the ship in; then rings of shots that stop in time and set off again.
    sentinel(g, f, dt) {
      const step = phase(g, f); g.pull = step === 2 && f.t % 9 < 5 ? 52 : 0; f.core = step > 1; if (!keep(g, f, dt, 212, 40)) return; const n = f.beat = (f.beat || 0) + 1, head = f.x + f.dir * 84, lane = (y, warn) => g.lashes.push({ y, h: 9, t: 0, warn, life: warn + .5, x: head, dir: f.dir, look: 'veil' }), ring = (c, v, warp) => { for (let i = 0; i < c; i++) { const b = bullet(g, f.x, f.y, f.t + i / c * 6.2832, v, 4, 'veil'); if (b && warp) b.warp = warp; } };
      if (step === 1) { if (n % 5 === 0) { const y = g.mark.y; [-72, -24, 24, 72].forEach((d, i) => lane(y + d, .9 + i * .16)); emit(g, 'warn'); f.wait = 2; } else { for (let i = 0; i < 7; i++) bullet(g, head, f.y, aim(g, f) + (i - 3) * .19, 112, 4, 'veil'); f.wait = .85; } }
      if (step === 2) { if (n % 10 === 0) { emit(g, 'gravity'); f.wait = .6; } else { f.turn = (f.turn || 0) + .29; for (let i = 0; i < 6; i++) bullet(g, f.x, f.y, f.turn + i * 1.0472, 80, 4, 'veil'); f.wait = .36; } }
      if (step === 3) { if (n % 5 === 0) { for (let i = 0; i < 4; i++) spawn(g, 'hunter', f.x + (i - 1.5) * 50, f.y + (i % 2 ? 70 : -70), { plain: true }); f.wait = .8; } else if (n % 5 === 3) { lane(g.mark.y - 30, .9); lane(g.mark.y + 30, 1.1); emit(g, 'warn'); f.wait = 1.2; } else { ring(20, 120, 1.35); f.wait = 1.05; } }
    },
    kraken(g, f, dt) {
      g.pull = 0; const step = phase(g, f), ready = keep(g, f, dt, 170, 44), rage = step > 1, act = Math.floor(f.t / 5.5) % 3; if (step > 2 && (f.ink = (f.ink || 0) - dt) <= 0) { f.ink = 2.1; const m = g.mark; for (let i = 0; i < 5; i++) g.zones.push({ x: m.x + Math.cos(i * 1.2566 + f.t) * 74, y: m.y + Math.sin(i * 1.2566 + f.t) * 74, r: 30, t: 0, warn: 1, life: 1.4, look: 'bolt', dmg: 22 }); } if (act !== f.act) { f.act = act; f.wait = .7; if (act === 1) emit(g, 'gravity'); } if (act === 1) g.pull = rage ? 70 : 56; if (!ready) return; const mouth = f.x + f.dir * 30;
      if (act === 0) { const c = rage ? 9 : 7; for (let i = 0; i < c; i++) bullet(g, mouth, f.y, aim(g, f) + (i / (c - 1) - .5) * 1.3, 98, 4, 'veil'); f.wait = 1; } if (act === 1) { f.turn = (f.turn || 0) + .4; for (let i = 0; i < 5; i++) bullet(g, mouth, f.y, f.turn + i * 1.2566, 66, 4, 'veil'); f.wait = .38; }
      if (act === 2) { g.lashes.push({ y: g.mark.y, h: 12, t: 0, warn: .85, life: 1.3, x: mouth, dir: f.dir, look: 'veil' }); emit(g, 'warn'); f.wait = rage ? .8 : 1.15; for (let i = 0; i < 2; i++) spawn(g, 'swarmer', mouth, f.y + (i ? 24 : -24)); }
    },
  };
  // Thirds of its life. Each change is announced.
  function phase(g, f) { const now = f.hp > f.maxHp * .66 ? 1 : f.hp > f.maxHp * .33 ? 2 : 3; if (now !== (f.phase || 1)) { f.phase = now; f.wait = 1.2; g.bullets.length = 0; g.fear = Math.min(FEAR_MAX - 1, g.fear + 10); for (let i = 0; i < 6 + grade(g) * 3; i++) { const at = edge(g); if (at) spawn(g, home(g).veil ? 'finned' : 'wasp', ...at, { plain: true }); } emit(g, 'phase', { kind: f.kind, level: now, x: f.x, y: f.y }); } return now; }
  // A boss keeps its distance in front of the ship, inside its arena, and turns when passed. True when it may attack.
  function keep(g, f, dt, gap, speed) {
    const p = g.mark || g.player, a = arena(f.region), d = p.x - f.x, w = f.kind !== 'kryx' && f.kind !== 'kraken' ? 130 : 96; if (Math.abs(d) > 36 && Math.sign(d) !== f.dir && (f.turning = (f.turning || 0) + dt) > .5) { f.dir = Math.sign(d); f.turning = 0; } else if (Math.sign(d) === f.dir) f.turning = 0;
    const tx = clamp(p.x - f.dir * gap * 1.25, a.x0 + w, a.x1 - w), ty = clamp(p.y + Math.sin(f.t * .7) * 46, a.y0 + 50, a.y1 - 50); f.x += clamp(tx - f.x, -speed * 1.7 * dt, speed * 1.7 * dt); f.y += clamp(ty - f.y, -speed * dt, speed * dt); f.wait -= dt; return f.wait <= 0 && Math.abs(d) < 560;
  }
  function edge(g, kind) { // A free place just outside the screen. More of them come from ahead.
    const p = g.player, W = g.view.w + 26, H = g.view.h + 24; for (let i = 0; i < 18; i++) { const k = g.rng(), ahead = k < (kind === 'hunter' ? .2 : .55), top = k > .78; const x = top ? p.x + (g.rng() * 2 - 1) * W : p.x + (ahead ? p.dir : -p.dir) * (W + g.rng() * 20), y = top ? p.y + (g.rng() < .5 ? -1 : 1) * (H + g.rng() * 16) : p.y + (g.rng() * 2 - 1) * H; if (within(g.here, x, y) && !boxHits(g.world, x, y, 9, 9)) return [x, y]; } return null;
  }
  // How many should be alive now. Like a tide: it climbs with the minutes, swells in waves of 45 s and gives a short rest after each one.
  function quota(g) {
    const [few, many] = crowdOf(g), k = Math.min(1, g.stay / data.LENGTH), beat = g.stay % 45, over = Math.max(0, g.stay - data.LENGTH) / 60, base = few + (many - few) * k ** 1.15;
    if (g.beast) return many * data.DEVOURER.crowd;
    return base * (1 + over * .35) * (beat > 38 && g.stay > 30 ? .45 : .78 + beat / 38 * .5) * g.heat;
  }
  function pickFoe(g, s, fight) { const all = Object.entries(s.mix).filter(([, [, from]]) => g.threat >= from), mix = fight ? all.slice(0, 1) : all; let n = g.rng() * mix.reduce((q, m) => q + m[1][0], 0); for (const [id, [w]] of mix) if ((n -= w) <= 0) return id; return mix[0][0]; }
  function direct(g, dt) {
    const fight = boss(g), p = g.player, here = g.here, s = home(g), a = arena(here), inside = p.x > a.x0 + 60 && p.x < a.x1; g.stay += dt; g.note -= dt;
    if (inside && !g.bossOf[here]) { if (g.beacons[here] >= BEACONS) { g.bossOf[here] = 1; for (const f of g.foes) if (f.kind === 'keeper') f.gone = true; const f = spawn(g, one(g, s.boss), p.dir > 0 ? a.x1 - 60 : a.x0 + 60, clamp(p.y, a.y0 + 60, a.y1 - 60), { region: here, wait: 2.2 }); f.dir = Math.sign(p.x - f.x) || 1; emit(g, 'boss', { kind: f.kind }); } else if (g.note <= 0) { g.note = 9; emit(g, 'locked', { left: BEACONS - g.beacons[here], mission: g.missions[here] }); } }
    stepPortals(g, dt); if (g.state !== 'play' || g.here !== here) return; stepHunt(g, dt); if (s.room) { reaper(g, 80); return; }
    if ((g.spawnWait -= dt) <= 0) {
      g.spawnWait = .45; const alive = g.foes.reduce((n, f) => n + (!data.FOES[f.kind].fixed && !f.asleep), 0), want = quota(g) * (fight ? .28 : 1) * (g.beast ? .4 : 1) * (g.bossOf[here] === 2 ? .7 : 1); let n = alive < want ? Math.min(13, Math.ceil((want - alive) * .2)) : g.rng() < .3 && alive < want * 1.35 ? 1 : 0;
      while (n-- > 0) {
        let kind = pickFoe(g, s, fight); if (data.FOES[kind].most && g.foes.filter(f => f.kind === kind && !f.child).length >= data.FOES[kind].most) kind = pickFoe(g, s, true); const at = edge(g, kind); if (!at) continue; const { group } = data.FOES[kind], prey = ward(g) && g.rng() < (g.hauler ? .4 : .6);
        if (group) { const dir = at[0] > p.x ? -1 : 1, wave = 20 + g.rng() * 40; for (let i = 0; i < group; i++) { const x = at[0] - dir * i * 30; if (!boxHits(g.world, x, at[1], 8, 8)) spawn(g, kind, x, at[1], { wave, dir, phase: i * .45 }); } n -= group - 1; } else spawn(g, kind, ...at, prey ? { prey } : {});
      }
    }
    if ((g.crateWait -= dt) <= 0) { g.crateWait = 18 + g.rng() * 7; const at = edge(g, 'crate'); if (at) spawn(g, 'crate', at[0] + Math.sign(p.x - at[0]) * 60, at[1]); }
    const now = 1 + Math.floor(clock(g) / data.THREAT); if (now > g.threat) { if (g.time > 1) emit(g, 'threat', { level: now }); g.threat = now; }
    // Fear grows with time and with every hit. Full, an elite of this region comes with a chest.
    g.fear = Math.min(FEAR_MAX, g.fear + dt * 1.75); if (g.fear >= FEAR_MAX && !fight && !g.beast) { const at = edge(g, 'eater'); if (at) { g.fear = 0; const kind = one(g, s.elites); spawn(g, kind, ...at); emit(g, 'ambush', { kind }); } }
    if (g.spawnWait < 1e6 && !fight && g.bossOf[here] < 2) reaper(g, data.LATE);
    stepEvents(g, dt, !!fight || !!g.beast);
  }
  // A ship adrift that has been touched: the light that shows what it is, and its way to the hangar. A wreck stays where it is.
  function unveil(g, o, dt) { const was = o.shown; o.shown += dt; if (was < data.UNVEIL.at && o.shown >= data.UNVEIL.at) emit(g, 'unveil', { ship: o.ship, x: o.x, y: o.y }); if (o.ship && o.shown > data.UNVEIL.leave) { o.gone = true; emit(g, 'depart', { x: o.x, y: o.y }); } }
  const unveiling = g => g.items.some(o => o.shown < data.UNVEIL.at);
  // Whoever stays too long in one place is found by the Reaper. The Devourer leaves nothing for it.
  function reaper(g, late) { if (g.beast) return; if (g.stay > late - 30 && !g.warned) { g.warned = true; emit(g, 'late', { left: 30 }); } if (g.stay > late && !g.foes.some(f => f.kind === 'keeper')) { const at = edge(g, 'hunter'); if (at) { spawn(g, 'keeper', ...at); emit(g, 'late', { left: 0 }); } } }
  // Beams that go on and off, and circles that burst: both hurt everybody.
  const trapState = (g, t) => { const u = (g.time + t.phase * TRAP) % TRAP; return u < 2.2 ? [0, u / 2.2] : u < 3 ? [1, (u - 2.2) / .8] : [2, (u - 3) / 1.4]; };
  function hazards(g, dt) {
    const p = g.player; g.burn = (g.burn || 0) - dt; const tick = g.burn <= 0; if (tick) g.burn = .2;
    for (const t of g.world.traps) { if (Math.abs(t.x - p.x) > g.view.w + 60) continue; const [on] = trapState(g, t); if (on < 2) continue; if (Math.abs(p.x - t.x) < 16 && p.y > t.y0 - 4 && p.y < t.y1 + 4) hurt(g, 15 + grade(g) * 4, 'trap'); if (tick) for (const f of g.foes) if (!f.gone && !data.FOES[f.kind].fixed && !data.FOES[f.kind].boss && Math.abs(f.x - t.x) < 14 && f.y > t.y0 && f.y < t.y1) strike(g, f, 14 + grade(g) * 10, 'trap', true); }
    for (const z of g.zones) { z.t += dt; if (!z.hit && z.t > z.warn) { z.hit = true; emit(g, 'burst', { x: z.x, y: z.y, r: z.r, look: z.look }); if (Math.hypot(p.x - z.x, p.y - z.y) < z.r + 7) hurt(g, z.dmg + grade(g) * 3, 'zone'); for (const f of g.foes) if (!f.gone && !data.FOES[f.kind].boss && near(f, z.x, z.y, z.r)) strike(g, f, 40 + grade(g) * 45, 'trap', true); } if (z.t > z.life) z.gone = true; }
  }
  const CROWD = new Set(['brood', 'xiphos', 'gunship', 'layer', ...Object.keys(HABITS)]);
  function crowd(g) { const cells = new Map(); for (const f of g.foes) { if (!CROWD.has(data.FOES[f.kind].mind || f.kind)) continue; const key = (f.x >> 4) * 1000 + (f.y >> 4), list = cells.get(key); if (list) { for (const o of list) { const dx = f.x - o.x, dy = f.y - o.y, d = dx * dx + dy * dy; if (d < 190 && d > .01) { const k = .7 / Math.sqrt(d); walk(g, f, dx * k, dy * k); } } list.push(f); } else cells.set(key, [f]); } }

  function step(g, input, dt = STEP) {
    if (g.fresh) g.fresh = false; else g.events.length = 0; const p = g.player, s = stats(g); if (g.state !== 'play') return g; g.time += dt; g.heat = 1; if (input.nova) usePower(g); const still = frozen(g);
    let ix = input.x || 0, iy = input.y || 0; const len = Math.hypot(ix, iy); if (len > 1) { ix /= len; iy /= len; }
    // The ship never stops. Steering against its course turns it round.
    if (p.turn > 0) p.turn -= dt; else if (ix * p.dir < -0.35) { p.turn = .15; p.dir *= -1; p.vx = p.dir * CRUISE; emit(g, 'turn'); }
    const goal = p.dir * Math.max(CRUISE, ix * p.dir * s.speed), k = 1 - Math.exp(-13 * dt); if (s.regen && p.hull < s.hull) p.hull = Math.min(s.hull, p.hull + s.regen * dt); p.vx += (goal - p.vx) * k; p.vy += (iy * s.speed - p.vy) * k; const fight = boss(g), pull = fight && g.pull ? Math.sign(fight.x - p.x) * g.pull : g.beast?.inhale > 0 ? Math.sign(g.beast.x - p.x) * 78 : 0; const [wasX, wasY] = [p.x, p.y]; p.hitWall = slide(g.world, p, (p.vx + pull) * dt, p.vy * dt, 15, 7); travel(g, Math.hypot(p.x - wasX, p.y - wasY), dt); p.inv = Math.max(0, p.inv - dt); if (g.ship === 'ironbore' && p.hitWall) for (const [a, b] of [[24, 0], [24, -9], [24, 9], [0, 15], [0, -15], [-20, 0]]) hitTile(g, p.x + a * p.dir, p.y + b, 99);
    if (p.charges < s.charges && g.event?.id !== 'storm' && (p.recharge -= dt * flight(g)) <= 0) { p.charges++; p.recharge = s.recharge; emit(g, 'recharge'); }
    if ((g.flowWait -= dt) <= 0) { g.flowWait = .22; g.flow = flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), 42, 30, g.flow); } const leg = g.here; direct(g, dt); if (g.state !== 'play' || g.here !== leg) return g; stepWeapons(g, dt); habits(g, dt); stepPower(g, dt); stepFusions(g, dt); if (!still) hazards(g, dt); stepHauler(g, dt); stepLoad(g, dt); stepAllies(g, dt, a => { const f = closest(g, a.x, a.y, 380), q = f ? Math.atan2(f.y - a.y, f.x - a.x) : a.dir > 0 ? 0 : Math.PI; g.shots.push({ id: 'cannon', kind: 'dot', x: a.x + Math.cos(q) * 16, y: a.y, vx: Math.cos(q) * 400, vy: Math.sin(q) * 400, r: 3.5, dmg: 15 * Math.sqrt(data.RISE.hp(clock(g))), pierce: 1, gold: true }); });
    for (const f of [...g.foes]) { const info = data.FOES[f.kind], far = Math.abs(f.x - p.x) > g.view.w * 1.7 + 90 || Math.abs(f.y - p.y) > g.view.h * 1.7 + 110; if (f.gone || ((info.fixed || f.asleep || f.goal && !info.elite) && far)) continue; f.flash -= dt; f.pearl -= dt; if (still && !info.lone) continue; f.t += dt; f.slow -= dt; g.shooter = f.kind; g.mark = g.decoy || (f.prey && ward(g) || p); if (f.asleep) { if (Math.hypot(f.x - p.x, f.y - p.y) > 300) continue; f.asleep = false; if (info.elite) emit(g, 'ambush', { kind: f.kind, name: f.name }); } if (!info.boss) f.wait -= dt * Math.min(.5, data.RISE.haste * (g.threat - 1)); if (info.life && f.t > info.life) { destroy(g, f); continue; } (THINK[info.elite ? 'elite' : info.mind || f.kind] || HABITS[info.mind] || THINK$1[f.kind] || ENGINES[f.kind])(g, f, dt, info.speed * PACE * (1 + Math.min(.36, data.RISE.speed * (g.threat - 1))) * (f.slow > 0 && !info.lone ? .5 : 1)); if (f.prey) bite(g, f, dt); if (far && !info.boss && !info.lone) { if (info.elite) { const at = edge(g, 'eater'); if (at) [f.x, f.y] = at; } else f.gone = true; } } g.mark = null; crowd(g);
    if (!still) for (const b of g.bullets) { b.t += dt; if (b.warp && b.t > .75) { if (b.t < b.warp) continue; const a = Math.atan2(p.y - b.y, p.x - b.x) + (g.rng() - .5) * .5; b.warp = 0; b.vx = Math.cos(a) * 165; b.vy = Math.sin(a) * 165; } if (b.curve) { const co = Math.cos(b.curve * dt), si = Math.sin(b.curve * dt), v = b.vx; b.vx = v * co - b.vy * si; b.vy = v * si + b.vy * co; b.curve *= 1 - .35 * dt; } if (b.brake) { const k = Math.exp(-b.brake * dt); b.vx *= k; b.vy *= k; } if (b.sway) { const l = Math.hypot(b.vx, b.vy) || 1, k = Math.cos(b.t * 6.5) * b.sway * dt / l; b.x -= b.vy * k; b.y += b.vx * k; } b.x += b.vx * dt; b.y += b.vy * dt; if (b.t > 7 || solidAt(g.world, b.x, b.y)) b.gone = true; else if (Math.abs(b.x - p.x) < b.r + 9 && Math.abs(b.y - p.y) < b.r + 4 && hurt(g, b.dmg, 'bullet:' + (b.from || ''))) b.gone = true; }
    if (p.inv <= 0) for (const f of g.foes) if (!f.gone && data.FOES[f.kind].dmg && !(still && !data.FOES[f.kind].fixed) && near(f, p.x, p.y, 4)) { hurt(g, data.FOES[f.kind].dmg * data.RISE.blow(g.threat) * (f.champ ? 1.4 : 1), f.kind); if (!data.FOES[f.kind].boss && !data.FOES[f.kind].lone) strike(g, f, 15); break; }
    if (!still) for (const l of g.lashes) { l.t += dt; if (l.by?.gone && l.t < l.warn) { l.gone = true; continue; } if (!l.hit && l.t > l.warn) { l.hit = true; emit(g, l.len ? 'ray' : 'lash'); } if (l.t > l.warn && (p.x - l.x) * l.dir > 0 && (p.x - l.x) * l.dir < (l.len || 1e9) && Math.abs(p.y - l.y) < l.h + 4) hurt(g, (22 + grade(g) * 4) * (l.dmg || 1), 'lash'); if (l.t > l.life) l.gone = true; }
    // From level 3 the magnet also empties the whole screen from time to time.
    if (s.sweep && (g.sweep -= dt) <= 0) { g.sweep = s.sweep; let n = 0; for (const q of g.shards) if (!q.pulled && Math.abs(q.x - p.x) < g.view.w && Math.abs(q.y - p.y) < g.view.h) { q.pulled = true; n++; } if (n) emit(g, 'sweep', { x: p.x, y: p.y }); }
    for (const q of g.shards) {
      q.t += dt; const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy) || 1; if (d < s.reach || q.pulled) { q.pulled = true; q.v = Math.min(520, (q.v || 60) + 700 * dt); q.x += dx / d * q.v * dt; q.y += dy / d * q.v * dt; } else if (q.t < 1.2) { q.x += q.vx * dt; q.y += q.vy * dt; q.vx *= .93; q.vy *= .93; } else if (q.t > 60 && d > 700) q.gone = true;
      if (d < 13) { q.gone = true; g.xp += q.value * s.learn * (g.fever > 0 ? 2 : 1); emit(g, 'xp'); gather(g); while (g.xp >= needFor(g.level)) { g.xp -= needFor(g.level); g.level++; g.pending.push('level'); p.hull = Math.min(s.hull, p.hull + (g.ship === 'seraph' ? 20 : 6)); } }
    }
    for (const o of g.items) {
      o.t += dt; const dx = p.x - o.x, dy = p.y - o.y, d = Math.hypot(dx, dy) || 1; if (missionItem(g, o, dt)) continue; if (o.kind === 'hulk' && !o.heard && o.shown == null && d < 520 && g.stay > 5) { o.heard = true; emit(g, 'signal', { x: o.x, y: o.y }); }
      if (o.shown != null) { unveil(g, o, dt); continue; }
      if (!o.still && d < s.reach * 1.2) { o.x += dx / d * 190 * dt; o.y += dy / d * 190 * dt; } if (d > (o.kind === 'hulk' ? 34 : o.still ? 19 : 15)) continue; let gain = null; if (o.kind === 'hulk') { o.shown = 0; if (o.ship) g.found = [...g.found, o.ship]; else earn(g, data.CORES.wreck, o.x, o.y); } else o.gone = true;
      if (o.secret) g.secrets++; if (o.kind === 'credit') g.credits += g.ship === 'claw' ? 2 : 1; if (o.kind === 'core') earn(g, o.value, o.x, o.y); if (o.kind === 'hulk') emit(g, 'found', { ship: o.ship, x: o.x, y: o.y }); if (o.kind === 'repair') p.hull = Math.min(s.hull, p.hull + 30); if (o.kind === 'pulse') for (const q of g.shards) if (Math.hypot(q.x - p.x, q.y - p.y) < 900) q.pulled = true; if (o.kind === 'overdrive') g.over = 9; if (o.kind === 'chest' || o.kind === 'relic' || o.kind === 'jewel') g.pending.unshift(o.kind); if (o.kind === 'scale') g.scale = true; if (o.kind === 'log') g.credits += 12;
      if (o.kind === 'module') { const list = makeOffers(g, 30).filter(q => q.from > 0 || q.kind === 'evolution' || q.kind === 'fusion'), grand = q => q.kind === 'evolution' || q.kind === 'fusion' && !q.from; gain = list.find(grand) || list[Math.floor(g.rng() * list.length)] || null; if (gain) apply(g, gain); } emit(g, 'item', { kind: o.kind, x: o.x, y: o.y, gain, secret: o.secret, text: o.kind === 'log' ? data.LOGS[g.route[o.region]] : null });
    }
    for (const key of ['foes', 'shots', 'bullets', 'shards', 'items', 'lines', 'beams', 'lashes', 'zones']) if (g[key].some(o => o.gone)) g[key] = g[key].filter(o => !o.gone);
    if (g.pending.length && g.state === 'play') openShop(g); return g;
  }
  // One that goes for what the ship protects, and touches it.
  function bite(g, f, dt) { const h = ward(g); if (!h || Math.abs(f.x - h.x) > 34 || Math.abs(f.y - h.y) > 20) return; f.bite = (f.bite || 0) - dt; if (f.bite > 0) return; f.bite = .8; const n = data.FOES[f.kind].dmg * .8; if (h === g.hauler) hitHauler(g, n); else hitMast(g, h, n); }
  // Where to go next: the pending step of the mission, the boss, or the way out.
  function target(g) {
    if (g.beacons[g.here] < BEACONS && g.bossOf[g.here] < 2) { const o = goalOf(g); if (o) return o; }
    if (g.bossOf[g.here] < 2) return boss(g) || { x: arena(g.here).x0 + 200, y: MID * TILE, kind: 'arena' }; const o = nextPortal(g); return o ? { x: o.x, y: o.y, kind: 'gate' } : { x: arena(g.here).x0 + 200, y: MID * TILE, kind: 'arena' };
  }

  // What is remembered between games: totals of all of them, which ships they open, the cores and what was bought with them.
  function createLog(read, write) {
    const log = { kills: 0, secrets: 0, wins: 0, runs: 0, devourer: 0, rooms: 0, deepest: 0, missions: 0, kinds: 0, bosses: 0, diamonds: 0, cores: 0 }; data.STAGES.forEach((s, i) => { log['boss' + i] = 0; }); for (const id of Object.keys(data.MISSIONS)) log['done_' + id] = 0; for (const [id, s] of Object.entries(data.SHIPS)) if (s.found != null) log['ship_' + id] = 0; for (const id of Object.keys(data.PERKS)) log['perk_' + id] = 0;
    // The best level reached with each upgrade of the runs: what was never carried stays hidden in the collection.
    for (const id of Object.keys(data.WEAPONS)) log['weapon_' + id] = log['evolution_' + id] = 0; for (const id of Object.keys(data.MODULES)) log['module_' + id] = 0; for (const id of Object.keys(data.FUSIONS)) log['fusion_' + id] = 0;
    try { for (const [k, v] of Object.entries(JSON.parse(read() || '{}'))) if (k in log) log[k] = Math.max(0, Number(v) || 0); } catch { /* a broken record starts again */ }
    for (const [id, p] of Object.entries(data.PERKS)) log['perk_' + id] = Math.min(p.max, Math.floor(log['perk_' + id])); log.cores = Math.floor(log.cores);
    const open = id => { const u = data.SHIPS[id].unlock; return !u || log[u.stat] >= u.need; }, keep = () => write(JSON.stringify(log)), level = id => log['perk_' + id], cost = id => level(id) < data.PERKS[id].max ? data.perkCost(id, level(id)) : 0;
    return {
      totals: log, open, progress: id => { const u = data.SHIPS[id].unlock; return u ? [Math.min(u.need, log[u.stat]), u.need] : [1, 1]; },
      // Adds to a total and returns the ships that this has just opened.
      add(stat, n = 1) { const before = Object.keys(data.SHIPS).filter(open); log[stat] += n; const now = Object.keys(data.SHIPS).filter(id => open(id) && !before.includes(id)); keep(); return now; },
      // Notes what the ship of a run carries, and returns what had never been carried before.
      meet(g) { const first = []; let changed = false; const note = (kind, id, n) => { const k = `${kind}_${id}`; if (n > log[k]) { if (!log[k]) first.push([kind, id]); log[k] = n; changed = true; } }; for (const [id, n] of Object.entries(g.weapons)) note('weapon', id, n); for (const id of Object.keys(g.evolved)) note('evolution', id, 1); for (const [id, n] of Object.entries(g.modules)) note('module', id, n); for (const [id, n] of Object.entries(g.fused)) note('fusion', id, n); if (changed) keep(); return first; },
      level, cost, get perks() { return Object.fromEntries(Object.keys(data.PERKS).map(id => [id, level(id)])); }, get found() { return Object.keys(data.SHIPS).filter(id => data.SHIPS[id].found != null && open(id)); },
      buy(id) { const c = cost(id); if (!c || log.cores < c) return false; log.cores -= c; log['perk_' + id]++; keep(); return true; },
      // Everything spent so far, and a way to have it back.
      get spent() { let n = 0; for (const id of Object.keys(data.PERKS)) for (let i = 0; i < level(id); i++) n += data.perkCost(id, i); return n; },
      refund() { log.cores += this.spent; for (const id of Object.keys(data.PERKS)) log['perk_' + id] = 0; keep(); },
    };
  }

  exports.BEACONS = BEACONS;
  exports.CRACKED = CRACKED;
  exports.MAP_H = MAP_H;
  exports.MAP_W = MAP_W;
  exports.MAST = MAST;
  exports.PANEL = PANEL;
  exports.PORTAL = PORTAL;
  exports.PROBE = PROBE;
  exports.REGION_W = REGION_W;
  exports.RELAY = RELAY;
  exports.STEP = STEP;
  exports.TILE = TILE;
  exports.WORLD_H = WORLD_H;
  exports.boss = boss;
  exports.buy = buy;
  exports.createLog = createLog;
  exports.extraCost = extraCost;
  exports.home = home;
  exports.leaveShop = leaveShop;
  exports.levelOf = levelOf;
  exports.mates = mates;
  exports.needFor = needFor;
  exports.newGame = newGame;
  exports.reroll = reroll;
  exports.rerollCost = rerollCost;
  exports.startEvent = startEvent;
  exports.stats = stats;
  exports.step = step;
  exports.target = target;
  exports.trapState = trapState;
  exports.unveiling = unveiling;
  exports.weaponStats = weaponStats;

}));
