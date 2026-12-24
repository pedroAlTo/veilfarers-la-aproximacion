// The light of the beams, drawn on a canvas that only counts what is asked of it.
import test from 'node:test'; import assert from 'node:assert/strict';
let drawn = 0; const ctx = () => new Proxy({}, { get: (o, k) => k in o ? o[k] : k === 'drawImage' ? () => { if (++drawn > 5000) throw new Error('no acaba nunca'); } : () => ({ addColorStop() {} }), set: (o, k, v) => (o[k] = v, true) });
globalThis.document = { createElement: () => { const c = ctx(); return { getContext: () => c }; } };
const { createEnergy } = await import('../src/draw/energy.js');
test('un rayo que nace o se apaga con grosor casi nulo no cuelga el juego', () => {
  const e = createEnergy(ctx()); const count = f => { drawn = 0; f(); return drawn; };
  for (const h of [0, -1, NaN, 1e-15, 1e-6, .01, .39]) { assert.equal(count(() => e.beam('rose', 0, 0, 1, 620, h, 3)), 0); assert.equal(count(() => e.column('gold', 0, 0, 500, h, 3)), 0); }
  for (const h of [.41, 1, 10, 40]) { const n = count(() => e.beam('rose', 0, 0, 1, 620, h, 3)); assert.ok(n > 0 && n < 400, h + ': ' + n); }
});
