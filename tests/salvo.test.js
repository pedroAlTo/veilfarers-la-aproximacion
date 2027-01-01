// What keeps the game light when the screen is full: crystals that join, the ship's own shots that become points, the
// ornaments that go first, and the pictures that are given back (HANDOVER.md, 0.77.0).
import test from 'node:test'; import assert from 'node:assert/strict';
import { newGame, shard, step, GEMS } from '../src/rules/game.js';
import { story, press, stepTalk } from '../src/rules/tale.js';
import { snap, goOn } from '../src/rules/tale-save.js';
import { createSalvo, hueOf, SALVO } from '../src/draw/salvo.js';
import { keep, free, shelf, rack, step as next, tidy, clear } from '../src/draw/shelf.js';
import { trial, PLAN, NOTHING } from '../src/rules/trial.js';
globalThis.addEventListener ??= () => {}; const { createSpeed } = await import('../src/screens/speed.js');

const calm = g => { g.pending = []; g.state = 'play'; g.offers = null; g.foes.length = g.bullets.length = g.items.length = 0; }, sum = (g, f) => g.shards.reduce((s, q) => s + f(q), 0);
test('con muchos cristales, los nuevos se juntan en uno más gordo y no se pierde experiencia', () => {
  const g = newGame({ seed: 3 }); g.shards.length = 0; const p = g.player; for (let i = 0; i < 600; i++) shard(g, p.x + 200 + (i * 37) % 700, p.y + (i * 61) % 300, 1 + i % 3, i % 50 === 0);
  assert.equal(sum(g, q => q.value), 1200); assert.equal(sum(g, q => q.n || 1), 600); assert.equal(sum(g, q => q.dark || 0), 12); assert.ok(g.shards.length <= GEMS.full, String(g.shards.length)); assert.ok(g.shards.some(q => q.n > 1));
  const few = newGame({ seed: 3 }); few.shards.length = 0; for (let i = 0; i < GEMS.many; i++) shard(few, few.player.x + 300, few.player.y, 1); assert.equal(few.shards.length, GEMS.many, 'mientras hay pocos, cada uno es el suyo'); assert.ok(few.shards.every(q => !q.n));
});
test('un cristal gordo cuenta al recogerlo como todos los que lleva dentro', () => {
  const g = newGame({ seed: 3 }); calm(g); g.shards.length = 0; g.fused.megamagnet = 1; const was = g.gulp; g.shards.push({ x: g.player.x, y: g.player.y, value: 3, n: 7, t: 2, vx: 0, vy: 0 }); step(g, {}); assert.equal(g.gulp - was, 7); assert.equal(g.shards.length, 0);
});
test('los cristales gordos se guardan con la partida de la historia', () => {
  const g = story('hero', 'Ada'); for (let i = 0; i < 60; i++) { g.player.inv = 9; if (g.state === 'shop') { g.state = 'play'; g.pending = []; } for (let k = 0; k < 4000 && g.state === 'talk'; k++) { stepTalk(g, 1 / 30); press(g, 0); } step(g, {}); } assert.equal(g.tale.at, 'fly');
  const at = { t: 2, vx: 0, vy: 0, y: g.player.y }; g.shards = [{ x: g.player.x + 400, value: 9, n: 5, dark: 2, ...at }, { x: g.player.x + 420, value: 1, ...at }]; const now = snap(g); assert.ok(now); g.saved.spot = now; const back = goOn(JSON.parse(JSON.stringify(g.saved))); assert.deepEqual(back.shards.map(q => [q.value, q.n, q.dark]), [[9, 5, 2], [1, 1, 0]]);
});

const ink = () => { const log = []; return { log, beginPath() {}, moveTo(x, y) { log.push([x, y, this.strokeStyle]); }, lineTo() {}, stroke() { log.strokes = (log.strokes || 0) + 1; } }; }, shots = (n, o = {}) => Array.from({ length: n }, (_, i) => ({ k: 'shot', look: 'quill', x: i, y: 0, vx: 1, vy: 0, life: 1, bounce: 0, ...o })), make = (on = () => true) => { const E = ink(); return { E, s: createSalvo({ E, X: x => x, Y: y => y, on }) }; };
const count = (s, g) => { s.start(g); return [...g.shots, ...g.fx].filter(q => s.whole(q)); };
test('como mucho 40 disparos propios enteros: los demás son puntos, y cada uno lo es toda su vida', () => {
  const { s } = make(), g = { shots: shots(30, { k: undefined, kind: 'pulse' }), fx: shots(90) }, one = count(s, g); assert.equal(one.length, SALVO.whole); assert.deepEqual(count(s, g), one, 'ninguno cambia');
  g.fx = g.fx.filter(q => !one.includes(q)); const two = count(s, g); assert.deepEqual(two, one.filter(q => g.shots.includes(q)), 'los que nacieron punto no se convierten al quedar sitio'); g.fx.push(...shots(30)); assert.equal(count(s, g).length, SALVO.whole, 'los nuevos sí lo ocupan');
  const few = { shots: [], fx: shots(SALVO.whole) }; assert.equal(count(make().s, few).length, SALVO.whole, 'con pocos no hay puntos');
});
test('los que se quedan rebotando dejan sitio a las armas, y los de fuera de la pantalla no lo ocupan', () => {
  const { s } = make(), discs = shots(100, { look: 'disc', bounce: 1e6, life: 9 }), g = { shots: [], fx: discs }; assert.equal(count(s, g).length, SALVO.lasting); g.fx = [...discs, ...shots(50)]; assert.equal(count(s, g).length, SALVO.whole);
  const far = make(x => x < 50); const h = { shots: [], fx: shots(40) }; assert.equal(count(far.s, h).length, 40); for (const q of h.fx) q.x = 90; h.fx.push(...shots(40)); assert.equal(count(far.s, h).length, 80);
});
test('lo que puede dañar a la nave nunca es un punto', () => {
  const { s } = make(), g = { shots: [], fx: shots(200) }; s.start(g); for (const q of g.fx) s.whole(q); const q = g.fx.at(-1); assert.equal(s.whole(q), false); q.echo = true; assert.equal(s.whole(q), true, 'devuelto por un cristal'); for (const look of ['torpedo', 'grenade', 'gulp', 'beast']) assert.ok(s.whole({ k: 'shot', look, life: 1 }));
});
test('los puntos salen del color de su disparo y todos los de un color en un solo trazo', () => {
  const { E, s } = make(); for (const q of [...shots(20, { look: 'disc' }), ...shots(20)]) s.point(q, 'cyan'); s.flush(); assert.equal(E.log.length, 40); assert.equal(E.log.strokes, 2); assert.deepEqual([...new Set(E.log.map(q => q[2]))], [hueOf({ k: 'shot', look: 'disc' }), hueOf({ k: 'shot', look: 'quill' })]); assert.match(hueOf({ kind: 'pulse' }, 'green'), /^#/); assert.match(hueOf({ k: 'shot', look: 'own', tone: 'rose' }), /^#/);
});
test('de lo que se queda en el campo, 24 de cada clase enteros', () => {
  const { s } = make(), mines = Array.from({ length: 60 }, (_, i) => ({ k: 'mine', x: i, y: 0 })), pools = Array.from({ length: 60 }, (_, i) => ({ k: 'zone', look: 'dark', x: i, y: 0 })), g = { shots: [], fx: [...mines, ...pools] }; s.start(g); assert.equal(mines.filter(q => s.lies(q)).length, SALVO.left); assert.equal(pools.filter(q => s.lies(q)).length, SALVO.left); s.start(g); assert.equal(mines.filter(q => s.lies(q)).length, SALVO.left);
});

test('cuando el equipo no puede, lo que es adorno se va antes que la calidad de la imagen, y no parpadea', () => {
  const view = { quality: 4, best: 4, card: 'x', turn(by) { view.quality = Math.max(0, Math.min(4, view.quality + by)); return true; } }, s = createSpeed(view, () => {}); for (let i = 0; i < 300; i++) s.frame(1 / 60); assert.equal(!!view.lean, false); for (let i = 0; i < 54; i++) s.frame(1 / 30); assert.ok(view.lean); assert.equal(view.quality, 4); for (let i = 0; i < 180; i++) s.frame(1 / 60); assert.ok(view.lean, 'vuelve más tarde de lo que se fue'); for (let i = 0; i < 600; i++) s.frame(1 / 60); assert.equal(view.lean, false);
});

const canvas = (w = 100) => ({ width: w, height: w, getContext() {} }), image = () => ({ naturalWidth: 9, src: 'a', removeAttribute(k) { delete this[k]; } });
test('las imágenes de un sitio que queda atrás devuelven su memoria, y se hacen otra vez si se vuelve', () => {
  let n = 0; const made = [], get = shelf(() => { n++; const c = { a: canvas(), e: [canvas()] }; made.push(c); return c; }); next(); get(); tidy(); get(); assert.equal(n, 1); next(); tidy(); assert.equal(made[0].a.width, 100, 'mientras se cruza la puerta se siguen viendo las dos'); next(); tidy(); assert.equal(made[0].a.width, 1); assert.equal(made[0].e[0].height, 1); get(); assert.equal(n, 2); clear(); assert.equal(made[1].a.width, 1);
});
test('las piezas comunes y lo que se comparte no se devuelven nunca', () => {
  const raw = canvas(), own = canvas(), shared = canvas(), pic = image(); keep({ raw }); free({ raw, own, shared, pic }, { shared }); assert.equal(raw.width, 100); assert.equal(shared.width, 100); assert.equal(own.width, 1); assert.equal(pic.src, undefined);
});
test('de los jefes se guardan los últimos, y nunca se quita uno que se está viendo', () => {
  let t = 0; const gone = [], r = rack(2, s => gone.push(s.id), () => t); for (const id of ['a', 'b', 'c']) r.set(id, { id }); assert.deepEqual(gone, []); t = 5000; r.get('a'); r.set('d', { id: 'd' }); assert.deepEqual(gone, ['b', 'c']); assert.equal(r.size, 2);
});
test('la cápsula de estasis a nivel 10 no dibuja un círculo de radio negativo', async () => { const { readFileSync } = await import('node:fs'); assert.match(readFileSync('src/draw/evolution-show.js', 'utf8'), /60 \+ \(1 - Math\.min\(1, k\.stasis\)\) \* 200/); const g = trial({ ...PLAN(), gear: (() => { const q = NOTHING(); q.modules.stasis = 10; return q; })() }, { seed: 2 }); assert.ok(g.modules.stasis === 10); });
