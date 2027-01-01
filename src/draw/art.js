// The drawings of the game. They come from the art sheets of the project (folder art), cut by scripts/cut.py
// into src/art: colour, shape (direction of the surface, for the lights) and glow. This file makes the frames.
import { mirror, white } from './pixel.js';
import { createSprites } from './sprites.js';
import { paint, setTextures } from './tiles.js';
import { loadWalls } from './walls.js';
import { canvas, frame, load, loadPieces, rolls, stages } from './pictures.js';
import { animate, PROPS } from './scenery.js';
import { alive, JOINTS } from './rig.js';
import { createGiants } from './giants.js';
import { equipment } from './icons.js';
import { createBadges } from './badges.js';
import { createBits } from './bits.js';
import { FLEET, WIDE } from './ships.js';
import { backdrops } from './places.js';
import { dyer } from './dye.js';
import { BESTIARY, GLASS_FOES, STYLES, STAGE } from '../data/index.js';
const three = f => ({ a: f('a'), n: f('n'), e: f('e') });

export async function createArt() {
  const S = createSprites(), [raw, sheet, badges] = await Promise.all([loadPieces(), load('icons'), load('badges'), loadWalls(load)]); setTextures(raw); S.behind = await backdrops(load);
  // `paint(k, picture, w, h)` draws one of the three pictures again, in another way.
  const remake = (r, w, h, paint) => three(q => { const c = canvas(w, h), k = c.getContext('2d'); k.imageSmoothingQuality = 'high'; paint(k, r[q], r.a.width, r.a.height, q); return c; });
  const size = (r, width) => Object.assign({}, r, { w: width, h: width * r.a.height / r.a.width });
  const spin = (r, a, z = 1) => { const s = Math.ceil(Math.max(r.a.width, r.a.height) * 1.04); const o = remake(r, s, s, (k, i, w, h) => { k.translate(s / 2, s / 2); k.rotate(a); k.scale(z, z); k.drawImage(i, -w / 2, -h / 2); }), k = o.n.getContext('2d'), d = k.getImageData(0, 0, s, s), co = Math.cos(a), si = Math.sin(a); for (let i = 0; i < d.data.length; i += 4) { const x = d.data[i] - 128, y = d.data[i + 1] - 128; d.data[i] = 128 + x * co - y * si; d.data[i + 1] = 128 + x * si + y * co; } k.putImageData(d, 0, 0); return o; };
  const tilt = (r, a) => remake(r, r.a.width, r.a.height, (k, i, w, h) => { k.translate(w / 2, h / 2); k.rotate(a); k.drawImage(i, -w / 2, -h / 2); }), squeeze = (r, z) => remake(r, r.a.width, r.a.height, (k, i, w, h) => k.drawImage(i, w * (1 - z) / 2, 0, w * z, h));
  // Tails and tentacles: each column moves up and down, more the further it is from the head (on the left).
  const wave = (r, n, amp, from = .3, turns = 1.1) => Array.from({ length: n }, (_, f) => remake(r, r.a.width, r.a.height + amp * 2, (k, i, w, h) => { for (let x = 0; x < w; x += 2) { const u = Math.max(0, (x / w - from) / (1 - from)); k.drawImage(i, x, 0, 2, h, x, amp + Math.round(Math.sin(f / n * 6.2832 - u * turns * 6.2832) * amp * u ** 1.3), 2, h); } }));
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i / n, i)), pack = (frames, width, facesLeft, big) => { let right = frames.map(f => size(f, width)); const left = facesLeft ? right : right.map(mirror); if (facesLeft) right = right.map(mirror); return { w: right[0].w, h: right[0].h, right, left, hit: big ? null : right.map(white), hitLeft: big ? null : left.map(white) }; };
  // Each ship is seven pictures, from its belly to its back, cut the first time it is seen. Turning round is a plain mirror, in one frame.
  S.ships = {}; for (const [id, f] of Object.entries(FLEET)) { let made = null; S.ships[id] = { get whole() { return made ||= pack(rolls[id](), WIDE); }, exhaust: f.fire, back: f.back, tone: f.tone, smoke: f.smoke }; }
  // The same drawings for others that fly: the wingmen and the ace. Seen from above.
  const other = (name, id, w) => { let made = null; Object.defineProperty(S, name, { get: () => made ||= pack([rolls[id]()[5]], w), configurable: true }); }; other('wing', 'vanguard', 60); other('ace', 'raven', 80);
  S.bits = {}; S.orbs = {}; for (const id of ['vanguard', 'bastion', 'phantom', 'solaris', 'weaver', 'prism']) { S.bits[id] = pack([raw['bit_' + id]], { solaris: 24, phantom: 22 }[id] || 19); S.orbs[id] = pack(id === 'vanguard' || id === 'solaris' ? range(8, u => spin(raw['orb_' + id], u * 6.2832)) : [raw['orb_' + id]], 22); }
  const dull = (r, z) => { const e = canvas(r.e.width, r.e.height), k = e.getContext('2d'); k.drawImage(r.a, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = '#000'; k.fillRect(0, 0, e.width, e.height); k.globalCompositeOperation = 'source-atop'; k.globalAlpha = z; k.drawImage(r.e, 0, 0); return { ...r, e }; }; for (const id of ['spinner', 'droneA', 'crystalling', 'shards', 'jelly', 'crystalgun', 'golem', 'crystalmine', 'pillarlaser', 'pillarcrystal', 'icicles', 'spikes', 'bluecube', 'crystals', 'gemrock', 'amethyst', 'chestdiamond']) raw[id] = dull(raw[id], .55);
  // What is alive moves its wings, its claws and its jaws (rig.js). Its frames are made the first time it is seen.
  const lively = (id, r, w, big, joints = JOINTS[id]) => { let made = null; Object.defineProperty(S, id, { get: () => { if (!made) { const { frames, z } = alive(r, joints); made = Object.assign(pack(frames, w * z, true, big), { alive: true }); } return made; }, configurable: true }); };
  // Enemies that need one picture: name in the game, drawing, width.
  for (const [id, art, w] of [['scout', 'scout', 28], ['wasp', 'wasp', 33], ['blade', 'blade', 44], ['ironclad', 'ironclad', 58], ['stalker', 'stalker', 54], ['barrier', 'barrier', 56], ['layer', 'layer', 27], ['bomber', 'bomber', 60], ['seeker', 'seeker', 13], ['disk', 'disk', 34], ['mechabug', 'mechabug', 31], ['sentry', 'sentry', 50], ['skimmer', 'skimmer', 54], ['strike', 'strike', 58], ['escort', 'escort', 24],
    ['finned', 'finned', 26], ['beetle', 'beetle', 38], ['parasite', 'parasite', 27], ['mosquito', 'mosquito', 34], ['carapace', 'carapace', 48], ['spinner2', 'spinner2', 37], ['reaper', 'reaper', 68], ['carrier', 'carrier', 45], ['plasma', 'plasma', 56], ['dart', 'jet', 36], ['fang', 'crystalgun', 54], ['hunter', 'shards', 27],
    ['flak', 'flak', 40], ['rail', 'rail', 56], ['laserturret', 'laserturret', 32], ['artillery', 'artillery', 48], ['pillarlaser', 'pillarlaser', 40], ['cannon', 'cannon', 38], ['bioturret', 'bioturret', 40], ['spores', 'spores', 40], ['barrel', 'barrel', 15], ['sac', 'sac', 18], ['turret', 'orb', 27],
    ['walker', 'walker', 112], ['dread', 'dread', 138], ['gunner', 'gunner', 134], ['brooder', 'brooder', 122], ['golem', 'golem', 118], ['frigate', 'frigate', 140], ['cruiser', 'cruiser', 142]]) JOINTS[id] || JOINTS[art] ? lively(id, raw[art], w, w > 100) : S[id] = pack([raw[art]], w, true, w > 100);
  // The enemies of each place. Their pictures are made when the ship reaches it (`S.wake`), because there are many.
  // `turns`: a disc that spins: centre and radius.
  const beast = f => {
    const r = raw['foe_' + f.art];
    if (f.turns) { const [u, v, z] = f.turns, R = Math.round(r.a.width * z), disc = remake(r, R * 2, R * 2, (k, i, w, h) => { k.beginPath(); k.arc(R, R, R, 0, 6.3); k.clip(); k.drawImage(i, R - w * u, R - h * v); }), side = Math.ceil(R * 2 * 1.04); return range(6, q => { const s = spin(disc, -q * 6.2832 / 6); return remake(r, r.a.width, r.a.height, (k, i, w, h, q) => { k.drawImage(i, 0, 0); k.save(); k.globalCompositeOperation = 'destination-out'; k.beginPath(); k.arc(w * u, h * v, R * .97, 0, 6.3); k.fill(); k.restore(); k.drawImage(s[q], w * u - side / 2, h * v - side / 2); }); }); }
    return [r];
  };
  for (const [id, f] of Object.entries({ ...BESTIARY, ...GLASS_FOES })) { if (JOINTS[id]) { lively(id, raw['foe_' + f.art], f.size[0]); continue; } let made = null; Object.defineProperty(S, id, { get: () => made ||= pack(beast(f), f.size[0], true), configurable: true }); }
  // `S.wake` is called on the way into a region: it makes the pictures of who lives there, in the colours of the place.
  S.wake = home => { S.wear(STYLES[STAGE[home.id]]); for (const id of [...Object.keys(home.mix || {}), home.rush, ...(home.room || []).map(q => q[3])]) if (id) S[id]; };
  const turning = (r, n = 8) => range(n, u => spin(r, u * 6.2832));
  for (const [id, art, w] of [['virus', 'virus', 34], ['spikeball', 'spikeball', 36], ['spore', 'spore2', 24], ['emp', 'emp', 28], ['spike', 'spike', 28], ['crystalmine', 'crystalmine', 32]]) S[id] = pack(turning(raw[art]), w, true); S.rock = pack(turning(raw.rockmid, 10), 21, true); S.boulder = pack(turning(raw.rockbig, 12), 46, true);
  S.brood = pack(wave(raw.crystalling, 6, 4, .4), 31, true); lively('swarmer', raw.swarmer, 30); lively('weaver', raw.weaver, 66); S.krill = pack(wave(raw.jelly, 8, 5, .3), 42, true); lively('xiphos', raw.fangmaw, 52); lively('behemoth', raw.behemoth, 128, true); lively('leviathan', raw.leviathan, 140, true);
  S.option = pack(range(8, u => spin(raw.droneA, u * 1.5708)), 17); S.crate = pack([raw.node], 25); S.chest = pack([raw.strongbox], 35); S.relic = pack([raw.chestdiamond], 30); S.log = pack([raw.card], 18); S.repair = pack([raw.R], 19); S.overdrive = pack([raw.S], 19); S.module = pack([raw.M], 19); S.pulse = pack([raw.pod], 23); S.shard = pack([dull(raw.x2, .35), raw.x1], 9); S.pearl = pack(range(8, u => spin(raw.rings, u * 1.5708)), 17); S.missile = pack([raw.missile], 17); S.turretgun = pack([raw.turretgun], 21, true);
  S.beacon = pack([raw.pylon], 42); S.pass = pack([raw.chip], 25); S.console = pack([raw.tube], 54); S.relay = pack([raw.antenna], 78); S.generator = pack(animate(raw.reactor, 'reactor').frames, 56); S.cargo = pack([raw.freighter], 74); S.hauler = pack([raw.freighter], 110); S.shuttle = pack([raw.medic], 86); S.capsule = pack([raw.lifepod], 21); S.courier = pack([raw.racer], 52); S.mast = pack([raw.emitter], 60); S.probe = pack(turning(raw.drinker, 12), 46); S.bomb = pack(turning(raw.charge, 12), 31); S.wreck = pack([raw.derelict], 108);
  // What is not known yet: only the outline of a ship, with a line of light around it. Each one is made the first time it is asked for.
  const shades = {}; S.shade = id => shades[id] ||= shade((id ? S.ships[id].whole : S.wreck).right);
  function shade(list) { const f = list[Math.min(5, list.length - 1)], p = 5, w = f.a.width, h = f.a.height, W = w + p * 2, H = h + p * 2, flat = c => { const o = canvas(w, h), k = o.getContext('2d'); k.drawImage(f.a, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = c; k.fillRect(0, 0, w, h); return o; }, on = paint => { const o = canvas(W, H); paint(o.getContext('2d')); return o; }, dark = flat('#05080f'), rim = flat('#9fe8ff'), out = { w: f.w * W / w, h: f.h * H / h, a: on(k => k.drawImage(dark, p, p)), n: on(k => k.drawImage(f.n, p, p)), e: on(k => { for (let i = 0; i < 16; i++) k.drawImage(rim, p + Math.cos(i * .3927) * 3, p + Math.sin(i * .3927) * 3); k.drawImage(flat('#000000'), p, p); }) }; return { w: out.w, h: out.h, right: [out], left: [out] }; }
  S.core = pack(range(8, u => spin(raw.glowcell, u * 6.2832)), 17); S.keeper = pack([raw.reaper], 158, true, true);
  S.giants = createGiants(raw);
  // Loose pieces of the author's, as they are, for what moves in the side-scrolling stages.
  S.piece = id => raw[id]; S.stage = art => stages(art);
  S.jewel = pack([raw.chestdiamond], 32); S.scale = pack([raw.x1], 26);
  // Scenery. The large pieces float far behind: they are darker, so that nobody takes them for a wall.
  const dim = (r, z) => three(q => { const c = canvas(r.a.width, r.a.height), k = c.getContext('2d'); if (q !== 'n') k.filter = `brightness(${q === 'e' ? Math.min(1, z * 1.35) : z})`; k.drawImage(r[q], 0, 0); return c; }); raw.heart = raw.ribheart; for (const id of ['dishrock', 'drillrock', 'gemmine', 'ruinisle']) raw[id] = dim(raw[id], .5);
  // Each piece is animated the first time it is seen: a run goes through a few regions, and there are many pieces.
  const moving = (id, w, over) => { const { frames, fps } = animate(over ? remake(raw[id], raw[id].a.width, raw[id].a.height, (k, i, W, H, q) => { k.translate(0, H); k.scale(1, -1); k.drawImage(i, 0, 0); }) : raw[id], id); return { frames: frames.map(f => size(f, w)), fps }; }, rests = [], later = (id, make) => { let made = null; rests.push(keep => { if (!keep.has(id)) made = null; }); Object.defineProperty(S.decor, id, { enumerable: true, get: () => made ||= make(), configurable: true }); }; S.decor = {}; S.rest = keep => rests.forEach(f => f(keep)); /* the ones of the region that is left */ for (const [id, w] of Object.entries({ coil: 48, tube: 48, boiler: 54, torch: 62, cube: 25, crateface: 20, crystals: 50, ruins: 62, amethyst: 22, rubble: 25, obelisk: 56, teeth: 62, tentacles: 44, geyser: 42, geyser2: 38, roe: 36, tumour: 34, column: 38, column2: 38, catwalk: 93, roots: 80, glands: 52, strands: 150, debris: 22, rockmid: 20, rockbig: 42, cellgold: 22, cellviolet: 21, bone1: 18, bone2: 20, bone3: 16, glowcell: 24, isle: 54, isle2: 70, gemrock: 35, heart: 124, pillarcrystal: 40, icicles: 38, spikes: 38, bluetorch: 62, bluecube: 25, islebig: 72, islemid: 50, pedestal: 29, pedestal2: 38, gemfloat: 30, glasspillar: 25, glasspillar2: 27, arch: 45, gemfloor: 45, gemceil: 46, spiral: 64, crane2: 76, vessel: 68, dishrock: 108, drillrock: 118, gemmine: 106, ruinisle: 116, clutch: 74, drip: 78, monolith: 80, gemarch: 96 })) later(id, () => id === 'tentacles' ? { frames: range(8, u => size(remake(raw[id], raw[id].a.width, raw[id].a.height, (k, i, W, H) => { for (let y = 0; y < H; y += 2) k.drawImage(i, 0, y, W, 2, Math.round(Math.sin(u * 6.2832 + y * .05) * (1 - y / H) * 5), y, W, 2); }), w)) } : moving(id, w));
  for (const id of PROPS) { const w = raw[id].a.width / 2.2 * .96; later(id, () => moving(id, w)); later(id + 's', () => moving(id, w * .56)); later(id + 'h', () => moving(id, w * .8, true)); }
  // The freighter is built with the same metal as the stations: # hull, o window, P cargo panel, - inner wall.
  const HULL = ['.......####.............', '....###oooo###PPPPPPPP##', '#######-oo-###--------##', '..#####oooooo#PPPPPPPP##', '.....#######........###.'], cell = (x, y) => HULL[y]?.[x] || '.', freighter = paint({ code: (x, y) => ({ '#': 1, P: 3 })[cell(x, y)] || 0, back: (x, y) => ({ o: 2, '-': 1 })[cell(x, y)] || 0, mat: () => 0 }, 0, 0, 24, 5); S.prosperity = { w: freighter.w, h: freighter.h, right: [freighter], left: [freighter], hit: [freighter], hitLeft: [freighter] };
  S.poster = Object.fromEntries(Object.keys(FLEET).map(id => [id, frame(`small-${id}.webp`)])); S.poster.hydros = frame('boss-hydros.webp'); S.poster.reliquary = frame('boss-reliquary.webp'); S.portrait = id => `ship-${id}.webp`; // the small picture, and the large one
  // What a region gives its colours to: the drawing is asked for as always, and it comes already dyed (data/style.js).
  let worn = null, made = new Map(), dye = null; S.wear = style => { if (style === worn && !style.fresh) return; style.fresh = false; worn = style; made = new Map(); dye = style.dye ? dyer(style) : null; };
  const dress = (at, id, key, turn) => { const was = Object.getOwnPropertyDescriptor(at, id), plain = was.get || (() => was.value); Object.defineProperty(at, id, { enumerable: true, configurable: true, get() { const p = plain(); if (!dye || !worn[key].includes(id)) return p; const k = key + id; if (!made.has(k)) made.set(k, turn(p)); return made.get(k); } }); };
  for (const id of new Set(STYLES.flatMap(s => s.foes))) dress(S, id, 'foes', p => dye.pack(p)); for (const id of new Set(STYLES.flatMap(s => s.props))) dress(S.decor, id, 'props', p => ({ ...p, frames: dye.frames(p.frames) }));
  S.icons = equipment(sheet);
  // The credit that is picked up is the same drawing as its icon, and so is the gate token of the story.
  const coin = (id, size) => { const a = S.icons.canvas(id, 64), n = canvas(64, 64), e = canvas(64, 64), under = (c, col) => { const k = c.getContext('2d'); k.drawImage(a, 0, 0); k.globalCompositeOperation = 'source-in'; k.fillStyle = col; k.fillRect(0, 0, 64, 64); k.globalCompositeOperation = 'source-atop'; return k; }; under(n, '#8080ff'); const k = under(e, '#000'); k.globalAlpha = .55; k.drawImage(a, 0, 0); return pack([{ a, n, e }], size); }; S.credit = coin('credit', 22); S.token = coin('token', 24);
  S.badges = createBadges(badges); S.bit = createBits(sheet); return S;
}
