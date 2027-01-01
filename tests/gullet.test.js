// The stage of the flesh with the author's «Garganta»: its stretches, what hangs and sways, what floats, its hall with the heart and Systole.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step } from '../src/rules/game.js';
import { STAGE, THEMES, DEEP, LANE, SCRIPT, FLESH, GULLET, KEEPER, HEART as LAST, FOES, TWIN, CLASSIC } from '../src/data/index.js';
import { RIG } from '../src/data/rig-frames.js';
import { gullet, tall, swing, grown, hits, inHung } from '../src/rules/gullet.js';
import { crystal, poseSystole } from '../src/rules/lane-systole.js';
import { solidAt, boxHits, TILE, LANE_X } from '../src/rules/world.js';
import { LANE_BOSS } from '../src/rules/lane-bosses.js';
import { cross, choices } from '../src/rules/routes.js';
import { stagesOf } from '../src/rules/classic.js';
import { heartOf, hurtHeart } from '../src/rules/lane-heart.js';
import { ground } from '../src/rules/lane-map.js';
const HIGH = LANE.half * TILE * 2, WIDE = FLESH.step * FLESH.k, HEART = THEMES.find(t => t.id === '03'), CRAW = THEMES.find(t => t.id === 'craw'), SEEDS = [1, 2, 3, 4, 5, 6], enter = (o = {}) => { const g = newGame({ seed: 5, route: [0, STAGE.slipstream], theme: '03', ...o }); g.pending = []; return g; };
const run = (g, secs, keys = {}, each) => { for (let i = 0; i < secs * 60; i++) { g.pending = []; g.state = 'play'; step(g, keys); each?.(g); } };
const atBoss = (o = {}) => { const g = enter(o), p = g.player; g.lane.next = SCRIPT.length; g.foes.length = 0; g.lane.x = (LANE_X + LANE.stop) * TILE; p.x = g.lane.x - 330; p.y = g.world.lane.top + 260; run(g, 3.2, {}, g => { g.lane.lives = 3; p.inv = 9; }); return g; };

test('la Garganta: los diez tramos del autor, primero en su orden y sin espejos, y sus piezas al 50 % de su visor', () => {
  assert.equal(Object.keys(GULLET.sections).length, 10); assert.equal(FLESH.k * 1920, 544); const names = new Set(Object.keys(GULLET.pieces));
  for (const theme of [HEART, CRAW, DEEP]) for (const seed of SEEDS) {
    const w = gullet(theme, seed); if (theme === HEART) assert.deepEqual(w.rows.slice(0, 8).map(o => o.ids), GULLET.order.slice(0, 8).map(k => [k, k]));
    for (const o of w.items) { assert.ok(names.has(o.n)); const k = o.w / GULLET.pieces[o.n].w; assert.ok(k <= FLESH.most + 1e-9 || o.j === w.rows.find(r => r.hall)?.j || o.j === (w.rows.find(r => r.hall)?.j ?? -9) + 1, `${o.n}: nunca más grande de lo que es (${k.toFixed(2)})`); }
    // The one with something in the middle always has its own floor and its own ceiling.
    for (const o of w.rows) assert.equal(o.ids[0] === '05', o.ids[1] === '05'); assert.ok(w.isles.length >= 1 && w.isles.length <= 4, String(w.isles.length));
  }
});
test('siempre hay sitio para pasar, también por encima y por debajo de lo que flota, y lo que cuelga cuenta con su balanceo', () => {
  for (const theme of [HEART, CRAW, DEEP]) for (const seed of SEEDS) {
    const w = gullet(theme, seed), [up, down] = w.line, n = up.length, stop = LANE.stop * TILE; let least = 1e9; for (let c = 0; c < n; c++) { const x = (c + .5) * 5; if (theme.heart && Math.abs(x - stop) < 560) continue; let top = up[c]; for (const o of w.hung) if (Math.abs(o.x - x) < o.far) for (const t of [0, .6, 1.1, 1.7, 2.2, 3.3, 4.4]) for (let y = top; y < HIGH; y += 4) if (hits(o, x, y, t)) top = y; least = Math.min(least, HIGH - top - down[c]); for (const o of w.isles) if (Math.abs(o.x - x) < o.wide / 2) assert.ok(o.y - o.high / 2 - top > 80 && HIGH - down[c] - o.y - o.high / 2 > 80, `${theme.name} ${seed}: por encima y por debajo en ${x}`); }
    assert.ok(least > 160, `${theme.name} ${seed}: ${least | 0}`);
  }
});
test('lo que cuelga se balancea, es tan sólido como se ve y empuja a la nave como un choque', () => {
  const g = enter(), L = g.world.lane, o = L.hung.find(o => o.way === 'sway' && o.high > 60 && o.x > 400), at = t => { const a = swing(o, t); return [L.x0 + o.x - Math.sin(a) * o.high * .6, L.top + o.y + Math.cos(a) * o.high * .6]; };
  for (const t of [0, .8, 1.9, 3.1]) { L.t = t; const [x, y] = at(t); assert.ok(solidAt(g.world, x, y), 'en su sitio'); assert.ok(inHung(L, x, y)); assert.ok(!solidAt(g.world, x, L.top + o.y + o.high + 40)); }
  const turns = [0, .5, 1, 1.5, 2, 2.5, 3].map(t => swing(o, t)); assert.ok(Math.max(...turns) - Math.min(...turns) > .08); L.t = 0; g.lane.next = SCRIPT.length; g.foes.length = 0; g.world.machines.length = 0; g.lane.x = L.x0 + o.x + 200;
  const p = g.player; let crash = 0; p.x = L.x0 + o.x - 60; p.y = L.top + o.y + o.high * .7; run(g, 2.2, {}, g => { crash += g.events.filter(e => e.type === 'crash' || e.type === 'guard' || e.type === 'shield' || e.type === 'down').length; if (!(g.lane.down > 0)) assert.ok(!boxHits(g.world, p.x, p.y, 17, 6), 'nunca se queda dentro'); }); assert.ok(crash >= 1, 'y es un choque');
});
test('lo que late crece con el corazón, y el corazón solo está en la fase de Systole', () => {
  const w = gullet(HEART, 3), heart = w.items.filter(o => o.heart); assert.equal(heart.length, 1); assert.equal(heart[0].n, 'ventriculo'); assert.equal(heart[0].way, 'beat'); const ks = Array.from({ length: 60 }, (_, i) => grown(heart[0], i / 30)); assert.ok(Math.max(...ks) > 1.02 && Math.min(...ks) >= 1 && Math.max(...ks) < 1.05);
  assert.ok(!gullet(CRAW, 3).items.some(o => o.heart)); assert.ok(tall(heart[0]) > HIGH * .6, 'en la sala final, al tamaño de su visor'); assert.ok(w.items.some(o => o.n === 'triada') && GULLET.pieces.triada.orbits.length === 3);
});
test('bajo cada boca de dientes no cuelga nada, y donde esperan los jefes de mitad de fase el paso está despejado', () => {
  for (const theme of [HEART, CRAW]) for (const seed of SEEDS) { const w = gullet(theme, seed); assert.ok(w.mouths.length >= 4, `${theme.name} ${seed}: ${w.mouths.length}`); for (const x of w.mouths) assert.ok(!w.hung.some(o => Math.abs(o.x - x) < WIDE / 2 - 60 && o.j === w.rows.find(r => Math.abs(r.x + WIDE / 2 - x) < 2).j)); for (const at of LANE.mid.from) for (let x = at * TILE - 500; x < at * TILE + 200; x += 20) { const c = Math.floor(x / 5); assert.ok(HIGH - w.line[0][c] - w.line[1][c] > 330, `${theme.name} ${seed}: ${x}`); } }
});
test('Systole: la postura de su autor, delante del corazón; muerde y lanza cinco disparos en abanico', () => {
  const g = atBoss(), f = g.lane.boss; assert.equal(f.kind, 'ventricle'); assert.equal(FOES.ventricle.boss, 'Systole'); assert.equal(RIG.ventricle, RIG.sistole); assert.equal(TWIN.ventricle, 'sistole'); assert.deepEqual([...new Set(f.shapes.map(s => s.key))], ['upper', 'jaw', 'skull']); assert.equal(f.shapes.filter(s => s.key === 'upper').length, KEEPER.links * 2);
  for (const s of f.shapes) assert.ok(s.k <= .55, `${s.key}: ${s.k}`); // never larger than they are
  // Its two chains leave the screen by above and by below.
  const ends = [f.shapes[KEEPER.links - 1], f.shapes[KEEPER.links * 2 - 1]].map(s => s.y - g.world.lane.top); let bites = 0, shots = 0, wide = 0, open = [1, 0]; run(g, 12, {}, g => { g.lane.lives = 3; g.player.inv = 9; const new_ = g.bullets.filter(b => b.from === 'ventricle' && b.t < .02).length; if (new_) { bites++; shots += new_; assert.ok(f.open > .9, 'con la boca abierta'); } open = [Math.min(open[0], f.open), Math.max(open[1], f.open)]; wide = Math.max(wide, f.x); });
  assert.ok(ends[0] < 170 && ends[1] > 330); assert.ok(bites >= 3 && bites <= 7, `${bites}`); assert.equal(shots / bites, KEEPER.fan.n); assert.ok(open[0] < .02 && open[1] > .98);
});
test('Systole: solo le duele el cristal de la frente, que está siempre a la vista; el hueso para lo demás', () => {
  const g = atBoss(), f = g.lane.boss, B = LANE_BOSS.ventricle, L = g.world.lane; let seen = 0; for (let i = 0; i < 40; i++) { f.clock = i * .31; f.in = 1; poseSystole(g, f); const [x, y] = crystal(f), at = q => { for (let u = 0; u < 400; u += 6) { const b = { x: x - 300 + u, y: q, r: 6 }; if (B.meets(g, f, b)) { const was = f.hp, hurt = B.wound(g, f, 1, b); f.hp = was; return hurt ? 'duele' : 'para'; } } return 'pasa'; }; if (at(y) === 'duele') seen++; assert.equal(at(y + 74), 'para', 'el hueso'); assert.ok(y > L.top + 60 && y < L.top + HIGH - 160, 'se llega a él'); } assert.ok(seen >= 38, `${seen} de 40`);
});
test('Systole: tres fases, cada una con el corazón más rápido, y al caer cuenta como Systole', () => {
  const g = atBoss(), f = g.lane.boss, seen = []; let was = f.clock; const pace = () => { was = f.clock; run(g, .5, {}, g => { g.lane.lives = 3; g.player.inv = 9; }); return f.clock - was; }; for (let n = 1; n < 4; n++) { assert.equal(f.phase, n); seen.push(pace()); const [x, y] = crystal(f); LANE_BOSS.ventricle.wound(g, f, 1e9, { x, y, r: 6 }); } assert.ok(seen[1] > seen[0] * 1.15 && seen[2] > seen[1] * 1.1, seen.map(v => v.toFixed(2)).join(' ')); assert.ok(f.gone && g.lane.done); assert.ok(g.wreck.parts.length >= 6, 'cae a pedazos');
});
test('el Gorger sigue en su sitio: El Buche, con la misma carne, y la fase secreta', () => {
  assert.equal(CRAW.boss, 'gorger'); assert.equal(DEEP.boss, 'gorger'); assert.equal(CRAW.art, '03'); assert.ok(CLASSIC.order.includes('craw') && CLASSIC.order.includes('03')); assert.deepEqual([...CLASSIC.order].sort(), THEMES.map(t => t.id).sort()); assert.equal(CLASSIC.tough.length, THEMES.length + 1); assert.equal(CLASSIC.hard.length, THEMES.length);
  const g = atBoss({ theme: 'craw' }); assert.equal(g.lane.boss.kind, 'gorger');
});

// Systole falls, and the ship stays in front of its heart, with a gun that has something to say.
const alone = (o = {}) => { const g = o.g || atBoss(o), f = g.lane.boss; Object.assign(g.lane, { arms: { focus: 8 }, gun: 'focus' }); for (let n = 0; n < 3; n++) { const [x, y] = crystal(f); LANE_BOSS.ventricle.wound(g, f, 1e9, { x, y, r: 6 }); } g.player.x = g.lane.x - 330; g.player.y = g.world.lane.top + 300; return g; };
const SHOOT = { fire: true, nova: true }, toDeath = g => { for (let i = 0; i < 40 && heartOf(g.lane); i++) run(g, 1, i % 2 ? SHOOT : { nova: true }); };
const into = (g, o, secs = 6) => { const from = g.here; run(g, secs, {}, g => { if (g.here !== from || !g.portals.includes(o)) return; const p = g.player, dx = o.x - p.x, dy = o.y - p.y, l = Math.hypot(dx, dy) || 1; step(g, { x: l > 5 ? dx / l : 0, y: l > 5 ? dy / l : 0 }); }); return g.here !== from; };
test('muerta Systole, el corazón sigue latiendo y no ataca; las salidas están abiertas, fuera de él, y se le puede perdonar', () => {
  for (const n of [0, 1]) {
    const g = alone(), h = g.lane.heart, was = h.clock; assert.ok(heartOf(g.lane) && g.lane.done); assert.equal(g.portals.length, 2); let beats = 0, hurt = 0; run(g, 4, {}, g => { for (const e of g.events) { if (e.type === 'beat') beats++; if (['hull', 'guard', 'shield'].includes(e.type)) hurt++; } }); assert.ok(h.clock > was + 3 && beats >= 3, 'late, y se oye'); assert.equal(hurt, 0); assert.equal(g.bullets.length, 0); assert.equal(h.hp, h.maxHp, 'si no se le dispara no pasa nada'); assert.equal(g.portals.length, 2);
    for (const o of g.portals) assert.ok(!solidAt(g.world, o.x, o.y) && !solidAt(g.world, o.x, o.y - 40) && !solidAt(g.world, o.x, o.y + 40), 'ningún portal dentro de lo sólido');
    const to = g.portals[n].to; assert.ok(into(g, g.portals[n]), 'se llega volando'); assert.equal(g.route[g.here], to); assert.equal(g.lane, null); assert.ok(g.weapons.cannon, 'y la nave recupera su arsenal');
  }
});
test('Systole muere de un disparo de la nave, y la partida sigue con el corazón delante', () => {
  const g = atBoss(), f = g.lane.boss, p = g.player; Object.assign(g.lane, { arms: { focus: 8, homing: 4 }, gun: 'focus' }); f.phase = 3; f.hp = 1; for (let i = 0; i < 1200 && !f.gone; i++) { g.pending = []; g.state = 'play'; g.lane.lives = 3; p.inv = 9; p.x = g.lane.x - 330; p.y = crystal(f)[1]; step(g, { fire: true, nova: i % 14 === 0 }); } assert.ok(f.gone && heartOf(g.lane)); const h = g.lane.heart; p.y = h.y; run(g, 3, SHOOT); assert.ok(h.hp < h.maxHp);
});
test('el corazón es sólido y se le puede disparar: late más deprisa cuanto menos le queda, y al morir se para toda la bestia', () => {
  const g = alone(), h = g.lane.heart, L = g.world.lane, pace = () => { const c = h.clock; run(g, .5); return h.clock - c; }; assert.ok(solidAt(g.world, h.x, h.y)); const calm = pace(); run(g, 2, SHOOT); assert.ok(h.hp < h.maxHp, 'los disparos le llegan'); h.hp = h.maxHp * .1; assert.ok(pace() > calm * 1.8);
  h.hp = 1; run(g, 1, SHOOT); assert.ok(h.dying > 0 && !h.gone, 'tarda en morir'); assert.equal(g.portals.length, 2); let booms = 0, least = L.life; run(g, LAST.die + .5, {}, g => { booms += g.events.filter(e => e.type === 'boom' && e.kind === 'wreck').length; assert.ok(L.life <= least + 1e-9); least = L.life; }); assert.ok(h.gone && booms > 10); assert.equal(L.life, 0); const t = L.t; run(g, 1); assert.equal(L.t, t, 'nada se balancea ya'); assert.ok(!solidAt(g.world, h.x, h.y), 'y deja sitio');
});
// Systole gone, and one blow to the heart that is left.
const struck = (o = {}) => { const g = atBoss(o); let f = g.lane.boss; for (let k = 0; k < 3; k++) { const [x, y] = crystal(f); LANE_BOSS.ventricle.wound(g, f, 1e9, { x, y, r: 6 }); } g.player.inv = 0; return g; };
test('cada golpe al corazón sacude la pantalla y suelta del techo carne y huesos: los pequeños no hacen nada, los grandes avisan y golpean', () => {
  const g = struck(), L = g.lane, p = g.player, h = L.heart, S = LAST.scraps; run(g, 2); assert.ok(!L.scraps?.length, 'si se le perdona no cae nada'); g.events = []; hurtHeart(g, h, 1); const soft = g.events.find(e => e.type === 'throb'); assert.ok(soft && soft.k < .1); assert.equal(L.scraps.filter(o => !o.big).length, S.bits); const big = L.scraps.find(o => o.big); assert.ok(big && big.wait > .3, 'antes de caer tiembla'); assert.ok(big.y + big.r <= ground(g.world, big.x, -1) + 1, 'sale de detrás del techo');
  g.events = []; hurtHeart(g, h, h.maxHp * LAST.hard); assert.equal(g.events.find(e => e.type === 'throb').k, 1); assert.equal(L.scraps.filter(o => o.big).length, 1, 'los grandes, de uno en uno'); for (let i = 0; i < 40; i++) hurtHeart(g, h, 1); assert.ok(L.scraps.length <= S.most); assert.deepEqual([...new Set(L.scraps.map(o => o.kind))].sort(), ['bone', 'flesh']);
  // The small ones go through the ship; a large one takes its shield, and breaks.
  const guard = L.guard; assert.ok(guard > 0); L.scraps = L.scraps.filter(o => !o.big); for (const o of L.scraps) { o.x = p.x; o.vx = 0; } run(g, 2.5); assert.equal(L.guard, guard); assert.equal(L.scraps.length, 0, 'y desaparecen al llegar al suelo'); L.loosened = 0; hurtHeart(g, h, 1); Object.assign(L.scraps.find(o => o.big), { x: p.x, vx: 0 }); const seen = []; run(g, 1.6, {}, g => seen.push(...g.events.filter(e => e.type === 'scrapfall' && e.big))); assert.equal(L.guard, guard - 1); assert.equal(seen.length, 1);
});
test('un escombro puede costar una nave, y la siguiente sigue delante del corazón; en Classic, sin naves, se acaba la partida', () => {
  const blow = g => { const L = g.lane, p = g.player; L.guard = 0; L.back = 9; p.inv = 0; p.hull = 1; L.loosened = 0; hurtHeart(g, L.heart, 1); Object.assign(L.scraps.find(o => o.big), { x: p.x, vx: 0 }); }, g = struck(), L = g.lane; L.lives = 3; blow(g); run(g, 1.6); assert.equal(L.lives, 2); assert.ok(L.down > 0); run(g, LANE.down + .2); assert.ok(!(L.down > 0) && g.lane === L && heartOf(L) && g.player.hull > 1 && g.portals.length === 2);
  const c = newGame({ seed: 5, classic: true }); c.pending = []; for (let i = CLASSIC.order.indexOf('03'); i > 0; i--) cross(c, { to: STAGE.slipstream }); assert.equal(c.lane.theme.id, '03'); const q = c.lane; q.next = SCRIPT.length; c.foes.length = 0; q.x = (LANE_X + LANE.stop) * TILE; c.player.x = q.x - 330; c.player.y = c.world.lane.top + 260; run(c, 3.2, {}, c => { q.lives = 3; c.player.inv = 9; }); for (let k = 0; k < 3; k++) { const [x, y] = crystal(q.boss); LANE_BOSS.ventricle.wound(c, q.boss, 1e9, { x, y, r: 6 }); } q.lives = 1; blow(c); for (let i = 0; i < 400 && c.state !== 'over'; i++) { c.pending = []; step(c, {}); } assert.equal(c.state, 'over');
});
test('matar el corazón abre un portal más, donde estaba, que lleva a El Buche; después la partida sigue como siempre', () => {
  const g = alone(); toDeath(g); assert.ok(g.lane.heart.gone); assert.equal(g.portals.length, 3); const o = g.portals[2]; assert.equal(o.theme, 'craw'); assert.ok(g.weapons.cannon, 'sin nada a lo que disparar, vuelve el arsenal'); run(g, 3, SHOOT); assert.equal(g.shots.filter(q => q.id === 'lane').length, 0); assert.equal(g.portals.length, 3);
  // Straight to it from the left: no other portal is in between, however slowly the ship goes.
  for (const q of g.portals.slice(0, 2)) assert.ok(Math.abs(q.y - o.y) > 58 + 20, 'el paso hasta él queda libre'); assert.ok(into(g, o), 'se llega volando'); assert.equal(g.lane.theme.id, 'craw'); assert.equal(g.route.length, 3); assert.equal(g.depths[2], g.depths[1], 'es un extra: no gasta paso'); assert.ok(!g.lane.heart); assert.ok(choices(g).length >= 1);
  // Where the run has no room for one more stage nothing is promised.
  const far = atBoss(); far.route.length = 22; far.route.fill(0, 2); alone({ g: far }); assert.ok(!far.lane.heart && far.portals.length >= 1);
});
test('en Classic, matar el corazón adelanta El Buche; perdonarlo sigue el orden; las dieciséis fases se pasan una vez', () => {
  for (const kill of [false, true]) {
    const g = newGame({ seed: 5, classic: true }), at = CLASSIC.order.indexOf('03'); for (let n = 0; n < at; n++) cross(g, { to: STAGE.slipstream }); assert.equal(g.lane.theme.id, '03'); const p = g.player; g.lane.next = SCRIPT.length; g.foes.length = 0; g.lane.x = (LANE_X + LANE.stop) * TILE; p.x = g.lane.x - 330; p.y = g.world.lane.top + 260; run(g, 3.2, {}, g => { g.lane.lives = 3; p.inv = 9; });
    alone({ g }); assert.equal(g.portals.length, 1); g.lane.arms.focus = 12; if (kill) { g.lane.heart.hp = 1; toDeath(g); assert.equal(g.portals.length, 2); } assert.ok(into(g, g.portals.at(-1)), 'se llega volando'); assert.equal(g.lane.theme.id, kill ? 'craw' : 'trench'); assert.equal(g.classic.stage, at + 1); const seen = [...CLASSIC.order.slice(0, at + 1), g.lane.theme.id]; for (let n = at + 2; n < CLASSIC.order.length; n++) { cross(g, { to: STAGE.slipstream }); seen.push(g.lane.theme.id); }
    assert.equal(new Set(seen).size, THEMES.length); assert.equal(stagesOf(g.classic, 16).length, 16); assert.equal(stagesOf(g.classic, 16)[at + 1], kill ? 'The Craw' : THEMES.find(t => t.id === 'trench').name);
  }
  assert.equal(CLASSIC.order.indexOf('craw'), 12, 'la siguiente partida empieza con el orden de siempre');
});
