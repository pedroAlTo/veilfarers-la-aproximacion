// The crystal desert: its crystals send back every attack made of energy, whoever fired it, and what comes back hurts anybody; torpedoes blow up against them. And its boss, that is only reached from below, by a shot that a crystal has sent up.
import test from 'node:test';
import assert from 'node:assert/strict';
import { THEMES, GLASS, GLASS_MAP, MIRROR, RELIQUARY, LANE, SCRIPT } from '../src/data/index.js';
import { step, stats } from '../src/rules/game.js';
import { X0, CY, HALF, add } from '../src/rules/lane.js';
import { ground } from '../src/rules/lane-map.js';
import { trial, PLAN, NOTHING } from '../src/rules/trial.js';
import { bounce, lightPath, inMirror } from '../src/rules/mirrors.js';
import { eyeOf, coreOf } from '../src/rules/lane-reliquary.js';
const plan = (o = {}) => ({ ...PLAN(), boss: 'lane-04', safe: 1, level: 20, minute: 1, gun: 'focus', guns: 6, gear: NOTHING(), ...o }), view = { w: 483, h: 272 };
const begin = (o, seed = 7) => { const g = trial(plan(o), { seed }); g.view = { ...view }; return g; };
const tick = (g, ask = {}, more = () => {}) => { g.pending = []; g.events.length = 0; g.state = 'play'; g.lane.lives = 3; step(g, ask); more(g); };
// The ship in front of a crystal, alone, with the screen still.
function before(o = {}) {
  const g = begin(o), m = g.world.lane.mirrors.filter(q => q.h > 180)[1], p = g.player; g.lane.next = SCRIPT.length; g.world.machines.length = 0; g.lane.x = m.x0 + 120; p.x = m.x0 - 150; p.y = (m.y0 + m.y1) / 2; g.foes = [];
  const on = (n, ask, each) => { for (let i = 0; i < n; i++) { g.lane.x -= g.lane.scroll / 60; p.x -= g.lane.scroll / 60; tick(g, ask, each); } }; return { g, m, p, on };
}
// The boss, already in its place.
function met(o = {}) { const g = begin({ boss: 'reliquary', where: 1, ...o }); for (let i = 0; i < 600 && !(g.lane.boss?.in >= 1 && g.lane.boss.here); i++) { g.player.inv = 1; tick(g); } assert.ok(g.lane.boss.here); return [g, g.lane.boss]; }

test('hay dos fases en el desierto: la del jefe nuevo y la del Coro, que conserva al suyo', () => {
  const [a, b] = ['04', 'choir'].map(id => THEMES.find(t => t.id === id)); assert.ok(a.glass && b.glass); assert.equal(a.boss, 'reliquary'); assert.equal(b.boss, 'oracle'); for (const n of ['ambar', 'corona', 'rubi', 'ascua', 'bisel', 'jade']) { assert.ok(GLASS.hues[n] && GLASS.tones[n]); assert.ok(GLASS_MAP.edges[n].length > 5); }
});
test('los cristales salen de la arena, separados, y siempre queda cielo por donde pasar', () => {
  for (const theme of ['04', 'choir']) for (const seed of [1, 2, 3, 4, 5]) { const w = begin({ boss: 'lane-' + theme }, seed).world, L = w.lane, list = L.mirrors; assert.ok(list.length >= 20, `${list.length}`); for (const m of list) { assert.ok(m.y0 > CY - HALF + 90, 'sitio por encima'); assert.ok(m.y1 > ground(w, (m.x0 + m.x1) / 2, 1) - 40, 'nace en la arena'); } const open = list.filter(m => m.x1 < X0 + LANE.stop * 16 - 500).sort((a, b) => a.x0 - b.x0); for (let i = 1; i < open.length; i++) assert.ok(open[i].x0 - open[i - 1].x1 > 10); assert.ok(list.every(m => m.x0 > X0 + 300)); }
});
test('un disparo vuelve con el mismo ángulo con el que llegó, y no pierde velocidad', () => {
  const { g, m } = before(); let n = 0; for (const a of [0, .3, -.4]) for (const u of [.3, .45, .6]) { const x = m.x0 - 60, y = m.y0 + (m.y1 - m.y0) * u, o = bounce(g.world, x, y, Math.cos(a) * 300, Math.sin(a) * 300); if (!o) continue; n++; const { x: X, y: Y, m: hit } = o.hits[0]; assert.equal(hit, m); let near = null, far = 1e9; for (const e of m.edges) { const t = Math.max(0, Math.min(1, ((X - e[0]) * e[2] + (Y - e[1]) * e[3]) / (e[2] ** 2 + e[3] ** 2))), d = Math.hypot(e[0] + e[2] * t - X, e[1] + e[3] * t - Y); if (d < far) { far = d; near = e; } } if (o.hits.length > 1) continue; const to = Math.cos(a) * near[4] + Math.sin(a) * near[5], back = o.ux * near[4] + o.uy * near[5]; assert.ok(Math.abs(to + back) < 1e-3, `${to} ${back}`); assert.ok(Math.abs(Math.hypot(o.ux, o.uy) - 1) < 1e-6); } assert.ok(n >= 5);
});
test('el rayo de luz sigue de cristal en cristal, y el suelo lo para', () => {
  const { g, m } = before(), { path, hits } = lightPath(g.world, m.x0 - 120, (m.y0 + m.y1) / 2, 0, 500); assert.ok(hits.length >= 1 && path.length === hits.length + 2); assert.ok(hits.length <= MIRROR.most); const down = lightPath(g.world, m.x0 - 90, CY, Math.PI / 2, 2000); assert.equal(down.hits.length, 0); assert.ok(down.path[1][1] < CY + HALF);
});
test('lo que disparas puede volver y darte; antes de rebotar, no', () => {
  for (const gun of ['focus', 'spread', 'laser']) { const { g, m, p, on } = before({ gun, guns: 6, safe: 0 }); let low = 0, struck = false; p.hull = stats(g).hull; on(60, {}, () => { struck ||= p.hull < stats(g).hull; }); assert.ok(!struck, 'sin disparar no pasa nada'); let glint = 0; on(150, { fire: true }, g => { for (const e of g.events) if (e.type === 'glint') glint++; }); on(90, {}); for (let i = 0; i < 150; i++) on(1, { fire: i % 6 < 3 }, g => { for (const e of g.events) if (e.type === 'glint') glint++; }); assert.ok(glint > 0, gun); assert.ok(m.lit > 0, 'el cristal brilla'); }
  const { g, p } = before(); p.inv = 0; g.lane.guard = 0; p.charges = 0; p.hull = 50; const q = { id: 'lane', kind: 'pulse', x: p.x - 10, y: p.y, vx: 60, vy: 0, r: 5, dmg: 5, pierce: 0, hit: new Set(), life: 2 }; g.shots = [{ ...q }]; for (let i = 0; i < 12; i++) { g.lane.guard = 0; p.charges = 0; tick(g); } const same = p.hull; g.shots = [{ ...q, hit: new Set(), x: p.x - 10, y: p.y, echo: true }]; for (let i = 0; i < 12; i++) { g.lane.guard = 0; p.charges = 0; tick(g); } assert.equal(same, 50, 'uno propio, recién salido, no hace nada'); assert.ok(p.hull < 50, 'uno que vuelve, sí');
});
test('el disparo de un enemigo que rebota hiere a los enemigos', () => {
  const { g, m, p } = before(); g.lane.scroll = 0; p.y = CY - 200; g.foes = []; const f = add(g, 'scout', m.x0 - 60, (m.y0 + m.y1) / 2); f.maxHp = 1e5; const put = echo => { f.hp = 1e5; f.x = m.x0 - 60; f.y = (m.y0 + m.y1) / 2; g.foes = [f]; g.bullets = [{ x: f.x + 4, y: f.y, vx: -20, vy: 0, r: 4, t: 0, from: 'warden', echo }]; tick(g); return f.hp; };
  assert.equal(put(false), 1e5, 'sin rebotar los suyos no le hacen nada'); assert.ok(put(true) < 1e5, 'rebotado, sí');
});
test('un torpedo no rebota: estalla contra el cristal, dos veces, y la segunda solo se ve', () => {
  const { g, on } = before({ missile: 'homing', missiles: 4 }), seen = []; for (let i = 0; i < 260; i++) on(1, { fire: i % 6 < 3 }, g => { for (const e of g.events) if (e.type === 'dazzle') seen.push(e); assert.ok(g.shots.every(q => !(q.blast || q.area) || !q.echo), 'ninguno vuelve'); }); assert.ok(seen.length >= 1);
});
test('el Relicario entra por la derecha, y hasta llegar ni ataca ni se le hiere', () => {
  const g = begin({ boss: 'reliquary', where: 1 }); let f, n = 0; for (; n < 600 && !(f?.here && f.in >= 1); n++) { g.player.inv = 1; tick(g); f = g.lane.boss; if (!f || f.in >= 1) continue; assert.ok(f.x > g.lane.x); assert.ok(!f.rays.length && !f.beam && !f.hole); } assert.ok(n > 60 && n < 400, `${n}`);
});
test('primero los ojos de quien te mira; luego gira, se abre por abajo, se cierra y enseña el otro rostro', () => {
  const [g, f] = met(), calm = () => { g.player.inv = 1; g.player.x = g.lane.x - 300; g.player.y = CY + 40; }, shoot = (x, y, more = {}) => { g.shots = [{ id: 'lane', kind: 'pulse', x, y, vx: 1, vy: 0, r: 5, dmg: 40, pierce: 0, hit: new Set(), life: 1, ...more }]; calm(); tick(g); }; const [x, y] = eyeOf(f); let was = f.faces[0]; const all = f.hp;
  shoot(x + 30, y + 175); assert.equal(f.faces[0], was, 'por debajo del rostro no siente nada'); shoot(x + 6, y); assert.ok(f.faces[0] < was, 'en los ojos, sí'); assert.equal(f.hp, all, 'pero la vida es la del cristal'); f.faces[0] = 1e-6; shoot(x + 6, y); assert.equal(f.mode, 'turn'); assert.equal(f.side, 0);
  const seen = [f.mode]; let opened = 0; for (let i = 0; i < 60 * 14 && !(f.mode === 'face'); i++) { calm(); tick(g); if (seen.at(-1) !== f.mode) seen.push(f.mode); if (f.mode === 'open') opened++; } assert.deepEqual(seen, ['turn', 'gate', 'open', 'shut', 'back', 'face']); assert.equal(f.side, 1, 'ahora mira el de la oscuridad'); assert.ok(opened / 60 > RELIQUARY.open - .2); assert.equal(f.hp, all);
});
test('al cristal solo lo toca lo que otro cristal manda hacia arriba', () => {
  const [g, f] = met(); const open = () => { Object.assign(f, { mode: 'open', clock: 0, yaw: Math.PI / 2, gate: 1, rays: [], beam: null, hole: null }); g.player.inv = 1; }, shoot = more => { open(); const [x, y] = coreOf(f); g.shots = [{ id: 'lane', kind: 'pulse', x, y: y + 8, vx: 0, vy: -60, r: 5, dmg: 40, pierce: 0, hit: new Set(), life: 1, ...more }]; const was = f.hp; tick(g); return was - f.hp; };
  assert.equal(shoot({}), 0, 'directo, nada'); assert.equal(shoot({ echo: true, vy: 60 }), 0, 'desde arriba, tampoco'); assert.ok(shoot({ echo: true }) > 0); f.gate = 0; f.mode = 'face';
  // And with the ship itself: there is a height from which the crystal of the hall sends the shots up through the slot, and from the others it does not.
  const good = []; for (let h = 340; h <= 460; h += 20) { const [g, f] = met({ level: 30 }), was = f.hp; Object.assign(f, { mode: 'open', clock: 0, yaw: Math.PI / 2, gate: 1, rays: [], beam: null }); for (let i = 0; i < 200; i++) { g.player.x = g.lane.x - 240; g.player.y = g.world.lane.top + h; g.player.inv = 1; tick(g, { fire: i % 6 < 3 }); } if (f.hp < was) good.push(h); } assert.ok(good.length >= 2 && good.length <= 4, good.join());
});
test('la luz busca a la nave desde el suelo y solo descarga si la encuentra; la oscuridad atrae', () => {
  const [g, f] = met(); let burnt = false; const p = g.player; for (let i = 0; i < 60 * 9; i++) { p.inv = 0; p.hull = stats(g).hull; g.lane.guard = 1; f.faces[0] = 1; p.x = g.lane.x - 300; p.y = CY; tick(g); burnt ||= f.beam?.s === 'burn'; } assert.ok(burnt, 'a quien se queda quieto lo encuentra');
  const [h, d] = met(); Object.assign(d, { side: 1, beam: null, rays: [] }); let hole = null; for (let i = 0; i < 60 * 6 && !hole; i++) { h.player.inv = 1; h.player.x = h.lane.x - 300; h.player.y = CY; tick(h); if (d.hole?.k > .9) hole = d.hole; } assert.ok(hole); const q = h.player; q.x = hole.x - 120; q.y = hole.y; const was = q.x - h.lane.x; for (let i = 0; i < 25; i++) { q.inv = 1; d.rays = []; tick(h); } assert.ok(q.x - h.lane.x > was + 3, 'tira de la nave');
});
test('con la mitad de la vida perdida se cierra en el acto, y al caer acaba la fase', () => {
  const [g, f] = met(); const shoot = dmg => { Object.assign(f, { mode: 'open', clock: 0, yaw: Math.PI / 2, gate: 1, rays: [], beam: null }); const [x, y] = coreOf(f); g.player.inv = 1; g.shots = [{ id: 'lane', kind: 'pulse', x, y: y + 8, vx: 0, vy: -60, r: 5, dmg, pierce: 0, hit: new Set(), life: 1, echo: true }]; tick(g); };
  f.hp = f.maxHp * .501; shoot(f.maxHp * .05); assert.equal(f.mode, 'shut'); assert.equal(f.phase, 2); f.hp = 1; shoot(f.maxHp); let won = f.gone; for (let i = 0; i < 60 * 25 && !won; i++) { g.player.inv = 1; tick(g); won = f.gone || g.lane.done || !g.lane.boss; } assert.ok(won);
});
