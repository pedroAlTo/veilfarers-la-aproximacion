// Chapter One, One Box: Threshold Station until 14:26, and the inside of the gate, where everything stops.
import { STAGE, RISE } from '../data/index.js';
import { ONE } from '../story/chapter-one.js';
import { other } from '../story/cast.js';
import { DOOR } from '../data/index.js';
import { TILE, REGION_W, arena } from './world.js';
import { emit, boss, clock } from './game.js';
import { say, ring, at, away, doorway, stepDone, HOUR } from './tale.js';
import { keep, idle } from './tale-save.js';
import { MAST } from './missions.js';
import { tr } from '../lang/index.js';
// When each call comes: seconds in the region, or how far along it the ship is.
const HASK = [76, .5], OKORO = [165, .6], SHUTTLE = [66, 18], REPEATER = [66, 110], ROUNDS = 3, QUIET = 10;
export const MAST_ROUNDS = ROUNDS;
const inside = g => { const a = arena(g.here), p = g.player; return p.x > a.x0 + 60 && p.x < a.x1 && p.y > a.y0 && p.y < a.y1; }, far = g => (g.player.x / TILE - g.here * REGION_W) / REGION_W, due = (g, [secs, share]) => g.stay > secs || far(g) > share;
export { inside };
// The two that ask for help at the same time: one over and the other under. Who is helped first loses the other.
function calls(g) {
  const s = at(g, ...SHUTTLE), m = at(g, ...REPEATER), hp = 150 * Math.sqrt(RISE.hp(clock(g))), max = 240 * Math.sqrt(RISE.hp(clock(g)));
  g.missions[0] = 'escort'; g.hauler = { ...s, dir: 1, hp: max, maxHp: max, region: 0, t: 0, wait: 0, back: null, version: -1, flash: 0, nine: true };
  g.items.push({ ...m, kind: 'mast', region: 0, t: 0, still: true, charge: 0, hp, maxHp: hp, lost: 0, flash: 0, rounds: 0, need: ROUNDS });
}
function helped(g, S, what) {
  S.flags.dock = what; for (const o of g.items) if (o.kind === 'mast' && what !== 'repeater') o.gone = true; if (what !== 'shuttle') g.hauler = null; g.beacons[0] = 3; S.at = 'gate';
  const near = other(S.me); if (what === 'neither') S.rel(near, -1); else { S.rel('hero', what === 'shuttle' ? 1 : -1); S.rel('heroine', what === 'shuttle' ? -1 : 1); } say(g, ONE[what]);
}
// The dock comes apart round the ship.
function crumble(g, S, dt) { if ((S.boom = (S.boom || 0) - dt) > 0) return; S.boom = .22 + g.rng() * .5; const p = g.player, a = g.rng() * 6.28, d = 90 + g.rng() * 330; emit(g, 'boom', { x: p.x + Math.cos(a) * d * 1.4, y: p.y + Math.sin(a) * d * .8, r: 14 + g.rng() * 26, kind: 'cargo' }); }
export const one = {
  enter(g, S) {
    // Whoever wants to help nobody can find another way in: what is in the deepest of its secret rooms.
    const hidden = g.world.secrets.find(s => s.region === 0); if (hidden) { const q = hidden.rooms.at(-1); g.items.push({ kind: 'clearance', x: (q.x + .5) * TILE, y: (q.y + 2.5) * TILE, region: 0, t: 0, still: true, secret: true }); }
    if (S.at === 'fly') return; S.at = 'dock'; g.pending = []; say(g, ONE.dock, () => { S.at = 'fly'; S.min = HOUR - 24; S.cap = HOUR - 16; g.pending.push('level'); keep(g); });
  },
  back(g, S) { say(g, { ...ONE['back' + (1 + (S.deaths - 1) % 3)], again: true }); },
  step(g, S, dt) {
    g.goal = ''; g.aim = null; const next = { fly: HASK, wait: OKORO }[S.at]; if (next) { g.goal = tr('Patrol the station until somebody calls'); const left = next[0] - g.stay; if (left > 0) g.count = { label: tr('Next call'), left, runs: true }; } if (S.at === 'ring') g.goal = tr('Answer the call');
    if (S.at === 'fly' && due(g, HASK)) { S.at = 'ring'; S.min = S.cap = HOUR - 16; ring(g, 'kryx', yes => { S.at = 'wait'; S.cap = HOUR - 9; if (yes) { S.flags.hask = true; S.met = [...S.met || [], 'kryx']; say(g, ONE.hask); } else { S.missed = true; S.flags.hask = false; } }); }
    else if (S.at === 'wait' && idle(g) && due(g, OKORO)) { S.at = 'okoro'; S.min = S.cap = HOUR - 8; say(g, ONE.okoro, () => { S.at = 'calls'; S.cap = HOUR - 2; }); }
    const p = !S.key && g.items.find(o => o.kind === 'clearance'); if (p && away(g, p) < DOOR.touch) { S.key = p.gone = true; emit(g, 'pass', { x: p.x, y: p.y }); }
    if (S.calls && !g.places.calls) { g.places.calls = true; calls(g); }
    if (S.at === 'okoro' || S.at === 'calls') {
      const m = g.items.find(o => o.kind === 'mast'); if (m) {
        g.goal = tr('Help one of them: fly beside Shuttle Nine {a}/3, or hold at the repeater {b}/3', { a: g.beacons[0], b: m.lit ? 3 : m.rounds }); const h = g.hauler && !(g.hauler.lost > 0) ? g.hauler : null; g.aim = { x: (h || m).x, y: (h || m).y, kind: 'story', ...h && { other: m } };
        if (m.charge && !m.lit) g.count = { label: tr('Repeater'), left: (1 - m.charge) * MAST.time, runs: !!m.near };
      }
      if (S.key && !g.talk && away(g, g.world.doors.find(d => d.kind === 'arena' && d.region === 0)) < DOOR.near) helped(g, S, 'neither'); else if (m?.lit) { stepDone(g, m.x, m.y, 3); helped(g, S, 'repeater'); } else if (m && g.beacons[0] >= 3) helped(g, S, 'shuttle');
    }
    if (S.at === 'gate') { g.goal = tr('Go to the end of the region'); if (inside(g) && idle(g)) { S.at = 'surrender'; say(g, ONE.surrender, () => { S.at = 'ready'; }); } }
    if (S.at === 'ready') { g.goal = tr('Go to the end of the region'); if (inside(g) && idle(g)) { g.want = 'bastion'; g.hold = false; S.at = 'boss'; } }
    if (S.at === 'boss' && g.bossOf[0] === 2 && !boss(g)) { S.at = 'fallen'; g.fold = true; S.min = S.cap = HOUR - 1; } else if (S.at === 'fallen' && idle(g)) { S.at = 'falling'; say(g, ONE.withdrawn); say(g, ONE.gate, () => { S.at = 'open'; }); }
    if (['fallen', 'falling', 'open'].includes(S.at)) { crumble(g, S, dt); g.noise = .15; g.goal = tr('The station is coming apart: hold on until the gate opens'); if (S.at === 'open' && !g.portals.length) doorway(g, STAGE.hour, 0, { call: 'gate' }); if (g.portals.length) g.goal = tr('Enter the gate'); }
    if (g.here === 1) this.dark(g, S, dt);
  },
  // ── 14:27 ──
  inside(g, S) {
    g.foes.length = g.items.length = g.portals.length = 0; g.bossOf[1] = 2; g.beacons[1] = 3; g.still = g.sheathed = true; S.at = 'dark'; S.min = S.cap = HOUR; S.calls = false; g.places = { dark: 0, stills: [] }; keep(g); emit(g, 'blackout');
    // Other ships were crossing too. They go still one by one.
    const KIN = [['loco', 21, 74], ['mercy', 33, 87], ['seraph', 36, 88], ['bulwark', 47, 73.5], ['ark', 58, 87.5], ['cryos', 42, 81], ['commerce', 72, 74.5], ['tempest', 66, 82.5]];
    KIN.forEach(([ship, x, y], i) => g.places.stills.push({ ship, ...at(g, x, y), v: 34 + i % 3 * 9, stop: 1.6 + i * 1.02, t: 0, seed: i * 1.7 }));
  },
  dark(g, S, dt) {
    const q = g.places; if (q.dark == null) return; q.dark += dt; g.noise = 0; g.dark = S.at === 'dark' ? 1 : Math.max(0, (g.dark || 0) - dt * .7);
    if (S.at === 'dark' && q.dark > QUIET) { S.at = 'after'; emit(g, 'hum'); S.wait = 2.4; } else if (S.at === 'after' && !S.wait) { S.at = 'talk'; say(g, ONE.after); say(g, ONE.contact, () => { g.still = g.sheathed = false; S.at = 'choose'; doorway(g, STAGE.belt, -7, { chap: 2, way: 'A', call: 'miner' }); doorway(g, STAGE.graveyard, 7, { chap: 2, way: 'B', call: 'buoy' }); emit(g, 'open'); }); } else if (S.at === 'choose' && idle(g)) { S.at = 'way'; say(g, ONE.calls); }
    g.goal = S.at === 'choose' || S.at === 'way' ? tr('Choose a portal') : '';
  },
};
