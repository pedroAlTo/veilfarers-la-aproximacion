// The game as a window on its own art: `index.html#art`, for docs/direccion-arte. It shows one place without menus, and changes its
// style (data/style.js) when the page that holds it says so. Nothing is saved.
import { newGame, step, spawn } from '../rules/game.js';
import { STAGES, STAGE, STYLES, FOES } from '../data/index.js';
import { TILE, MAP_W, solidAt } from '../rules/world.js';
const NUMBERS = { dye: 1, wall: 2, sky: 2, paint: 2 }, COLOURS = ['body', 'light'], EMPTY = { cannon: 1 };
const SPOTS = []; for (let y = -270; y <= 270; y += 18) for (let x = -500; x <= 500; x += 20) SPOTS.push([x, y]); SPOTS.sort((a, b) => Math.hypot(a[0], a[1] * 1.4) - Math.hypot(b[0], b[1] * 1.4)); // from the ship outwards
export function createStudio(view) {
  const css = document.createElement('style'); css.textContent = 'body *{visibility:hidden!important}#stage{visibility:visible!important}'; document.head.append(css);
  let g = null, id = 'threshold', live = false, at = [0, 0], last = 0, acc = 0;
  // A spot with walls and open air in equal parts, so that everything is seen.
  function find() { const T = g.world.tiles; let best = null; for (let y = 34; y < 128; y += 2) for (let x = 50; x < 150; x += 2) { let n = 0, free = true; for (let j = -4; j <= 4 && free; j++) for (let q = -6; q <= 6; q++) if (T[(y + j) * MAP_W + x + q]) { free = false; break; } if (!free) continue; for (let j = -19; j <= 19; j += 2) for (let q = -36; q <= 36; q += 2) n += T[(y + j) * MAP_W + x + q] ? 0 : 1; const d = Math.abs(n - 440); if (!best || d < best[2]) best = [x, y, d]; } return [best[0] * TILE, best[1] * TILE]; }
  const stay = () => { Object.assign(g.player, { x: at[0], y: at[1], vx: 0, vy: 0, inv: 9 }); g.pending = []; g.offers = null; g.state = 'play'; };
  // One of each of who lives here, still, wherever there is room for it around the ship.
  function cast(s) {
    g.foes = []; g.bullets = []; const names = [...new Set([...(s.room || []).map(q => q[3]).filter(Boolean), ...Object.keys(s.mix || {}), ...(s.elites || [])])], taken = [[at[0], at[1], 50]];
    const w = f => f.size ? f.size[0] / 2 : FOES[f] && FOES[f].size ? FOES[f].size[0] / 2 : FOES[f].r * 2.2;
    for (const k of names.sort((a, b) => w(b) - w(a))) { const R = Math.max(16, w(k)); for (const [x, y] of SPOTS) { const px = at[0] + x, py = at[1] + y, open = [-1, -.5, 0, .5, 1].every(u => [-.5, 0, .5].every(v => !solidAt(g.world, px + u * R, py + v * R))); if (!open || taken.some(([a, b, r]) => Math.abs(a - px) < r + R + 6 && Math.abs(b - py) < (r + R) * .55 + 6)) continue; const f = spawn(g, k, px, py, { plain: true }); f.dir = x > 0 ? -1 : 1; taken.push([px, py, R]); break; } }
  }
  function open(name) { id = name; g = newGame({ seed: 4, route: [STAGE[id]] }); view.reset(); step(g, {}); at = find(); stay(); g.weapons = live ? EMPTY : {}; if (live) for (let i = 0; i < 240; i++) { stay(); step(g, {}); } else cast(STAGES[STAGE[id]]); g.events = []; }
  function wear(name, style) { const s = STYLES[STAGE[name]]; if (!s || !style) return; for (const k in NUMBERS) if (Number.isFinite(style[k])) s[k] = Math.max(0, Math.min(NUMBERS[k], style[k])); for (const k of COLOURS) if (/^#[0-9a-f]{6}$/i.test(style[k])) s[k] = style[k]; s.fresh = true; if (name === id && g) { view.reset(); view.S.wear(s); } }
  addEventListener('message', e => { const m = e.data; if (!m || m.kind !== 'vf-art') return; if (m.style) wear(m.region, m.style); if (m.live !== undefined && !!m.live !== live) { live = !!m.live; open(m.region || id); } else if (STAGE[m.region] !== undefined && m.region !== id) open(m.region); });
  function frame(now) { requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (live) { acc += dt; let n = 0; while (acc > 1 / 60 && n++ < 3) { stay(); step(g, {}); acc -= 1 / 60; } } view.draw(g, dt); g.events = []; }
  view.setZoom(2); open(id); requestAnimationFrame(frame); parent.postMessage({ kind: 'vf-art-ready' }, '*'); return { open, wear, get g() { return g; } };
}
