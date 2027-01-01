// The icicles of the ice stage and the spines of the lava stage: how they hang, come loose, break and give way to shots.
import test from 'node:test';
import assert from 'node:assert/strict';
import { newGame, step } from '../src/rules/game.js';
import { STAGE, THEMES, ICICLE, HANG } from '../src/data/index.js';
import { surface } from '../src/rules/lane-map.js';
import { touchesIce, bodyOf, bitsOf, cracksOf, hitIce } from '../src/rules/lane-ice.js';
const enter = (seed, art = '05') => { const g = newGame({ seed, theme: art, ship: 'racer', route: [0, STAGE.slipstream] }); g.pending = []; g.state = 'play'; return g; };
// Up to an icicle, with nothing else about.
const upTo = (seed, pick = m => m.role === 'icicle' && m.fate === 'fall', art = '05') => { const g = enter(seed, art), m = g.world.machines.find(pick), L = g.lane; g.world.machines = [m]; g.world.jaws = []; g.lane.next = 999; L.x = m.x - 300; g.player.x = m.x - 420; g.player.y = m.y + 200; g.player.inv = 99; step(g, {}); step(g, {}); g.foes = g.foes.filter(f => f.role === 'icicle'); return { g, m, f: g.foes[0] }; };
test('cuelgan en el hielo y en la lava, muchos, a alturas bien distintas, del techo y con sitio debajo para pasar', () => {
  for (const t of THEMES) assert.equal(!!t.has.icicles, !!ICICLE.skins[t.art]);
  for (const [art, skin] of Object.entries(ICICLE.skins).filter(([art]) => THEMES.some(t => t.art === art))) // those of the Veil Storm only hang in its region
  for (let seed = 1; seed < 9; seed++) { const w = enter(seed, art).world, list = w.icicles, long = list.map(o => HANG[skin]['body' + o.shape].long * o.k); assert.ok(list.length >= (skin === 'ice' ? 11 : 8), `${art} ${seed}: ${list.length}`); assert.ok(Math.max(...long) > Math.min(...long) * 1.7, `${art} ${seed}: ${long.map(Math.round)}`); assert.ok(list.filter(o => o.shut).length >= 2, `${art} ${seed}: shut`); assert.equal(new Set(list.map(o => o.shape)).size, 3);
    list.forEach((o, i) => { for (const u of [-70, -35, 0, 35, 70]) assert.ok(surface(w, o.x + u * o.k, -1) >= o.y + long[i] * ICICLE.bury - 1, 'its upper end is behind the rock'); assert.ok(surface(w, o.x, 1) - o.y - long[i] >= (o.shut ? -20 : ICICLE.free - 12), `${art} ${seed} ${i}`); assert.ok(o.k <= .5, 'never enlarged'); }); }
});
test('al acercarse la nave avisa, se suelta, cae cada vez más deprisa y se hace pedazos contra el suelo', () => {
  const { g, f } = upTo(3); assert.equal(f.s, 'hang'); const seen = [], said = []; let last = 0;
  for (let i = 0; i < 60 * 9 && f.s !== 'bare'; i++) { g.player.x = f.x0 - 70; g.player.inv = 99; step(g, {}); said.push(...g.events.map(e => e.type)); g.events.length = 0; if (seen.at(-1) !== f.s) seen.push(f.s); if (f.s === 'fall') { assert.ok(f.drop >= last); last = f.drop; } }
  assert.deepEqual(seen, ['shake', 'fall', 'apart', 'bare']); assert.ok(last > 40); for (const e of ['icecrack', 'loose', 'shatter']) assert.ok(said.includes(e), e);
});
test('otros solo tiemblan y sueltan escombros, y ahí se quedan; y no se sabe cuál es cuál', () => {
  const { g, f } = upTo(2, m => m.fate === 'scare'), hull = g.player.hull; let shook = 0; for (let i = 0; i < 240; i++) { g.player.x = f.x0 - 60; g.player.y = f.y0 + bodyOf(f).long * f.k + 40; g.player.inv = 0; step(g, {}); if (f.s === 'shake') shook++; } assert.ok(shook > 50 && shook < 70, `${shook}`); assert.equal(f.s, 'hang'); assert.equal(g.player.hull, hull, 'the rubble does no harm');
  const rows = [1, 2, 3, 4].map(s => enter(s).world.machines.filter(m => m.fate).map(m => m.fate).join()); assert.equal(new Set(rows).size, 4); for (const q of rows) for (const k of ['fall', 'scare', 'stay']) assert.ok(q.includes(k));
});
test('uno de cada cuatro no se suelta nunca', () => { const { g, f } = upTo(2, m => m.role === 'icicle' && m.stay); for (let i = 0; i < 200; i++) { g.player.x = f.x0 - 40; g.player.inv = 99; step(g, {}); } assert.equal(f.s, 'hang'); });
test('toca lo que se ve, y roto deja de tocar', () => { const { f } = upTo(4), B = bodyOf(f), y = f.y0 + B.long * f.k * .5, [a, b] = B.rows[12]; assert.ok(touchesIce(f, f.x0 + (a + b) / 2 * f.k * f.flip, y)); assert.ok(!touchesIce(f, f.x0 + 90, y)); assert.ok(!touchesIce(f, f.x0, f.y0 + B.long * f.k + 20)); f.s = 'bare'; assert.ok(!touchesIce(f, f.x0, y)); });
test('a tiros se agrieta en tres pasos y luego cada pedazo cae por su cuenta y deja de cerrar el paso', () => {
  for (const art of ['05', '06']) for (const seed of [1, 2, 3, 4]) { const { g, f } = upTo(seed, m => m.shut, art), B = bodyOf(f), q = { x: f.x0, y: f.y0 + B.long * f.k * .5, r: 4 }, steps = [cracksOf(f)], down = surface(g.world, f.x0, 1); assert.ok(down - f.y0 - B.long * f.k < 24, 'no way under it'); g.player.x = f.x0 - 230; g.player.y = f.y;
    while (f.s === 'hang') { assert.ok(hitIce(g, f, 6, q)); if (f.s === 'hang' && steps.at(-1) !== cracksOf(f)) steps.push(cracksOf(f)); } assert.deepEqual(steps, [0, 1, 2, 3]); assert.equal(f.s, 'apart'); assert.equal(f.bits.length, bitsOf(f).length); assert.ok(f.bits.length >= 3);
    const ends = new Set(); let i = 0; for (; i < 240 && f.s !== 'bare'; i++) { step(g, {}); g.player.inv = 9; for (const b of f.bits) if (b.gone) ends.add(b.id + ':' + (b.end ??= i)); } assert.equal(f.s, 'bare'); assert.ok(i < 120, `${i}`); assert.ok(new Set([...ends].map(v => v.split(':')[1])).size > 1, 'each at its own time'); }
});
