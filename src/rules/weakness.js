// What has to be done to hurt each boss. Every one asks for something different, and none of them is only a long bar of life:
//   Rift Titan: at each phase, pylons shut it in a shield. Goliath: its front is armour; the way to its reactor is its hangar.
//   Scrap Colossus: it covers itself with plates, and mends with the scrap that reaches it. Kraken: cut its tentacles.
//   Abyssal Titan: its ribs open and close, and its core is only reached from inside its chest. Quartz: its reflections have to be broken. Sentinel: it goes back in time unless the hourglass falls.
//   Celestial Engine: its spheres feed it. Heart: the arteries mend it.
// The life of a phase never runs over into the next one, so however hard the ship hits, each phase is played. Shares and seconds are in data/enemies.js.
import { actSoak, actTell } from './acts.js';
import { FOES, WEAK, FIGHT } from '../data/index.js';
import { arena } from './world.js';
import { isRig, rigAim } from './rigs.js';
import { mouthOf } from './hold.js';
import { spawn, emit, aim, bullet, clamp, caught } from './game.js';
export const isPart = f => !!FOES[f.kind].part;
export const partsOf = (g, f) => g.foes.filter(o => o.of === f.id && !o.gone);
const TOP = [1, .66, .33], BOTTOM = [.66, .33, 0], step = f => (f.phase || 1) - 1;
export const floorOf = f => f.maxHp * BOTTOM[step(f)];
const heal = (f, n) => { f.hp = Math.min(f.maxHp * TOP[step(f)], f.hp + f.maxHp * n); };
const put = (g, f, kind, extra) => { const o = spawn(g, kind, f.x, f.y, { plain: true, of: f.id, region: f.region, ...extra }); o.hp = o.maxHp = f.maxHp * WEAK.share[kind]; return o; };
const wheel = (g, f, kind, n, r) => { for (let i = 0; i < n; i++) put(g, f, kind, { turn: i / n * 6.2832, orbit: r }); };
const spots = [[.16, .18], [.84, .82], [.84, .18], [.16, .82], [.5, .1]];
const place = (g, f, kind, n) => { const a = arena(f.region); for (let i = 0; i < n; i++) { const [u, v] = spots[i]; put(g, f, kind, { x: a.x0 + 40 + (a.x1 - a.x0 - 80) * u, y: a.y0 + 40 + (a.y1 - a.y0 - 80) * v }); } };
// What a boss calls when a phase starts. The first one is only to know its shots, except for those whose rule is always there.
const CALL = {
  kryx: (g, f, n) => n > 1 && place(g, f, 'pylon', n), colossus: (g, f, n) => n > 1 && wheel(g, f, 'plate', 3 + n, 215),
  kraken(g, f, n) { if (n < 2) return; const m = g.mark || g.player, a = arena(f.region); for (let i = 0; i < n + 1; i++) { const q = i / (n + 1) * 6.2832 + .8; put(g, f, 'tentacle', { x: clamp(m.x + Math.cos(q) * 230, a.x0 + 30, a.x1 - 30), y: clamp(m.y + Math.sin(q) * 150, a.y0 + 40, a.y1 - 40), wait: 1.4 + i * .5 }); } },
  titan(g, f) { f.shell = WEAK.shut; }, quartz(g, f, n) { if (n > 1) { wheel(g, f, 'mirror', n, 0); emit(g, 'jump', { x: f.x, y: f.y }); } }, sentinel(g, f, n) { f.plant = n > 1 ? .5 : 7; },
  engine: (g, f, n) => n < 2 && wheel(g, f, 'sphere', 2 + n, 235), heart: (g, f, n) => place(g, f, 'artery', 1 + n),
};
const again = { engine: true, heart: true };
// The Rift Titan. Its ribs open when it has been shut for a while, or when its breath has worn it out, and it stays still. The core is inside its chest: only there can it be really hurt, and there its ribs shut like a trap.
export const inChest = (f, p) => { const [x, y, w, h] = WEAK.chest; return Math.abs(p.x - f.x - f.dir * x) < w && Math.abs(p.y - f.y - y) < h; };
function ribs(g, f, dt) {
  const wide = f.gape > 0; if (!wide) { f.shell = f.form === 2 ? f.weary > 0 && !f.act ? 0 : 1 : f.shell - dt; if (f.shell <= 0 && !f.act && !(f.enter > 0) && !f.sleeps) { f.gape = WEAK.gape; f.mx = f.my = 0; emit(g, 'ribs', { x: f.x, y: f.y }); } }
  else {
    const was = f.gape; f.gape -= dt; if (was > WEAK.snap && f.gape <= WEAK.snap) emit(g, 'warn'); f.weary = 0;
    if (f.gape <= 0) { f.gape = 0; f.shell = WEAK.shut; f.rest = Math.max(f.rest || 0, 1.4); f.shells = (f.shells || 0) + 1; emit(g, 'snap', { x: f.x, y: f.y }); if (inChest(f, g.player) && caught(g, f.kind)) { const p = g.player; p.kx = f.dir * 640; p.ky = 0; p.x = f.x + f.dir * 150; } }
  }
  const to = f.gape > WEAK.snap ? 1 : f.gape > 0 ? .72 + .1 * Math.sin(f.t * 60) : 0; f.ribs = (f.ribs || 0) + (to - (f.ribs || 0)) * Math.min(1, dt * (to ? 7 : 26)); f.trial = f.form !== 2 && !(f.gape > 0); f.core = f.gape > 0;
}
// After each step of a boss.
export function tend(g, f, dt) {
  const now = f.phase || 1; if (!CALL[f.kind]) return; if (f.tried !== now) { f.tried = now; f.open = 0; for (const o of partsOf(g, f)) o.gone = true; CALL[f.kind](g, f, now); f.trial = g.foes.some(o => o.of === f.id && !o.gone); if (f.trial) emit(g, 'trial', { kind: f.kind }); }
  const left = partsOf(g, f).length; f.stun = Math.max(0, (f.stun || 0) - dt); if (f.stun > 0) f.wait = Math.max(f.wait, .3);
  if (f.trial && !left && f.kind !== 'sentinel' && f.kind !== 'titan') { f.trial = false; f.open = WEAK.open; f.stun = WEAK.stun; emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y }); }
  if (f.kind === 'titan' && !(f.morph > 0)) { ribs(g, f, dt); return; }
  if (f.form === 2 || f.morph > 0) { f.gape = 0; f.trial = false; f.core = f.kind === 'goliath' ? false : f.weary > 0; return; }
  if (again[f.kind]) { f.core = !f.trial; if (!f.trial && (f.open -= dt) <= 0) { CALL[f.kind](g, f, now); f.trial = true; } if (f.kind === 'heart' && left) heal(f, WEAK.mend * left * dt); }
  if (f.kind === 'colossus' && now > 1 && !f.trial && (f.plant = (f.plant ?? 3) - dt) <= 0) { f.plant = WEAK.scrap; const a = arena(f.region); for (const q of [-1, 1]) put(g, f, 'scrap', { x: q < 0 ? a.x0 + 30 : a.x1 - 30, y: clamp(f.y + q * 230, a.y0 + 30, a.y1 - 30) }); }
  if (f.kind === 'sentinel') {
    const glass = partsOf(g, f)[0]; if (f.trial && !glass) { f.trial = false; f.stun = f.dazed = WEAK.daze; f.plant = WEAK.glass; emit(g, 'exposed', { kind: f.kind, x: f.x, y: f.y }); } f.dazed = Math.max(0, (f.dazed || 0) - dt);
    if (glass) { glass.left -= dt; if (glass.left <= 0) { glass.gone = true; f.trial = false; f.plant = WEAK.glass; f.hp = Math.max(f.hp, Math.min(f.maxHp * TOP[step(f)], f.memo + f.maxHp * WEAK.rewind)); emit(g, 'rewind', { x: f.x, y: f.y }); } }
    else if ((f.plant -= dt) <= 0) { const m = g.mark || g.player, a = arena(f.region), side = m.x > (a.x0 + a.x1) / 2 ? -1 : 1; put(g, f, 'hourglass', { x: clamp(m.x + side * 260, a.x0 + 50, a.x1 - 50), y: clamp(m.y + (g.rng() < .5 ? -1 : 1) * 150, a.y0 + 60, a.y1 - 60), left: WEAK.fall }); f.memo = f.hp; f.trial = true; emit(g, 'trial', { kind: f.kind }); }
  }
}
// How much of a blow reaches it. Nothing: the shot bounces off.
export function soak(g, f) {
  if (isRig(f)) return 0;
  const now = actSoak(f); if (now != null && !(f.kind === 'titan' && now > 0)) return now; if (f.kind === 'titan') return f.gape > 0 && inChest(f, g.player) ? WEAK.inside : f.form === 2 || f.gape > 0 ? WEAK.outside : 0;
  if (f.form === 2) return f.kind === 'goliath' ? WEAK.bare : FIGHT.armoured;
  if (f.kind === 'goliath') return f.stun > 0 ? 1.4 : (g.player.x - f.x) * f.dir > 0 ? WEAK.front : WEAK.rear;
  if (f.kind === 'sentinel') return f.dazed > 0 ? WEAK.back : f.trial ? WEAK.front : 1; return f.trial ? 0 : 1;
}
// Where to hit, for the pilot of the tests, and what the bar of the boss says.
export function weakOf(g, f) { if (isRig(f)) return rigAim(g, f); if (f.kind === 'goliath' && f.bay > 0) return { ...mouthOf(f), into: true }; if (f.gape > WEAK.snap) return { x: f.x + f.dir * (WEAK.chest[0] + 26), y: f.y + WEAK.chest[1], into: true }; if (f.kind === 'goliath' && f.form !== 2) return { x: f.x - f.dir * 285, y: f.y, behind: true }; const p = g.player, list = partsOf(g, f); return list.length ? list.reduce((a, b) => Math.hypot(b.x - p.x, b.y - p.y) < Math.hypot(a.x - p.x, a.y - p.y) ? b : a) : f; }
const SAY = { kryx: 'Shielded: destroy the pylons', colossus: 'Covered: break its plates', kraken: 'Cut the tentacles', titan: 'Ribs shut: wait for them to open', quartz: 'Break its reflections', engine: 'Destroy the spheres that feed it', heart: 'Cut the arteries: they mend it' };
export function tell(g, f) {
  if (isRig(f)) return f.say || '';
  if (f.gape > 0) return f.gape < WEAK.snap ? 'Its ribs are shutting: get out' : inChest(f, g.player) ? 'You are at its core: fire' : 'Ribs open: get into its chest. From outside it barely feels it'; const now = actTell(g, f); if (now) return now; if (f.form === 2) return { goliath: f.guard ? 'Shield up in front: get around it' : 'Wait for its hangar, and go in', titan: 'Survive its breath: its ribs open when it is out of air', engine: 'It burns hot: wait for it to cool' }[f.kind];
  if (f.kind === 'goliath') return f.stun > 0 || soak(g, f) > 1 ? 'Reactor in sight' : 'Armoured front. Its hangar is the way in'; if (f.kind === 'sentinel') { const o = partsOf(g, f)[0]; return o ? `It goes back in time in ${Math.ceil(o.left)} s: break its anchor` : f.dazed > 0 ? 'Out of time: hit it' : ''; }
  if (f.kind === 'colossus' && !f.trial && partsOf(g, f).length) return 'Stop the scrap: it mends with it'; return f.trial ? SAY[f.kind] || '' : f.core || f.open > 0 && f.stun > 0 ? 'Exposed' : '';
}
const owner = (g, f) => g.foes.find(o => o.id === f.of && !o.gone), circle = (f, o, dt, v) => { f.turn += v * dt; f.x = o.x + Math.cos(f.turn) * f.orbit; f.y = o.y + Math.sin(f.turn) * f.orbit * .72; };
const part = think => (g, f, dt, v) => { const o = owner(g, f); if (!o) { f.gone = true; return; } think(g, f, dt, v, o); };
export const PARTS = {
  node: part(() => {}),
  pylon: part((g, f) => { if (f.wait < 0) return; f.wait -= 1 / 60; if (f.wait <= 0) { f.wait = 3; for (const q of [0]) bullet(g, f.x, f.y - 14, aim(g, f) + q, 100, 4, 'veil'); } }),
  plate: part((g, f, dt, v, o) => circle(f, o, dt, 1.1)),
  sphere: part((g, f, dt, v, o) => { circle(f, o, dt, o.phase > 2 ? -.9 : .7); if ((f.wait -= dt) <= 0) { f.wait = 2.8; bullet(g, f.x, f.y, aim(g, f), 104, 4); } }),
  scrap: part((g, f, dt, v, o) => { const a = Math.atan2(o.y - f.y, o.x - f.x); f.x += Math.cos(a) * v * dt; f.y += Math.sin(a) * v * dt; if (Math.hypot(o.x - f.x, o.y - f.y) < 70) { f.gone = true; heal(o, WEAK.gain); emit(g, 'mended', { x: o.x, y: o.y }); } }),
  tentacle: part((g, f, dt) => { const m = g.mark || g.player; f.dir = Math.sign(m.x - f.x) || 1; f.wait -= dt; if (f.dash > 0) { f.dash -= dt; f.x += Math.cos(f.a) * 250 * dt; f.y += Math.sin(f.a) * 250 * dt; } else if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) f.dash = .42; } else if (f.wait <= 0) { f.wait = 3.2; f.mark = .6; f.a = aim(g, f); } }),
  // The reflections stand round the ship with the real one, and turn slowly.
  mirror: part((g, f, dt, v, o) => { const m = g.mark || g.player, a = arena(o.region), k = Math.min(1, dt * 2.6); f.turn += .32 * dt; f.x += (clamp(m.x + Math.cos(f.turn) * 330, a.x0 + 130, a.x1 - 130) - f.x) * k; f.y += (clamp(m.y + Math.sin(f.turn) * 205, a.y0 + 80, a.y1 - 80) - f.y) * k; f.dir = Math.sign(m.x - f.x) || 1; if ((f.wait -= dt) <= 0) { f.wait = 2.4; for (let i = -1; i < 2; i++) bullet(g, f.x + f.dir * 110, f.y, aim(g, f) + i * .2, 104, 4, 'veil'); } }),
  hourglass: part(() => {}), artery: part((g, f, dt) => { if ((f.wait -= dt) <= 0) { f.wait = 3.4; for (let i = 0; i < 6; i++) bullet(g, f.x, f.y, f.t + i * 1.0472, 70, 4, 'veil'); } }),
};
