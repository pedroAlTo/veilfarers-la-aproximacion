// The sound: the music (music.js) and the effects (samples.js), all of them recorded.
import { createMusic } from './music.js';
import { createSampler, config, reread } from './samples.js';
import { retune } from '../data/music.js';
const PRESS = new Set(['click', 'hover', 'back', 'toggle', 'nope', 'letter']);
export function createAudio() {
  // `desk` is the sound of the menus, and of the text: it goes on when the game stops.
  let ctx, master, sampler, desk, click, tap, muted = false; const music = createMusic(), level = { music: 3, effects: 3 }, kept = (key, v) => { try { if (v == null) return localStorage.getItem('vf-aprox-' + key); localStorage.setItem('vf-aprox-' + key, v); } catch { /* storage can be blocked */ } return null; };
  muted = kept('mute') === '1'; for (const k in level) if (/^[0-4]$/.test(kept('vol-' + k))) level[k] = +kept('vol-' + k);
  function mix() { music.level(muted ? 0 : level.music / 3); const v = muted ? 0 : .5 * level.effects / 3; if (master) master.gain.value = v; if (desk) desk.gain.value = v; } mix();
  function start() {
    music.start();
    if (ctx) { tap.resume(); return; }
    const Context = window.AudioContext || window.webkitAudioContext; if (!Context) return;
    ctx = new Context(); master = ctx.createGain(); const comp = ctx.createDynamicsCompressor(); master.connect(comp).connect(ctx.destination);
    sampler = createSampler(ctx, master); tap = new Context(); desk = tap.createGain(); desk.connect(tap.destination); click = createSampler(tap, desk, PRESS); mix();
  }
  retune(config().music); globalThis.addEventListener?.('focus', () => reread().then(fresh => { if (!fresh) return; retune(config().music); sampler?.read(); click?.read(); }));
  const last = {}, GAP = { fell: .1, stalk: .6, ember: .15, called: .5, rattle: .075, shot: .06, hull: .1, crash: .12, drip: .08, xp: .045, boom: .04, block: .06, blast: .06, item: .05, crumble: .05, arc: .1, burst: .07, cores: .12, slash: .1, pulsing: .12, reflect: .1, courier: 1, throb: .1, scrapfall: .06 };
  return {
    start, play(e) { if (PRESS.has(e.type)) { if (click && tap.state === 'running') click(e); return; } if (!ctx || ctx.state !== 'running' ) return; const now = ctx.currentTime; if (now - (last[e.type] ?? -1) < (GAP[e.type] || 0)) return; last[e.type] = now; sampler(e); },
    music, pause() { ctx?.suspend(); music.hold(true); }, resume() { ctx?.resume(); music.hold(false); },
    get muted() { return muted; }, toggle() { muted = !muted; kept('mute', muted ? '1' : '0'); mix(); return muted; },
    // Music and effects each have their volume: 0 is off, 3 the usual one and 4 louder.
    volume: k => level[k], turn(k) { level[k] = (level[k] + 1) % 5; kept('vol-' + k, level[k]); mix(); },
  };
}
