// A ray of light from crystal to crystal (rules/mirrors.js, lightPath): each stretch of it, past the first one, that is drawn by whoever fires it. Always green, as the shots that a crystal sends back in the viewer of its author: that one hurts anybody.
const { cos, sin, hypot, atan2, random } = Math;
export function createTrace({ E, energy, line, lamp, puff, X, Y }) {
  return {
    // Lit. `w`: how thick, as in energy.beam.
    ray(path, w, time, moving, from = 1, hue = 'green') {
      for (let i = from; i < path.length - 1; i++) { const [x, y] = path[i], [u, v] = path[i + 1], far = hypot(u - x, v - y), a = atan2(v - y, u - x); E.save(); E.translate(X(x), Y(y)); E.rotate(a); energy.beam(hue, 0, 0, 1, far, w, time); E.restore(); if (i) energy.burst('green', X(x), Y(y), w * 1.9, time * 9, .9); for (let d = 0; d < far; d += 130) lamp(x + cos(a) * d, y + sin(a) * d, 110, [.5, 1.7, 1], .8); }
      const [x, y] = path.at(-1); if (path.length > from + 1) { energy.burst('green', X(x), Y(y), w * 1.7, -time * 8, .9); if (moving && random() < .6) puff({ look: 'spark', c: '#8dffbf', x, y, vx: (random() - .5) * 190, vy: (random() - .5) * 190, life: .3 }); }
    },
    // While it only aims: the same dots as its first stretch. `u`: how near it is to firing.
    dots(path, u, time, from = 1, tone = '#7dffb8') { for (let i = from; i < path.length - 1; i++) { const [x, y] = path[i], [p, q] = path[i + 1], far = hypot(p - x, q - y) || 1, c = (p - x) / far, s = (q - y) / far; E.globalAlpha = .3 + u * .6; for (let d = (time * 70) % 13; d < far - 6; d += 13) line(E, X(x + c * d), Y(y + s * d), X(x + c * (d + 6)), Y(y + s * (d + 6)), tone, 1 + u); } E.globalAlpha = 1; },
  };
}
