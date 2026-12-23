// How each region looks: sky, light, what is far away, colour of its walls and rim of the portals that lead to it.
// To add one, write its line here with the `id` it has in src/data/regions.js. `deep`: which of the four painted backdrops
// it uses, tinted with `wash` [colour, strength]. `tone`: colour of its walls and how much of it, when they should not look
// like those of another region with the same material.
import { STAGES } from '../data/index.js';
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const LOOK = {
  threshold: { fog: '#1c3157', neb1: '#070b1e', neb2: '#16294f', neb3: '#1d5a86', amb: [.50, .56, .74], keyc: [.86, .84, .80], pa: '#7a5668', pb: '#d8a878', pc: '#ffe9c4', ringed: true, deep: [.5, .62, .9, .3] },
  belt: { fog: '#33233f', neb1: '#0c0812', neb2: '#33203a', neb3: '#7a3f3a', amb: [.56, .50, .62], keyc: [.98, .84, .66], pa: '#4b3040', pb: '#96604f', pc: '#e0a878', deep: [.7, .56, .6, .28] },
  eater: { fog: '#3a141c', neb1: '#12050a', neb2: '#2c0c14', neb3: '#6a1f2a', amb: [.62, .50, .54], keyc: [.98, .80, .72], pa: '#2c0c14', pb: '#2c0c14', pc: '#2c0c14', deep: [.44, .40, .46, .97] },
  storm: { fog: '#2a1758', neb1: '#0b0520', neb2: '#2d1261', neb3: '#8e2f9a', amb: [.54, .46, .80], keyc: [.78, .70, 1.0], pa: '#2f2278', pb: '#6a4ac8', pc: '#c2a0ff', ringed: true, deep: [.66, .56, .86, .6] },
  graveyard: { fog: '#3a2f28', neb1: '#08090d', neb2: '#26211f', neb3: '#7a4a26', amb: [.54, .51, .55], keyc: [1, .86, .64], pa: '#33241e', pb: '#8a5733', pc: '#dca45e', deep: [.62, .54, .5, .34] },
  hollow: { fog: '#0f4650', neb1: '#03121a', neb2: '#0b3947', neb3: '#1d9088', amb: [.46, .58, .72], keyc: [.70, .96, 1], pa: '#124653', pb: '#359aa4', pc: '#b4fff0', ringed: true, deep: [.5, .84, .84, .6] },
  forge: { fog: '#4a2610', neb1: '#0e0705', neb2: '#3c1c0c', neb3: '#b2561a', amb: [.58, .50, .50], keyc: [1, .82, .58], pa: '#5c2810', pb: '#d07428', pc: '#ffdc94', deep: [.86, .6, .42, .42] },
  maw: { fog: '#1f4014', neb1: '#040b04', neb2: '#112a0e', neb3: '#44821c', amb: [.50, .60, .50], keyc: [.86, 1, .72], pa: '#102808', pb: '#102808', pc: '#102808', deep: [.42, .56, .34, .97] },
  vault: { fog: '#1a3c5c', neb1: '#060a16', neb2: '#12304e', neb3: '#c09030', amb: [.56, .60, .72], keyc: [1, .92, .70], pa: '#5c4a22', pb: '#c8a040', pc: '#fff0b0', ringed: true, deep: [.6, .66, .8, .4] },
  hour: { fog: '#5a6c98', neb1: '#0a1022', neb2: '#2c3c66', neb3: '#9ab4e8', amb: [.62, .68, .84], keyc: [.90, .94, 1], pa: '#4a5a88', pb: '#a4b8e6', pc: '#ffffff', ringed: true, deep: [.8, .86, 1, .5] },
  cradle: { fog: '#30143a', neb1: '#0c0410', neb2: '#280e34', neb3: '#4e8a22', amb: [.58, .52, .62], keyc: [.92, .88, .80], pa: '#280e34', pb: '#280e34', pc: '#280e34', deep: [.46, .44, .52, .97] },
};
const FAR = {
  threshold: [['farcity', 260, 180, 640], ['farhulk', 190, 620, 120], ['satellite', 120, 940, 420], ['farship', 170, 860, 690, 1]],
  belt: [['rockbig', 170, 200, 200], ['rockmid', 90, 520, 90], ['rockbig', 120, 760, 620, 1], ['farhulk', 170, 980, 260, 1], ['rockmid', 70, 420, 560]],
  eater: [['isle2', 230, 300, 210], ['isle', 170, 900, 620], ['isle2', 180, 640, 460, 1], ['cellviolet', 60, 560, 160], ['virus', 80, 1000, 250], ['bone2', 70, 180, 520]],
  storm: [['islebig', 230, 220, 160], ['gemrock', 90, 700, 640, 1], ['islebig', 170, 620, 420, 1], ['farship', 170, 900, 200]],
  graveyard: [['farhulk', 250, 190, 190], ['farship', 230, 620, 560, 1], ['farhulk', 150, 900, 130, 1], ['farship', 150, 980, 420], ['farhulk', 120, 420, 660], ['satellite', 90, 560, 280]],
  hollow: [['islebig', 260, 240, 560], ['islebig', 190, 860, 180, 1], ['gemrock', 120, 560, 300], ['gemfloat', 80, 980, 520], ['gemrock', 80, 120, 180, 1]],
  forge: [['farcity', 300, 210, 610], ['farcity', 220, 820, 640, 1], ['satellite', 140, 560, 180], ['farhulk', 170, 960, 230, 1]],
  maw: [['isle2', 250, 240, 520, 1], ['isle', 190, 760, 210], ['bone2', 110, 520, 620], ['bone1', 90, 980, 480], ['cellviolet', 70, 420, 150]],
  vault: [['farcity', 280, 700, 620], ['satellite', 130, 260, 220]], hour: [['islebig', 240, 300, 240], ['gemrock', 110, 820, 560]], cradle: [['isle2', 240, 320, 560], ['bone2', 130, 800, 260], ['bone1', 100, 560, 160]],
};
const MORE = {
  threshold: { deep: 0, rim: '#5fdcff' }, belt: { deep: 1, rim: '#ffb35a' }, eater: { deep: 2, rim: '#ff6a5a', bare: true }, storm: { deep: 3, rim: '#c88cff' },
  graveyard: { deep: 1, wash: ['#8a5a30', .62], rim: '#ff9a4a' }, hollow: { deep: 3, wash: ['#1f9a98', .74], rim: '#4dffe0', tone: ['#5cf0e2', .74] }, forge: { deep: 0, wash: ['#c8641c', .66], rim: '#ffd05a', tone: ['#ffb27a', .4] },
  maw: { deep: 2, wash: ['#4c8a20', .7], rim: '#8dff5a', tone: ['#a8d070', .55], bare: true }, vault: { deep: 0, wash: ['#c89a38', .4], rim: '#ffe17c', tone: ['#ffe0a0', .3] }, hour: { deep: 3, wash: ['#9ab4e8', .7], rim: '#e4ecff', tone: ['#dfe8ff', .72] }, cradle: { deep: 2, wash: ['#5a2470', .5], rim: '#c65cff', tone: ['#c8a0d8', .4], bare: true },
};
// `bare`: no planet in the sky, because it is the inside of something.
export const PLACES = STAGES.map(s => { const m = MORE[s.id] || MORE.threshold; return { ...m, look: Object.fromEntries(Object.entries(LOOK[s.id] || LOOK.threshold).map(([k, v]) => [k, typeof v === 'string' ? rgb(v) : v])), far: FAR[s.id] || FAR.threshold, tone: m.tone && { c: rgb(m.tone[0]), k: m.tone[1] } }; });
// The backdrop of each region, painted from the four there are.
export function backdrops(four) { return PLACES.map((p, i) => { const base = four[p.deep]; if (!p.wash) return base; const c = document.createElement('canvas'), k = c.getContext('2d'), w = c.width = base.width, h = c.height = base.height; if (i % 2) { k.translate(w, 0); k.scale(-1, 1); } k.drawImage(base, 0, 0); k.setTransform(1, 0, 0, 1, 0, 0); k.globalCompositeOperation = 'color'; k.globalAlpha = p.wash[1]; k.fillStyle = p.wash[0]; k.fillRect(0, 0, w, h); return c; }); }
