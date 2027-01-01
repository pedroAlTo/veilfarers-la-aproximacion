// Chapter Two, Dead Reckoning: the same scenes by two ways. `S.route` says which: 'belt', the miners, or 'graveyard', the buoy.
// Three stops: those who sleep, the lamp and the deal. Then the boss, the table and an echo.
import { STAGE } from '../data/index.js';
import { TWO } from '../story/chapter-two.js';
import { TILE, MID, REGION_W, MAP_H, arena, boxHits, flow, downhill } from './world.js';
import { emit, boss, edge } from './game.js';
import { say, hang, at, away, doorway, stepDone, HOUR } from './tale.js';
import { keep, idle as rested } from './tale-save.js';
import { inside } from './tale-one.js';
import { tr } from '../lang/index.js';
const SLEEPERS = [63, 141], LAMP = [104, 48];
// `lamp.need`: seconds of the ship's own fire on it, almost in a row, once everybody has said what they think. It is not an enemy: nothing aims at it.
export const WAKING = { reach: 120, time: 17, noise: 1.9 }, BEACON = { reach: 430, near: 330, far: 620, need: 3.2, r: 46 }, HUNTER = 15 * 60, LATER = 150;
const STILL = ['commerce', 'mercy', 'scrap', 'loco', 'ark', 'bulwark', 'tempest', 'cryos', 'seraph', 'ironbore'];
// Free water near a place that the ship can reach.
function clear(g, x, y, map, w = 62, h = 30) { for (let i = 0; i < 260; i++) { const a = i * 2.4, d = i * 2.6, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d, tx = Math.floor(px / TILE) - map.x0, ty = Math.floor(py / TILE) - map.y0; if (tx > 1 && ty > 1 && tx < map.W - 1 && ty < map.H - 1 && map.dist[ty * map.W + tx] > 0 && !boxHits(g.world, px, py, w, h)) return { x: px, y: py }; } return null; }
export const two = {
  enter(g, S) {
    const A = S.route === 'belt'; S.min = S.cap = HOUR; g.want = A ? 'quebranta' : 'almirante'; const p = g.player, map = flow(g.world, Math.floor(p.x / TILE), Math.floor(p.y / TILE), REGION_W, MAP_H), spot = (x, y, w, h) => { const q = at(g, x, y); return clear(g, q.x, q.y, map, w, h) || q; };
    // It follows them, fifteen minutes behind: more if the dock was left at once.
    g.slain = false; g.woken = false; g.doom = g.time + HUNTER + (S.flags.dock === 'neither' ? LATER : 0);
    const nine = S.flags.dock !== 'shuttle', more = S.flags.dock !== 'repeater', hulls = [], put = (x, y, o) => { const q = clear(g, ...Object.values(at(g, x, y)), map); if (q && !hulls.some(h => Math.hypot(h.x - q.x, h.y - q.y) < 150)) hulls.push({ ...q, seed: hulls.length * 1.3, ...o }); };
    if (nine) put(30, 84, { ship: 'nine' }); const list = [[36, 70], [26, 100], [48, 122], [44, 96], [84, 126], [90, 88], [120, 70], [128, 100], [60, 60], [76, 104]]; (more ? list : list.slice(0, 3)).forEach(([x, y], i) => put(x, y, { ship: STILL[i % STILL.length], back: i % 3 === 1 }));
    const lamp = spot(...LAMP, 96, 62), crowd = []; for (let i = 0; i < 26 && crowd.length < 13; i++) { const a = i * 2.4, d = 120 + i * 13, x = lamp.x + Math.cos(a) * d * 1.35, y = lamp.y + Math.sin(a) * d * .8; if (!boxHits(g.world, x, y, 30, 12) && !crowd.some(q => Math.hypot(q.x - x, q.y - y) < 74)) crowd.push({ x, y, ship: STILL[(i * 7) % STILL.length], seed: i * .9, vx: Math.cos(a), vy: Math.sin(a) * .7, gone: 0 }); }
    g.places = { hulls, sleepers: { ...spot(...SLEEPERS, 60, 34), charge: 0 }, lamp: { ...lamp, hurt: 0, on: true, t: 0, crowd, voice: 0 }, launch: null };
    if (S.at === 'fly') { S.wait = 6; return; }
    S.at = 'debt'; say(g, TWO.debt, () => { S.at = 'fly'; S.wait = A ? 2.5 : 9; S.flags.said = false; keep(g); });
  },
  back(g, S) { const extra = S.aboard.filter(w => 'back' + w in TWO), n = (S.deaths - 1) % (3 + extra.length); say(g, { ...TWO[n < 3 ? 'back' + (n + 1) : 'back' + extra[n - 3]], again: true }); },
  step(g, S, dt) {
    const A = S.route === 'belt', { sleepers: q, lamp: L, hulls, launch } = g.places, idle = rested(g), to = (o, goal) => { g.aim = { x: o.x, y: o.y, kind: 'story' }; g.goal = goal; }; g.aim = null; g.goal = ''; L.t += dt;
    if (S.at === 'fly' || S.at === 'waking') {
      if (!S.flags.said && !S.wait && idle) { S.flags.said = true; say(g, A ? TWO.rocks : TWO.corvane); }
      else if (S.flags.said && !S.flags.hulls && idle && hulls.some(h => away(g, h) < 260)) { S.flags.hulls = true; say(g, TWO.hulls); }
      const d = away(g, q); to(q, tr('Find those who sleep: follow the beacon')); if (S.at === 'fly' && d < 400 && idle) { S.at = 'waking'; S.flags.said = true; say(g, TWO.found); }
      // Fourteen takes its time, and the noise brings everyone.
      if (S.at === 'waking') { q.near = d < WAKING.reach; if (q.near) { q.charge = Math.min(1, q.charge + dt / WAKING.time); g.noise = WAKING.noise; } g.goal = tr('Stay beside them until they wake'); g.count = { label: tr('Waking them'), left: (1 - q.charge) * WAKING.time, runs: q.near }; if (q.charge >= 1 && idle) { q.open = true; q.near = false; stepDone(g, q.x, q.y, 1); S.at = 'awake'; say(g, TWO.awake, () => { S.at = 'day'; S.wait = 6; }); } }
    } else if (S.at === 'day' || S.at === 'crate') {
      to(L, tr('Go to the great light of the frozen ships')); if (away(g, L) < BEACON.reach + 160) S.wait = Math.min(S.wait, .3); if (!S.wait && idle) { const day = S.at === 'day'; S.at = 'said'; say(g, day ? TWO.day : TWO.crate, () => { S.at = day ? 'crate' : 'lamp'; S.wait = day ? 9 : 0; }); }
    } else if (S.at === 'said') to(L, tr('Go to the great light of the frozen ships')); else if (S.at === 'lamp') this.lamp(g, S, dt, L, idle, to);
    else if (S.at === 'awake' || S.at === 'result') g.goal = S.at === 'awake' ? tr('Go to the great light of the frozen ships') : tr(A ? 'A launch is coming: let it reach you' : 'Somebody is about to call: hold on');
    else if (S.at === 'deal') {
      g.goal = tr(A ? 'A launch is coming: let it reach you' : 'Somebody is about to call: hold on'); if (S.wait) g.count = { label: tr(A ? 'The launch' : 'Next call'), left: S.wait, runs: true }; else if (launch) to(launch, g.goal);
      if (A && !launch && S.wait < 3) { const p = g.player, [x, y] = edge(g, 'crate') || [p.x + p.dir * g.view.w, p.y]; g.places.launch = { x, y, dir: Math.sign(p.x - x) || 1, t: 0, pod: true }; }
      if (!S.wait && idle && (!launch || away(g, launch) < 170)) { S.at = 'dealing'; say(g, TWO.deal, () => { S.at = 'arena'; g.beacons[2] = 3; emit(g, 'beacon', { x: g.player.x, y: g.player.y, count: 3, mission: 'story' }); if (g.places.launch) Object.assign(g.places.launch, { leaving: true, pod: S.flags.deal === 'silence' }); }); }
    } else if (S.at === 'arena') { g.goal = tr('Go to the end of the region'); if (inside(g) && idle) { S.at = 'before'; say(g, TWO.before, () => { S.at = 'ready'; }); } }
    else if (S.at === 'ready') { g.goal = tr('Go to the end of the region'); if (inside(g) && idle) { g.hold = false; S.at = 'boss'; } }
    else if (S.at === 'boss' && g.bossOf[2] === 2 && !boss(g)) { S.at = 'after'; S.wait = 1.2; if (!g.beast) g.slain = true; }
    else if (S.at === 'after' && !S.wait) { S.at = 'table'; say(g, TWO.fallen); say(g, TWO.table); say(g, TWO.echo, () => { S.at = 'ahead'; doorway(g, STAGE.hive, -10, { chap: 3, way: 'A', call: 'carrier' }); doorway(g, STAGE.hollow, 10, { chap: 3, way: 'B', call: 'cutter' }); emit(g, 'open'); }); }
    else if (S.at === 'ahead' && idle) { S.at = 'way'; say(g, TWO.ahead); }
    if (S.at === 'ahead' || S.at === 'way') g.goal = tr('Choose a portal'); if (['after', 'ahead', 'way'].includes(S.at)) g.noise = .3;
    if (launch) sail(g, launch, dt); if (!L.on) for (const o of L.crowd) { o.gone += dt; o.x += o.vx * dt * (8 + o.gone * 2); o.y += o.vy * dt * (8 + o.gone * 2); }
  },
  // It is decided flying: the ship shoots at it, or goes past.
  lamp(g, S, dt, L, idle, to) {
    const d = away(g, L), p = g.player; to(L, tr('Go to the great light of the frozen ships')); if (!S.flags.heardLamp) { if (d < BEACON.reach && idle) { S.flags.heardLamp = true; say(g, TWO.lamp); } return; }
    g.goal = tr('Shoot the light to put it out, or fly away and leave it on'); if (L.hurt) g.count = { label: tr('Keep firing'), left: BEACON.need - L.hurt, runs: L.sore > 0 };
    if (d < BEACON.near) L.met = true; L.voice += dt; if (idle && d < BEACON.far && L.voice > 11) { L.voice = 0; say(g, { chat: true, lines: [TWO.lamp.lines[0]] }); }
    const hit = !g.talk && (g.shots.some(q => Math.hypot(q.x - L.x, q.y - L.y) < BEACON.r) || g.beams.some(b => { const dir = p.dir * (b.back || 1), e = (L.x - p.x) * dir; return e > 0 && e < b.len + BEACON.r && Math.abs(L.y - p.y) < BEACON.r + b.width / 2; }));
    if (hit) for (const q of g.shots) if (Math.hypot(q.x - L.x, q.y - L.y) < BEACON.r * .7) { q.gone = true; emit(g, 'spark', { x: q.x, y: q.y }); } if (hit) L.sore = .3; L.sore = Math.max(0, (L.sore || 0) - dt); L.hurt = L.sore ? L.hurt + dt : Math.max(0, L.hurt - dt * .5);
    const broken = L.hurt >= BEACON.need, left = !broken && L.met && d > BEACON.far && idle; if (!broken && !left) return; if (broken) { L.on = false; hang(g); g.talks.length = 0; emit(g, 'boom', { x: L.x, y: L.y, r: 60, kind: 'cargo' }); emit(g, 'lampout', { x: L.x, y: L.y }); }
    // Whoever wanted it, and whoever did not.
    const k = broken ? 1 : -1, [breaks, leaves] = S.route === 'belt' ? ['kryllian', 'kryx'] : ['pilot', 'rift-spinner']; S.flags.lamp = broken ? 'broken' : 'left'; S.rel('heroine', k); S.rel('hero', -k); S.rel(breaks, k); S.rel(leaves, -k);
    stepDone(g, L.x, L.y, 2); S.at = 'result'; say(g, broken ? TWO.broken : TWO.left, () => { S.at = 'deal'; S.wait = 8; });
  },
};
// The launch, with a white sheet on its aerial: it comes to the ship, waits, and goes.
function sail(g, o, dt) { const p = g.player; o.t += dt; if (o.leaving) { o.out = (o.out || 0) + dt; o.x += o.dir * -1 * (60 + o.out * 90) * dt; if (o.out > 9) g.places.launch = null; return; } const d = Math.hypot(p.x - o.x, p.y - o.y); if (d > 120) { const v = Math.min(210, 60 + d * .6), way = d > 200 && g.flow && downhill(g.flow, o.x, o.y) || [(p.x - o.x) / d, (p.y - o.y) / d]; o.x += way[0] * v * dt; o.y += way[1] * v * dt; } o.dir = Math.sign(p.x - o.x) || o.dir; }
