define(['exports', './data'], (function (exports, data) { 'use strict';

  // Plays the themes. Plain audio elements: a page opened with a double click cannot pass a loose file through the mixer, but it can play it.
  const loose$1 = globalThis.ART, url = id => (loose$1 ? 'music/' : '/src/sound/music/') + id + '.mp3', LEVEL = .42;
  function createMusic(make = src => new Audio(src)) {
    const decks = [], kept = new Map(), ready = new Map(); let held = false, loud = 1, on = false, want = null;
    const get = id => { const el = ready.get(id) || make(url(id)); ready.delete(id); el.preload = 'auto'; return el; }, play = d => { d.el.play()?.catch?.(() => { d.stuck = true; }); };
    const volume = d => { d.el.volume = Math.min(1, LEVEL * loud * d.v * d.v); };
    // `v` goes from 0 to 1 in `fade` seconds. `back`: it goes on from where it was left.
    function put(id, fade, from = 0, v = 0) { const d = { id, el: get(id), v, to: 1, rate: 1 / Math.max(.05, fade), ring: false }; if (d.el.currentTime !== from) d.el.currentTime = from; volume(d); decks.push(d); if (!held) play(d); return d; }
    return {
      get now() { return decks.map(d => ({ id: d.id, v: d.v, to: d.to, ring: d.ring, at: d.el.currentTime })); },
      start() { on = true; for (const d of decks) if (d.stuck) { d.stuck = false; if (!held) play(d); } }, level(v) { loud = v; decks.forEach(volume); },
      hold(v) { if (v === held) return; held = v; for (const d of decks) if (v) d.el.pause(); else play(d); },
      // Leaves a file ready, so that it starts on time.
      warm(id) { if (!ready.has(id) && !decks.some(d => d.id === id)) { const el = make(url(id)); el.preload = 'auto'; ready.set(id, el); } },
      frame(dt, { id, fade, back }) {
        if (!on || held) return;
        if (id !== want) { want = id; for (const d of decks) if (d.id !== id || d.ring) { d.to = 0; d.rate = 1 / Math.max(.05, fade); } if (id) { const d = decks.find(q => q.id === id && !q.ring); if (d) { d.to = 1; d.rate = 1 / Math.max(.05, fade); } else put(id, fade, back && kept.get(id) || 0); } }
        for (const d of [...decks]) {
          if (d.v !== d.to) { d.v = d.to > d.v ? Math.min(d.to, d.v + d.rate * dt) : Math.max(d.to, d.v - d.rate * dt); volume(d); }
          // It starts again over its own last chord, which is left to ring.
          if (!d.ring && d.to && d.el.currentTime >= data.LOOPS[d.id]) { d.ring = true; put(d.id, .05, 0, 1); }
          if (d.v <= 0 && !d.to || d.ring && d.el.ended) { if (!d.ring) kept.set(d.id, d.el.currentTime); d.el.pause(); decks.splice(decks.indexOf(d), 1); if (!d.ring) { ready.delete(d.id); ready.set(d.id, d.el); while (ready.size > 4) ready.delete(ready.keys().next().value); } }
        }
      },
    };
  }

  // The effects that are recorded sounds: which files each event uses and how. What is not here, or has not loaded, is synthesised in audio.js.
  // [file or files, volume, pitch, seconds that sound (0: all), how much the pitch changes each time]
  const loose = globalThis.ART, L = [0, 1, 2, 3, 4].map(n => 'laser' + n), SCALE = [1, 1.122, 1.26, 1.498];
  let note = 0;
  const once = (...a) => () => [a], blast = (r, k = 1) => { const s = Math.min(1, r / 40); return [['boom', (.13 + .5 * s) * k, 2.3 - 1.4 * s, .3 + 1.6 * s, .12]]; };
  const EVENTS = {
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
  const FILES = [...new Set(Object.values(EVENTS).flatMap(f => [{ r: 9, u: 0 }, { look: 'bolt', r: 9, u: 0 }, { kind: 'credit', r: 9, u: 0 }].flatMap(e => f(e).flatMap(s => s[0]))))].sort(); note = 0;
  const bytes = async name => { if (!loose) return (await fetch(`/src/sound/samples/${name}.ogg`)).arrayBuffer(); const s = atob(globalThis.SOUNDS[name]), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; };
  function createSampler(ctx, out, only = '') {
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

  // The sound: the music (music.js), the recorded effects (samples.js) and, for the rest, synthesised ones.
  const PRESS = new Set(['click', 'hover', 'back', 'toggle', 'nope']);
  function createAudio() {
    // `desk` is the sound of the menus: it goes on when the game stops.
    let ctx, master, noise, sampler, desk, click, tap, muted = false; const music = createMusic(), level = { music: 3, effects: 3 }, kept = (key, v) => { try { if (v == null) return localStorage.getItem('vf-aprox-' + key); localStorage.setItem('vf-aprox-' + key, v); } catch { /* storage can be blocked */ } return null; };
    muted = kept('mute') === '1'; for (const k in level) if (/^[0-4]$/.test(kept('vol-' + k))) level[k] = +kept('vol-' + k);
    function mix() { music.level(muted ? 0 : level.music / 3); const v = muted ? 0 : .5 * level.effects / 3; if (master) master.gain.value = v; if (desk) desk.gain.value = v; } mix();
    function start() {
      music.start();
      if (ctx) { tap.resume(); return; }
      const Context = window.AudioContext || window.webkitAudioContext; if (!Context) return;
      ctx = new Context(); master = ctx.createGain(); const comp = ctx.createDynamicsCompressor(); master.connect(comp).connect(ctx.destination);
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      sampler = createSampler(ctx, master); tap = new Context(); desk = tap.createGain(); desk.connect(tap.destination); click = createSampler(tap, desk, 'ui_'); mix();
    }
    function tone(type, from, to, length, volume, at = 0, out = master, cut = 0) {
      const t = ctx.currentTime + at, o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + length);
      g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(volume, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + length);
      if (cut) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cut; o.connect(f).connect(g); } else o.connect(g); g.connect(out); o.start(t); o.stop(t + length + .03);
    }
    function hiss(length, volume, from, to, at = 0, out = master, type = 'lowpass') {
      const t = ctx.currentTime + at, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise; s.loop = true; f.type = type; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + length);
      g.gain.setValueAtTime(volume, t); g.gain.exponentialRampToValueAtTime(.0001, t + length); s.connect(f).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + length + .03);
    }
    const notes = (list, type, length, volume, gap) => list.forEach((f, i) => tone(type, f, f, length, volume, i * gap));
    const FX = {
      rattle: () => { hiss(.045, .07, 5200, 900); tone('square', 420, 150, .035, .022); }, shot: () => tone('square', 980, 330, .05, .03), laser: () => { tone('sawtooth', 1300, 180, .22, .12); hiss(.16, .1, 7000, 900); }, missile: () => hiss(.4, .1, 900, 4200), arc: () => hiss(.14, .16, 9000, 2500, 0, master, 'highpass'),
      boom: e => { const s = Math.min(4, e.r / 8); hiss(.16 + s * .2, .1 + s * .09, 2600, 90); tone('square', 150, 38, .1 + s * .14, .07 + s * .06); }, blast: () => { hiss(.22, .16, 1800, 100); }, block: () => tone('square', 1500, 1900, .04, .05), crumble: () => { hiss(.18, .2, 1200, 200); tone('square', 120, 60, .1, .1); },
      shield: () => { hiss(.25, .3, 6000, 700); notes([880, 587, 392], 'square', .1, .12, .05); }, recharge: () => notes([392, 587], 'square', .08, .07, .06), hull: () => { hiss(.35, .4, 1800, 120); tone('square', 190, 50, .3, .22); }, nova: () => { hiss(1, .5, 7000, 80); tone('sawtooth', 60, 900, .5, .25); tone('sine', 120, 30, .9, .5); },
      xp: () => { const n = [659, 784, 988, 1319][pitch++ % 4]; tone('square', n, n, .04, .025); }, levelup: e => e.tier === 3 ? notes([523, 659, 784, 1047, 1319, 1568, 2093], 'square', .3, .13, .07) : notes(e.tier ? [523, 659, 784, 1047, 1319] : [523, 659, 784, 1047], 'square', .14, .11, .07), item: e => notes(e.kind === 'credit' ? [1319, 1760] : [659, 880, 1319], 'square', .09, .08, .05),
      tick: e => tone('square', 520 + e.u * 420, 500 + e.u * 420, .028, .035), land: e => { hiss(.12, .16, 3200, 500); notes([[392, 523], [440, 659], [523, 784, 1047], [659, 988, 1319, 1976]][e.tier], 'square', .16, .11 + e.tier * .02, .05); },
      burst: e => { if (e.look === 'bolt') hiss(.2, .2, 9000, 1500, 0, master, 'highpass'); else hiss(.22, .16, 1500, 120); }, event: () => notes([330, 330, 440], 'sawtooth', .13, .15, .13), late: () => [0, .5].forEach(t => tone('sawtooth', 92, 61, .6, .3, t)), capsule: () => notes([523, 784], 'triangle', .16, .16, .07), dropped: () => notes([330, 247], 'square', .14, .12, .1), relay: () => notes([880, 1175, 880], 'sine', .1, .12, .09), lost: () => notes([330, 262, 196], 'triangle', .3, .2, .16), collapse: () => { hiss(1, .5, 3000, 60); tone('sine', 160, 28, .9, .5); },
      beacon: () => notes([392, 523, 784, 1047], 'triangle', .35, .22, .1), gate: () => { hiss(1.2, .3, 400, 1600); notes([262, 392, 523, 784], 'triangle', .5, .2, .14); }, pass: () => notes([523, 659, 880, 1175], 'triangle', .22, .2, .07), door: () => { hiss(.7, .3, 300, 1400); tone('sawtooth', 70, 180, .6, .16); notes([392, 587, 784], 'triangle', .3, .16, .12); }, shut: () => notes([220, 185], 'square', .14, .1, .13), locked: () => notes([196, 165], 'square', .18, .12, .16), ambush: () => notes([311, 294, 311, 294], 'sawtooth', .16, .2, .17), boss: () => [0, .36, .72].forEach(t => { tone('sawtooth', 147, 139, .3, .28, t); tone('sawtooth', 208, 196, .3, .18, t); }),
      signal: () => [0, .55, 1.1].forEach(t => { tone('sine', 1047, 1047, .12, .14, t); tone('sine', 784, 784, .2, .12, t + .16); }), found: () => { tone('sine', 160, 1250, 1.5, .1); hiss(1.5, .12, 400, 5200); }, unveil: e => e.ship ? notes([392, 523, 659, 784, 1047, 1319, 1568], 'triangle', .5, .2, .09) : notes([392, 370, 349, 262], 'triangle', .42, .2, .2), depart: () => { hiss(.7, .2, 5000, 300); tone('sine', 900, 90, .6, .12); }, revive: () => { hiss(1, .3, 300, 6000); notes([262, 392, 523, 784, 1047], 'triangle', .4, .2, .08); }, cores: () => notes([1568, 2093, 2637], 'sine', .1, .08, .045), perk: () => { notes([523, 784, 1047, 1568], 'square', .12, .09, .06); hiss(.2, .12, 5000, 900); },
      bubble: () => { for (let i = 0; i < 2; i++) tone('sine', 380 + Math.random() * 300, 900 + Math.random() * 500, .1, .07, i * .06); },
      crash: () => { hiss(.16, .28, 1900, 140); tone('square', 150, 55, .14, .12); },
      atom: () => { hiss(1.1, .55, 2400, 50); tone('sine', 120, 24, 1, .55); }, curtain: () => { hiss(.24, .1, 500, 2200); tone('triangle', 130, 60, .16, .12, .24); },
      piece: () => notes([523, 784, 1047], 'square', .1, .12, .05), pieceoff: () => notes([392, 262], 'square', .14, .12, .07), charged: () => notes([1047, 1568], 'sine', .1, .1, .05), exposed: () => notes([659, 988, 1319], 'triangle', .2, .18, .06), trial: () => notes([233, 175], 'sawtooth', .25, .14, .14), mended: () => notes([330, 440], 'sine', .2, .12, .08), rewind: () => { tone('sine', 900, 90, 1, .22); hiss(.9, .2, 6000, 300); },
      supplies: () => notes([784, 1047], 'square', .12, .06, .06),
      melt: e => { tone('sine', 90, 640, e.secs, .16); tone('triangle', 180, 1280, e.secs, .08); hiss(e.secs, .14, 300, 6000); },
      fusion: e => { hiss(1.1, .28, 300, 8000); notes(e.rank > 1 ? [523, 784, 1047] : [262, 392, 523, 659, 784, 1047, 1319, 1568], 'triangle', .5, .2, .08); }, pulsing: () => { tone('sine', 420, 900, .1, .07); }, reflect: () => { hiss(.18, .2, 9000, 1800, 0, master, 'highpass'); tone('square', 1200, 420, .12, .08); },
      mast: () => notes([440, 660, 880], 'triangle', .14, .14, .08), fallen: () => { hiss(.6, .4, 2000, 100); notes([330, 247, 196], 'sawtooth', .2, .16, .12); }, probe: () => tone('sine', 220, 880, .5, .16), loaded: () => [0, .16, .32].forEach(t => tone('square', 988, 988, .06, .11, t)), burnt: () => { hiss(1, .5, 3000, 60); tone('sine', 140, 28, .8, .45); }, courier: () => notes([659, 880, 659, 880], 'square', .07, .09, .07), rift: () => { tone('sawtooth', 70, 420, .5, .14, 0, master, 900); hiss(.4, .14, 500, 5000); }, missiondone: () => notes([523, 659, 784, 1047, 784, 1047], 'triangle', .22, .18, .09),
      rail: () => { hiss(.7, .5, 9000, 120); tone('sawtooth', 1800, 60, .4, .25); tone('sine', 110, 30, .6, .5); }, slash: () => { hiss(.14, .22, 1200, 9000, 0, master, 'highpass'); }, flare: () => { hiss(.35, .22, 2600, 300); tone('sine', 180, 70, .3, .18); }, rich: () => { hiss(1.4, .16, 1500, 11000, 0, master, 'highpass'); notes([523, 659, 784, 1047, 1319, 1568, 2093, 2637], 'triangle', .45, .17, .085); },
      cross: () => { hiss(1.3, .4, 300, 9000); tone('sine', 90, 760, .7, .3); notes([392, 523, 784], 'triangle', .5, .16, .12); }, jump: () => { hiss(.2, .22, 9000, 2000, 0, master, 'highpass'); tone('sine', 1200, 300, .18, .12); }, wake: () => [0, 1.1, 2.2].forEach(t => { tone('sawtooth', 48, 34, 1, .4, t, master, 300); hiss(.9, .22, 500, 90, t); }), beast: () => { hiss(1.8, .5, 900, 60); tone('sawtooth', 160, 36, 1.7, .42, 0, master, 700); tone('sawtooth', 171, 33, 1.7, .34, .05, master, 700); }, beastback: () => { hiss(.9, .3, 900, 80); tone('sawtooth', 120, 40, .9, .34, 0, master, 600); }, beastopen: () => { hiss(.5, .4, 6000, 300); notes([523, 784, 1047, 1568], 'square', .16, .15, .06); }, beastshut: () => { hiss(.3, .3, 700, 120); tone('square', 110, 55, .3, .2); }, slain: () => { hiss(2.4, .6, 6000, 40); tone('sine', 200, 24, 2, .6); notes([262, 392, 523, 659, 784, 1047, 1319, 1568, 2093], 'triangle', .7, .22, .12); },
      breath: () => { tone('sawtooth', 40, 420, 6.6, .2, 0, master, 700); hiss(6.4, .12, 200, 5200); }, inferno: () => { hiss(1.7, .75, 6500, 160); tone('sawtooth', 130, 34, 1.6, .5, 0, master, 900); tone('sine', 62, 28, 1.7, .6); }, fell: () => { hiss(.5, .45, 900, 90); tone('sine', 90, 32, .45, .5); }, ember: () => hiss(.4, .2, 500, 1800), activate: () => { tone('sawtooth', 45, 230, 2, .3, 0, master, 800); notes([98, 147, 196, 294], 'square', .5, .1, .4); }, morph: () => tone('sawtooth', 60, 340, 1.5, .28, 0, master, 900), transform: () => { hiss(.9, .6, 5000, 120); tone('sine', 120, 30, .9, .6); }, inked: () => hiss(.8, .3, 900, 120), called: () => notes([233, 311], 'square', .12, .07, .09),
      clank: () => { tone('square', 96, 30, .28, .5, 0, master, 420); tone('sine', 62, 28, .5, .5); hiss(.22, .5, 4200, 300); tone('triangle', 1450, 900, .16, .1, .02); },
      swallow: () => { tone('sine', 190, 34, .8, .5); hiss(.7, .4, 900, 60); }, inside: e => { if (e.kind === 'hangar') { tone('square', 120, 60, .4, .2, 0, master, 500); hiss(.6, .3, 700, 200); return; } tone('sine', 44, 58, 1.8, .3); hiss(1.6, .12, 300, 900); }, board: () => { tone('sine', 160, 60, .5, .4); hiss(.5, .3, 1600, 200); }, hangar: () => { tone('square', 70, 110, .7, .22, 0, master, 500); hiss(.8, .3, 400, 1800); }, launch: () => hiss(.3, .16, 1800, 500), beat: e => { tone('sine', 88 + e.k * 50, 40, .16, .3 + e.k * .25); }, ribs: () => { tone('sawtooth', 60, 130, .7, .3, 0, master, 500); hiss(.6, .25, 300, 1500); }, gap: () => { tone('sine', 220, 440, .5, .25); }, snap: () => { tone('square', 150, 34, .35, .5, 0, master, 700); hiss(.25, .5, 3000, 120); }, drip: e => { tone('sine', 520 + Math.random() * 260, 150, .11, e.hit ? .16 : .07); if (e.hit) hiss(.35, .22, 5200, 900); }, retch: () => { tone('sawtooth', 70, 210, 1.1, .4, 0, master, 600); hiss(1.3, .45, 300, 2600); }, spat: () => { hiss(.5, .5, 2600, 90); tone('sine', 120, 36, .5, .5); },
      gravity: () => tone('sawtooth', 60, 170, 1.4, .25, 0, master, 500), slam: () => { hiss(.4, .5, 700, 70); tone('sine', 80, 28, .5, .55); }, splash: () => { tone('sine', 420, 130, .12, .1); hiss(.1, .1, 2400, 500); }, warn: () => tone('square', 700, 700, .07, .08), lash: () => { hiss(.35, .35, 1500, 200); tone('sine', 220, 45, .35, .4); }, over: () => notes([392, 330, 262, 196], 'triangle', .5, .25, .24), win: () => notes([392, 523, 659, 784, 1047], 'triangle', .7, .22, .18),
    };
    let pitch = 0; const last = {}, GAP = { fell: .1, ember: .15, called: .5, rattle: .075, shot: .06, hull: .1, crash: .12, drip: .08, xp: .045, boom: .04, block: .06, blast: .06, item: .05, crumble: .05, arc: .1, burst: .07, cores: .12, slash: .1, pulsing: .12, reflect: .1, courier: 1 };
    return {
      start, play(e) { if (PRESS.has(e.type)) { if (click && tap.state === 'running') click(e); return; } if (!ctx || ctx.state !== 'running' || !FX[e.type] && !EVENTS[e.type]) return; const now = ctx.currentTime; if (now - (last[e.type] ?? -1) < (GAP[e.type] || 0)) return; last[e.type] = now; if (!sampler(e)) FX[e.type]?.(e); },
      music, pause() { ctx?.suspend(); music.hold(true); }, resume() { ctx?.resume(); music.hold(false); },
      get muted() { return muted; }, toggle() { muted = !muted; kept('mute', muted ? '1' : '0'); mix(); return muted; },
      // Music and effects each have their volume: 0 is off, 3 the usual one and 4 louder.
      volume: k => level[k], turn(k) { level[k] = (level[k] + 1) % 5; kept('vol-' + k, level[k]); mix(); },
    };
  }

  exports.createAudio = createAudio;

}));
