// The finger as a stick, in plain numbers, so that it can be tested without a screen.
// Full speed is far from the start and grows with the screen: on a tablet the hand moves more than on a phone.
export const FEELS = [['Calm', 1.4], ['Normal', 1], ['Quick', .65]];
const DEAD = .12, CURVE = 1.4, LANE = .16; // still zone, how slowly it starts, and how much of an angle still counts as straight
export const reachOf = (w, h, feel = 1) => Math.round(Math.max(56, Math.min(84, Math.min(w, h) * .11)) * FEELS[feel][1]);
export function steer(dx, dy, reach) {
  const d = Math.hypot(dx, dy), n = (d / reach - DEAD) / (1 - DEAD); if (n <= 0) return { x: 0, y: 0 };
  const lane = v => Math.sign(v) * Math.max(0, Math.abs(v) - LANE), x = lane(dx / d), y = lane(dy / d), k = Math.min(1, n) ** CURVE / Math.hypot(x, y); return { x: x * k, y: y * k };
}
// Moves the finger. Past the edge the whole stick goes with it, so that turning back answers at once.
export function drag(t, x, y) { t.dx = x - t.x; t.dy = y - t.y; const d = Math.hypot(t.dx, t.dy), k = t.reach / d; if (d > t.reach) { t.x += t.dx * (1 - k); t.y += t.dy * (1 - k); t.dx *= k; t.dy *= k; } return t; }
