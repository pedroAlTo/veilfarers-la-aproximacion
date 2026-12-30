// How the body of the Leviathan is at each moment, from the author's own code (articulacion.js of his package): a chain of ten pieces from the throat to the tail, the head and the jaw on one hinge, and two arms. The rules and the drawing use the same one.
//   `f.m`: `a`, its slow clock, in radians; `strike`, `pull`, `wave`, `charge`, `gape`, `aim`: from 0 to 1, how much it lunges, draws back, breathes, shines, opens its mouth and lifts its head to breathe along the hall; `swim`: how stretched it is: from 0, coiled up, to 1, as long as a snake, with its body waving behind its head. Whenever it goes forward, its arms are pressed against its body.
// The hinge of the jaw is always at f.x, f.y; everything else hangs from there. Places come in units of the world and `a` in radians.
import { LEVIATHAN as V, LEVIATHAN_RIG as R } from '../data/index.js';
const { sin, cos, hypot, atan2 } = Math, off = a => atan2(sin(a), cos(a));
export const mood = () => ({ a: 0, strike: 0, pull: 0, wave: 0, charge: 0, gape: .34, aim: 0, swim: 0 });
// Which way each piece goes to the next one, in the sheet.
export const WAY = R.body.map(([, x, y], i) => { const n = R.body[i + 1]; return n ? atan2(n[2] - y, n[1] - x) : .4; });
const from = (p, u, v) => ({ x: p.x + p.s * (u * cos(p.a) - v * sin(p.a)), y: p.y + p.s * (u * sin(p.a) + v * cos(p.a)) });
function chain(list, p, s, angle) { const out = []; list.forEach(([id, x, y], i) => { if (i) p = from(out[i - 1], x - list[i - 1][1], y - list[i - 1][2]); out.push({ id, x: p.x, y: p.y, s, a: angle(i, out) }); }); return out; }
// Swimming: the wave that runs along it, from its head to its tail.
const curl = (f, i) => (.13 + .03 * i) * sin(f.t * 2.7 - i * .74), FOLD = [[-.62, -2.5, -1.8], [-2, -3, -2.6]];
export function poseOf(f) {
  const { a, strike, pull, wave, gape, swim, aim } = f.m, still = 1 - swim;
  const body = chain(R.body, { x: 0, y: 0 }, 1, i => {
    const l = i / 9, d = 2 * a - i * .57, bend = (.052 + .094 * l * l) * sin(d) + (.019 + .023 * l) * cos(a - i * .78) + (1 - l) * (.088 * strike - .072 * pull + .084 * wave);
    return bend * still + swim * off(curl(f, i) + (i > 8 ? .62 : 0) - WAY[i]);
  });
  const pin = (n, i, key) => { const [x, y] = R.local[key]; return from(body[i], x - R.body[i][1], y - R.body[i][2]); }, S = body[2].a, tuck = Math.max(swim, .9 * strike), fold = (j, i, a) => a * (1 - tuck) + tuck * (S + WAY[2] + FOLD[j][i] + .05 * sin(f.t * 2.7 - 1.6 - i * .5));
  const near = chain(R.near, pin(0, 2, 'near'), R.local.near[2], i => fold(0, i, [S + .056 * sin(2 * a - .46) + .24 * strike, S + .134 * sin(2 * a - 1.11) + .53 * strike - .17 * pull, S + .162 * sin(2 * a - 1.74) + .35 * strike + .07 * pull][i]));
  const far = chain(R.far, pin(0, 2, 'far'), R.local.far[2], i => fold(1, i, [S - .07 + .09 * sin(2 * a - 1.28) + .18 * strike, S - .19 + .14 * sin(2 * a - .78) + .23 * strike, S - .13 + .18 * sin(2 * a - .46) + .11 * strike][i]));
  const o = pin(0, 0, 'head'), tilt = still * (-.156 + .03 * sin(a * 2 + .9) + .14 * pull + .025 * wave - .035 * strike + V.lift * aim) + body[0].a * still + swim * curl(f, -1), skull = tilt + R.opening[0] * gape, jaw = tilt + R.rest + R.opening[1] * gape, Z = V.z;
  const set = p => ({ ...p, x: f.x + (p.x - o.x) * Z, y: f.y + (p.y - o.y) * Z, s: p.s * Z }), k = R.local.head[2] * Z, at = (u, v, w) => ({ x: f.x + k * (u * cos(w) - v * sin(w)), y: f.y + k * (u * sin(w) + v * cos(w)) });
  // Which way the mouth looks: from its root to the middle of what there is between its two lips.
  const lip = at(-255, 48, skull), chin = at(-228, 104, jaw), root = at(-14, 34, (skull + jaw) / 2), way = [(lip.x + chin.x) / 2 - root.x, (lip.y + chin.y) / 2 - root.y], deep = hypot(...way);
  return { jet: { ...root, dx: way[0] / deep, dy: way[1] / deep, deep, half: hypot(lip.x - chin.x, lip.y - chin.y) / 2 }, body: body.map(set), near: near.map(set), far: far.map(set), k, skull, jaw, at, eye: at(R.eye[0] - R.skull[0], R.eye[1] - R.skull[1], skull), bite: at(-273, 65, skull), throat: at(-150, 60, (skull + jaw) / 2), mouth: at(-239, 91, (skull + jaw) / 2) };
}
// How thick it is round each joint of its body, in units, and what its skull and its crest take: across and down from the hinge, and radius.
export const THICK = [56, 70, 82, 78, 70, 62, 46, 32, 20, 26], CREST = [[42, -60, 46], [104, -34, 52], [150, -92, 34]], FACE = [[-96, -8, 24], [-52, -22, 38], [0, -20, 42], [-60, 38, 26]];
export const rounds = (P, list) => list.map(([x, y, r]) => { const q = P.at(x / P.k, y / P.k, P.skull); return { ...q, r }; });
// Its body, as circles: each joint and the middle of what goes to the next one.
export const trunk = P => P.body.flatMap((n, i) => { const m = P.body[i + 1]; return m ? [{ x: n.x, y: n.y, r: THICK[i] }, { x: (n.x + m.x) / 2, y: (n.y + m.y) / 2, r: (THICK[i] + THICK[i + 1]) / 2 }] : [{ x: n.x, y: n.y, r: THICK[i] }]; });
// Stretched, its pieces do not reach one another: under them go more of the same ones, each at a joint, so much further along its body and at that size. The two that curl its tail give way to them.
const LINKS = [[6, 8, -30, .62], [5, 8, -60, .6], [6, 7, -40, .86], [5, 7, -60, .86], [5, 7, -130, .9], [5, 6, -50, .95], [5, 5, -105, 1.04], [3, 3, -75, 1.03], [2, 1, 150, 1]];
export const CURLED = i => i === 7 || i === 8;
export const links = P => LINKS.map(([j, i, on, k]) => { const n = P.body[i], m = P.body[i + 1], t = atan2(m.y - n.y, m.x - n.x); return { id: R.body[j][0], x: n.x + cos(t) * on * n.s, y: n.y + sin(t) * on * n.s, s: n.s * k, a: t - WAY[j] }; });
export const within = (list, x, y, r = 0) => list.some(q => hypot(q.x - x, q.y - y) < q.r + r);
