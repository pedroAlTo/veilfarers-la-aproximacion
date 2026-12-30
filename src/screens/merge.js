// The birth of an evolution: its two parts spin round each other, melt into one light, and what comes out of it is the new piece.
import { WEAPONS, FUSIONS } from '../data/index.js';
import { CAT } from './common.js';
import { tr } from '../lang/index.js';
const MEET = 1.35, REST = 3.3, HUES = ['#5fdcff', '#c77dff'], TAU = Math.PI * 2;
// The events that are the birth of something: a pair of upgrades at its first level, or a weapon that evolves.
export const isBirth = e => e.type === 'evolve' || e.type === 'fusion' && e.rank === 1;
const birth = e => e.type === 'evolve' ? { of: [e.id, WEAPONS[e.id].needs], id: 'evo_' + e.id, text: WEAPONS[e.id].evolution.text } : { of: FUSIONS[e.id].of, id: e.id, text: FUSIONS[e.id].text };
export function createMerge(icon, sound) {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let run = null;
  function next() {
    const e = run.list.shift(); if (!e) { const { done } = run; run = null; done(); return; } const b = birth(e), [p, q] = b.of; run.t = 0; run.hit = false; run.bits = []; run.trail = [[], []];
    run.root.innerHTML = `<div class="merge" role="status"><canvas></canvas><div class="part">${icon(p)}<b>${CAT(p).name}</b></div><div class="part">${icon(q)}<b>${CAT(q).name}</b></div><div class="born">${icon(b.id)}</div><div class="title"><small>${e.first ? tr('New evolution discovered') : tr('Evolution')}</small><h1>${CAT(b.id).name}</h1><p>${b.text}</p>${e.first ? `<p class="recipe">${CAT(p).name} + ${CAT(q).name}<br>${tr('From now on you will see this recipe')}</p>` : ''}</div></div>`;
    const el = run.root.firstChild; run.k = el.querySelector('canvas').getContext('2d'); run.parts = [...el.querySelectorAll('.part')]; run.born = el.querySelector('.born'); run.title = el.querySelector('.title'); if (calm) run.t = MEET; place(0); sound({ type: 'melt', secs: MEET });
  }
  const spark = (x, y, v, c, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = v * (.2 + Math.random()); run.bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0, life: .5 + Math.random() * .9, c, w: 1.5 + Math.random() * 3 }); } };
  function place(dt) {
    const c = run.k.canvas, k = run.k, W = innerWidth, H = innerHeight, ratio = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(W * ratio) || c.height !== Math.round(H * ratio)) { c.width = Math.round(W * ratio); c.height = Math.round(H * ratio); }
    const cx = W / 2, cy = H * .42, far = Math.min(W * .28, H * .5), t = run.t, u = Math.min(1, t / MEET), pull = Math.max(0, (u - .22) / .78), r = far * (1 - pull ** 2.2), turn = pull ** 2.4 * TAU * 1.6, big = Math.min(W, H) * .24; k.setTransform(ratio, 0, 0, ratio, 0, 0); k.clearRect(0, 0, W, H); k.globalCompositeOperation = 'lighter';
    const glow = (x, y, size, col, a) => { const g = k.createRadialGradient(x, y, 0, x, y, size); g.addColorStop(0, col); g.addColorStop(1, col.slice(0, 7) + '00'); k.globalAlpha = Math.max(0, Math.min(1, a)); k.fillStyle = g; k.fillRect(x - size, y - size, size * 2, size * 2); };
    if (!run.hit) {
      run.parts.forEach((el, i) => {
        const a = turn + i * Math.PI, x = cx - Math.cos(a) * r, y = cy - Math.sin(a) * r * .55, open = Math.min(1, u / .16), z = (.6 + .4 * open) * (1 - pull ** 5 * .55); el.style.opacity = open; el.style.width = big + 'px'; el.style.transform = `translate(${x - big / 2}px,${y - big / 2}px) scale(${z})`; el.lastChild.style.opacity = 1 - pull * 3; el.firstChild.style.filter = `brightness(${1 + pull ** 3 * 2.2})`;
        const way = run.trail[i]; way.push([x, y]); if (way.length > 16) way.shift(); glow(x, y, big * (.75 + pull * .4), HUES[i], .3 + pull * .5); k.lineCap = 'butt'; for (let j = 1; j < way.length; j++) { k.globalAlpha = j / way.length * pull; k.strokeStyle = HUES[i]; k.lineWidth = j / way.length * big * .3; k.beginPath(); k.moveTo(...way[j - 1]); k.lineTo(...way[j]); k.stroke(); }
        // Lightning from each part to the middle.
        if (pull > .05) for (let j = 0; j < 2; j++) { k.globalAlpha = .5 + pull * .5; k.strokeStyle = j ? '#ffffff' : HUES[i]; k.lineWidth = j ? 1.5 : 5; k.beginPath(); k.moveTo(x, y); for (let n = 1; n < 9; n++) { const v = n / 9, wild = 26 * (1 - v) * pull + 5; k.lineTo(x + (cx - x) * v + (Math.random() - .5) * wild, y + (cy - y) * v + (Math.random() - .5) * wild); } k.lineTo(cx, cy); k.stroke(); }
      }); glow(cx, cy, big * (.2 + pull * 1.3), '#fff2c4', pull); if (dt && pull > .2) spark(cx, cy, 120 + pull * 260, HUES[Math.random() * 2 | 0], 2); run.born.style.opacity = run.title.style.opacity = 0;
    } else {
      const v = t - MEET, w = Math.min(1, v / .32), back = 1 + 2.2 * (w - 1) ** 3 + 1.2 * (w - 1) ** 2, size = big * 1.45; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + v * .35, d = Math.hypot(W, H) * .6, h = .1, g = k.createRadialGradient(cx, cy, 20, cx, cy, d); g.addColorStop(0, i % 2 ? '#ffcf4a88' : '#c77dff66'); g.addColorStop(1, '#00000000'); k.globalAlpha = Math.min(1, v * 3) * .7; k.fillStyle = g; k.beginPath(); k.moveTo(cx, cy); k.arc(cx, cy, d, a - h, a + h); k.fill(); }
      for (const [delay, col, wide] of [[0, '#ffffff', 14], [.08, '#ffcf4a', 9], [.2, '#c77dff', 6]]) { const q = v - delay; if (q > 0 && q < .9) { k.globalAlpha = 1 - q / .9; k.strokeStyle = col; k.lineWidth = wide * (1 - q / .9) + .5; k.beginPath(); k.arc(cx, cy, big * .5 + q * W * .7, 0, TAU); k.stroke(); } } glow(cx, cy, size * 1.25, '#ffcf4a', .55 + Math.sin(t * 5) * .08); if (v < .35) { k.globalAlpha = (1 - v / .35) * .5; k.fillStyle = '#ffffff'; k.fillRect(0, 0, W, H); }
      run.parts.forEach(el => { el.style.opacity = 0; }); run.born.style.width = size + 'px'; run.born.style.opacity = 1; run.born.style.transform = `translate(${cx - size / 2}px,${cy - size / 2}px) scale(${Math.max(.01, back)})`; const o = Math.max(0, Math.min(1, (v - .25) / .3)); run.title.style.opacity = o; run.title.style.top = cy + size * .56 + (1 - o) * 26 + 'px'; if (dt && Math.random() < .5) spark(cx + (Math.random() - .5) * size, cy + (Math.random() - .5) * size, 50, '#ffe08a', 1);
    }
    for (const b of run.bits) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= .97; b.vy *= .97; const z = 1 - b.t / b.life; if (z <= 0) continue; k.globalAlpha = z; k.strokeStyle = b.c; k.lineWidth = b.w * z; k.beginPath(); k.moveTo(b.x, b.y); k.lineTo(b.x - b.vx * .05, b.y - b.vy * .05); k.stroke(); } run.bits = run.bits.filter(b => b.t < b.life); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; run.at = [cx, cy];
  }
  return {
    start(root, list, done) { run = { root, list: [...list], done }; next(); }, stop() { run = null; }, get busy() { return !!run; },
    // The first press goes to the end of the melt; the next one closes.
    skip() { if (!run || run.t < .25) return; if (!run.hit) run.t = MEET; else if (run.t > MEET + .35) run.t = REST; },
    frame(dt) { if (!run) return; run.t += dt; if (!run.hit && run.t >= MEET) { run.hit = true; sound({ type: 'fusion', rank: 1 }); for (const c of ['#ffffff', '#ffcf4a', ...HUES]) spark(...run.at, 620, c, calm ? 4 : 34); } if (run.t >= REST + (run.hit ? 0 : 1)) { next(); return; } place(dt); },
  };
}
