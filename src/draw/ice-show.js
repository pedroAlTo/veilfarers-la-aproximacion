// The icicles of the ice stage and the spines of rock of the lava stage, with the author's pieces: whole, in three states of breaking (the ice, whole with its cracks shining), in pieces that fall, and the loose crystals or stones of his pictures. They are drawn behind the ground, that hides where they begin. Rules in rules/lane-ice.js.
import { HANG, ICICLE } from '../data/index.js';
import { cracksOf } from '../rules/lane-ice.js';
import { bringAll } from './pictures.js';
// Each one: its pictures, the colours of its dust and its light.
const LOOKS = { ice: { file: 'giants/icicle', dust: ['#d8f4ff', '#8fd0ff'], light: [.5, .85, 1.15] }, lava: { file: 'giants/spine', dust: ['#ffb04a', '#ff5a1c'], light: [1.3, .55, .2] }, crystal: { file: 'giants/icicle-crystal', dust: ['#f4d8ff', '#c08cff'], light: [.95, .6, 1.25] }, rock: { file: 'giants/spine-rock', dust: ['#ffc46a', '#a8794a'], light: [1.15, .75, .35] } }, names = way => Object.fromEntries(Object.keys(HANG).map(k => [k, Object.keys(HANG[k]).filter(id => id.startsWith(way))])), SHARDS = names('shard'), CHUNKS = names('chunk');
export function createIceShow({ A, Nn, E, lamp, puff, X, Y }) {
  let pics = null, asked = '', skin = 'ice', bits = [], was = 0; const LAYERS = [[A, 'a'], [Nn, 'n'], [E, 'e']], one = list => list[Math.floor(Math.random() * list.length)];
  const piece = (id, x, y, k, flip = 1, a = 0, lit = 0, alpha = 1) => { const q = HANG[skin][id]; for (const [c, l] of LAYERS) { c.save(); c.globalAlpha = alpha; c.imageSmoothingQuality = 'high'; c.translate(x, y); if (a) c.rotate(a); c.scale(k * flip, k); c.drawImage(pics[id][l], -q.at[0], -q.at[1]); if (lit && l === 'e') { c.globalAlpha = lit; c.globalCompositeOperation = 'lighter'; c.drawImage(pics[id].a, -q.at[0], -q.at[1]); } c.restore(); } };
  // The clean ice has no drawings of its cracks: they are lines of light along which it will break, one more each time, with a branch up and another one down.
  const veins = (f, n, x, y, time) => {
    const { cuts } = HANG[skin]['body' + f.shape]; E.save(); E.translate(x, y); E.scale(f.k * f.flip, f.k); E.globalCompositeOperation = 'lighter'; E.lineCap = E.lineJoin = 'round';
    for (const [i, q] of cuts.slice(0, n).entries()) for (const [w, c] of [[4.6, 'rgba(99,212,255,.22)'], [1.5, '#eaffff']]) { E.strokeStyle = c; E.globalAlpha = .72 + .28 * Math.sin(time * 21 + i * 2); E.beginPath(); q.forEach(([u, v]) => E.lineTo(u, v)); const a = q[1 + i % 2], b = q[q.length - 2 - i % 2], d = q.at(-1)[0] - q[0][0]; E.moveTo(...a); E.lineTo(a[0] + d * .09, a[1] - d * .16); E.lineTo(a[0] + d * .05, a[1] - d * .36); E.moveTo(...b); E.lineTo(b[0] - d * .07, b[1] + d * .2); E.lineTo(b[0] - d * .16, b[1] + d * .33); E.lineWidth = w / f.k * .62; E.stroke(); } E.restore();
  };
  const dust = (x, y, n, wide) => { for (let i = 0; i < n; i++) puff({ look: i % 3 ? 'spark' : 'chip', x: x + (Math.random() - .5) * wide, y: y + Math.random() * 10, vx: (Math.random() - .5) * 40, vy: 30 + Math.random() * 90, r: 1 + Math.random() * 1.6, life: .5 + Math.random() * .3, c: LOOKS[skin].dust[i % 2] }); };
  const crystals = (e, n) => { for (let i = 0; i < n; i++) { const u = i / n, side = Math.random() - .5, big = i % 5 === 0; bits.push({ id: big ? one(CHUNKS[skin]) : SHARDS[skin][i % SHARDS[skin].length], x: e.x + side * 100 * e.k * (1.2 - u), y: e.y + u * e.long, vx: side * 260, vy: -50 - Math.random() * 170, a: Math.random() * 6.28, w: (Math.random() - .5) * 14, k: Math.min(.6, e.k * (1 + Math.random() * (big ? .3 : 1.3))), t: 0, life: .55 + Math.random() * .5 }); } if (bits.length > 90) bits = bits.slice(-90); };
  // What comes off the rock before it falls: splinters and grains, small. They touch nothing.
  const rubble = f => { const x = f.x0 + (Math.random() - .5) * 190 * f.k; bits.push({ id: one(SHARDS[skin]), x, y: f.out - 4, vx: (Math.random() - .5) * 22, vy: 10 + Math.random() * 30, a: Math.random() * 6.28, w: (Math.random() - .5) * 9, k: .16 + Math.random() * .26, t: 0, life: .7 + Math.random() * .35 }); if (Math.random() < .6) dust(x, f.out, 1, 60 * f.k); };
  return {
    ready(art) { const want = ICICLE.skins[art]; if (asked !== want) { asked = want; pics = null; bits = []; bringAll(LOOKS[want].file).then(p => { if (asked === want) { skin = want; pics = p; } }, e => { asked = ''; console.error(e); }); } return !!pics; },
    draw(f, time, moving) {
      if (!pics || !f.s || f.skin !== skin) return; const x = X(f.x0), y = Y(f.y0), shake = f.s === 'shake' ? Math.sin(time * 62) * (.5 + f.wind * 1.6) : 0, lit = f.flash > 0 ? .4 : 0;
      if (f.s === 'apart') for (const b of f.bits) { if (!b.gone) piece(b.id, X(b.x), Y(b.y), f.k, f.flip, b.a, lit); }
      else if (f.s !== 'bare') { const n = cracksOf(f); const id = n ? `crack${f.shape}_${n}` : 'body' + f.shape; piece(HANG[skin][id] ? id : 'body' + f.shape, x + shake, y + f.drop, f.k, f.flip, 0, lit); if (n && !HANG[skin][id]) veins(f, n, x + shake, y + f.drop, time); lamp(f.x, f.y, 90 + f.k * 160, LOOKS[skin].light, .55); }
      if (moving && f.s === 'shake' && Math.random() < .3) rubble(f); if (moving && f.s === 'fall' && Math.random() < .5) dust(f.x0, Math.max(f.out, f.y0 + f.drop) + 4, 1, 150 * f.k);
    },
    // What is left of the broken ones: it flies, turns and fades.
    bits(time, moving) { const dt = moving ? Math.min(.05, Math.max(0, time - was)) : 0; was = time; if (!pics) return; for (const q of bits) { q.t += dt; q.vy += 520 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.a += q.w * dt; piece(q.id, X(q.x), Y(q.y), q.k, 1, q.a, 0, Math.min(1, (q.life - q.t) * 3.5)); } bits = bits.filter(q => q.t < q.life - .02); },
    event(e) {
      if (e.skin !== skin) return;
      if (e.type === 'icecrack') { dust(e.x, e.y, 8, 150 * e.k); if (e.hit) crystals({ ...e, y: e.y - 12, long: 24 }, 6); } if (e.type === 'loose') dust(e.x, e.y + 14, 16, 190 * e.k); if (e.type !== 'shatter') return;
      crystals(e, e.all ? 16 : 7); for (let i = 0; i < (e.all ? 5 : 2); i++) dust(e.x, e.y + e.long * i / 5, 5, 120 * e.k);
    },
  };
}
