define(['exports'], (function (exports) { 'use strict';

  // All sound is synthesised: no files to download or license.
  function createAudio() {
    let ctx, master, music, noise, muted = false, beat = 0, next = 0, mood = 0;
    try { muted = localStorage.getItem('vf-aprox-mute') === '1'; } catch { /* storage can be blocked */ }
    function start() {
      if (ctx) { ctx.resume(); return; }
      const Context = window.AudioContext || window.webkitAudioContext; if (!Context) return;
      ctx = new Context(); master = ctx.createGain(); master.gain.value = muted ? 0 : .5; const comp = ctx.createDynamicsCompressor(); master.connect(comp).connect(ctx.destination);
      music = ctx.createGain(); music.gain.value = .42; music.connect(master);
      noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      next = ctx.currentTime + .1; setInterval(schedule, 60);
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
    const NOTE = n => 55 * 2 ** (n / 12), ROOTS = [0, 0, -4, -4, 3, 3, -2, -5];
    function schedule() {
      if (!ctx || ctx.state !== 'running') return; if (next < ctx.currentTime - .3) next = ctx.currentTime + .05;
      const step = 60 / (mood === 2 ? 138 : 116) / 4;
      while (next < ctx.currentTime + .16) {
        const at = next - ctx.currentTime, i = beat % 16, root = ROOTS[Math.floor(beat / 16) % 8], tense = mood === 2;
        if (mood > 0) {
          if ([0, 3, 6, 8, 11, 14].includes(i) || tense) tone('sawtooth', NOTE(root), NOTE(root), .16, .28, at, music, tense ? 700 : 420);
          if (i % 4 === 0) tone('sine', 130, 38, .2, .75, at, music); if (i % 8 === 4) hiss(.14, .24, 3500, 900, at, music); if (i % 2) hiss(.03, .07, 9000, 8000, at, music, 'highpass');
          const arp = [0, 7, 12, 15, 19, 15, 12, 7]; if (tense || beat % 128 > 47) tone('square', NOTE(24 + root + arp[beat % 8]), NOTE(24 + root + arp[beat % 8]), .11, .05, at, music, 2400);
        }
        if (i === 0) for (const n of [12, 19, tense ? 22 : 24, 27]) tone('sawtooth', NOTE(n + root) * (1 + n * .0002), NOTE(n + root), step * 17, mood ? .045 : .07, at, music, 760);
        beat++; next += step;
      }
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
      slam: () => { tone('square', 96, 30, .28, .5, 0, master, 420); tone('sine', 62, 28, .5, .5); hiss(.22, .5, 4200, 300); tone('triangle', 1450, 900, .16, .1, .02); },
      swallow: () => { tone('sine', 190, 34, .8, .5); hiss(.7, .4, 900, 60); }, inside: e => { if (e.kind === 'hangar') { tone('square', 120, 60, .4, .2, 0, master, 500); hiss(.6, .3, 700, 200); return; } tone('sine', 44, 58, 1.8, .3); hiss(1.6, .12, 300, 900); }, board: () => { tone('sine', 160, 60, .5, .4); hiss(.5, .3, 1600, 200); }, hangar: () => { tone('square', 70, 110, .7, .22, 0, master, 500); hiss(.8, .3, 400, 1800); }, launch: () => hiss(.3, .16, 1800, 500), beat: e => { tone('sine', 88 + e.k * 50, 40, .16, .3 + e.k * .25); }, ribs: () => { tone('sawtooth', 60, 130, .7, .3, 0, master, 500); hiss(.6, .25, 300, 1500); }, gap: () => { tone('sine', 220, 440, .5, .25); }, snap: () => { tone('square', 150, 34, .35, .5, 0, master, 700); hiss(.25, .5, 3000, 120); }, drip: e => { tone('sine', 520 + Math.random() * 260, 150, .11, e.hit ? .16 : .07); if (e.hit) hiss(.35, .22, 5200, 900); }, retch: () => { tone('sawtooth', 70, 210, 1.1, .4, 0, master, 600); hiss(1.3, .45, 300, 2600); }, spat: () => { hiss(.5, .5, 2600, 90); tone('sine', 120, 36, .5, .5); },
      gravity: () => tone('sawtooth', 60, 170, 1.4, .25, 0, master, 500), slam: () => { hiss(.4, .5, 700, 70); tone('sine', 80, 28, .5, .55); }, splash: () => { tone('sine', 420, 130, .12, .1); hiss(.1, .1, 2400, 500); }, warn: () => tone('square', 700, 700, .07, .08), lash: () => { hiss(.35, .35, 1500, 200); tone('sine', 220, 45, .35, .4); }, over: () => notes([392, 330, 262, 196], 'triangle', .5, .25, .24), win: () => notes([392, 523, 659, 784, 1047], 'triangle', .7, .22, .18),
    };
    let pitch = 0; const last = {}, GAP = { fell: .1, ember: .15, called: .5, rattle: .075, shot: .05, xp: .045, boom: .04, block: .06, blast: .06, item: .05, crumble: .05, arc: .1, burst: .07, cores: .12, slash: .1, pulsing: .12, reflect: .1, courier: 1 };
    return {
      start, play(e) { if (!ctx || ctx.state !== 'running' || !FX[e.type]) return; const now = ctx.currentTime; if (now - (last[e.type] ?? -1) < (GAP[e.type] || 0)) return; last[e.type] = now; FX[e.type](e); },
      mood(value) { mood = value; }, pause() { ctx?.suspend(); }, resume() { ctx?.resume(); },
      get muted() { return muted; }, toggle() { muted = !muted; if (master) master.gain.value = muted ? 0 : .5; try { localStorage.setItem('vf-aprox-mute', muted ? '1' : '0'); } catch { /* storage can be blocked */ } return muted; },
    };
  }

  exports.createAudio = createAudio;

}));
