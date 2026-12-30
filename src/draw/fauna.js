// What lives behind the fight, as the author asked: fireflies of one pixel and flocks of very small birds in the forest, and shoals of very small fish in the sea. Nobody can touch them; they only keep away from the ship.
// Everything in units of the screen, over a layer that goes slower than the walls (`pace`). They are simple flocks: each one goes with those next to it, keeps some room and follows where all of them go.
const { sin, cos, atan2, hypot, PI, min, max, random } = Math, any = (a, b) => a + (b - a) * random();
// `n`: how many; `size`: half their length, in units; `v`: speed; `near`: room between two; `turn`: how fast they can turn, in radians a second.
const KINDS = {
  birds: { n: [14, 34], size: [1.7, 2.7], v: [34, 46], near: 7, turn: 2.2, pace: .3, tone: '#b9dcd2', every: [13, 26] },
  fish: { n: [26, 58], size: [1.3, 2.5], v: [15, 24], near: 5, turn: 3.6, pace: .45, tones: ['#5fb4d8', '#d8fbff'], shoals: 3 },
};
export function createFauna({ A, E }) {
  let kind = '', flies = [], flocks = [], wait = 3, was = 0;
  const make = (K, x, y, a, n) => { const v = any(...K.v), pace = K.pace * any(.8, 1.2); return { x, y, a, v, pace, goal: a, next: 0, deep: random(), all: Array.from({ length: n }, () => ({ x: x + any(-26, 26), y: y + any(-16, 16), a, s: any(...K.size), room: any(.55, 1.7), f: random() * 6, lit: 0 })) }; };
  // One step of a flock. `keep`: from what height to what height it goes; `scare`: where the ship is, in its layer.
  function fly(F, K, dt, keep, scare, calm) {
    if ((F.next -= dt) <= 0) { F.next = any(.8, 2.6); F.goal = (cos(F.a) < 0 ? PI : 0) + any(-1, 1) * calm; if (calm > .9 && random() < .22) F.goal += PI; } if (F.y < keep[0]) F.goal = cos(F.a) < 0 ? PI - .5 : .5; if (F.y > keep[1]) F.goal = cos(F.a) < 0 ? PI + .5 : -.5;
    const d0 = atan2(sin(F.goal - F.a), cos(F.goal - F.a)); F.a += max(-K.turn * .4 * dt, min(K.turn * .4 * dt, d0)); F.x += cos(F.a) * F.v * dt; F.y += sin(F.a) * F.v * dt;
    for (const b of F.all) {
      let u = 0, w = 0, ax = 0, ay = 0; for (const o of F.all) { if (o === b) continue; const dx = b.x - o.x, dy = b.y - o.y, d = dx * dx + dy * dy; if (d > 900) continue; ax += cos(o.a); ay += sin(o.a); const near = K.near * b.room; if (d < near * near * 4) { const q = near / (d + 1); u += dx * q; w += dy * q; } }
      const cx = F.x - b.x, cy = F.y - b.y, far = hypot(cx, cy) || 1, pull = min(1.6, far / 26); let gx = u * 1.3 + ax * .12 + cos(F.a) * 1.1 + cx / far * pull, gy = w * 1.3 + ay * .12 + sin(F.a) * 1.1 + cy / far * pull, haste = 1; if (scare) { const sx = b.x - scare[0], sy = b.y - scare[1], s = hypot(sx, sy) || 1; if (s < 60) { gx += sx / s * 5; gy += sy / s * 5; haste = 2.4; } }
      const go = atan2(gy, gx), d = atan2(sin(go - b.a), cos(go - b.a)), step = max(-K.turn * haste * dt, min(K.turn * haste * dt, d)); b.a += step; b.lit += (min(1, Math.abs(step) / dt / K.turn) - b.lit) * min(1, dt * 7); const v = F.v * (1 + .5 * (pull - .5)) * haste; b.x += cos(b.a) * v * dt; b.y += sin(b.a) * v * dt; b.f += dt * (7 + v * .12);
    }
  }
  const layer = (F, cam) => cam * F.pace, inside = (F, cam, W, more) => { const x = F.x - layer(F, cam); return x > -more && x < W + more; };
  return {
    // Behind the walls. `cam`: where the screen begins; `ship`: where it is on it; `z`: pixels for each unit.
    back(what, { cam, W, H, time, ship, z }) {
      const now = what === 'forest' ? 'birds' : 'fish', K = KINDS[now], dt = max(0, min(.05, time - was)); was = time; if (kind !== what) { kind = what; flocks = []; flies = []; wait = 2.5; }
      if (now === 'birds') { if ((wait -= dt) <= 0) { wait = any(...K.every); const way = random() < .65 ? -1 : 1, F = make(K, 0, H * any(.16, .5), way < 0 ? PI : 0, Math.round(any(...K.n))), x = layer(F, cam) + (way < 0 ? W + 50 : -50); for (const b of F.all) b.x += x - F.x; F.x = x; flocks.push(F); } }
      else while (flocks.length < K.shoals) { const a = random() < .5 ? PI : 0, F = make(K, 0, H * any(.25, .72), a, Math.round(any(...K.n))), x = layer(F, cam) + any(0, W); for (const b of F.all) b.x += x; F.x = x; flocks.push(F); }
      flocks = flocks.filter(F => inside(F, cam, W, now === 'birds' ? 90 : 1e9)); A.save(); A.lineCap = 'round'; A.lineJoin = 'round';
      for (const F of flocks) {
        // A shoal that the screen leaves behind comes back by the other side: the sea is full of them.
        const c = layer(F, cam); if (now === 'fish' && !inside(F, cam, W, 130)) { const to = c + (F.x - c < 0 ? W + 110 : -110); for (const b of F.all) b.x += to - F.x; F.x = to; F.y = H * any(.25, .72); }
        if (dt) fly(F, K, dt, now === 'birds' ? [H * .1, H * .55] : [H * .2, H * .8], now === 'fish' && ship ? [ship[0] + c, ship[1]] : null, now === 'birds' ? .3 : 1);
        if (now === 'birds') { A.strokeStyle = K.tone; A.globalAlpha = .4 + F.deep * .28; A.lineWidth = .74; A.beginPath(); for (const b of F.all) { const s = b.s, up = sin(b.f) * s * .75, x = b.x - c, y = b.y; A.moveTo(x - s, y - up); A.quadraticCurveTo(x - s * .4, y - s * .35 - up * .3, x, y); A.quadraticCurveTo(x + s * .4, y - s * .35 - up * .3, x + s, y - up); } A.stroke(); continue; }
        // The side of a fish shines when it turns.
        for (const lit of [0, 1]) for (const [k, a] of [[A, .5 + F.deep * .3], [E, lit ? .55 : .12]]) { k.globalAlpha = a; k.fillStyle = K.tones[lit]; k.beginPath(); for (const b of F.all) { if (b.lit > .42 !== !!lit) continue; const s = b.s * (.8 + F.deep * .5), co = cos(b.a), si = sin(b.a), x = b.x - c, y = b.y, tail = sin(b.f * 1.6) * .3, p = (u, v) => [x + (co * u - si * v) * s, y + (si * u + co * v) * s]; k.moveTo(...p(1, 0)); k.lineTo(...p(.1, -.34)); k.lineTo(...p(-.65, 0)); k.lineTo(...p(-1.1, -.34 + tail)); k.lineTo(...p(-1.1, .34 + tail)); k.lineTo(...p(-.65, 0)); k.lineTo(...p(.1, .34)); k.closePath(); } k.fill(); k.globalAlpha = 1; }
      }
      A.restore();
    },
    // In front of them: the fireflies. Each one goes about by itself, lights up now and then, and flies away if the ship comes near.
    front({ cam, W, H, time, ship, moving, z }) {
      if (!flies.length) flies = Array.from({ length: 72 }, () => ({ x: cam + random() * W, y: H * (.12 + .8 * random()), vx: 0, vy: 0, a: random() * 6.28, f: random() * 6.28, w: any(.55, 1.5), near: any(.72, 1.08) }));
      const dt = moving ? 1 / 60 : 0, px = (z > 2.6 ? 2 : 1) / z; E.save(); E.globalCompositeOperation = 'lighter';
      for (const q of flies) {
        q.a += any(-1, 1) * 5 * dt; q.vx += (cos(q.a) * 13 - q.vx) * dt * 2; q.vy += (sin(q.a) * 11 - q.vy) * dt * 2; let x = q.x - cam * q.near; const span = W + 40; x = ((x + 20) % span + span) % span - 20; if (ship) { const dx = x - ship[0], dy = q.y - ship[1], d = hypot(dx, dy) || 1; if (d < 74) { q.vx += dx / d * 520 * dt; q.vy += dy / d * 520 * dt; } } q.x += q.vx * dt; q.y += q.vy * dt; if (q.y < H * .06) q.a = 1.57; if (q.y > H * .95) q.a = -1.57;
        const glow = max(0, sin(time * q.w * 2 + q.f)) ** 2.4; if (glow < .03) continue; const X = Math.round(x * z) / z, Y = Math.round(q.y * z) / z; E.globalAlpha = glow; E.fillStyle = '#f4ff9a'; E.fillRect(X, Y, px, px); E.globalAlpha = glow * .42; E.fillStyle = '#b8e84a'; E.fillRect(X - px, Y, px * 3, px); E.fillRect(X, Y - px, px, px * 3); E.globalAlpha = glow * .14; E.beginPath(); E.arc(X + px / 2, Y + px / 2, px * 3.4, 0, 7); E.fill();
      } E.restore();
    },
  };
}
