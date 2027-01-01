// The final bosses: large, at the size of the author's sheets, and taken to pieces that hang well from one another.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { GIANTS, LIMBS } from '../src/draw/limbs.js';
import { FOES, GUARDIAN, LANE, TWIN, RELIQUARY, GLASS_MAP } from '../src/data/index.js';
import { TILE } from '../src/rules/world.js';
const sizeOf = art => { const b = readFileSync(new URL(`../src/art/giants/${art}.webp`, import.meta.url)), kind = b.toString('latin1', 12, 16); return kind === 'VP8X' ? [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1] : kind === 'VP8L' ? [(b.readUInt32LE(21) & 0x3fff) + 1, (b.readUInt32LE(21) >> 14 & 0x3fff) + 1] : [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; };
test('todos los jefes finales son grandes y ninguno se dibuja más grande que su lámina', () => {
  for (const [kind, f] of Object.entries(FOES)) if (f.boss && !f.rig && !TWIN[kind] && kind !== 'hydros' && kind !== 'reliquary') assert.ok(GIANTS[kind], kind + ' no tiene lámina grande');
  const sharp = 1080 / (LANE.half * 2 * TILE), wide = RELIQUARY.size[0] * RELIQUARY.k; assert.ok(wide >= 340 && GLASS_MAP.pieces.coraza.w / wide >= sharp, 'reliquary'); for (const [kind, g] of Object.entries(GIANTS)) { assert.ok(g.w >= 340, kind); if (g.art) assert.ok(sizeOf(g.art)[0] / g.w >= sharp, `${kind} se amplía`); if (GUARDIAN[kind]) assert.equal(GUARDIAN[kind].size[0], g.w, kind); }
});
test('cada jefe con lámina está despiezado, y cada pieza cuelga de otra que existe', () => {
  const arts = readdirSync(new URL('../src/art/giants/', import.meta.url)).filter(f => !f.startsWith('rig-') && !f.startsWith('mid-') && !f.endsWith('-glow.webp') && !['honey.webp', 'stalk.webp', 'stalk-flesh.webp', 'stalk-lava.webp', 'icicle.webp', 'icicle-crystal.webp', 'spine.webp', 'spine-rock.webp', 'tooth.webp', 'root.webp', 'column.webp', 'belly.webp', 'hangar.webp', 'gate.webp', 'leviathan.webp', 'cannons.webp'].includes(f)).map(f => f.replace('.webp', '')); assert.deepEqual(Object.keys(LIMBS).sort(), arts.sort());
  const moves = ['swing', 'jaw', 'snap', 'spin', 'shoot', 'slide', 'float', 'drill', 'spark', 'pulse', 'cylinder', 'rod', 'aim', 'gape', 'fold', 'arm', 'claw'];
  for (const [art, list] of Object.entries(LIMBS)) { assert.ok(list.length >= 3, art); const by = new Map(list.map(p => [p.id, p])); assert.equal(by.size, list.length, art + ': nombres repetidos'); for (const p of list) { const say = `${art} ${p.id}`; assert.ok(!p.on || by.has(p.on), say); assert.ok(!p.tip || by.has(p.tip), say); assert.ok(p.at.every(v => v > -25 && v < 125), say); assert.ok(!p.go || moves.includes(p.go[0]), say + ' ' + p.go); let up = p, n = 0; while (up.on && n++ < 40) up = by.get(up.on); assert.ok(n < 40, say + ': cuelga de sí misma'); } }
  const claw = LIMBS.claw.map(p => p.id); for (const id of ['arm', 'arm~', 'tong', 'thumb', 'gun', 'launcher', 'dart', 'sleeveA', 'rodA']) assert.ok(claw.includes(id), id);
});
