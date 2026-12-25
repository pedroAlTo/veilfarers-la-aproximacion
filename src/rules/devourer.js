// The Devourer: at fifteen minutes, and ten more for each region left behind, it comes for the ship and does not stop. Walls do not hold it and it goes through the
// portals. Its hide turns almost everything away; it has to be cracked, and killed while it is open. Numbers in data/routes.js.
import { DEVOURER, STAGE, FOES, CORES } from '../data/index.js';
import { MAP_H, TILE, REGION_W, MID, within } from './world.js';
import { spawn, emit, aim, turnTo, clamp, bullet, drop, stats } from './game.js';
import { tearPortal } from './routes.js';
// It wakes a minute before, arrives, and follows the ship to the next leg a few seconds later.
export function stepHunt(g, dt) {
  if (g.beast || g.slain) return; const left = g.doom - g.time;
  if (!g.woken && left < DEVOURER.warn && g.time > 1) { g.woken = true; emit(g, 'wake', { left: Math.ceil(left) }); } if (left > 0) return;
  g.scent ||= { wait: 0 }; if ((g.scent.wait -= dt) > 0) return; const s = g.scent, p = g.player, first = s.hp == null, x = p.x - p.dir * (g.view.w + 170), f = spawn(g, 'devourer', x, clamp(p.y, 90, MAP_H * TILE - 90), { plain: true, crack: s.crack || 0, open: 0, inhale: 0, wait: 2.4, a: p.dir > 0 ? 0 : Math.PI, dir: p.dir });
  if (!first) { f.hp = s.hp; f.t = s.t; } g.beast = f; g.scent = null; g.event = null; for (const o of g.foes) if (o.kind === 'keeper') o.gone = true; emit(g, first ? 'beast' : 'beastback', { x: f.x, y: f.y });
}
// Every region left behind puts it further away, until it has arrived.
export function shake(g) { if (g.beast || g.slain || g.scent) return; const more = DEVOURER.extra + DEVOURER.perk * (g.perks.trail || 0), lost = g.woken; g.doom += more; g.woken = false; emit(g, 'trail', { more, lost }); }
// How much of a blow gets through, and what it does to the hide.
export function crack(g, f, crit, id) {
  if (f.open > 0) return 1; const k = g.scale ? DEVOURER.scale : 1; f.crack += k * (id === 'dark' ? DEVOURER.dark : id === 'reflect' ? DEVOURER.bite : crit ? DEVOURER.crit : 0);
  if (f.crack >= 1) { f.crack = 0; f.open = DEVOURER.open; f.dash = f.mark = f.inhale = 0; emit(g, 'beastopen', { x: f.x, y: f.y }); return 1; } return DEVOURER.closed;
}
export function slay(g, f) {
  g.beast = null; g.slain = true; g.bullets.length = g.lashes.length = g.zones.length = 0; g.player.hull = stats(g).hull; for (let i = 0; i < 8; i++) drop(g, f.x + Math.cos(i * .785) * 60, f.y + Math.sin(i * .785) * 36, 'core', CORES.devourer / 8);
  const p = g.player, inside = within(g.here, f.x, f.y, 90), x = inside ? f.x : p.x, y = inside ? f.y : p.y; drop(g, p.x + p.dir * 40, p.y, 'jewel'); tearPortal(g, STAGE.maw, x, y); emit(g, 'slain', { x: f.x, y: f.y });
}
export const THINK = {
  devourer(g, f, dt, v) {
    const p = g.mark || g.player, d = Math.hypot(p.x - f.x, p.y - f.y), rage = f.hp < f.maxHp * .5, deep = 1 + Math.min(.7, f.t / 260), go = (a, k) => { f.x += Math.cos(a) * k * dt; f.y += Math.sin(a) * k * dt; }; f.wait -= dt; f.phase = rage ? 2 : 1;
    if (f.open > 0) { f.open -= dt; f.core = true; go(aim(g, f), v * .3); if (Math.abs(p.x - f.x) > 40) f.dir = Math.sign(p.x - f.x); if (f.open <= 0) { f.core = false; f.wait = .8; emit(g, 'beastshut', { x: f.x, y: f.y }); } if (f.wait < 0) { f.wait = 1.5; for (let i = 0; i < 9; i++) bullet(g, f.x, f.y, aim(g, f) + (i - 4) * .3, 96, 4, 'veil'); } return; }
    f.crack = Math.max(0, f.crack - DEVOURER.mend * dt); f.hp = Math.min(f.maxHp, f.hp + f.maxHp * DEVOURER.heal * dt);
    if (f.dash > 0) { f.dash -= dt; go(f.a, 380 * deep); return; } if (f.mark > 0) { f.mark -= dt; if (f.mark <= 0) { f.dash = .95; emit(g, 'lash'); } return; }
    if (f.inhale > 0) { f.inhale -= dt; f.dir = Math.sign(p.x - f.x) || 1; go(aim(g, f), v * .5); if ((f.puff = (f.puff || 0) - dt) < 0) { f.puff = .3; f.turn = (f.turn || 0) + .5; for (let i = 0; i < 4; i++) bullet(g, f.x, f.y, f.turn + i * 1.5708, 84, 4, 'veil'); } return; }
    // It turns slowly: whoever flies round it gets behind its jaws.
    f.a = turnTo(f.a ?? aim(g, f), aim(g, f), (d > 420 ? 3 : 1.25) * dt); go(f.a, v * deep * (d > 640 ? 2.6 : d > 330 ? 1.5 : 1)); if (Math.abs(Math.cos(f.a)) > .15) f.dir = Math.sign(Math.cos(f.a)); if (f.wait > 0 || d > 620) return;
    const n = f.beat = (f.beat || 0) + 1, act = n % 5, mouth = f.x + f.dir * 190;
    if (act === 1 || act === 3 && rage) { f.mark = rage ? .65 : .85; f.a = aim(g, f); f.dir = Math.sign(Math.cos(f.a)) || 1; f.wait = rage ? 1.1 : 1.8; emit(g, 'warn'); }
    else if (act === 2) { f.dir = Math.sign(p.x - f.x) || 1; for (const q of rage ? [-70, 0, 70] : [0]) g.lashes.push({ y: p.y + q, h: rage ? 16 : 24, t: 0, warn: 1.1, life: 1.9, x: f.x + f.dir * 190, dir: f.dir, look: 'green', dmg: 1.3 }); emit(g, 'warn'); f.wait = 2.6; }
    else if (act === 3) { for (let i = 0; i < 6; i++) spawn(g, i % 2 ? 'spore' : 'parasite', mouth, f.y + (i - 2.5) * 16, { a: aim(g, f) + (i - 2.5) * .4, dir: f.dir, wave: 30, plain: true }); f.wait = 1.7; }
    else if (act === 4) { f.inhale = 3; emit(g, 'gravity'); f.wait = 1; }
    else { const m = 30, hole = Math.floor(g.rng() * m); for (const w of rage ? [0, 1] : [0]) for (let i = 0; i < m; i++) if ((i - hole + w * 9 + m) % m > 4) bullet(g, f.x, f.y, i / m * 6.2832, 104 - w * 26, 4, 'veil'); f.wait = 1.5; }
  },
};
