// The large bosses are puppets: their picture is cut along its own joints and each piece moves by itself, hung from the one before (arm, claw, finger).
// Nothing is drawn again: at rest, the pieces put together are the author's picture, pixel by pixel. What is cut, and how it moves, is in limbs.js.
import { canvas } from './pictures.js';
const TAU = Math.PI * 2, KEYS = ['a', 'n', 'e'], frac = v => v - Math.floor(v), ease = v => v * v * (3 - 2 * v);
const inside = (poly, x, y) => { let odd = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [c, d] = poly[j]; if (b > y !== d > y && x < (c - a) * (y - b) / (d - b) + a) odd = !odd; } return odd; };
// Matrices: [a, b, c, d, e, f], as the canvas has them.
const mul = (m, n) => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const put = (m, [x, y]) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]], turned = (a, [x, y], [u, v] = [x, y], z = 1) => { const c = Math.cos(a) * z, s = Math.sin(a) * z; return [c, s, -s, c, u - c * x + s * y, v - s * x - c * y]; }, STILL = [1, 0, 0, 1, 0, 0];

// Cuts the picture. Each pixel goes to the first piece of the list that claims it; the disc of a hinge stays in both sides, so that no gap opens.
export function carve(r, limbs) {
  const w = r.a.width, h = r.a.height, px = ([x, y]) => [x * w / 100, y * h / 100], owner = new Uint8Array(w * h), data = KEYS.map(q => r[q].getContext('2d').getImageData(0, 0, w, h).data), solid = i => data[0][i * 4 + 3] || data[2][i * 4 + 3];
  const parts = limbs.map(l => ({ ...l, at: px(l.at), to: l.to && px(l.to), R: (l.r || 0) * w / 100, poly: l.cut?.map(px), ball: l.ball && [...px(l.ball), l.ball[2] * w / 100] })), ids = new Map(parts.map((p, i) => [p.id, i + 1])), list = parts.map(() => []), rest = new Uint8Array(w * h);
  const each = (x0, y0, x1, y1, f) => { for (let y = Math.max(0, Math.floor(y0)); y < Math.min(h, y1); y++) for (let x = Math.max(0, Math.floor(x0)); x < Math.min(w, x1); x++) f(x, y, y * w + x); };
  parts.forEach((p, n) => { const box = p.ball ? [p.ball[0] - p.ball[2], p.ball[1] - p.ball[2], p.ball[0] + p.ball[2], p.ball[1] + p.ball[2]] : [Math.min(...p.poly.map(q => q[0])), Math.min(...p.poly.map(q => q[1])), Math.max(...p.poly.map(q => q[0])), Math.max(...p.poly.map(q => q[1]))]; each(...box, (x, y, i) => { if (owner[i] || !solid(i) || !(p.ball ? (x + .5 - p.ball[0]) ** 2 + (y + .5 - p.ball[1]) ** 2 < p.ball[2] ** 2 : inside(p.poly, x + .5, y + .5))) return; owner[i] = n + 1; list[n].push(i); if (p.keep) (p.on ? list[ids.get(p.on) - 1] : null)?.push(i) ?? (rest[i] = 1); }); });
  // Splinters that a cut has left loose go with the piece they touch.
  let all = 0; for (let i = 0; i < w * h; i++) if (solid(i)) all++; const seen = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) { if (seen[i] || owner[i] || !solid(i)) continue; const bit = [i], near = new Map(); seen[i] = 1; for (let q = 0; q < bit.length; q++) { const x = bit[q] % w; for (const [u, v] of [[-1, 0], [1, 0], [0, -w], [0, w]]) { const t = bit[q] + u + v; if (x + u < 0 || x + u >= w || t < 0 || t >= w * h || !solid(t)) continue; if (owner[t]) near.set(owner[t], (near.get(owner[t]) || 0) + 1); else if (!seen[t]) { seen[t] = 1; bit.push(t); } } } if (bit.length > all * .02 || !near.size) continue; const to = [...near].sort((a, b) => b[1] - a[1])[0][0]; for (const t of bit) { owner[t] = to; list[to - 1].push(t); } }
  parts.forEach((p, n) => { if (!p.R) return; const up = p.on ? ids.get(p.on) : 0; each(p.at[0] - p.R, p.at[1] - p.R, p.at[0] + p.R, p.at[1] + p.R, (x, y, i) => { if (!solid(i) || (x + .5 - p.at[0]) ** 2 + (y + .5 - p.at[1]) ** 2 >= p.R ** 2) return; if (owner[i] === n + 1) up ? list[up - 1].push(i) : rest[i] = 1; else if (owner[i] === up) list[n].push(i); }); });
  parts.forEach((p, n) => { const lap = p.lap?.map(px); if (lap) for (let i = 0; i < w * h; i++) if (!owner[i] && solid(i) && inside(lap, i % w + .5, (i / w | 0) + .5)) list[n].push(i); });
  // What a piece uncovers when it moves goes on with what is round it, from its edge inwards.
  const heal = all => { const left = new Set(all); let ring = all; while (left.size) { const now = []; for (const i of ring) { if (!left.has(i)) continue; const sum = data.map(() => [0, 0, 0, 0]); let n = 0; for (let v = -3; v < 4; v++) for (let u = -3; u < 4; u++) { const t = i + v * w + u; if (t < 0 || t >= w * h || left.has(t) || !solid(t)) continue; n++; data.forEach((d, k) => { for (let q = 0; q < 4; q++) sum[k][q] += d[t * 4 + q]; }); } if (n > 9) now.push([i, sum, n]); } if (!now.length) break; for (const [i, sum, n] of now) { left.delete(i); rest[i] = 1; data.forEach((d, k) => { for (let q = 0; q < 4; q++) d[i * 4 + q] = sum[k][q] / n; }); } ring = [...left]; } };
  const sheet = all => { let x0 = w, y0 = h, x1 = 0, y1 = 0; for (const i of all) { const x = i % w, y = i / w | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } if (x1 < x0) return null; const W = x1 - x0 + 3, H = y1 - y0 + 3, o = { x: x0 - 1, y: y0 - 1, w: W, h: H }; KEYS.forEach((q, k) => { const c = o[q] = canvas(W, H), t = c.getContext('2d'), img = t.createImageData(W, H), from = new Uint32Array(data[k].buffer), d = new Uint32Array(img.data.buffer); for (const i of all) d[((i / w | 0) - y0 + 1) * W + i % w - x0 + 1] = from[i]; t.putImageData(img, 0, 0); }); return o; };
  parts.forEach((p, n) => { p.pic = sheet(list[n]); delete p.poly; }); parts.forEach((p, n) => p.fill && heal(list[n]));
  const trunk = []; for (let i = 0; i < w * h; i++) if ((!owner[i] || rest[i]) && solid(i)) trunk.push(i);
  return { parts, ids, trunk: sheet(trunk), w, h };
}
// How far each one has gone, now: angle, displacement (in hundredths of the width), size and light.
const WAYS = {
  swing: (t, [amp, every, at = 0]) => ({ a: amp * Math.sin((t / every + at) * TAU) }), jaw: (t, [amp, every, at = 0]) => ({ a: amp * (.5 - .5 * Math.cos((t / every + at) * TAU)) }), spin: (t, [turns, every]) => ({ a: t / every * TAU * turns }),
  // Opens little by little, waits and shuts at once.
  snap: (t, [amp, every, at = 0]) => { const u = frac(t / every + at); return { a: amp * (u < .55 ? ease(u / .55) : u < .72 ? 1 + .06 * Math.sin(u * 180) : u < .78 ? 1 - (u - .72) / .06 : 0) }; },
  // Goes out at once and comes back slowly.
  shoot: (t, [dx, dy, every, at = 0]) => { const u = frac(t / every + at), k = u < .06 ? u / .06 : u < .2 ? 1 : 1 - ease((u - .2) / .8); return { x: dx * k, y: dy * k }; }, slide: (t, [dx, dy, every, at = 0]) => { const k = .5 - .5 * Math.cos((t / every + at) * TAU); return { x: dx * k, y: dy * k }; },
  float: (t, [far, amp, every, at = 0]) => { const q = (t / every + at) * TAU; return { x: far * .5 * Math.cos(q * .7 + 1), y: far * Math.sin(q), a: amp * Math.sin(q * .8 + 2) }; }, drill: (t, [far, every]) => ({ x: far * Math.sin(t / every * TAU), y: far * .35 * Math.sin(t / every * 2.7 * TAU) }),
  // The arms and the claws of the Mantis. Its owner says how far the arms are stretched (`reach`) and how far each claw is from its nose (`open`); at rest they breathe and snap by themselves.
  arm: (t, [most, amp, every, at], pose) => { const k = pose.reach || 0; return { a: most * k + amp * (1 - k) * Math.sin((t / every + at) * TAU) }; }, claw: (t, [side, lean, most, amp, every, at], pose) => { const k = pose.reach || 0; return { a: k * (side * ((pose.open || 0) + lean) - most) + (1 - k) * WAYS.snap(t, [amp, every, at]).a }; },
  // As far as its owner says, from 0 to 1: it turns, or it is seen shorter and shorter, as something that comes towards us.
  gape: (t, [amp], pose) => ({ a: amp * pose }), fold: (t, [least], pose) => ({ tall: 1 + (least - 1) * pose }),
  spark: (t, [every, at = 0]) => { const u = frac(t / every + at); return { light: u > .72 ? 0 : .55 + .45 * Math.sin(t * 61 + at * 9) * Math.sin(t * 37) }; }, pulse: (t, [amp, every, at = 0]) => { const u = frac(t / every + at), k = Math.exp(-((u - .12) ** 2) / .004) + .6 * Math.exp(-((u - .34) ** 2) / .006); return { z: 1 - amp * (1 - Math.min(1, k)) }; },
};
// Draws it round the middle of the picture. `k`: units per pixel. `aim`: where its guns look, in the units of the picture.
export function perform(ctx, s, time, k, keys, aim, pose = 0) {
  const { parts, ids, w, h } = s, mats = [], S = w / 100;
  const matOf = n => mats[n] ||= (() => {
    const p = parts[n], up = p.on ? matOf(ids.get(p.on) - 1) : STILL, [way, ...go] = p.go || []; p.light = 1;
    // A piston: its cylinder looks at the end of its rod, and its rod at the root of the cylinder.
    if (way === 'cylinder' || way === 'rod') { const far = put(matOf(ids.get(p.tip) - 1), p.to), near = put(p.on ? up : STILL, p.at), was = Math.atan2(p.to[1] - p.at[1], p.to[0] - p.at[0]), now = Math.atan2(far[1] - near[1], far[0] - near[0]); p.gap = Math.hypot(far[0] - near[0], far[1] - near[1]) - Math.hypot(p.to[0] - p.at[0], p.to[1] - p.at[1]); return way === 'cylinder' ? turned(now - was, p.at, near) : turned(now - was, p.to, far); }
    if (way === 'aim') { const [most] = go, want = aim ? Math.max(-most, Math.min(most, Math.atan2(aim[1] - p.at[1] + h / 2, aim[0] - p.at[0] + w / 2))) : most * .5 * Math.sin(time * .9 + n); p.eye = (p.eye ?? 0) + (want - (p.eye ?? 0)) * .07; return mul(up, turned(p.eye, p.at)); }
    const { a = 0, x = 0, y = 0, z = 1, light = 1, tall = 1 } = way ? WAYS[way](time, go, pose) : {}; p.light = light; const m = mul(up, turned(a, p.at, [p.at[0] + x * S, p.at[1] + y * S], z)); return tall === 1 ? m : mul(m, [1, 0, 0, tall, 0, p.at[1] * (1 - tall)]);
  })();
  const show = (o, m, light = 1, slice) => { if (!o || light <= 0) return; for (const q of keys) { const c = ctx[q]; c.save(); c.transform(k, 0, 0, k, 0, 0); c.transform(m[0], m[1], m[2], m[3], m[4] - w / 2, m[5] - h / 2); if (light < 1) c.globalAlpha *= light; slice ? c.drawImage(o[q], slice[0], 0, slice[1], o.h, o.x + slice[0], o.y, slice[1], o.h) : c.drawImage(o[q], o.x, o.y); c.restore(); } };
  const one = (p, n) => { const m = matOf(n); if (p.echo) { const [x, y] = p.echo; show(p.pic, mul(m, [1, 0, 0, 1, x * S, y * h / 100]), p.light); } if (p.rod) { const [a, b] = [p.rod[0] * S, p.rod[1] * S]; for (let i = 1; i <= 4; i++) show(p.pic, mul(m, [1, 0, 0, 1, -(b - a) * i, 0]), 1, [a - p.pic.x, b - a + 1]); } show(p.pic, m, p.light); };
  parts.forEach((p, n) => p.under && one(p, n)); show(s.trunk, STILL); parts.forEach((p, n) => !p.under && one(p, n));
}
