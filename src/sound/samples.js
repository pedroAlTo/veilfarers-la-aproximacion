// The effects that are recorded sounds: which files each event uses and how. What is not here, or has not loaded, is synthesised in audio.js.
// [file or files, volume, pitch, seconds that sound (0: all), how much the pitch changes each time]
const loose = globalThis.ART, L = [0, 1, 2, 3, 4].map(n => 'laser' + n), SCALE = [1, 1.122, 1.26, 1.498];
let note = 0;
const once = (...a) => () => [a], blast = (r, k = 1) => { const s = Math.min(1, r / 40); return [['boom', (.13 + .5 * s) * k, 2.3 - 1.4 * s, .3 + 1.6 * s, .12]]; };
export const EVENTS = {
  // Weapons
  shot: once([L[0], L[1]], .13, 1.5, .14, .08), rattle: once('back_001', .1, .75, 0, .15), laser: once([L[2], L[3]], .3, 1.1, 0, .06), missile: once('thruster', .22, 1.5, .5, .12), arc: once(['scratch_002', 'scratch_003'], .15, 1.2, 0, .15), burst: e => e.look === 'bolt' ? [[['scratch_004', 'scratch_005'], .2, 1.1, 0, .1]] : blast(9),
  rail: () => [[L[4], .5, .6], ...blast(24)], slash: once(['minimize_003', 'maximize_003'], .16, 1.2, 0, .1), reflect: once('glass_001', .2, 1.3, 0, .1), pulsing: once('maximize_008', .1, 1.3), charged: once('maximize_009', .2, 1.2),
  // Blows
  block: once(['glass_002', 'glass_006'], .09, .8, 0, .15), shield: () => [['glass_001', .3, .6], ['minimize_005', .2, .8]], recharge: once('maximize_007', .16), hull: () => [['error_007', .4, .7], ['error_006', .3, .6]], crash: once('error_006', .4, .55, 0, .1),
  boom: e => blast(e.r), blast: () => blast(8), atom: () => [['boom', .85, .75]], collapse: () => [['boom', .75, .7]], burnt: () => [['boom', .7, .85]], slain: () => [['boom', .9, .6], ['boom', .5, 1, 0, 0, .55]], transform: () => [['boom', .7, .8]], over: once('over', .95, 1),
  // Places
  crumble: () => [['scratch_001', .26, .5, 0, .15], ['drop_003', .2, .4]], clank: () => [['clank', 1, .92], ['boom', .3, 1.4, .5]], door: () => [['open_002', .28, .5], ['open_004', .16, .6]], shut: once('close_002', .24, .6), locked: once('error_004', .22, .8), launch: once('thruster', .2, 1.7, .4), depart: once('thruster', .32, 1.1, 1.2), jump: once('maximize_005', .2, 1.2), ember: once('thruster', .16, .8, .45, .1), inferno: () => [['thruster', .75, .6, 1.8], ['boom', .4, .7]],
  drip: e => [['slime', e.hit ? .22 : .08, e.hit ? 1.1 : 1.7, 0, .2]], swallow: once('slime', .7, .4), retch: () => [['slime', .6, .5], ['slime', .5, .35, 0, 0, .5]], splash: once('slime', .16, 1.3, 0, .15), inked: once('slime', .4, .55),
  // What is picked up
  xp: () => [['pluck_002', .07, SCALE[note++ % 4]]], item: e => e.kind === 'credit' ? [['confirmation_003', .12, 1.1]] : [['confirmation_002', .17]], supplies: once('confirmation_003', .13), capsule: once('confirmation_001', .24), dropped: once('minimize_008', .3), relay: once('question_003', .17), pass: once('confirmation_004', .26), mast: once('confirmation_001', .24, 1.2), probe: once('maximize_006', .3), piece: once('confirmation_002', .22, 1.12), pieceoff: once('minimize_006', .3),
  // Menus
  click: once('ui_click3', .3), hover: once('ui_rollover2', .1, 1, 0, .04), back: once('ui_click4', .24, .85), toggle: once('ui_switch2', .3), nope: once('ui_switch33', .22, .8), tick: e => [['ui_switch7', .16, .8 + e.u * .7]],
};
export const FILES = [...new Set(Object.values(EVENTS).flatMap(f => [{ r: 9, u: 0 }, { look: 'bolt', r: 9, u: 0 }, { kind: 'credit', r: 9, u: 0 }].flatMap(e => f(e).flatMap(s => s[0]))))].sort(); note = 0;
const bytes = async name => { if (!loose) return (await fetch(`/src/sound/samples/${name}.ogg`)).arrayBuffer(); const s = atob(globalThis.SOUNDS[name]), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; };
export function createSampler(ctx, out, only = '') {
  const all = {}, last = new Map(); let voices = 0; for (const name of FILES) if (name.startsWith(only)) bytes(name).then(b => ctx.decodeAudioData(b)).then(b => { all[name] = b; }, () => { /* synthesised instead */ });
  // Never the same take twice in a row.
  const choose = list => { if (!Array.isArray(list)) return list; const left = list.filter(n => n !== last.get(list[0])), n = left[Math.floor(Math.random() * left.length)]; last.set(list[0], n); return n; };
  return e => {
    const parts = EVENTS[e.type]?.(e); if (!parts || parts.some(p => [p[0]].flat().some(n => !all[n]))) return false; if (voices > 40) return true;
    for (const [file, volume, pitch = 1, secs = 0, loose = 0, late = 0] of parts) {
      const s = ctx.createBufferSource(), g = ctx.createGain(), t = ctx.currentTime + late, rate = pitch * (1 + (Math.random() * 2 - 1) * loose); s.buffer = all[choose(file)]; s.playbackRate.value = rate; g.gain.setValueAtTime(volume, t);
      if (secs) { g.gain.setValueAtTime(volume, t + secs * .4); g.gain.linearRampToValueAtTime(.0001, t + secs); } s.connect(g).connect(out); s.start(t); if (secs) s.stop(t + secs + .02); voices++; s.onended = () => { voices--; g.disconnect(); };
    }
    return true;
  };
}
