// The way of the Slipstream, after the last region of the map: the author's modules of floor and ceiling, all of the same place.
// What is solid follows the drawing (data/lane-masks.js). No drawing here.
import { SNARE, LANE, STALK, STALK_PIECES, HANG, ICICLE, TOOTH, TEETH, ROOT, ROOTS, ROWS, COLUMN, THEMES, DEEP, MACHINES, MODULE, MASKS, MONUMENT, STAGES, TONGUE, JAWS, GROWTH, SHAPES, STRIP, stepOf, JET } from '../data/index.js';
import { avenue } from './avenue.js';
import { gullet } from './gullet.js';
import { zenith, layTrains } from './zenith.js';
import { glass } from './glass.js';
import { setMirrors } from './mirrors.js';
import { strip, mountClaw, mountMagnet, mountJet, mountSaw } from './strip.js';
import { mountRig, mountPress, mountBeam, mountComb, mountWreck, wallOf, vineOf } from './mounting.js';
import { TILE, MAP_W, MAP_H, MID, LANE_X, SOLID, EMPTY, CRACKED, rng, shuffle, solidAt } from './world.js';
const read = {}, span = () => ({ X0: LANE_X * TILE, CY: MID * TILE, HALF: LANE.half * TILE }); // world.js and this file need each other: nothing of it is used while loading
const unpack = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
export const masksOf = art => read[art] ||= { top: MASKS[art].top.map(unpack), bottom: MASKS[art].bottom.map(unpack) };
// Which place comes each time: all of them before one repeats, in an order that depends on the run.
export const themeFor = (seed, nth) => THEMES[shuffle(THEMES.map((_, i) => i), rng(seed * 31 + 5))[nth % THEMES.length]];
export const drifts = kinds => kinds.filter(k => STAGES[k]?.lane).length;
// How far a module comes out, at each of its 40 columns.
const HIGH = 42, WIDE = 40, bit = (m, u, v) => m[(v * WIDE + u) >> 3] >> (7 - ((v * WIDE + u) & 7)) & 1;
const reach = (art, side, n) => read[art + side + n] ||= Array.from({ length: WIDE }, (_, u) => { const m = masksOf(art)[side][n]; let far = 0; for (let v = 0; v < HIGH; v++) if (bit(m, u, v)) far = Math.max(far, side === 'top' ? v + 1 : HIGH - v); return far * MODULE.cell; });
export function buildLane(w, region, seed = 1) {
  const { X0, CY, HALF } = span();
  const theme = w.theme ? [...THEMES, DEEP].find(t => t.id === w.theme) : themeFor(seed, drifts(w.kinds.slice(0, region))), art = theme.art, r = rng(seed * 977 + region * 13 + 1), city = theme.open ? avenue(seed + region * 7) : null, whole = theme.flesh ? gullet(theme, seed + region * 7) : theme.zenith ? zenith(seed + region * 7) : theme.glass ? glass(theme, seed + region * 7) : theme.strip ? strip(art, seed + region * 7, Math.ceil(LANE.length * TILE / stepOf(art) / STRIP.k / STRIP.wall)) : null, first = city?.gate || 0, cols = [], pick = n => Math.floor(r() * n); let has = { ...MACHINES, ...theme.has };
  // Floor and ceiling go each on its own, and the room between them is always enough. The first ones and the hall of the boss are low.
  const total = Math.ceil(LANE.length * TILE / MODULE.step), hall = Math.floor((LANE.stop * TILE - 480) / MODULE.wide), last = Math.floor((LANE.stop * TILE - 480) / MODULE.step), room = (a, b) => { const p = reach(art, 'top', a), q = reach(art, 'bottom', b); return 2 * HALF - Math.max(...p.map((v, i) => v + Math.max(...q.slice(Math.max(0, i - 4), i + 5)))); };
  const low = side => whole ? [] : [...Array(12).keys()].filter(n => Math.max(...reach(art, side, n)) <= MODULE.quiet * MODULE.cell / 5), calm = [low('top'), low('bottom')];
  for (let i = 0; i < total; i++) { if (i < first || whole) { cols.push({ top: -1, bottom: -1 }); continue; } const quiet = i < first + 5 || i >= last, old = cols.slice(-3); let c; for (let k = 0; k < 60; k++) { c = quiet ? { top: calm[0][pick(calm[0].length)], bottom: calm[1][pick(calm[1].length)] } : { top: pick(12), bottom: pick(12) }; if ((quiet && !city || !old.some(o => o.top === c.top || o.bottom === c.bottom)) && room(c.top, c.bottom) >= MODULE.room) break; } cols.push(c); }
  if (city) cols[first].bottom = -1; // the stairs go down over it
  w.lane = { theme, x0: X0, cols, ...whole ? { tops: [], bottoms: [], line: whole.line, rows: whole.rows, parts: whole.parts, thin: whole.thin, tight: whole.tight, items: whole.items, deep: whole.deep, hung: whole.hung, heart: whole.heart, zones: whole.zones, open: whole.open } : { tops: masksOf(art).top, bottoms: masksOf(art).bottom }, wide: total, high: HALF * 2 / 5, seed: seed + region * 7, top: CY - HALF, isles: (whole?.isles || []).map(o => ({ ...o, x: o.x + X0, y: o.y + CY - HALF })), city, street: city?.street }; if (whole?.mirrors) setMirrors(w.lane, whole.mirrors, X0, CY - HALF);
  for (let y = 0; y < MAP_H; y++) for (let x = 0; x < LANE.length; x++) { const i = y * MAP_W + LANE_X + x; w.tiles[i] = Math.abs(y + .5 - MID) > LANE.half ? SOLID : EMPTY; w.back[i] = 0; w.hp.delete(i); }
  Object.assign(w, { columns: [], tongues: [], jaws: [], growths: [], machines: [], presses: [], gates: [], cores: [], heat: [], claws: [], magnets: [], jets: [], wheels: [], bales: new Map(), currents: null, blocks: [], tileOf: new Map(), vines: [], mounts: [], trains: whole && has.trains ? layTrains(whole, has.trains, X0, CY - HALF, seed + region * 7) : [] }); const mix = ([a, b]) => a + (b - a) * r(), [before, after] = LANE.mid.keep, used = LANE.mid.from.map(at => [X0 + at * TILE + (after - before) / 2, (before + after) / 2]), fights = LANE.mid.from.length; for (const o of w.lane.isles) used.push([o.x, o.wide / 2 + 40]); let from = X0 + 620, to = X0 + hall * MODULE.wide - 200, open = false;
  // `n` places along the way, none of them on another, where there is room between the floor and the ceiling. What looks for its own spot nearby gives it back, or false.
  const put = (n, wide, make, least = 230) => { for (let i = 0; i < n; i++) for (let k = 0; k < 120; k++) { const x = from + (k < 15 ? (i + .1 + r() * .8) / n : r()) * (to - from), up = ground(w, x, -1), down = ground(w, x, 1); if (down - up < least || used.some(([q, d]) => Math.abs(q - x) < d + wide)) continue; const o = make(x, up, down, i); if (o === false) continue; used.push([o?.x ?? x, wide]); break; } };
  // The icicles that shut the way go first: there, the ceiling and the floor are a pair of modules between which one fits. Where they are a drawing, they go in its narrow stretches (`tight`), or wherever it is narrow enough.
  const skin = ICICLE.skins[w.lane.theme.art]; w.icicles = []; for (let i = 0, n = has.icicles ? ICICLE.walls[skin] : 0; i < n; i++) { if (whole) { const neck = whole.tight[i]; for (let k = 0; k < 160; k++) { const o = hangIce(w, k < 60 && neck ? X0 + neck + (r() - .5) * 200 : from + r() * (to - from), 1, (i + k + seed) % 3, true); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 100)) continue; used.push([o.x, 100]); w.icicles.push({ ...o, shut: true }); w.machines.push({ role: 'icicle', ...o, up: o.y, down: o.y, flip: 1, near: 0, stay: true, shut: true }); break; } continue; }
    const c = Math.floor((from + (i + .25 + r() * .5) * (to - from) / n - X0) / MODULE.step), was = cols[c], x = X0 + (c + .5) * MODULE.step; let o = null; for (let k = 0; k < 60 && !o; k++) { const q = { top: pick(12), bottom: pick(12) }; if (room(q.top, q.bottom) < MODULE.room) continue; cols[c] = q; o = hangIce(w, x, 1, (i + k + seed) % 3, true); }
    if (!o) { cols[c] = was; continue; } used.push([o.x, 100]); w.icicles.push({ ...o, shut: true }); w.machines.push({ role: 'icicle', ...o, up: o.y, down: o.y, flip: 1, near: 0, stay: true, shut: true }); }
  // The mouths, over three pairs of modules on which every tooth has its place.
  w.teeth = []; const bite = (row, x, i) => { used.push([x, 270]); for (const o of row) { o.trap = (i + seed) % 2 === 0; o.mouth = i; w.teeth.push(o); w.machines.push({ role: 'tooth', ...o, x0: o.x, up: null, down: null }); } };
  // Where the way is one drawing, each mouth looks for a stretch on which all of them have their place, from the middle of its part of the way; a shorter one, where there is none.
  if (whole) for (let i = 0, part = (to - from) / Math.max(1, has.teeth); i < has.teeth; i++) { const x0 = whole.mouths ? X0 + (whole.mouths[i] ?? whole.mouths.at(-1)) : from + (i + .3 + r() * .4) * part; seek: for (const n of [TOOTH.n, ...TOOTH.few]) for (let d = 0; d <= to - from; d += 16) { const x = [x0 + d, x0 - d].find(x => x > from + 250 && x < to - 250 && !used.some(([q, n], k) => Math.abs(q - x) < n + (k < fights ? 225 : 270)) && mouth(w, x, i, n)); if (x == null) continue; bite(mouth(w, x, i, n), x, i); break seek; } }
  else for (let i = 0; i < has.teeth; i++) { const c = Math.floor((from + (i + .3 + r() * .4) * (to - from) / has.teeth - X0) / MODULE.step), was = cols.slice(c, c + 3); let row = null; for (let k = 0; k < 400 && !row; k++) { for (let q = 0; q < 3; q++) do cols[c + q] = { top: pick(12), bottom: pick(12) }; while (room(cols[c + q].top, cols[c + q].bottom) < MODULE.room); row = mouth(w, X0 + (c + 1.5) * MODULE.step, i); }
    if (!row) { cols.splice(c, 3, ...was); continue; } bite(row, X0 + (c + 1.5) * MODULE.step, i); }
  // The way in the open air comes first, and then what is under a roof.
  w.stalks = []; for (const leg of city ? [[{ ...MACHINES, ...theme.open }, X0 + 620, X0 + first * MODULE.step - 420, true], [has, X0 + (first + 1) * MODULE.step + 60, to, false]] : [[has, from, to, false]]) { [has, from, to, open] = leg;
  if (open) put(has.isles, 150, (x, up, down, i) => monument(w, art, x, up, down, MONUMENT.pieces[(i + seed) % MONUMENT.pieces.length], mix(MONUMENT.wide), r() < .5));
  else put(has.isles, 150, (x, up, down, i) => { const piece = 'prop' + (i + pick(2)) % 3, art3 = `${art}/${piece}`, S = SHAPES[art3], wide = Math.min(105 + r() * 21, S.w * MODULE.scale), high = wide * S.h / S.w, flip = r() < .5, at = rooted(w, art3, x, 1, wide, high, flip, 90); if (at.y - high - up < 150) return; w.lane.isles.push({ art: piece, x: at.x, y: at.y - high / 2, wide, high, flip, bits: shapeOf(art3) }); }, 260);
  // Blocks of 2 × 2 tiles, from the floor to the ceiling.
  if (theme.bales) put(has.walls, 120, x => bales(w, x)); else put(has.walls, 120, x => { const thick = Math.round(mix(GROWTH.thick)), bx = Math.floor(x / TILE / 2) * 2; w.growths.push(x); for (let y = MID - LANE.half; y < MID + LANE.half; y += 2) for (let q = 0; q < thick; q++) { const tx = bx + (q + (Math.sin(y * .5 + seed) > .3 ? 1 : 0)) * 2; if ([0, 1, 2, 3].some(k => !solidAt(w, (tx + (k & 1) + .5) * TILE, (y + (k >> 1) + .5) * TILE))) for (let k = 0; k < 4; k++) { const at = (y + (k >> 1)) * MAP_W + tx + (k & 1); w.tiles[at] = CRACKED; w.hp.set(at, GROWTH.hp); } } });
  put(theme.tusk.length ? has.jaws : 0, 190, (x, up, down, n) => { for (let i = 0; i < JAWS.rows; i++) for (const side of [-1, 1]) { const at = x + (i - (JAWS.rows - 1) / 2) * JAWS.gap + side * 14, a = ground(w, at, -1), b = ground(w, at, 1); if (b - a > 200) w.jaws.push(tusk(w, theme, at, side, a, b, { phase: n * .3 + i * .16 + (side > 0 ? 0 : .5) }, i)); } });
  for (let i = 0, step = (to - from) / Math.max(1, has.stalks); i < has.stalks; i++) for (let k = 0, size = STALK.turn[(i + seed) % STALK.turn.length]; k < 40; k++) { const o = plant(w, from + (k > 11 ? r() * has.stalks : i + .1 + r() * .8) * step, (i + (k > 11 ? 1 : 0)) % 2 ? -1 : 1, size, (i >> 1) % 2 === 1 && k < 18); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 60)) continue; used.push([o.x, 60]); w.stalks.push(o); w.machines.push({ role: 'stalk', ...o, up: o.y, down: o.y, phase: r() * 5 }); break; }
  const bag = []; for (let i = 0, step = (to - from) / Math.max(1, has.icicles), fate; i < has.icicles; i++) { if (!bag.length) bag.push(...ICICLE.fates); fate = bag.splice(pick(bag.length), 1)[0]; for (let k = 0; k < 24; k++) { const o = hangIce(w, from + (i + .1 + r() * .8) * step, ICICLE.share[(i + (k >> 3)) % ICICLE.share.length], (i + seed) % 3); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 45)) continue; used.push([o.x, 45]); w.icicles.push(o); w.machines.push({ role: 'icicle', ...o, up: o.y, down: o.y, flip: r() < .5 ? -1 : 1, near: mix(ICICLE.near), fate, stay: fate === 'stay' }); break; } }
  put(has.claws, 165, (x, up, down, i) => { const o = mountClaw(w, x, i % 2 ? 1 : -1, r() * 6); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 120)) return false; w.claws.push(o); return o; }, 270);
  put(has.magnets, 100, x => { const o = mountMagnet(w, x, r() * 6); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 70)) return false; w.magnets.push(o); return o; }, 270);
  // The nozzles of the forge light up one after another; the saws of the ice stand on the floor.
  put(has.jets, 85, (x, up, down, i) => { const o = mountJet(w, x, (i + (i >> 2)) % 2 ? -1 : 1, i * JET.lag); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 45)) return false; w.jets.push(o); return o; });
  put(has.wheels, 95, (x, up, down, i) => { const o = mountSaw(w, x, i); if (!o || used.some(([q, d]) => Math.abs(q - o.x) < d + 45)) return false; w.wheels.push(o); return o; });
  // Those of the last four stages of the author. The walls go first: the rest keeps off them.
  const clear = (o, wide) => !o || used.some(([q, d]) => Math.abs(q - o.x) < d + wide); put(has.blocks, 110, (x, up, down, i) => wallOf(w, x, i, r)); put(has.vines, 120, (x, up, down, i) => { const o = vineOf(w, x, i, r); if (!o) return false; w.vines.push(o); w.growths.push(o.x); return o; });
  put(has.wrecks, 105, (x, up, down, i) => { const o = mountWreck(w, x, i % 2 ? -1 : 1, i, art); if (!o) return false; w.lane.isles.push(o); return o; });
  for (const [n, kind, wide] of [[has.arms, 'arm', 100], [has.morays, 'moray', 100], [has.grips, 'grip', 85], [has.snaps, 'snap', 85], [has.thorns, 'thorn', 85], [has.rams, art === '10' ? 'cell' : 'ram', 75], [has.rods, 'rod', 80], [has.stars, 'star', 80], [has.orbits, 'orbit', 85]]) put(n, wide, (x, up, down, i) => { const o = mountRig(w, kind, x, (i + (i >> 2) + seed) % 2 ? -1 : 1, r() * 6, i); if (clear(o, wide - 25)) return false; w.mounts.push(o); w.machines.push({ role: kind, x: o.x, y: o.y, mount: o }); return o; });
  for (const [n, clap] of [[has.mills, false], [has.claps, true]]) put(n, 85, (x, up, down, i) => { const o = mountPress(w, x, clap, i * 1.7 + r() * 3); if (clear(o, 60) || (clap && o.down - o.up < 260)) return false; w.presses.push(o); return o; });
  put(has.combs, 135, (x, up, down, i) => { const all = mountComb(w, x, art, i * .3); if (!all) return false; w.jaws.push(...all); });
  if (w.mounts.length) { put(has.beams, 65, (x, y0, y1, i) => { const o = mountBeam(w, x, { region, phase: (seed * .37 + i * .29) % 1 }); if (clear(o, 45)) return false; w.traps.push(o); return o; }); has = { ...has, beams: 0 }; }
  put(has.presses, 90, (x, up, down, i) => w.presses.push({ x, y: (up + down) / 2, up, down, phase: i * 1.7 + r() * 3 }));
  put(has.beams, 60, (x, y0, y1, i) => { if (theme.zenith && (hollow(w, x, -1) || hollow(w, x, 1))) return false; w.traps.push({ x, y0, y1, region, phase: (seed * .37 + i * .29) % 1 }); return { x }; });
  put(has.columns, 170, (x, up, down, n) => { const way = r() < .5 ? 1 : -1; for (let i = -1; i <= 1; i++) { const q = x + i * COLUMN.gap, side = !open && (i + n) % 2 ? -1 : 1, a = surface(w, q, -1), b = surface(w, q, 1); if (b - a < 190) continue; w.columns.push({ x: q, side, y: side > 0 ? b : a, high: Math.min((b - a) * mix(COLUMN.share), b - a - COLUMN.free), phase: (n * .37 + (i * way + 1) * .3) % 1 }); } });
  put(has.tongues, 150, (x, up, down, i) => { const side = i % 2 ? -1 : 1; w.tongues.push({ x, side, span: mix(TONGUE.span), high: (down - up) * mix(TONGUE.high), y: (side > 0 ? down : up) + side * 8, dir: r() < .65 ? -1 : 1, phase: r() }); });
  put(has.saws, 90, (x, up, down) => w.machines.push({ role: 'saw', x, up, down, phase: r() * 6 }));
  put(has.pistons, 80, (x, up, down, i) => w.machines.push({ role: 'piston', x, up, down, side: !open && i % 2 ? -1 : 1, phase: r() * 4 }));
  put(has.serpents, 140, (x, up, down, i) => w.machines.push({ role: 'serpent', x, up, down, side: open || i % 2 ? 1 : -1, phase: r() * 5 }));
  put(has.gates, 70, (x, up, down) => w.gates.push({ x, y: (up + down) / 2 }), 200); put(has.cores, 34, (x, up, down) => w.cores.push({ x, y: up + (down - up) * (.3 + r() * .4) }), 150);
  }
  // The edges that burn: only where the ground is not steep.
  if (has.heat) { const flat = []; for (let i = 4; i < hall - 2; i++) for (const side of [-1, 1]) { const line = Array.from({ length: 21 }, (_, k) => ground(w, X0 + i * MODULE.wide + k * 10 - (k === 20 ? 1 : 0), side)); if (Math.max(...line) - Math.min(...line) < 75) flat.push([i, side]); } while (flat.length && w.heat.length < has.heat) w.heat.push(...flat.splice(pick(flat.length), 1)); }
  w.posts = w.machines.filter(m => m.role === 'saw' || m.role === 'piston' || m.role === 'tooth').map(m => m.x).concat(w.jets.map(o => o.x), w.wheels.map(o => o.x), w.mounts.map(o => o.x), w.vines.map(o => o.x), w.presses.filter(o => o.mount).map(o => o.x), w.jaws.filter(o => o.foot).map(o => o.x)); w.machines.sort((a, b) => a.x - b.x); w.machines.filter(m => m.role === 'stalk').forEach((m, i) => { const all = STALK.habits[theme.art]; m.habit = all[(i + (i >> 1)) % all.length]; }); if (!theme.deep) lull(w, rng(seed * 3301 + region * 7 + 5)); w.decor[region] = []; w.version++;
}
// Whether there is no ceiling round a place, only the sky: nothing can hang from it.
export const openAt = (w, x) => !!w.lane.open?.(x - w.lane.x0);
// A piece of the temple that stands on the avenue: only where the ground is even under the whole of its base, and as high as the room over it allows.
function monument(w, art, x, up, down, n, wide, flip) {
  const piece = 'prop' + n, name = `${art}/${piece}`, S = SHAPES[name], high = Math.min(wide * S.h / S.w, down - up - MONUMENT.free); wide = high * S.w / S.h; if ([-1, -.5, .5, 1].some(q => Math.abs(ground(w, x + q * (wide / 2 + 14), 1) - down) > 4)) return false;
  w.lane.isles.push({ art: piece, x, y: down + 7 - high / 2, wide, high, flip, bits: shapeOf(name) });
}
// A wall of bales of scrap, one on another from the floor to the ceiling. Each one takes two blocks, that fall together: `w.bales` says which is its first one.
function bales(w, x) { const bx = Math.floor(x / TILE / 2) * 2; w.growths.push(x); for (let y = MID - LANE.half; y < MID + LANE.half; y += 2) { const from = bx, all = [bx, bx + 2]; if (all.every(tx => [0, 1, 2, 3].every(k => solidAt(w, (tx + (k & 1) + .5) * TILE, (y + (k >> 1) + .5) * TILE)))) continue; for (const tx of all) { const at = y * MAP_W + tx; for (let k = 0; k < 4; k++) { const i = at + (k >> 1) * MAP_W + (k & 1); w.tiles[i] = CRACKED; w.hp.set(i, GROWTH.hp * 1.5); } w.bales.set(at, y * MAP_W + from); } } }
// Where the avenue is at a point of the way, or null under a roof.
export const streetAt = (w, x) => { const L = w.lane, y = L.city && L.street[Math.floor((x - LANE_X * TILE) / 5)]; return y ? L.top + y : null; };
// Which tentacles do nothing: only among the loose ones. Where there are several together, all of them act. Its dice are its own, so that nothing else moves.
function lull(w, r) {
  const W = SNARE.wake, all = w.machines.filter(m => m.role === 'stalk'), groups = []; for (const m of all) { const last = groups.at(-1)?.at(-1); if (last && m.x - last.x < W.near) groups.at(-1).push(m); else groups.push([m]); }
  const loose = groups.filter(q => q.length < W.many).flat(), bag = shuffle(loose.map((_, i) => i < Math.round(loose.length * W.share)), r); loose.forEach((m, i) => { m.calm = !bag[i]; });
}
// The surface of the floor (side 1) or of the ceiling (-1) at a point, whatever floats between them.
export function ground(w, x, side) { const { CY, HALF } = span(); let y = CY + side * (HALF - 3); while (Math.abs(y - CY) < HALF && solidAt(w, x, y)) { y -= side * 4; if (y * side < CY * side) break; } return y; }
// The same where there are crystals, without them: what goes along the sand, or stands on it.
export const sand = (w, x, side) => { const L = w.lane, out = L.line[side > 0 ? 1 : 0][Math.floor((x - L.x0) / 5)] || 0; return side > 0 ? L.top + L.high * 5 - out : L.top + out; };
// What comes out of the floor or of the ceiling: a drawing of the place, as high as `share` of the way.
const WIDEST = 165; // so that there is always a way round it. And no piece is drawn larger than it is.
export const tusk = (w, theme, x, side, up, down, more, n = 0, share = JAWS.high) => { const piece = theme.tusk[n % theme.tusk.length], art = `${theme.art}/${piece}`, S = SHAPES[art], high = Math.min((down - up) * share, WIDEST * S.h / S.w, S.h * MODULE.scale), wide = high * S.w / S.h, lean = n % 2 ? 1 : -1; return { art, piece, side, high, wide, lean, ...rooted(w, art, x, side, wide, high, lean < 0), ...more }; };
// How the lower end of a drawing is cut: for each of its 48 columns that reach down there, how far from its base it ends, in parts of its height.
export const cutOf = art => read['c' + art] ||= (() => { const b = shapeOf(art), out = []; for (let u = 0; u < 48; u++) for (let v = 47; v > 47 - 48 * .22; v--) if (b[v * 6 + (u >> 3)] >> (7 - (u & 7)) & 1) { out.push([(u + .5) / 48 - .5, (47 - v) / 48]); break; } return out; })();
// Where a piece has its foot, near `x`: inside the floor (side 1) or the ceiling, along its whole width, so that its cut is never seen. The place where it has to sink least.
const BURIED = 7;
export function rooted(w, art, x, side, wide, high, flip, most = 36) {
  const cut = cutOf(art), foot = x => { let y = -Infinity; for (const [u, up] of cut) y = Math.max(y, ground(w, x + (flip ? -u : u) * wide, side) * side + up * high + BURIED); return y; }; let best = null;
  for (let d = 0; d <= most; d += 12) for (const q of d ? [x + d, x - d] : [x]) { const y = foot(q), sunk = y - surface(w, q, side) * side + d * .15; if (!best || sunk < best.sunk) best = { sunk, x: q, y: y * side }; } return { x: best.x, y: best.y, sunk: best.sunk };
}
export const shapeOf = art => read['s' + art] ||= unpack(SHAPES[art].bits);
// What is seen of the floor or of the ceiling from the open: over an arch, its top, and not what is under it.
export function surface(w, x, side) { const { CY, HALF } = span(); let y = CY; while (Math.abs(y - CY) < HALF - 3 && !solidAt(w, x, y)) y += side * 4; return y; }
// Where something stands, near `x`: the flattest top, be it ground, an arch or a loose rock, with thick ground under the whole of its base (`half`: half its width), so that it neither floats, sinks nor hangs over an edge.
// `y`: its middle. `tilt`: how the ground is turned there, up to STEEP, for its base to follow it. Never on a wall of blocks.
export const STEEP = .35; const UNDER = [6, 18, 30];
export function seat(w, x, side, back = 220, on = 220, half = 32) {
  const us = Array.from({ length: 13 }, (_, i) => (i - 6) / 6 * half * 1.15); let best = null; for (let d = 0; d <= Math.max(back, on); d += 10) for (const q of d ? [x + d, x - d] : [x]) {
    if (q > x + on || q < x - back) continue; const line = us.map(u => surface(w, q + u, side) * side), mid = line.reduce((a, b) => a + b) / 13, fit = us.reduce((n, u, i) => n + u * line[i], 0) / us.reduce((n, u) => n + u * u, 0), slope = clampTo(fit, Math.tan(STEEP)), off = line.map((v, i) => v - mid - slope * us[i]), low = mid + Math.max(...off), high = Math.min(...line);
    let bare = 0; for (const u of us) for (const v of UNDER) if (!solidAt(w, q + u, (low + slope * u + v) * side) || w.lane?.thin && hollow(w, q + u, side)) bare++;
    const deep = Math.max(...off) - Math.min(...off), rough = deep + Math.max(0, deep - 20) * 2 + bare / 39 * 260 + Math.abs(slope) * 30 + d * .04 + (high < (MID * TILE) * side + 50 ? 999 : 0) + (w.stalks?.some(o => o.side === side && Math.abs(o.x - q) < 330 * o.k + half) || side < 0 && w.icicles?.some(o => Math.abs(o.x - q) < 100 * o.k + half) || w.posts?.some(o => Math.abs(o - q) < half + 24) || w.claws?.some(o => o.side === side && Math.abs(o.x - q) < half + 46) || side < 0 && w.magnets?.some(o => Math.abs(o.x - q) < half + 50) ? 60 : 0) + (w.guests?.some(o => o.side === side && Math.abs(o.x - q) < half + 45) ? 60 : 0) + (w.lane?.mirrors?.some(m => q > m.x0 - half && q < m.x1 + half) ? 400 : 0); if (!best || rough < best.rough) best = { rough, x: q, y: low * side, tilt: Math.atan(slope) }; } return best;
}
const hollow = (w, x, side) => !!w.lane?.thin?.[side > 0 ? 1 : 0][Math.floor((x - w.lane.x0) / 5)]; // where a stage that is one drawing has nothing behind its edge
const clampTo = (v, m) => Math.max(-m, Math.min(m, v));
// An icicle (lane-ice.js) near `x`. It comes out from behind the rock, that hides its upper end (ICICLE.bury), and its tip is as far down as `share` of the room says. `out`: where it begins to be seen. Null when there is no place.
// With `shut`, it comes down to the ground, where it is narrow, and closes the way.
export function hangIce(w, x, share, shape, shut) {
  let best = null; const skin = ICICLE.skins[w.lane.theme.art], long = HANG[skin]['body' + shape].long, [least, top] = shut ? [ICICLE.k[0], ICICLE.wide] : ICICLE.k, seen = 1 - ICICLE.bury; for (let d = 0; d <= (shut ? 60 : 200); d += 10) for (const q of d ? [x + d, x - d] : [x]) {
    if (w.lane.isles.some(o => Math.abs(o.x - q) < o.wide / 2 + 20)) continue; const floor = Math.min(...(shut ? [-6, 0, 6] : [-24, -12, 0, 12, 24]).map(u => surface(w, q + u, 1))), room = floor - surface(w, q, -1); let k = Math.min(top, Math.max(least, (shut ? room - ICICLE.shut : room * share) / long / seen));
    let us, line, out; const rock = () => { us = Array.from({ length: 13 }, (_, i) => (i - 6) / 6 * 80 * k); line = us.map(u => surface(w, q + u, -1)); out = Math.min(...line); }; rock(); if (shut) { k = (floor - out - ICICLE.shut) / long / seen; rock(); } if (w.lane.thin && us.filter(u => hollow(w, q + u, -1)).length > 1) continue; if (k < least || k > top || !shut && out + long * k * seen > floor - ICICLE.free) continue;
    const y = out - long * k * ICICLE.bury; let bare = 0, all = 0; for (const [i, u] of us.entries()) for (let v = y; v < line[i] - 4; v += 5) { all++; if (!solidAt(w, q + u, v)) bare++; } if (bare > all * ICICLE.holes) continue; const cost = bare / Math.max(1, all) * 200 + (Math.max(...line) - out) * .3 + d * (shut ? .02 : .06); if (!best || cost < best.cost) best = { cost, x: q, y, out, k, shape, skin };
  } return best;
}
// A tooth (lane-teeth.js) near `x`: `out`, where it comes out of the ground; `high`, how far it comes. There is thick ground under all of it, down to the edge of the screen, so that it hides its lower end, also when it goes down. Null when there is no place.
function socket(w, q, side, half) {
  const { CY, HALF } = span(), us = Array.from({ length: 9 }, (_, i) => (i - 4) / 4 * half), line = us.map(u => surface(w, q + u, side) * side), out = Math.min(...line), edge = CY * side + HALF; if (Math.max(...line) - out > 46 || w.lane.isles.some(o => Math.abs(o.x - q) < o.wide / 2 + 40)) return null;
  let bare = 0, all = 0; for (const [i, u] of us.entries()) for (let v = line[i] + 6; v < edge; v += 6) { all++; if (!solidAt(w, q + u, v * side)) bare++; } return bare > all * TOOTH.holes ? null : { out: line[4] * side, deep: edge - Math.max(...line), low: Math.max(...line) - line[4] };
}
// The lowest ground under the base of a tooth, from side to side, and the edge of the screen, or where there is a hole in the ground.
function foot(w, q, side, B) { const { CY, HALF } = span(), [a, b] = B.rows.at(-1), half = Math.max(Math.abs(a), Math.abs(b)) * TOOTH.k + 3; let low = -1e9; for (let u = -half; u <= half; u += 4) low = Math.max(low, surface(w, q + u, side) * side); const holes = w.lane.deep?.[side > 0 ? 1 : 0]; let bare = 0; if (holes) for (let u = -half; u <= half; u += 4) bare = Math.max(bare, holes[Math.floor((q + u - w.lane.x0) / 5)] || 0); return { low, edge: CY * side + HALF, bare }; }
// As long as the room asks for, or up to TOOTH.spare units less, where it would have to be drawn larger than it is. Its lower end is under the lowest ground of its whole base, or its cut would be seen beside a mound.
const grow = (w, q, side, high, shape, s) => {
  const B = TEETH['tooth' + shape], { low, edge, bare } = foot(w, q, side, B); if (edge - low <= 6) return null; // where the ground has holes, down to the edge of the screen: it is seen through them, but not where it ends
  for (const deep of bare ? [Math.min(edge - bare - low - 2, 26), edge - low + 2] : [Math.min(edge - low - 2, 26)]) { const bury = low - s.out * side + deep, most = Math.min(high, B.long * TOOTH.k - bury), k = (most + bury) / B.long; if (deep > 4 && high - most <= TOOTH.spare && k >= .16) return { x: q, y: s.out, side, out: s.out, high: most, k, shape, flip: 1 }; } return null;
};
// The teeth of a mouth, around `x`: where there is one above there is none below, and the other way round. Null unless all of them have their place.
export function mouth(w, x, first, n = TOOTH.n) {
  const out = []; for (let i = 0; i < n; i++) { const side = (i + first) % 2 ? -1 : 1, at = x + (i - (n - 1) / 2) * TOOTH.step; let o = null; for (const d of [0, 8, -8]) { const s = socket(w, at + d, side, 20); if (!s) continue; const high = Math.min(...[-20, 0, 20, 40].map(u => Math.abs(surface(w, at + d + u, -side) - s.out))) - TOOTH.gap; for (const shape of i % 3 === first % 3 ? [1, 0] : [0]) if (high > 120 && (o = grow(w, at + d, side, high, shape, s)) && (Math.abs(surface(w, at + d, -side) - s.out) - o.high < TOOTH.wide || (o = null))) break; if (o) break; } if (!o) return null; out.push(o); } return out;
}
// The same of roots, that stand on the ground. `k`: so that the tip almost reaches the other side.
export function rootAt(w, at, side, reach) {
  const s = seat(w, at, side, reach, reach, ROOT.half * .6); if (!s || s.rough > ROOT.rough || Math.abs(s.tilt) > ROOT.tilt || w.lane.isles.some(o => Math.abs(o.x - s.x) < o.wide / 2 + 60)) return null;
  const high = Math.min(...[-30, 0, 30, 60].map(u => Math.abs(surface(w, s.x + u, -side) - s.y))) - ROOT.gap + ROOT.sunk, k = high / ROOTS.root4.tall; return k < ROOT.k[0] || k > ROOT.k[1] ? null : { x: s.x, y: s.y, side, out: s.y + side * ROOT.sunk, high, k, skin: 'root', shape: 0, tilt: s.tilt, flip: 1, rough: s.rough };
}
// Two that follow each other do not touch, neither at their feet nor at their tips.
// A tooth or a root that a boss makes come out (lane-bosses.js), near `x`: as far as `share` of the room, always with its base behind the ground.
export function fang(w, skin, x, side, share, n) {
  if (skin === 'root') { const s = seat(w, x, side, 25, 25, ROOT.half * .5), tilt = clampTo(s.tilt, ROOT.tilt * .4), high = Math.abs(surface(w, s.x, -side) - s.y) * share + ROOT.sunk; return { fang: true, x: s.x, x0: s.x, side, out: s.y + side * ROOT.sunk, high, k: Math.min(ROOT.k[1], high / ROOTS.root4.tall), skin, shape: 0, tilt, flip: n % 2 ? -1 : 1 }; }
  const whole = q => { const out = surface(w, q, side); for (let v = 8; v < 50; v += 6) if (!solidAt(w, q, out + v * side)) return null; return { out, deep: 40, low: 20 }; };
  let s = null, q = x; for (const look of [q => socket(w, q, side, 20), whole]) for (let d = 0; d <= 90 && !s; d += 10) for (const e of d ? [d, -d] : [0]) if ((s = look(x + e))) { q = x + e; break; } s ||= { out: surface(w, x, side), deep: 40, low: 20 };
  const shape = n % 3 === 1 ? 1 : 0, long = TEETH['tooth' + shape].long, { low, edge } = foot(w, q, side, TEETH['tooth' + shape]), bury = Math.max(Math.min(s.deep - 6, s.low + 26), low - s.out * side + Math.min(edge - low - 2, 20)), high = Math.min(Math.abs(surface(w, q, -side) - s.out) * share, long * TOOTH.k - bury); return { fang: true, x: q, x0: q, side, out: s.out, high, k: (high + bury) / long, shape, flip: 1 };
}
// The connector of the honeycomb stage (lane-stalks.js), near `x`. As the author asked, its root goes either on the very edge of the screen, below or above, where the ground is lowest,
// or, with `lean`, on a slope and turned like it (`tilt`), on thick ground. The largest size that fits, from the one that was asked, with as many links as the room allows. Null when there is no place.
export function plant(w, x, side, size, lean = false) {
  const S = STALK, P = STALK_PIECES, STEP = Math.hypot(P.link.to[0] - P.link.at[0], P.link.to[1] - P.link.at[1]), TIP = Math.hypot(...S.body.spike.at(-1).slice(0, 2)), { CY, HALF } = span(), edge = CY * side + HALF, deep = x => surface(w, x, side) * side;
  for (let q = size; q >= 0; q--) {
    const [k, most, least] = S.sizes[q], us = Array.from({ length: 21 }, (_, i) => (i - 10) * (lean ? 35 : 20) * k); let best = null;
    for (let d = 0; d <= 200; d += 10) for (const at of d ? [x + d, x - d] : [x]) {
      if (w.lane.isles.some(o => Math.abs(o.x - at) < o.wide / 2 + 280 * k)) continue;
      const line = us.map(u => deep(at + u)); let cost, tilt = 0, from = at, y;
      if (lean) {
        const mid = line.reduce((a, b) => a + b) / 21, slope = us.reduce((n, u, i) => n + u * line[i], 0) / us.reduce((n, u) => n + u * u, 0), off = line.map((v, i) => v - mid - slope * us[i]), low = mid + Math.max(...off), rough = Math.max(...off) - Math.min(...off); tilt = Math.atan(-slope); if (rough > S.flat * k || Math.abs(tilt) > S.steep) continue;
        let bare = 0; for (const u of us) for (const v of S.under) if (hollow(w, at + u, side) || !solidAt(w, at + u, (low + slope * u + v) * side)) bare++; if ((bare /= 21 * S.under.length) > S.hollow) continue;
        const h = (S.sole - P.base.at[1]) * k; cost = rough + bare * 120; from = at - h * Math.sin(tilt); y = low - h * Math.cos(tilt);
      } else { cost = edge - Math.min(...line); y = edge - (P.base.h - P.base.at[1]) * k; if (Math.min(...line) < y - S.bury) continue; }
      if (best && cost + d * .1 >= best.cost) continue; let far = -1e9; for (let u = -190; u <= 60; u += 10) far = Math.max(far, surface(w, from + u, -side) * side);
      const links = Math.min(most, Math.floor(((y - far - S.free) / k - TIP) / STEP)); if (links >= least) best = { cost: cost + d * .1, x: from, y: y * side, links, tilt };
    }
    if (best) return { k, most: best.links, x: best.x, y: best.y, side, tilt: best.tilt, lean };
  }
  return null;
}
