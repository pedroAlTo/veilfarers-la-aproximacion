// The air of the last four side stages of the author, as in his viewers: what there is between the backdrop and the walls, and the lights, the steam and the bubbles of their pieces. Nothing of it touches anything.
import { STRIP as S } from '../data/index.js';
import { edge } from '../rules/mounting.js';
import { canvas } from './pictures.js';
import { free } from './shelf.js';
const K = S.k, HIGH = S.high, { sin, cos, min, PI } = Math, mod = (v, n) => (v % n + n) % n;
// The far woods of the garden and the tanks behind the archive: where each one is in its own layer, how large it is and which way it looks; and then all of them again. `pace`: how fast each layer goes, over the walls.
const WOODS = { pace: .41, every: 7700, list: [[420, 1860, 15, 0], [1990, 2600, 65, 1], [4180, 1710, 37, 0], [5500, 1960, 50, 1]] };
const TANKS = { pace: .8, step: 819, base: 1084, every: 12, list: [['reliquia', -.5, 1, .8], ['arca', -.05, 0, 1], ['bateria', 2.02, 0, 1], ['reliquia', 4.08, 1, 1], ['arca', 5.9, 1, .91], ['reliquia', 9.25, 0, .8], ['arca', 8.8, 1, 1], ['bateria', 11.05, 1, .91]], tall: { arca: 931, reliquia: 939, bateria: 736 } };
// Where each piece shines: across, down, how large; in parts of its picture. `tone`: the wide light, and the small one in its middle.
const POINTS = {
  '07': { tone: ['#59e8ed', '#ffbf68'], warm: ['reloj', 'orquidea', 'estacion'], at: { biodomo: [[.194, .367, .14], [.33, .252, .073]], galeria: [[.666, .54, .11]], reloj: [[.344, .072, .077]], orquidea: [[.66, .594, .095]], estacion: [[.401, .37, .04], [.461, .28, .044], [.574, .334, .04]], cisterna: [[.34, .59, .125]], estanque: [[.531, .749, .08]], torre: [[.675, .098, .101], [.78, .725, .052]] } },
  '10': { tone: ['#36e8fa', '#ff388c'], warm: ['esclusa'], at: { lector: [[.5, .733, .144]], camara: [[.585, .525, .173]], camaraa: [[.585, .525, .173]], camarab: [[.585, .525, .173]], fractura: [[.508, .51, .099]], pasarela: [[.52, .24, .14]], santuario: [[.5, .6, .1]], cristales: [[.47, .52, .11]], esclusa: [[.497, .726, .061]], rele: [[.58, .65, .13]] } },
  '12': { flame: true, at: { tobera: [[.398, .726, .92], [.475, .212, .32], [.648, .206, .37]], quilla: [[.664, .505, .31]], rotura: [[.222, .262, .26]], turbina: [[.26, .876, .37], [.583, .51, .38]], hangar: [[.333, .334, .36], [.138, .336, .24]], puente: [[.231, .617, .37], [.437, .704, .36], [.577, .892, .32]], intercambiador: [[.168, .113, .34], [.51, .152, .28]], cuadernas: [[.246, .882, .25]], anillo: [[.157, .341, .29], [.53, .49, .27], [.895, .215, .28]], reactor: [[.35, .763, .53], [.509, .763, .63], [.674, .763, .52]], pasarela: [[.147, .522, .33], [.418, .237, .27], [.382, .636, .26], [.797, .104, .31]], esclusa: [[.306, .244, .35], [.39, .652, .36], [.627, .823, .38]] } },
};
const STEAM = { columnas: [[.249, .54, .48, .08], [.495, .07, .81, .08], [.744, .28, .66, .08]], manifold: [[.572, .572, .58, 2.45]] }, BUBBLES = { chimeneas: [[.713, .077, 1], [.097, .585, .72], [.221, .688, .51]] }, WELDS = ['tobera', 'rotura', 'intercambiador', 'reactor', 'pasarela', 'esclusa'];
export function createAir({ A, E, shine, puff, spot }) {
  const made = {}; let from = null;
  // A picture with a flat tint over it, painted once.
  const tinted = (P, n, w, h, tone) => made[n] ||= (() => { const c = canvas(w, h), k = c.getContext('2d'); k.drawImage(P.bare[n] || P[n].a, 0, 0, w, h); k.globalCompositeOperation = 'source-atop'; k.fillStyle = tone; k.fillRect(0, 0, w, h); return c; })();
  const cloud = () => made.cloud ||= (() => { const c = canvas(180, 180), k = c.getContext('2d'); for (let j = 0; j < 35; j++) { const a = j * 2.39, d = 33 * sin(j * 1.77), x = 90 + d * cos(a), y = 90 + d * sin(a), r = 25 + 18 * cos(j * .81), t = k.createRadialGradient(x, y, 0, x, y, r); t.addColorStop(0, '#a4e7ff39'); t.addColorStop(.6, '#73bcf117'); t.addColorStop(1, '#93d1ff00'); k.fillStyle = t; k.fillRect(x - r, y - r, r * 2, r * 2); } return c; })();
  const place = (k, x, y, a, z, f) => { k.save(); k.translate(x, y); if (a) k.rotate(a); if (z < 0) k.scale(-1, 1); f(); k.restore(); };
  function steam(x, y, sc, angle, off, time) { const c = cloud(); place(A, x, y, angle, 1, () => { A.scale(sc, sc); A.globalCompositeOperation = 'screen'; for (let i = 0; i < 12; i++) { const f = mod(time * .39 + off + i / 12, 1), amp = cos(5 * f + i * 6.92), z = 54 + f * 160 + amp * 25; A.save(); A.translate(32 * f * sin(6 * f + 2.6 * time + off) + amp * f * 21, -f * 203); A.rotate(amp + f * 2.61); A.globalAlpha = sin(f * PI) ** .8 * (.148 + .053 * sin(i + off)); A.drawImage(c, -z / 2, -z / 2, z, z); A.restore(); } }); }
  function bubbles(x, y, sc, time) { A.save(); for (let n = 0; n < 15; n++) { const p = mod(time * (.19 + n % 7 * .026) + n * .637, 1), u = x + sc * (18 * sin(n * 37) + 13 * cos(n + 8 * p) - 86 * p * p), v = y - p * 321 * sc, r = (1.5 + 3 * (.5 + .5 * sin(1.87 * n))) * sc; A.globalAlpha = (1 - p) * .51; A.strokeStyle = '#7edff5'; A.lineWidth = .85; A.beginPath(); A.arc(u, v, r, 0, 7); A.stroke(); A.strokeStyle = '#edffff'; A.lineWidth = 1.5; A.beginPath(); A.arc(u, v, r, 3.8, 5.1); A.stroke(); } A.restore(); }
  return {
    rest() { free(made); for (const n of Object.keys(made)) delete made[n]; from = null; },
    // Behind the walls. `cam`, `wide`: what is seen, in pixels of the viewer.
    back(g, P, art, cam, wide, time) {
      if (from !== P) { from = P; for (const n of Object.keys(made)) if (n !== 'cloud') delete made[n]; } const w = g.world, L = w.lane; A.save();
      if (art === '07') {
        const far = cam * WOODS.pace, i = P.bare.arboleda; A.globalAlpha = .57; for (let n = Math.floor((far - 2700) / WOODS.every); n * WOODS.every < far + wide; n++) for (const [x, z, low, rev] of WOODS.list) { const at = x + n * WOODS.every - far, h = z * i.height / i.width; if (at < wide && at + z > 0) place(A, cam + at + (rev ? z : 0), HIGH - h + low, 0, rev ? -1 : 1, () => A.drawImage(i, 0, 0, z, h)); }
        const v = P.bare.glicinia; A.globalAlpha = .45; for (let n = Math.floor(cam / 341) - 1; n * 341 < cam + wide + 80; n++) { const x = n * 341 + 120 * sin(n * 17.3), z = 60 + 16 * cos(n * 5.1), up = edge(w, L.x0 + x * K, -1), y = (up - L.top) / K; if (y > 265 || y < 60) continue; place(A, x, y - 16, .056 * sin(1.6 * time + x) + .067 * sin(.82 * time + x * .03), n % 2 ? -1 : 1, () => A.drawImage(v, -z, 0, z * 2, z * 4)); }
        A.globalAlpha = .8; const leaf = P.bare.hoja; for (let n = 0; n < 12; n++) { const z = 22 + n * 7 % 13, x = mod(n * 517 - cam * (.7 + n % 4 * .12) - time * (34 + n * 5 % 23), wide + 120) - 60, y = mod(n * 233 + time * (16 + n * 3 % 11) + 24 * sin(time * .9 + n), HIGH); place(A, cam + x, y, sin(time * 1.3 + n * 2) * .9 + n, 1, () => A.drawImage(leaf, -z / 2, -z / 4, z, z / 2)); }
      }
      if (art === '10') {
        const far = cam * TANKS.pace, span = TANKS.step * TANKS.every; for (let n = Math.floor((far - 1200) / span); n * span < far + wide + 900; n++) for (const [id, at, rev, size] of TANKS.list) { const i = P.bare[id], h = TANKS.tall[id] * size, z = h * i.width / i.height, x = (at + .5) * TANKS.step + n * span - far; if (x - z / 2 > wide || x + z / 2 < 0) continue; A.globalAlpha = .9; place(A, cam + x, TANKS.base - h, 0, rev ? -1 : 1, () => A.drawImage(i, -z / 2, 0, z, h)); const f = .09 + .025 * cos(time * 1.14 + at * 1.3); for (const v of id === 'bateria' ? [-.3, 0, .3] : [0]) shine(cam + x + v * z, TANKS.base - h + h * (v ? .4 : .33), min(z * .38, h * .285), f, '#379bcd'); }
      }
      if (art === '11') { const c = tinted(P, 'algas', 380, 570, '#00203da7'), far = Math.floor(cam * .67); A.globalAlpha = .52; for (let j = Math.floor(far / 426) - 1; j <= (far + wide + 350) / 426; j++) { const floor = mod(j, 4) !== 2, h = 323 + 150 * sin(j * 71 + 3) + 72 * cos(j * 11 + 8); A.save(); A.translate(cam + j * 426 - far + 99 * sin(j * 51 + 4), floor ? HIGH - 59 : 41); A.scale(-1, floor ? 1 : -1); A.rotate(.15 * sin(j * 51 + time * 1.17) - .03); A.drawImage(c, -h * .26, -h * .955, h * 2 / 3, h); A.restore(); } }
      if (art === '12') { const all = ['esquirla', 'fragmento'].map(n => tinted(P, n, 470, 235, '#061d2be2')), far = Math.floor(cam * .42), span = 523 * 20; A.globalAlpha = .48; for (let j = 0; j < 20; j++) { const x = mod(j * 523 - far + 152 * sin(j * 51 + 4) + 38 * cos(.09 * time + j) + 300, span) - 300, z = 139 + 115 * sin(j * 71 + 3) + 37 * cos(j * 11 + 8); if (x > wide + 230) continue; place(A, cam + x, j % 2 ? HIGH * .703 : 276 + 89 * sin(j * 12.23), -.64 + .15 * sin(j * 51 + time * .17) - j * 2, 1, () => A.drawImage(all[j % 2], -z / 2, -z / 4, z, z / 2)); } }
      A.restore();
    },
    // Over them: the lights of the pieces, and what comes out of some.
    front(parts, art, seen, time, moving, lamp) {
      const Q = POINTS[art]; for (const side of [0, 1]) for (const p of parts[side]) {
        if (!seen(p, 60) || p.back) continue; const flick = .68 + .21 * sin(3 * time + p.u) + .11 * sin(12 * time + p.u); for (const [u, v, r] of Q?.at[p.n] || []) { const [x, y] = spot(p, u, v, side); if (Q.flame) { shine(x, y, 177 * r, .5 * flick, '#ff4910'); shine(x, y, 66 * r, .5 * flick, '#ffae46'); lamp(x, y, 90 * r + 30, [1.8, .7, .25], .5 * flick); } else { const warm = Q.warm.includes(p.n); shine(x, y, p.w * r, .19 + .08 * sin(time * 2.3 + p.u + v), Q.tone[warm ? 1 : 0]); lamp(x, y, 80, warm ? [1.4, 1, .5] : [.4, 1.2, 1.4], .4); } }
        for (const [u, v, z, a] of art === '10' ? STEAM[p.n] || [] : []) steam(...spot(p, u, v, side), z, p.rev ? -a : a, u * 9, time); for (const [u, v, z] of art === '11' ? BUBBLES[p.n] || [] : []) bubbles(...spot(p, u, v, side), p.w / 1200 * z, time + u * 21);
        if (art === '12' && moving && WELDS.includes(p.n)) { const q = mod(time + p.u * .37, 4.35), at = Q.at[p.n][0], [x, y] = spot(p, at[0], at[1], side); if (q < .5 && Math.random() < .5) puff({ look: 'spark', at: [x, y], vx: (Math.random() - .5) * 170, vy: (side ? -1 : 1) * Math.random() * 120, life: .3 + Math.random() * .4, c: Math.random() < .6 ? '#ffa23b' : '#ffeea1' }); }
      }
    },
  };
}
