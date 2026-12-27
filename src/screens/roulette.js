// The draw of the upgrades: the frames spin through colours and things, stop one by one, and then open.
// Nobody knows the colour of a frame until it stops.
import { TIERS } from '../data/index.js';
const COLOURS = { blue: ['#2b7be0', '#6fc6ff', '#e4f6ff'], purple: ['#7a2ad8', '#c77dff', '#f6e8ff'], gold: ['#d07a10', '#ffcf4a', '#fffbe0'], diamond: ['#37b8d8', '#b8fbff', '#ffffff'] }, RAINBOW = ['#ff6f8f', '#ffcf4a', '#7dffb0', '#6fd8ff', '#c77dff'];
const TIME = { level: [.65, .95, 1.3], chest: [1.35, 1.95, 2.65], relic: [1.6, 2.4, 3.3], jewel: [1.6, 2.4, 3.3], reroll: [.45, .65, .9], chain: [.95, .95, .95] };
export function createRoulette(canvas, icons, sound) {
  const k = canvas.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let run = null, bits = [], time = 0, W = 0, H = 0, ratio = 1;
  const pick = l => l[Math.random() * l.length | 0], spark = (x, y, c, v = 300, n = 1) => { for (let i = 0; i < n && bits.length < 420; i++) { const a = Math.random() * 6.283, s = v * (.25 + Math.random()); bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - v * .15, t: 0, life: .5 + Math.random() * .8, c: pick(c), w: 1.5 + Math.random() * 2.5 }); } };
  const places = () => { for (const c of run.cards) { const b = c.el.querySelector('.frame').getBoundingClientRect(); Object.assign(c, { x: b.x, y: b.y, w: b.width, h: b.height }); } };
  function dress(c, tier, id) { if (c.look !== tier) { c.el.classList.remove(...TIERS.map(t => t.id)); c.el.classList.add(tier); c.look = tier; } if (id) icons.paint(c.icon, id); }
  function stop(c) {
    c.done = true; dress(c, c.tier); icons.paint(c.icon, c.real); c.el.classList.remove('turning'); c.el.classList.add('landed'); const n = TIERS.findIndex(t => t.id === c.tier); c.flash = 1; sound({ type: 'land', tier: n }); const list = c.tier === 'diamond' ? [...RAINBOW, '#ffffff'] : COLOURS[c.tier]; if (!calm) for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1], [.5, .5]]) spark(c.x + c.w * u, c.y + c.h * v, list, 220 + n * 110, 5 + n * 9);
  }
  function open() { run.open = true; sound({ type: 'spun' }); run.root.classList.remove('spinning'); run.root.classList.add('opened'); const best = Math.max(...run.cards.map(c => TIERS.findIndex(t => t.id === c.tier))); sound({ type: 'levelup', tier: best }); run.best = best; run.after = 0; if (!calm) for (const c of run.cards) spark(c.x + c.w / 2, c.y + c.h * .5, COLOURS[c.tier], 420, 14); run.done(); }
  return {
    get busy() { return !!run && !run.open; },
    // `root` holds the cards already drawn with their final look; they are hidden until they stop.
    start(root, kind, offers, done, rich = false) {
      const cards = [...root.querySelectorAll('.offer')].map((el, i) => { const icon = el.querySelector('.big img'); return { el, icon, real: icon.dataset.icon, tier: TIERS[offers[i].tier].id, look: TIERS[offers[i].tier].id, next: 0, flash: 0 }; }); const [first, , end] = TIME[rich ? 'relic' : kind] || TIME.level, n = cards.length, stops = cards.map((_, i) => first + (end * (rich ? 1.35 : 1) - first) * (n > 1 ? i / (n - 1) : 0)); if (offers.at(-1)?.tier > 1) stops[n - 1] += .55; // the last one takes longer when it is a good one
      run = { root, kind, rich, cards, stops: calm ? cards.map(() => .05) : stops, t: 0, done, open: false, after: 0, ids: icons.names, rare: rich || kind === 'relic' || kind === 'jewel', ring: 0 }; bits = []; root.classList.add('spinning'); for (const c of cards) { c.el.classList.add('turning'); dress(c, 'blue'); } canvas.hidden = false; if (rich) { sound({ type: 'rich' }); if (!calm) for (let i = 0; i < 9; i++) spark(innerWidth * i / 8, innerHeight * .5, RAINBOW, 700, 22); }
    },
    // Any key ends the draw at once.
    skip() { if (run && !run.open && run.t > .25) run.t = 99; }, stop() { if (run && !run.open) sound({ type: 'spun' }); run = null; bits = []; canvas.hidden = true; },
    frame(dt) {
      if (!run) return; time += dt; run.t += dt; if (canvas.width !== Math.round(innerWidth * (ratio = Math.min(2, devicePixelRatio || 1))) || canvas.height !== Math.round(innerHeight * ratio)) { canvas.width = Math.round(innerWidth * ratio); canvas.height = Math.round(innerHeight * ratio); } W = innerWidth; H = innerHeight; places();
      // The sound of the draw, again and again while there is something left to stop.
      if (!run.open && !calm && run.t >= run.ring && run.stops.at(-1) - run.t > .35) { sound({ type: 'spin', rare: run.rare }); run.ring = run.t + (run.rare ? 1.8 : 1.6); }
      run.cards.forEach((c, i) => { if (c.done) return; const end = run.stops[i], left = end - run.t; if (left <= 0) { stop(c); return; } if (run.t >= c.next) { const u = run.t / end; c.next = run.t + .055 + u ** 4 * .2; c.step = (c.step ?? i) + 1; dress(c, TIERS[[0, 1, 0, 2, 1, 3][c.step % 6]].id, pick(run.ids)); if (!i || run.cards[i - 1].done) sound({ type: 'tick', u }); } });
      if (!run.open && run.t > run.stops.at(-1) + .3) open(); if (run.open) run.after += dt; draw(dt);
    },
  };
  // Around a diamond offer: comets that run round the frame and stars that open and close.
  function halo(c) {
    const m = 13, w = c.w + m * 2, h = c.h + m * 2, L = 2 * (w + h), at = d => { d = (d % L + L) % L; return d < w ? [d, 0] : (d -= w) < h ? [w, d] : (d -= h) < w ? [w - d, h] : [0, h - (d - w)]; };
    for (let i = 0; i < 5; i++) for (let j = 0; j < 26; j++) { const [x, y] = at(i / 5 * L + time * 330 - j * 5), z = 1 - j / 26; k.globalAlpha = z * .9; k.fillStyle = j < 3 ? '#ffffff' : RAINBOW[i]; k.beginPath(); k.arc(c.x - m + x, c.y - m + y, 1 + z * 4.5, 0, 6.3); k.fill(); }
    for (let i = 0; i < 9; i++) { const v = Math.sin(((time * .7 + i / 9) % 1) * 3.14) ** 6, [x, y] = at(i * 977 + Math.floor(time * .7 + i / 9) * 431), r = 24 * v, X = c.x - m + x, Y = c.y - m + y; if (v < .05) continue; k.globalAlpha = v; k.fillStyle = '#ffffff'; k.beginPath(); for (let q = 0; q < 8; q++) { const a = q * .7854, z = q % 2 ? r * .13 : r; k.lineTo(X + Math.cos(a) * z, Y + Math.sin(a) * z); } k.fill(); } k.globalAlpha = 1;
  }
  function draw(dt) {
    k.setTransform(ratio, 0, 0, ratio, 0, 0); k.clearRect(0, 0, W, H); if (calm) return; k.globalCompositeOperation = 'lighter'; const big = run.rich || run.kind !== 'level' && run.kind !== 'reroll' && run.kind !== 'chain', fade = run.open ? Math.max(.28, 1 - run.after * .7) : Math.min(1, run.t * 4), first = run.cards[0], last = run.cards.at(-1), cx = (first.x + last.x + last.w) / 2, cy = (first.y + last.y + last.h) / 2, top = run.rich ? 'diamond' : run.open ? TIERS[run.best].id : null;
    // Turning rays behind the frames.
    const rays = big || run.best > 1 ? 18 : 12, R = Math.hypot(W, H) * .62; for (let i = 0; i < rays; i++) { const a = i / rays * 6.283 + time * (run.open ? .25 : .9), w = 6.283 / rays * .28, c = top === 'diamond' ? RAINBOW[i % 5] : top ? COLOURS[top][1] : RAINBOW[(i + Math.floor(time * 5)) % 5], g = k.createRadialGradient(cx, cy, 30, cx, cy, R); g.addColorStop(0, c + '55'); g.addColorStop(1, c + '00'); k.globalAlpha = fade * (big ? .8 : .5); k.fillStyle = g; k.beginPath(); k.moveTo(cx, cy); k.arc(cx, cy, R, a - w, a + w); k.fill(); }
    // Bulbs that run round each frame, and its glow.
    for (const c of run.cards) {
      const col = COLOURS[c.look], m = 7, L = 2 * (c.w + c.h + m * 4), n = Math.round(L / 26); c.flash = Math.max(0, c.flash - dt * 1.8); const g = k.createRadialGradient(c.x + c.w / 2, c.y + c.h / 2, c.h * .2, c.x + c.w / 2, c.y + c.h / 2, c.w * .8); g.addColorStop(0, col[1] + '88'); g.addColorStop(1, col[0] + '00'); k.globalAlpha = Math.min(1, .3 + c.flash * .7) * (run.open ? .75 : 1); k.fillStyle = g; k.fillRect(c.x - c.w * .4, c.y - c.h, c.w * 1.8, c.h * 3);
      for (let i = 0; i < n; i++) { let d = i / n * L, x, y; const w = c.w + m * 2, h = c.h + m * 2; if (d < w) { x = d; y = 0; } else if ((d -= w) < h) { x = w; y = d; } else if ((d -= h) < w) { x = w - d; y = h; } else { x = 0; y = h - (d - w); } const on = c.done ? .55 + Math.sin(time * 6 + i) * .45 : ((i - Math.floor(time * 22)) % 4 + 4) % 4 === 0 ? 1 : .16; k.globalAlpha = on * fade; k.fillStyle = c.look === 'diamond' ? RAINBOW[i % 5] : col[1]; k.beginPath(); k.arc(c.x - m + x, c.y - m + y, 5.5, 0, 6.3); k.fill(); k.fillStyle = '#ffffff'; k.beginPath(); k.arc(c.x - m + x, c.y - m + y, 2.2, 0, 6.3); k.fill(); }
      if (c.done && c.look === 'diamond') halo(c);
      if (c.flash > 0) { k.globalAlpha = c.flash * .7; k.strokeStyle = col[2]; k.lineWidth = 5 * c.flash; const q = (1 - c.flash) * 46; k.strokeRect(c.x - q, c.y - q, c.w + q * 2, c.h + q * 2); }
      // A shine that crosses the open cards.
      if (run.open && run.after < 1) { const x = c.x - c.w * .4 + run.after * c.w * 1.9; k.save(); k.beginPath(); k.rect(c.x, c.y, c.w, c.h); k.clip(); const s = k.createLinearGradient(x - 46, 0, x + 46, 0); s.addColorStop(0, '#ffffff00'); s.addColorStop(.5, '#ffffffcc'); s.addColorStop(1, '#ffffff00'); k.globalAlpha = .8; k.fillStyle = s; k.transform(1, 0, -.35, 1, c.y * .35, 0); k.fillRect(x - 46, c.y - 10, 92, c.h + 20); k.restore(); } if (run.open && c.look !== 'blue' && Math.random() < dt * (c.look === 'purple' ? 6 : 16)) spark(c.x + Math.random() * c.w, c.y + Math.random() * c.h, c.look === 'diamond' ? RAINBOW : col, 60);
    }
    for (const b of bits) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 260 * dt; b.vx *= .985; const u = 1 - b.t / b.life; if (u <= 0) { b.gone = true; continue; } k.globalAlpha = u; k.strokeStyle = b.c; k.lineWidth = b.w * u + .4; k.beginPath(); k.moveTo(b.x, b.y); k.lineTo(b.x - b.vx * .035, b.y - b.vy * .035); k.stroke(); } bits = bits.filter(b => !b.gone); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over';
  }
}
