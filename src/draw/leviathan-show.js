// The Leviathan: the author's pieces, hung from one another as rules/leviathan-pose.js says. They are never enlarged.
// Every piece is painted once on a sheet as large as the picture; the direction of its surface and what it hides come from that same sheet.
// The light of its spines, the dark of its mouth and what shines when it is hit are the author's own drawings and code (articulacion.js). Before it breathes, the light climbs from its tail to its crown (`spines`, in the rig). Its breath is in breath.js.
import { LEVIATHAN as V, LEVIATHAN_RIG as R } from '../data/index.js';
import { poseOf, links, WAY, CURLED } from '../rules/leviathan-pose.js';
import { bringSheet, canvas } from './pictures.js';
const { sin, cos, min, max, PI } = Math, ease = u => { u = min(1, max(0, u)); return u * u * (3 - 2 * u); }, ramp = (t, a, b) => ease((t - a) / (b - a)), turn = (x, y, a) => [x * cos(a) - y * sin(a), x * sin(a) + y * cos(a)];
export function createLeviathanShow({ A, Nn, E, energy, lamp, puff, line, X, Y, window: window_ }) {
  let art = null, sought = false; const plate = canvas(2, 2), K = plate.getContext('2d'), far = canvas(800, 200), F = far.getContext('2d');
  const warm = () => { if (sought) return; sought = true; bringSheet('giants/leviathan').then(q => { art = q; }, e => { sought = false; console.error(e); }); };
  // A piece by its pin, which is where the canvas is.
  const stamp = (k, n) => { const [x, y, w, h] = art.at[n], [u, v, z] = R.pins[n]; k.drawImage(art.sheet, x, y, w, h, -u * z, -v * z, w * z, h * z); };
  const put = (k, q, more) => { k.save(); k.translate(q.x, q.y); k.rotate(q.a); k.scale(q.s, q.s); stamp(k, q.id); more?.(); k.restore(); };
  // Its light: the same piece, lit. `u`: how far the light has climbed, from 0 to 1; each piece has its turn, and trembles once it is lit.
  let beat = 0; const level = (n, u, wave = 0) => { const q = R.spines[n]; if (!q || u < .001) return 0; const v = ramp(u, q[0] * .82, q[0] * .82 + .18); return min(1, v * (.8 + .08 * sin(beat * 9 + q[0] * 9) + .2 * sin(PI * min(1, max(0, (u - q[0] * .82) / .3))) + .16 * wave)); };
  function lit(k, n, u, wave) { const v = level(n, u, wave); if (v < .01) return; const id = n + '-luz', [x, y, w, h] = art.at[id], [pu, pv, z] = R.pins[id]; k.save(); k.globalAlpha *= v; k.drawImage(art.sheet, x, y, w, h, -pu * z, -pv * z, w * z, h * z); k.restore(); }
  // Where a piece shines the most: a halo of violet, and one of blue inside.
  const halos = (n, u, wave) => { const v = level(n, u, wave); if (v < .02) return; for (const [x, y, r] of R.spines[n].slice(1)) for (const [c, z, o] of [['96,71,237', 1.25, .5], ['80,173,255', .7, .55]]) { const g = E.createRadialGradient(x, y, 0, x, y, r * z); g.addColorStop(0, `rgba(${c},${o * v})`); g.addColorStop(.45, `rgba(${c},${o * v * .35})`); g.addColorStop(1, `rgba(${c},0)`); E.fillStyle = g; E.fillRect(x - r * z, y - r * z, r * z * 2, r * z * 2); } };
  // Its mouth is dark inside.
  function hollow(k, P) { const { skull: u, jaw: v } = P, go = (f, x, y, a) => f.call(k, ...turn(x, y, a)); k.beginPath(); go(k.moveTo, 147, 19, u); go(k.lineTo, 35, -90, u); go(k.lineTo, -164, 1, u); k.bezierCurveTo(...turn(-96, 42, u), ...turn(-97, 84, v), ...turn(-148, 119, v)); go(k.lineTo, 81, 115, v); k.closePath(); }
  const head = (k, P, each) => { k.save(); k.translate(P.x, P.y); k.scale(P.k, P.k); for (const [n, a] of [['mandibula', P.jaw], ['cabeza', P.skull]]) { k.save(); k.rotate(a); each(n); k.restore(); } k.restore(); };
  const gloom = (k, P) => { k.save(); k.translate(P.x, P.y); k.scale(P.k, P.k); const g = k.createLinearGradient(-124, 19, 17, 114); g.addColorStop(0, '#1c081e'); g.addColorStop(.31, '#100414'); g.addColorStop(.78, '#30122c'); g.addColorStop(1, '#0e051c'); k.fillStyle = g; hollow(k, P); k.fill(); k.restore(); };
  // While it swims, its body is stretched: the end of each piece melts into the next one, instead of being cut. From where to where along it, and half of how high, in the pixels of the sheet.
  const MELT = { '02-nuca': [40, 95, 150], '03-pecho': [95, 172, 170], '05-cintura': [200, 258, 150], '06-vientre': [200, 255, 150], '07-pedunculo': [230, 310, 130] }, melted = {};
  function melt(n) {
    const [x, y, w, h] = art.at[n], [u, v] = R.pins[n], [from, to, half] = MELT[n], c = canvas(w, h), k = c.getContext('2d'), m = canvas(600, 600), q = m.getContext('2d'), fill = (g, list) => { for (const [at, o] of list) g.addColorStop(at / 600, `rgba(0,0,0,${o})`); q.fillStyle = g; q.fillRect(0, 0, 600, 600); };
    fill(q.createLinearGradient(0, 0, 600, 0), [[0, 0], [from, 0], [(from + to) / 2, .5], [to, 1]]); q.globalCompositeOperation = 'destination-in'; fill(q.createLinearGradient(0, 0, 0, 600), [[300 - half - 40, 0], [300 - half, 1], [300 + half, 1], [340 + half, 0]]);
    k.drawImage(art.sheet, x, y, w, h, 0, 0, w, h); k.globalCompositeOperation = 'destination-out'; k.translate(u, v); k.rotate(WAY[R.body.findIndex(o => o[0] === n)]); k.drawImage(m, 0, -300); return c;
  }
  const smooth = (k, q) => { if (!MELT[q.id]) { put(k, q); return; } const [u, v] = R.pins[q.id]; k.save(); k.translate(q.x, q.y); k.rotate(q.a); k.scale(q.s, q.s); k.drawImage(melted[q.id] ||= melt(q.id), -u, -v); k.restore(); };
  function trunk(k, P, m) {
    const long = m.swim > .3, tail = max(0, 1 - m.swim * 1.4), u = min(1, m.swim * 1.4); for (const q of P.far) put(k, q);
    if (long) { put(k, P.body[9]); k.save(); k.globalAlpha *= u; for (const q of links(P)) smooth(k, q); k.restore(); }
    for (let i = P.body.length - (long ? 1 : 0); i--;) { const q = P.body[i]; if (long && CURLED(i)) { if (tail > 0) { k.save(); k.globalAlpha *= tail; put(k, q); k.restore(); } continue; } if (long) { smooth(k, q); if (m.charge > .001) { k.save(); k.translate(q.x, q.y); k.rotate(q.a); k.scale(q.s, q.s); lit(k, q.id, m.charge, m.wave); k.restore(); } } else put(k, q, () => lit(k, q.id, m.charge, m.wave)); }
    for (const q of P.near) put(k, q);
  }
  // What is on the sheet goes to the three pictures: its colour, a flat surface, and black where it hides the light behind.
  function lay(paint) {
    const c = A.canvas; if (plate.width !== c.width || plate.height !== c.height) { plate.width = c.width; plate.height = c.height; } K.setTransform(1, 0, 0, 1, 0, 0); K.globalAlpha = 1; K.globalCompositeOperation = 'source-over'; K.clearRect(0, 0, plate.width, plate.height); K.setTransform(A.getTransform()); K.imageSmoothingQuality = 'high'; paint(K);
    for (const [k, tone] of [[A, null], [Nn, '#8080ff'], [E, '#000000']]) { if (tone) { K.setTransform(1, 0, 0, 1, 0, 0); K.globalAlpha = 1; K.globalCompositeOperation = 'source-in'; K.fillStyle = tone; K.fillRect(0, 0, plate.width, plate.height); } k.save(); k.setTransform(1, 0, 0, 1, 0, 0); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; k.drawImage(plate, 0, 0); k.restore(); }
  }
  // Every place of the pose, on the screen.
  const seen = f => { const P = poseOf(f), to = q => ({ ...q, x: X(q.x), y: Y(q.y) }); return { ...P, x: X(f.x), y: Y(f.y), body: P.body.map(to), near: P.near.map(to), far: P.far.map(to), eye: to(P.eye), mouth: to(P.mouth), throat: to(P.throat), jet: to(P.jet) }; };
  function whole(P, m, between) { lay(k => trunk(k, P, m)); gloom(A, P); for (const k of [Nn, E]) { k.save(); k.translate(P.x, P.y); k.scale(P.k, P.k); hollow(k, P); if (k === Nn) k.globalCompositeOperation = 'destination-out'; k.fillStyle = '#000000'; k.fill(); k.restore(); } between?.(); lay(k => head(k, P, n => { stamp(k, n); lit(k, n, m.charge, m.wave); })); }
  // The light of its spines is light too, over the black of what it hides.
  function shine(P, m) { const u = m.charge; if (u < .002) return; const at = n => { E.globalAlpha = .26; lit(E, n, u, m.wave); E.globalAlpha = .34; halos(n, u, m.wave); }; E.save(); E.globalCompositeOperation = 'lighter'; P.body.forEach((q, i) => { if (m.swim > .3 && CURLED(i)) return; E.save(); E.translate(q.x, q.y); E.rotate(q.a); E.scale(q.s, q.s); at(q.id); E.restore(); }); head(E, P, n => { if (R.spines[n]) at(n); }); E.restore(); }
  return {
    warm, get ready() { return !!art; },
    get art() { return art; },
    body(g, f, time, moving) {
      warm(); if (!art) return; beat = time; const m = f.m, L = g.lane, { X0, Y0, W, H } = window_();
      // Which row it is going to take: the water boils there at the edge of the screen.
      if (f.lane) { const x = W, y = Y(f.lane.y), u = f.lane.u, k = .55 + .45 * sin(time * 22); E.save(); E.globalCompositeOperation = 'lighter'; const t = E.createRadialGradient(x, y, 0, x, y, 150 + 90 * u); t.addColorStop(0, `rgba(190,90,255,${.75 * u * k + .1})`); t.addColorStop(.4, `rgba(90,60,230,${.35 * u})`); t.addColorStop(1, 'rgba(20,20,90,0)'); E.fillStyle = t; E.fillRect(x - 250, y - 250, 260, 500); E.restore(); lamp(X0 + W - 10, f.lane.y, 260, [1.5, .6, 2.1], .3 + u * k); if (moving) for (let i = 0; i < 3; i++) puff({ look: 'spark', x: X0 + W - 4, y: f.lane.y + (Math.random() - .5) * 120, vx: -120 - Math.random() * 340 * u, vy: (Math.random() - .5) * 60, life: .5, c: i ? '#9fd8ff' : '#d9b0ff' }); }
      if (f.away) return; const P = seen(f), hot = m.charge, open = m.gape;
      whole(P, m, () => {
        // The light at the bottom of its throat, behind its teeth.
        const u = max(hot, m.wave, (f.blow || 0) * .5); if (u > .02) { const J = P.jet, x = J.x + J.dx * J.deep * .45, y = J.y + J.dy * J.deep * .45; energy.burst('violet', x, y, 26 + u * 74 + sin(time * 31) * 5, -time * 4, .9 * u); energy.burst('rose', x, y, 14 + u * 52 + sin(time * 47) * 4, time * 6, u); if (hot > .5) energy.burst('cyan', x, y, 12 + hot * 26, time * 9, hot); }
        if (hot > .05 && m.wave < .05) for (let i = 0; i < 26; i++) { const v = 1 - (time * (1 + .8 * hot) + i / 26) % 1, J = P.jet, a = Math.atan2(J.dy, J.dx) + sin(i * 5.1) * 1.05, r = 24 + v * v * 330, x = J.x + J.dx * J.deep * .8, y = J.y + J.dy * J.deep * .8; E.globalAlpha = hot * (1 - v); line(E, x + cos(a) * r, y + sin(a) * r, x + cos(a) * (r + 8 + 26 * v), y + sin(a) * (r + 8 + 26 * v), ['#c98aff', '#ff8ae0', '#7fe4ff'][i % 3], 1.8); } E.globalAlpha = 1;
      });
      shine(P, m); const flick = .8 + .2 * sin(time * 40); if (hot > .02) { lamp(f.x - 90, f.y + 20, 150 + 330 * hot, [1.7, .6, 2.3], hot * flick); E.save(); E.globalCompositeOperation = 'lighter'; energy.burst('cyan', P.eye.x, P.eye.y, 20 * hot, time, hot); E.restore(); }
      // Its eye is always lit; what is hit lights up.
      energy.burst('cyan', P.eye.x, P.eye.y, 8, time, .5); if (f.flash > 0) { const u = min(1, f.flash / .08); if (f.lit === 'body') { E.save(); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .22 * u; for (const q of [...P.body].reverse()) put(E, q); head(E, P, n => stamp(E, n)); E.restore(); } else { const q = f.lit === 'mouth' ? { x: P.x, y: P.y + 6, r: 52, c: 'rose' } : { ...P.eye, r: 40, c: 'cyan' }; energy.burst(q.c, q.x, q.y, q.r * (.8 + u * .5), time * 5, .6 + .4 * u); lamp(X0 + q.x, Y0 + q.y, 170, [1.9, 1.6, 2.2], u); E.save(); E.globalCompositeOperation = 'lighter'; E.globalAlpha = .2 * u; head(E, P, n => stamp(E, n)); E.restore(); } }
      lamp(f.x - 50, f.y - 60, 330, [.75, .8, 1.05]); lamp(f.x + 190, f.y + 40, 380, [.6, .62, .9]);
      if (moving && f.s === 'cross') for (let i = 0; i < 4; i++) puff({ look: 'spark', x: f.x + Math.random() * 900, y: f.y + (Math.random() - .5) * 190, vx: 60 + Math.random() * 120, vy: (Math.random() - .5) * 60, life: .7, c: i % 2 ? '#8fdcff' : '#e4fbff' }); if (moving && open > .5 && f.s === 'bite' && Math.random() < .5) puff({ look: 'spark', x: f.x - 70, y: f.y + (Math.random() - .5) * 60, vx: -30, vy: -60 - Math.random() * 60, life: .7, c: '#cfefff' });
    },
    // Very far behind: only its shadow, from left to right. It is painted small, and that makes it soft.
    shadow(g, f, time) {
      if (f.far == null || !art) return; const { W, H } = window_(), u = f.far, z = .36; F.setTransform(1, 0, 0, 1, 0, 0); F.globalCompositeOperation = 'source-over'; F.globalAlpha = 1; F.clearRect(0, 0, 800, 200); F.setTransform(-z, 0, 0, z, 690, 100); const P = poseOf({ x: 0, y: 0, t: f.t * .55, m: { ...f.m, swim: 1, charge: 0, gape: .25 } }); F.fillStyle = F.strokeStyle = '#000'; trunk(F, { ...P, near: [], far: [] }, { swim: 1, charge: 0 }); head(F, { ...P, x: 0, y: 0 }, n => stamp(F, n)); F.setTransform(1, 0, 0, 1, 0, 0); F.globalCompositeOperation = 'source-in'; F.fillStyle = '#020c18'; F.fillRect(0, 0, 800, 200);
      A.save(); A.globalAlpha = .82 * min(1, u * 9, (1 - u) * 9); A.imageSmoothingQuality = 'high'; A.drawImage(far, -800 + (W + 810) * u, H * (.4 + .05 * sin(u * 5 + 1)) - 100, 800, 200); A.restore();
    },
    jet: f => poseOf(f).jet,
    // What is left of it while it falls (wreck-show.js): round the middle that the rules gave it.
    remains(f, x, y) { warm(); if (!art) return; const P = poseOf({ ...f, x: x - f.mid[0], y: y - f.mid[1] }); whole({ ...P, x: x - f.mid[0], y: y - f.mid[1] }, { ...f.m, charge: 0 }); },
  };
}
