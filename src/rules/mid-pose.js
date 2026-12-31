// How the ships of the middle move: the author's own choreography (scripts/midboss.py says from which package), number by number. No drawing and no game here.
// A turn lasts six seconds of its clock: it waits (until 1.04), it warns (2.2), it attacks (4.4), it is left open (5.64) and it goes back.
// The author's stage has 1200 × 560; the ship flies at the right, looking to the left, and its body is 100 units wide in its own measures. `KX`, `KY`: how much of that stage there is here, across and upwards.
const { sin, cos, PI, max, min, hypot } = Math, TAU = 2 * PI, D = PI / 180;
export const lim = (n, a = 0, b = 1) => max(a, min(b, n)), ramp = (x, a, b) => { x = lim((x - a) / (b - a)); return x * x * (3 - 2 * x); }, win = (x, a, b, c, d) => ramp(x, a, b) * (1 - ramp(x, c, d)), turn = (x, y, r) => [x * cos(r) - y * sin(r), x * sin(r) + y * cos(r)];
export const TURN = 6, WARN = 1.04, GO = 2.2, OPEN = 4.4, HOME = 885;
// A point of the ship, in the measures of the stage. The ship keeps its shape however narrow the stage is.
export const point = (b, x, y) => { const [u, v] = turn(x * b.scale, y * b.scale, b.rot); return [u / b.kx + b.x, v / b.ky + b.y]; };
// `s`: its record in data/midbosses.js. Q warns, F attacks, U is open, P is the whole of the blow; W, V and B, its breath. `stack`: its pieces in the order in which they are drawn; `tips`, where its weapons end; `marks`, what else of it hurts.
export function rig(s, time, size = 1, kx = 1, ky = 1) {
  const t = (time % TURN + TURN) % TURN, n = s.n, a = TAU * t / 6, Q = win(t, 1.04, 2.14, 2.22, 2.66), F = win(t, 2.05, 2.35, 3.98, 4.4), U = win(t, 4.22, 4.45, 5.48, 5.79), P = win(t, 1.04, 2.12, 3.92, 4.43), W = sin(2 * a + .41 * n), V = cos(3 * a), B = sin(a * 4 + n), nodes = [], tips = [], marks = [];
  let X = 910 + 28 * cos(a + .43 * n) + 18 * Q, Y = 279 + 42 * W, rot = .042 * V;
  const A = (j, x, y, w, r = 0, side = 1, behind = false, alpha = 1) => { const [pw, ph, u, v] = s.parts[j], part = { part: j, x, y, w, h: w * ph / pw, r: r * D, side, pivot: [u, v], behind, alpha }; nodes.push(part); return part; };
  const local = (b, u, v) => { const [x, y] = turn((u - b.pivot[0]) * b.w, b.side * (v - b.pivot[1]) * b.h, b.r); return [x + b.x, y + b.y]; }, pin = (b, u, v) => tips.push(local(b, u, v)), recoil = (z, gap = .38) => win(t, z, z + .08, z + .095, z + gap - .01), strike = (a, b, c, d) => win(t, a, b, c, d);
  const wings = (j, x, y, width, offset, exc, freq) => { const r = offset + exc * sin(a * freq) + 12 * Q; A(j, x + 5, y - 2, width * .94, r - 25 + 6 * cos(a * freq), 1, true, .83); return A(j, x, y, width, r); };
  const lock = win(t, .9, 1.37, 4.16, 4.58); X = X * (1 - lock) + (HOME + 32 * Q) * lock; Y = Y * (1 - lock) + 280 * lock; rot *= 1 - .88 * lock; const BOTH = [-1, 1], TWO = [1, -1];
  switch (n) {
    case 1: { const h = strike(2.2, 2.82, 3.06, 4.19); X -= 718 * h; for (const d of TWO) pin(A(1, 10, d * -8, 68, d * (-4 + 6 * B + 29 * Q - 14 * h - 9 * U), d, d === -1), .015, .52); A(2, 10, -8, 17, 360 * t + 720 * P); break; }
    case 2: { for (const d of BOTH) A(2, 7 - 42 * P, -d * (28 + 21 * P), 15, d * (90 * P + 5 * W), 1, !P); const q = A(1, 6 * (recoil(2.2) + recoil(3.12)), 0, 64, -9 * W * (1 - P) - 27 * U); pin(q, .01, .34); pin(q, .01, .69); break; }
    case 3: { const e = strike(2.19, 2.9, 3.23, 4.32), r = -9 + 9 * W + 51 * P - 89 * F * ramp(t, 2.42, 3.45); X -= 641 * e; Y += -91 * P + 180 * win(t, 2.62, 3.48, 3.58, 4.26); const [x, y] = local(A(2, -26, 9, 47, r), .14, .56); A(1, x, y, 48, 720 * t + 2520 * ramp(t, 1, 4.2)); marks.push([x, y, 21]); tips.push([x, y]); break; }
    case 4: { const h = win(t, 2.16, 2.23, 3.95, 4.21); A(1, -21 + 8 * Q, -7, 42, -5 + 6 * W, 1, true, 1 - h); A(2, 15, 2, 26, -720 * ramp(t, 2.2, 3.16) + 720 * ramp(t, 3.16, 4.16) - 360 * t / 6); tips.push([14, 2]); break; }
    case 5: { const h = strike(2.71, 3.12, 3.33, 4.19), opening = 22 + 3 * B + 33 * win(t, 1.03, 2.16, 2.85, 3.17) + 12 * U - 13 * h; X -= 661 * h; for (const d of TWO) pin(A(1, -24, -10 * d, 45, d * (opening - 15), d, d === 1), .09, .96); break; }
    case 6: { for (const d of BOTH) pin(A(1, 26, d * 8, 53, d * (12 + 12 * P + 11 * cos(3 * a + d * .45)), d, true), .98, .44); A(2, 6, 6, 17 + 4 * Q, 6 * B, 1, false, (1 - win(t, 2.23, 2.55, 4.64, 5.38)) * .94); break; }
    case 7: { for (const d of BOTH) pin(A(1, -6, -d * 7, 60, d * (18 - 4 * W - 36 * P + 12 * U), d, d < 0), .98, 0); A(2, -17, 0, 13 + Q * 4, 0, 1, false, .86 * (1 - P)); break; }
    case 8: { A(1, -25, 0, 55, 180 * t + 360 * ramp(t, 1.04, 4.21)); let d = a * 2 + 2.6; for (let j = 0; j < 3; j++, d += TAU / 3) { const u = 32 + 9 * P; A(2, -25 + u * cos(d), u * sin(d), 12, 720 * t, 1, false, 1 - F); } break; }
    case 9: { for (const d of BOTH) pin(A(1, 10 - 16 * Q, -d * (6 + 5 * F), 53, d * (19 + 7 * V - 18 * Q + 18 * F), d), .03, .54); break; }
    case 10: { wings(1, -6, 0, 63, 4 - 13 * P, 13, 5); A(1, -9, 7, 48, -8 + 9 * V - 12 * F, -1, true); A(2, -5, 0, 14 + 4 * Q, -60 * t); Y -= 90 * P; break; }
    case 11: { const kick = 6 * (recoil(2.2) + recoil(2.62) + recoil(3.04)); pin(A(1, -12 + kick, 4, 58, -4 - 10 * P + 3 * W + kick * .8), .07, .5); X += kick; break; }
    case 12: { pin(A(1, -3, 0, 62 + 9 * P, 7 * W * (1 - P) - 24 * U), .16, .5); A(2, -54, 0, 19, a * 180 / PI, 1, false, 1 - win(t, 2.07, 2.29, 4.53, 5.08)); break; }
    case 13: { for (const d of BOTH) pin(A(1, 13, -d * 9, 58, d * (5 + 14 * cos(3 * a + d) + 22 * Q - 12 * F), d, true), .78, .06); A(2, -22, 3, 13 + 13 * Q, t * 180, 1, true, 1 - F); break; }
    case 14: { for (const d of BOTH) { A(1, -6, -d * 2, 51, d * (16 + 5 * B - 30 * P), d, true); A(1, 8, -d * 6, 39, d * (21 + 9 * W - 7 * P), d); } break; }
    case 15: { const beat = recoil(2.2, .43) + recoil(2.63, .43) + recoil(3.06, .43); Y += P * (-104 + 104 * ramp(t, 2.29, 2.58) + 104 * ramp(t, 2.72, 3.01)); wings(1, -2, 9, 59, 3 + 31 * beat - 20 * P, 9, 3); X += 5 * beat; A(2, -38, 12, 39, -6 * B, 1, true, 1 - P); break; }
    case 16: { const p = win(t, 1.16, 1.64, 4.12, 4.59); A(1, -9, 0, 57 - 20 * U, a * 360 / PI + 40 * P); for (const d of BOTH) A(2, 13 + 5 * V, d * (33 + 5 * W), 15, d * 9 * B, 1, false, 1 - p); break; }
    case 17: { const u = strike(2.21, 2.56, 2.65, 3.13), v = strike(3.14, 3.5, 3.64, 4.36); X -= 664 * (u + v); Y += -95 * P + 190 * win(t, 2.68, 3.13, 3.76, 4.32); pin(A(2, -11, 15, 40, -36 + 51 * (u + v) + 10 * Q + 6 * B), .013, .97); wings(1, -4, -14, 46, -7 - 12 * P, 21, 14); break; }
    case 18: { const h = win(t, 1.7, 2.45, 4.58, 5.46); wings(1, -16, -12, 49, -2, 22, 12); A(2, 17, 1, 25 + 5 * Q, 12 * V, 1, false, 1 - h); rot += P * .10; break; }
    case 19: { for (const d of BOTH) pin(A(1, -31, d * 9, 42, -d * (14 + 6 * cos(3 * a) + 37 * P), d, d === -1), .1, .48); A(2, -51, 0, 19, -6 * W, 1, true, .94 * (1 - F)); break; }
    case 20: { const r = 19 * P - 38 * ramp(t, 2.27, 4.01) + 38 * ramp(t, 4.1, 4.75); for (const d of BOTH) A(1, 26, d * 16, 44, -d * (14 + 6 * B + 41 * P), 1, true); A(2, -38, 0, 21, 360 * t / 3 + 240 * P); rot += r * D * .24; break; }
    case 21: { A(1, -11, 2, 44, 19 + 9 * W - 27 * P, 1, true); A(1, -9, 5, 39, 9 + 14 * V - 10 * Q, -1); A(2, -37, 6, 16, 6 * W, 1, true, 1 - F); rot += .10 * P - .2 * F; break; }
    case 22: { for (const d of BOTH) pin(A(1, 5, d * 12, 59, -d * (18 + 5 * V + 34 * P), 1, d < 0), .14, .48); A(2, -30, 1, 15 + 9 * Q, 0, 1, false, 1 - win(t, 2.15, 2.29, 4.49, 5.39)); break; }
    case 23: { const r = recoil(2.2) + recoil(2.61) + recoil(3.02), m = A(1, 10 + 6 * r, 3, 52, -1 + 4 * V + 11 * ramp(t, 2.25, 2.66) - 22 * ramp(t, 2.7, 3.06) + 11 * ramp(t, 3.61, 4)); for (const j of [.16, .39, .61]) pin(m, .047, j); X += r * 5; break; }
    case 24: { const e = win(t, 2.53, 3.16, 3.51, 4.29); X -= 300 * e; for (const d of BOTH) pin(A(1, -8, d * 11, 46, -d * (18 + 5 * V + 36 * Q + 9 * F - 26 * e), -d, d === -1), .08, .42); A(2, 20, 3, 20, 4 * B, 1, false, 1 - P); break; }
  }
  const [bw, bh] = s.parts[0], base = { part: 0, x: 0, y: 0, w: 100, h: 100 * bh / bw, r: 0, side: 1, pivot: [.5, .5], alpha: 1 };
  return { n, t, a, x: X, y: Y, rot, scale: s.span / 100 * size, kx, ky, Q, F, U, P, W, B, V, tips, marks, stack: [...nodes.filter(p => p.behind), base, ...nodes.filter(p => !p.behind)] };
}
// Whether a point, in the units of the game from its middle, is on it: its hull is an oval, and `marks` are what sticks out of it.
export function onHull(s, b, u, v, r = 8, side = 1) { const [x, y] = turn(u * side / b.scale, v / b.scale, -b.rot), [w, h] = s.parts[0], q = r / b.scale; return (x / (42 + q)) ** 2 + (y / (39 * h / w + q)) ** 2 < 1 || b.marks.some(([a, d, R]) => hypot(x - a, y - d) < R + q); }
