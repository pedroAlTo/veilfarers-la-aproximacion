// The special power of each ship. It is charged with Hope, by destroying enemies.
import { SHIPS, FOES } from './catalog.js';
import { emit, strike, near, seen, blast } from './game.js';
const all = (g, f) => { for (const o of [...g.foes]) if (!o.gone) f(o); }, boost = g => 1 + g.level * .085;
export function usePower(g) {
  if (g.hope < 100 || g.state !== 'play') return false; const p = g.player, { life } = SHIPS[g.ship].power; g.hope = 0; g.special = life ? { id: g.ship, t: 0, life, beat: 0, x: p.x + p.dir * 150, y: p.y } : null; emit(g, 'nova', { x: p.x, y: p.y, ship: g.ship });
  p.inv = Math.max(p.inv, life ? 1 : 2); if (g.ship === 'vanguard') { g.bullets.length = 0; all(g, f => { if (seen(g, f, 0)) strike(g, f, FOES[f.kind].boss ? 260 + g.level * 14 : 130 + g.level * 14, 'nova'); }); } if (g.ship === 'phantom') g.decoy = { x: p.x, y: p.y, vx: 0, vy: 0 }; if (g.ship === 'weaver') g.special.x = p.x + p.dir * 150; return true;
}
const RUN = {
  skarrh(g, s, beat) { const p = g.player; if (beat(.09)) for (let i = 0; i < 8; i++) { const a = s.t * 2.6 + i * .7854; g.shots.push({ id: 'cannon', kind: 'pulse', x: p.x + Math.cos(a) * 18, y: p.y + Math.sin(a) * 12, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, r: 4, dmg: 17 * boost(g), pierce: 1, gold: true }); } },
  bastion(g, s, beat) { const p = g.player; p.inv = Math.max(p.inv, .15); for (const b of g.bullets) if (!b.gone && (b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 3600) { b.gone = true; const v = Math.hypot(b.vx, b.vy) || 1; g.shots.push({ id: 'cannon', kind: 'pulse', x: b.x, y: b.y, vx: -b.vx / v * 380, vy: -b.vy / v * 380, r: 4, dmg: 30 * boost(g), pierce: 1, gold: true }); emit(g, 'block', { x: b.x, y: b.y }); } if (beat(.2)) all(g, f => { if (near(f, p.x, p.y, 52)) strike(g, f, 42 * boost(g), 'nova'); }); },
  phantom(g) { g.player.inv = Math.max(g.player.inv, .15); },
  solaris(g, s, beat) { const p = g.player; for (const b of g.bullets) if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < 11000) b.gone = true; if (beat(.15)) all(g, f => { if (near(f, p.x, p.y, 128)) strike(g, f, 13 * boost(g), 'nova', true); }); },
  weaver(g, s, beat, dt) { for (const b of g.bullets) { const dx = s.x - b.x, dy = s.y - b.y, d = Math.hypot(dx, dy) || 1; if (d < 34) b.gone = true; else if (d < 300) { b.vx += dx / d * 900 * dt; b.vy += dy / d * 900 * dt; } } all(g, f => { const i = FOES[f.kind], dx = s.x - f.x, dy = s.y - f.y, d = Math.hypot(dx, dy) || 1; if (d < 330 && !i.fixed && !i.boss && f.kind !== 'keeper') { const v = Math.min(d, (i.elite ? 60 : 210) * dt); f.x += dx / d * v; f.y += dy / d * v; f.slow = .3; } }); if (beat(.2)) all(g, f => { if (near(f, s.x, s.y, 70)) strike(g, f, 11 * boost(g), 'nova', true); }); if (s.t >= s.life) { blast(g, s.x, s.y, 170, 150 * boost(g), 'nova'); emit(g, 'collapse', { x: s.x, y: s.y }); } },
};
export function stepPower(g, dt) { const s = g.special; if (!s) return; s.t += dt; RUN[s.id]?.(g, s, gap => { if (s.t < s.beat) return false; s.beat = s.t + gap; return true; }, dt); if (s.t >= s.life) { g.special = null; g.decoy = null; emit(g, 'spent'); } }
export const frozen = g => g.special?.id === 'prism';
