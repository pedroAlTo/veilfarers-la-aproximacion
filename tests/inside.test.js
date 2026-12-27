// The bosses that have to be entered: The Trench, the Goliath's hangar, the gates of Bastion IX, the Titan's chest and the ring of The Ouroboros.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step, spawn, strike, stats } from '../src/rules/game.js';
import { STAGE, WEAK, TRAPPED, BELLY as STOMACH, HANGAR, RING, LANE } from '../src/data/index.js';
import { arena, MID, TILE } from '../src/rules/world.js';
import { swallow, acidAt, offGap, roofAt, floorAt } from '../src/rules/belly.js';
import { board, mouthOf } from '../src/rules/hold.js';
import { soak, weakOf } from '../src/rules/weakness.js';
import { eyeOf, gapOf } from '../src/rules/lane-ring.js';
import { drift } from './lane-bot.js';
function meet(kind, stage = STAGE.belt, weapons = {}) { const g = newGame({ seed: 4, route: [0, stage] }); g.pending = []; g.spawnWait = g.eventWait = g.crateWait = 1e9; g.foes = []; g.modules = {}; /* the common ship is already fast enough for the boss to go at its full pace (rules/tempo.js) */ g.weapons = weapons; const a = arena(1), x = (a.x0 + a.x1) / 2; Object.assign(g.player, { x: x - 240, y: MID * TILE, inv: 0 }); g.bossOf[1] = 1; const f = spawn(g, kind, x, MID * TILE, { region: 1 }); f.dir = -1; f.enter = 0; return [g, f]; }
const tick = (g, ask = {}) => { g.pending = []; step(g, ask); return g.events; };
const until = (g, done, each, most = 60 * 60) => { for (let i = 0; i < most; i++) { const ask = each?.() || {}; tick(g, ask); if (done()) return i / 60; } return Infinity; };
const to = (g, x, y) => { const dx = x - g.player.x, dy = y - g.player.y, l = Math.hypot(dx, dy); return l < 5 ? {} : { x: dx / l, y: dy / l }; };
const half = g => stats(g).hull * TRAPPED;
// To one side of the organ, at its height, and looking at it: it comes out in a different place each time.
const face = g => { const o = g.den.foe, p = g.player, way = p.x < o.x ? 1 : -1, ask = to(g, o.x - way * 130, Math.min(o.y, g.den.y + acidAt(g.den, p.x - g.den.x) - 34)); return p.dir !== way && Math.abs(o.x - p.x) > 60 ? { ...ask, x: way * .4 } : ask; };
test('el estómago: quien rompe el órgano sale tosido y el jefe lo paga; quien no hace nada pierde medio casco', () => {
  for (const fight of [true, false]) {
    const [g, f] = meet('fosa', STAGE.reef, { cannon: 3 }); until(g, () => false, null, 60); g.player.inv = 0; g.player.hull = stats(g).hull; const hp = f.hp; assert.ok(swallow(g, f)); let seen = null, low = 1e9, first = null, before = 0; until(g, () => g.den?.s === 'in'); assert.equal(g.den.kind, 'belly');
    const t = until(g, () => { for (const e of g.events) if (e.type === 'spat') seen = e; if (g.den?.s === 'in') { first ??= g.den.level; low = Math.min(low, g.den.level); } return !g.den; }, () => { if (!g.den || g.den.s !== 'in') return {}; if (!fight) { before = g.player.hull = Math.max(g.player.hull, stats(g).hull); return { y: -.6 }; } g.player.inv = 9; return face(g); });
    assert.ok(t < 46 && seen, String(t)); assert.equal(seen.won, fight); assert.ok(low < first - 20, 'el ácido sube'); assert.equal(g.world.inside, null); if (fight) { assert.ok(f.hp < hp - f.maxHp * STOMACH.share * .9); assert.ok(f.m.choke > 0); } else assert.ok(g.player.hull <= before - half(g) + 1, 'medio casco');
  }
});
test('el órgano cuelga del techo, y nadie lo rompe antes de tiempo ni por muy fuerte que pegue', () => {
  const [g, f] = meet('fosa', STAGE.reef); until(g, () => false, null, 30); g.player.inv = 0; swallow(g, f); until(g, () => g.den?.s === 'in'); const t = until(g, () => g.den?.s !== 'in', () => { g.player.inv = 9; if (g.den.s === 'in') strike(g, g.den.foe, 1e8, 'cannon'); return {}; }); assert.ok(t >= STOMACH.life[0] - .2, String(t)); assert.ok(g.den.won);
});
test('The Trench, desde su segunda fase: medusas, festín y estómago; desde fuera nada la hiere, y con todas muertas se traga la nave sin que se pueda evitar y sin daño', () => {
  const late = () => { const [g, f] = meet('fosa', STAGE.reef); f.hp = f.maxHp * .6; return [g, f]; }, safe = g => { g.player.inv = 9; }, fire = f => Object.values(f.nodes || {}).forEach(n => { n.hp -= f.maxHp; });
  const [g, f] = late(); let most = 0; until(g, () => f.m?.s === 'brood' && f.m.left === 0, () => { safe(g); if (f.nodes) fire(f); most = Math.max(most, g.foes.filter(o => o.kind === 'krill').length); return {}; }); assert.equal(f.hp, f.maxHp * .6, 'no se la hiere desde fuera'); assert.equal(f.m.brood.length, 6); for (const o of f.m.brood) strike(g, o, 1e9, 'cannon'); tick(g); assert.equal(f.dead.length, 6, 'se quedan flotando'); assert.equal(f.m.s, 'feast');
  // It runs away at full speed, from the far end, and with a hit still to come: it goes in all the same, whole.
  for (const push of [{ x: f.dir }, { x: f.dir, y: 1 }, { y: -1 }]) { const [q, b] = late(), w = q.player; until(q, () => b.m?.s === 'feast', () => { safe(q); if (b.m?.s === 'brood') for (const o of b.m.brood) strike(q, o, 1e9, 'cannon'); return {}; }); w.x = b.x + b.dir * 420; w.inv = 0; w.hull = stats(q).hull * .3; const had = w.hull, from = b.hp; let blows = 0, secs = 0; until(q, () => q.den, () => { q.foes = q.foes.filter(o => o === b); q.bullets.length = 0; blows += q.events.filter(e => e.type === 'hull' || e.type === 'maul').length; secs += 1 / 60; return push; }); assert.ok(q.den?.kind === 'belly' && secs < 12, 'dentro en ' + secs.toFixed(1)); assert.ok(w.hull >= had && !blows, 'sin daño'); assert.equal(b.dead.length, 0); assert.ok(b.hp > from, 'se cura con ellas'); }
  const [h, q] = late(); until(h, () => h.den, () => { safe(h); if (q.m?.s === 'brood') for (const o of q.m.brood) strike(h, o, 1e9, 'cannon'); if (q.m?.s !== 'feast') return {}; h.player.inv = 0; h.player.hull = stats(h).hull; return to(h, q.sink.x, q.sink.y); }); assert.equal(h.den.kind, 'belly'); until(h, () => !h.den, () => { safe(h); if (h.den.s === 'in') strike(h, h.den.foe, 1e8, 'cannon'); return {}; }); assert.ok(q.m.choke > 3, 'noqueado'); const x = q.hp; until(h, () => q.nodes.lure, () => safe(h), 90); strike(h, q.nodes.lure, 1e9, 'cannon'); tick(h); assert.ok(q.hp < x, 'ahora sí'); until(h, () => q.m.s === 'brood', () => safe(h), 600); assert.equal(q.m.s, 'brood', 'despierta y vuelve a empezar');
});
test('el órgano dispara, se esconde y suelta cortinas de rayos en todas las direcciones; en la última fase, sin esconderse', () => {
  for (const phase of [2, 3]) {
    const [g, f] = meet('fosa', STAGE.reef); until(g, () => false, null, 30); f.phase = phase; f.hp = f.maxHp * (phase > 2 ? .3 : .6); g.player.inv = 0; assert.ok(swallow(g, f)); until(g, () => g.den?.s === 'in'); const b = g.den, angles = new Set(); let shots = 0, hid = 0, rise = 0, was = null, both = 0, burnt = 0, seen = null;
    until(g, () => b.s !== 'in', () => { shots = Math.max(shots, g.bullets.length); if (b.rays !== seen && (seen = b.rays)) { angles.add(Math.round(seen.a * 57.3) % 180); const X = g.player.x - b.x, Y = g.player.y - b.y; assert.ok(Math.abs(offGap(seen, X, Y)) <= STOMACH.ray.gap / 2 + .01); } if (b.hide) { hid++; if (was != null) rise = Math.max(rise, was - b.level); was = b.level; } else was = null; if (b.rays && !b.guard) both++; if (b.rays?.on) burnt++; g.player.inv = 9; if (!b.guard) strike(g, b.foe, 1e8, 'cannon'); return {}; });
    assert.ok(b.won && shots >= 3 && burnt > 30); assert.ok(angles.size >= 3, [...angles].join()); if (phase === 2) { assert.ok(hid > 300); assert.ok(rise < .01, 'escondido, el ácido no sube'); } else { assert.equal(hid, 0); assert.ok(both > 100, 'rayos con el órgano fuera'); }
  }
  // A ship that goes to the gap comes out unhurt; and there is always room for one.
  const [g, f] = meet('fosa', STAGE.reef); until(g, () => false, null, 30); f.phase = 2; g.player.inv = 0; swallow(g, f); until(g, () => g.den?.s === 'in'); const b = g.den; let hits = 0; b.life = .6; until(g, () => b.cut === 1 && !b.hide, () => { b.drops = []; g.bullets = []; g.player.inv = 0; g.player.hull = stats(g).hull; g.player.charges = 0; for (const e of g.events) if (e.type === 'hull') hits++; const r = b.rays, X = g.player.x - b.x, Y = g.player.y - b.y; if (!r) return {}; const o = offGap(r, X, Y); return Math.abs(o) < 3 ? {} : { x: -r.nx * Math.sign(o), y: -r.ny * Math.sign(o) }; }); assert.ok(hits <= 1, `${hits} golpes`);
  assert.ok(roofAt(400) < floorAt(400));
});
test('el hangar del Goliath: se entra solo, los cazas dejan un hueco, y se sale por la boca, con el reactor roto o quemado', () => {
  const [far, h] = meet('goliath'); assert.ok(mouthOf(h).x < h.x); let into = false; until(far, () => far.den, () => { far.player.inv = 9; if (h.bay > 0) into ||= weakOf(far, h).into; return h.bay > 0 ? to(far, weakOf(far, h).x, weakOf(far, h).y) : to(far, h.x + h.dir * 250, h.y); }); assert.ok(into && far.den.kind === 'hangar');
  for (const how of ['break', 'flee', 'stay']) {
    const [g, f] = meet('goliath'); until(g, () => false, null, 20); const hp = f.hp; board(g, f); until(g, () => g.den?.s === 'in'); let out = null, hull = 0; const b = g.den; until(g, () => { const rank = g.foes.filter(o => o !== b.foe && o.x > b.x + 965); assert.ok(rank.length < HANGAR.rows.length); for (const e of g.events) if (e.type === 'spat') out = e; return !g.den; }, () => { if (g.den?.s !== 'in') return {}; if (how !== 'stay') g.player.inv = 9; else { g.foes = g.foes.filter(o => o === b.foe); hull = g.player.hull = stats(g).hull; } if (how === 'break') strike(g, b.foe, 60, 'cannon'); return how === 'flee' ? { x: -1 } : {}; });
    assert.equal(!!out.won, how === 'break', how); assert.equal(!!out.own, how === 'flee', how); if (how === 'break') { assert.ok(f.hp < hp && f.weary > 0); } if (how === 'stay') assert.ok(g.player.hull <= hull - half(g) + 1); if (how === 'flee') assert.equal(f.hp, hp);
  }
});
test('Bastion IX: desde fuera de las compuertas apenas duele, dentro duele, y al cerrarse aplastan', () => {
  const [g, f] = meet('bastion'); const core = () => g.foes.find(o => o.of === f.id && o.kind === 'node'); let quick = 0; const beats = []; until(g, () => f.gate?.open && f.gate.left > 2, () => { g.player.inv = 9; return {}; });
  g.player.x = f.x + f.dir * 420; g.player.y = f.y; tick(g); let n = core(), was = n.hp; strike(g, n, 40, 'cannon'); assert.ok(n.hp < was && was - n.hp <= 40 * .05 * 2.5, `desde fuera, un 5 %: ${was - n.hp}`);
  const inside = () => { g.player.x = f.x - f.dir * (f.gate.x + 60); g.player.y = f.y + f.gate.gap; }; inside(); tick(g); inside(); tick(g); n = core(); was = n.hp; assert.ok(f.gate.within); strike(g, n, 5, 'cannon'); assert.ok(n.hp < was, 'desde dentro sí');
  let hull = 0, t = 0; const crushed = until(g, () => { t++; for (const e of g.events) { if (e.type === 'beat') { beats.push(t); quick++; } } return g.events.some(e => e.type === 'maul'); }, () => { inside(); g.bullets = []; g.player.inv = 0; hull = g.player.hull = stats(g).hull; return {}; }, 600); assert.ok(crushed < 8); assert.ok(quick > 3 && beats.at(-1) - beats.at(-2) < beats[1] - beats[0], 'late cada vez más deprisa'); assert.ok(g.player.hull <= hull - half(g) + 1); assert.ok(!f.gate.within || Math.abs(g.player.kx) > 300, 'sale despedida');
});
test('Bastion IX: con las compuertas abiertas no se mueve, y al cerrarse vuelve a seguir a la nave', () => {
  for (const phase of [1, 2, 3]) { const [g, f] = meet('bastion'); f.phase = phase; f.enter = 0; let at = null, still = 0, moved = 0, n = 0; until(g, () => false, () => { n++; g.player.inv = 9; g.player.x = 7072 + Math.sin(n / 50) * 330; g.player.y = 1280 + Math.cos(n / 35) * 150; const now = f.gate && { x: f.x, y: f.y + f.gate.gap, dir: f.dir, on: f.gate.half > 0 }; if (now && at) { const d = Math.hypot(now.x - at.x, now.y - at.y); if (now.on && at.on) { still++; assert.ok(d < .01 && now.dir === at.dir, `fase ${phase}: se mueve ${d}`); } else if (!now.on) moved += d; } at = now; return {}; }, 60 * 24); assert.ok(still > 500, String(still)); assert.ok(moved > 60, String(moved)); }
});
test('Bastion IX: las compuertas se levantan un poco, caen de golpe y rebotan uno o dos píxeles', () => {
  const [g, f] = meet('bastion'), seen = []; let slam = 0; until(g, () => slam && seen.length > slam + 20, () => { g.player.inv = 9; if (f.gate) { if (f.gate.u > 5.5) seen.push(f.gate.half); if (g.events.some(e => e.type === 'clank')) slam ||= seen.length; } return {}; }); const open = seen[0], top = Math.max(...seen), low = seen.findIndex(v => v < 3), hop = Math.max(...seen.slice(low)); assert.ok(top > open + 8 && top < open + 16, `sube ${top - open}`); assert.ok(low - seen.indexOf(top) <= 10, 'cae en un instante'); assert.ok(hop >= 1 && hop <= 2.7, `rebota ${hop}`); assert.ok(slam); assert.equal(seen.at(-1), 0);
});
test('Bastion IX: a poca vida a veces amaga, y quien se queda gana tiempo', () => {
  const [g, f] = meet('bastion'); f.phase = 2; f.hp = f.maxHp * .5; let feints = 0, dip = false, long = 0, open = 0; until(g, () => false, () => { g.player.inv = 9; const d = f.m?.dip > 0; if (d && !dip) feints++; dip = d; open = f.gate?.open ? open + 1 / 60 : 0; long = Math.max(long, open); return {}; }, 60 * 36); assert.ok(feints >= 1 && feints <= 3, String(feints)); assert.ok(long > 5, String(long));
});
test('el Titán: el núcleo solo se alcanza desde dentro del pecho, y las costillas se cierran como un cepo', () => {
  const [g, f] = meet('titan'); assert.equal(soak(g, f), 0); until(g, () => f.gape > 0 && f.gape < WEAK.gape - .5, () => { g.player.inv = 9; return {}; }); g.player.x = f.x + f.dir * 230; g.player.y = f.y; assert.equal(soak(g, f), WEAK.outside); assert.ok(weakOf(g, f).into); g.player.x = f.x + f.dir * WEAK.chest[0]; g.player.y = f.y + WEAK.chest[1]; assert.equal(soak(g, f), WEAK.inside);
  let hull = 0; until(g, () => g.events.some(e => e.type === 'snap'), () => { g.foes = g.foes.filter(o => o === f); g.bullets = []; g.lashes = []; g.player.x = f.x + f.dir * WEAK.chest[0]; g.player.y = f.y + WEAK.chest[1]; g.player.inv = 0; hull = g.player.hull = stats(g).hull; return {}; }); assert.ok(g.player.hull <= hull - half(g) + 1); assert.ok(Math.abs(g.player.x - f.x) > 100, 'la escupe'); assert.equal(soak(g, f), 0);
});
test('The Ouroboros: el anillo para los disparos, el hueco gira, y si se cierra con la nave dentro la parte', () => {
  let bit = null, inside = 0, spins = [], b = null, shut = null, out = null; drift({ seed: 1, theme: '08', setup: g => { g.lane.x += (LANE.stop - 60) * TILE; g.player.x += (LANE.stop - 60) * TILE; g.lane.next = 1e9; }, each: g => {
    if (out && !bit && g.events.some(q => q.type === 'snap')) bit = { hull: g.player.hull, max: stats(g).hull, r: stats(g).resist }; b = g.lane?.boss; if (!b || b.sunk > 0 || bit) return; const [x, y] = eyeOf(b), p = g.player; g.shots = []; p.inv = Math.max(p.inv, .2); if (b.gate !== 'open') { shut ??= b.hp; p.x = x - 260; p.y = y; return; } spins.push(gapOf(b)); if (g.events.some(e => e.type === 'snap')) return;
    p.x = x + Math.cos(gapOf(b)) * (RING.orb + 24); p.y = y + Math.sin(gapOf(b)) * (RING.orb + 24); if (b.in) inside++; if (b.left < .1) { p.inv = 0; p.hull = stats(g).hull; g.lane.guard = 1; out = g; } } });
  assert.ok(inside > 200, 'está dentro ' + inside); assert.ok(Math.abs(spins.at(-1) - spins[0]) > 1, 'gira'); assert.ok(bit && bit.hull <= bit.max * (1 - .5 / bit.r) + 1, JSON.stringify(bit));
});
test('el órgano: devuelve lo que se curó con las medusas, sale cada vez de otro sitio del techo, se desinfla y sacude la pantalla', () => {
  const [g, f] = meet('fosa', STAGE.reef); until(g, () => false, null, 30); f.phase = 2; f.hp = f.maxHp * .6; f.m.fed = .2; g.player.inv = 0; swallow(g, f); until(g, () => g.den?.s === 'in'); const b = g.den, spots = [b.at], keep = () => { g.player.inv = 9; if (b.s === 'in') { b.rise = 0; if (spots.at(-1) !== b.at) spots.push(b.at); strike(g, b.foe, 1e8, 'cannon'); } return {}; };
  let shakes = 0, last = b.size; until(g, () => b.life < .5, () => { shakes += g.events.filter(e => e.type === 'squirm').length; return keep(); }); assert.ok(shakes > 8); assert.ok(b.size < last - .1, 'se desinfla'); assert.ok(f.hp < f.maxHp * .51, 'la vida del jefe baja con cada golpe');
  until(g, () => !g.den, keep); assert.ok(Math.abs(f.hp / f.maxHp - .4) < .01, String(f.hp / f.maxHp)); assert.ok(f.m.fed < 1e-6); assert.ok(spots.length >= 3 && spots.every((q, i) => !i || q !== spots[i - 1]));
});
