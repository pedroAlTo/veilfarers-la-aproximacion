define(['exports', './data'], (function (exports, data) { 'use strict';

  // Plays the themes. Plain audio elements: a page opened with a double click cannot pass a loose file through the mixer, but it can play it.
  const loose = globalThis.ART, url = id => (loose ? 'music/' : '/src/sound/music/') + id + '.mp3', LEVEL = .42;
  function createMusic(make = src => new Audio(src)) {
    const decks = [], kept = new Map(), ready = new Map(); let held = false, loud = 1, on = false, want = null;
    const get = id => { const el = ready.get(id) || make(url(id)); ready.delete(id); el.preload = 'auto'; return el; }, play = d => { d.el.play()?.catch?.(() => { d.stuck = true; }); };
    const volume = d => { d.el.volume = Math.min(1, LEVEL * loud * d.v * d.v); };
    // `v` goes from 0 to 1 in `fade` seconds. `back`: it goes on from where it was left.
    function put(id, fade, from = 0, v = 0) { const d = { id, el: get(id), v, to: 1, rate: 1 / Math.max(.05, fade), ring: false }; if (d.el.currentTime !== from) d.el.currentTime = from; volume(d); decks.push(d); if (!held) play(d); return d; }
    return {
      get now() { return decks.map(d => ({ id: d.id, v: d.v, to: d.to, ring: d.ring, at: d.el.currentTime })); },
      // The browser does not let it sound until something is pressed.
      get refused() { return decks.some(d => d.stuck); },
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

  // The effects: recorded sounds, and which ones each event uses. The list is data/sounds.json, made to be changed: docs/sonidos is a page to hear them
  // all and choose others. Each event is a list of layers that sound together:
  // [file or takes, volume, pitch, seconds that sound (0: all), how much the pitch changes each time, seconds it waits]
  // Some events sound different depending on what has happened: `event:kind` in the list. What hangs from a ceiling breaks as what it is made of: only ice and crystal sound as glass.
  const STONE = { lava: 'lava', rock: 'rock' };
  const KIND = { letter: e => e.who, current: e => !e.fast && 'slow', spin: e => e.rare && 'rare', burst: e => e.egg ? 'egg' : e.look === 'bolt' && 'bolt', item: e => e.kind === 'credit' && 'credit', drip: e => e.hit && 'hit', levelup: e => e.tier === 3 && 'diamond', land: e => String(e.tier || 0), unveil: e => !e.ship && 'wreck', inside: e => e.kind === 'hangar' && 'hangar', clamp: e => e.look !== 'grip' && 'plant', blockfall: e => e.look === 'vine' && 'vine', icecrack: e => STONE[e.skin], loose: e => STONE[e.skin], shatter: e => STONE[e.skin], scrapfall: e => e.big ? e.kind === 'bone' && 'bone' : 'bit' };
  const keyOf = e => { const k = KIND[e.type]?.(e); return k ? `${e.type}:${k}` : e.type; };
  // And some change with a number of theirs: the smaller the blast, the higher and the shorter; crystals go up a scale; the roulette rises; each letter has a height of its own. [volume, pitch, seconds]
  const SCALE = [1, 1.122, 1.26, 1.498]; let note = 0;
  const SHAPE = { boom: e => { const s = Math.min(1, e.r / 40); return [.206 + .794 * s, 2.556 - 1.556 * s, .158 + .842 * s]; }, xp: () => [1, SCALE[note++ % 4], 1], tick: e => [1, .7 + .6 * e.u, 1], beat: e => [.55 + .45 * (e.k || 0), 1, 1], crowd: e => [e.k ?? 1, 1, 1], letter: e => [1, 1 + (e.c % 7 - 3) * .02, 1] };
  // A gun that never stops firing is heard in bursts, and then it is quiet for a while. In a burst there is a shot for each one it fires, at its own pace (`every`, in the event).
  // `rounds` and `rest`: from how many shots to how many, and seconds of quiet. `least`: as fast as it is heard. `PULSE`: seconds from one shot to the next in a recording, to take them one by one; any other sound plays on for as long as the burst.
  const BURSTS = { rattle: { rounds: [4, 7], rest: [.9, 1.5], least: .06 } }, PULSE = { arma_ametralladora: .1 };
  // The shots of a burst: when each one starts, and where it is in the recording.
  function burstOf(b, every, name, length, random = Math.random) {
    const pace = Math.max(b.least, every), n = b.rounds[0] + Math.floor(random() * (b.rounds[1] - b.rounds[0] + 1)), one = PULSE[name], first = one ? Math.floor(random() * Math.max(1, Math.floor(length / one) - n)) : 0;
    return { shots: one ? Array.from({ length: n }, (_, i) => ({ at: i * pace, from: (first + i) * one, secs: i < n - 1 ? Math.min(one, pace) : one * 2.2 })) : [{ at: 0, from: 0, secs: Math.min(length, n * pace) }], secs: n * pace, rest: b.rest[0] + random() * (b.rest[1] - b.rest[0]) };
  }
  const names = list => [...new Set(Object.values(list).flatMap(layers => layers.flatMap(l => l[0])))].sort(); names(data.LIST);
  // What the author chooses with the page of the sounds (docs/sonidos, `sonidos/` next to the game): that page writes sonidos/config.js, with the changes and with the sounds that the game does not carry, and the game reads it.
  //   { saved, list: { event: layers }, base: { event: the layers that it replaces }, music: { place: theme }, files: { name: base64 } }
  const config = () => globalThis.MY_SOUNDS || {};
  // A change holds only while the game keeps the sound that it was meant to replace.
  const stillHolds = (all = {}, base = {}, list = data.LIST) => Object.fromEntries(Object.entries(all).filter(([k]) => JSON.stringify(base[k] || []) === JSON.stringify(list[k] || [])));
  // Reads the file again, for whoever comes back from that page.
  const reread = () => new Promise(done => { if (!globalThis.SOUNDS) { done(false); return; } const s = document.createElement('script'), was = config().saved, end = () => { s.remove(); done(config().saved !== was); }; s.src = 'sonidos/config.js?' + Date.now(); s.onload = s.onerror = end; document.head.append(s); });
  const inside = name => config().files?.[name] || globalThis.SOUNDS?.[name], bytes = async name => { const own = inside(name); if (!own) { if (globalThis.SOUNDS) throw new Error(name); return (await fetch(`/art/sonidos/${name}.ogg`)).arrayBuffer(); } const s = atob(own), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b.buffer; };
  // `only`: the events it is for, or none for all of them.
  function createSampler(ctx, out, only) {
    let list; const all = {}, from = {}, last = new Map(), busy = {}, ringing = new Set(); let voices = 0;
    function read() {
      const q = config(); list = { ...data.LIST, ...stillHolds(q.list, q.base) };
      for (const name of names(only ? Object.fromEntries(Object.entries(list).filter(([k]) => only.has(k.split(':')[0]))) : list)) { const own = inside(name) || name; if (from[name] === own) continue; from[name] = own; bytes(name).then(b => ctx.decodeAudioData(b)).then(b => { all[name] = b; }, () => { /* that layer stays silent */ }); }
    }
    read();
    // Never the same take twice in a row.
    const choose = takes => { if (!Array.isArray(takes)) return takes; const left = takes.length > 1 ? takes.filter(n => n !== last.get(takes[0])) : takes, n = left[Math.floor(Math.random() * left.length)]; last.set(takes[0], n); return n; };
    const play = e => {
      // The draw has ended: its sound goes away.
      if (e.type === 'spun') { const t = ctx.currentTime; for (const g of ringing) { g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, .16); } ringing.clear(); return; }
      const parts = list[keyOf(e)]; if (!parts || voices > 64) return; const [loud, high, long] = SHAPE[e.type]?.(e) || [1, 1, 1], now = ctx.currentTime, gun = BURSTS[e.type];
      if (gun) {
        if (now < (busy[e.type] || 0)) return;
        for (const [file, volume, pitch = 1, , , late = 0] of parts) {
          const name = choose(file), buffer = all[name]; if (!buffer) continue; const b = burstOf(gun, e.every || PULSE[name] || .1, name, buffer.duration); busy[e.type] = Math.max(busy[e.type] || 0, now + b.secs + b.rest);
          for (const q of b.shots) { const s = ctx.createBufferSource(), g = ctx.createGain(), t = now + late + q.at; s.buffer = buffer; s.playbackRate.value = pitch; g.gain.setValueAtTime(volume, t); g.gain.setValueAtTime(volume, t + q.secs * .6); g.gain.linearRampToValueAtTime(.0001, t + q.secs); s.connect(g).connect(out); s.start(t, q.from); s.stop(t + q.secs + .02); voices++; s.onended = () => { voices--; g.disconnect(); }; }
        } return;
      }
      for (const [file, volume, pitch = 1, secs = 0, loose = 0, late = 0] of parts) {
        const buffer = all[choose(file)]; if (!buffer) continue; const s = ctx.createBufferSource(), g = ctx.createGain(), t = now + late, rate = pitch * high * (1 + (Math.random() * 2 - 1) * loose), stop = secs * long; s.buffer = buffer; s.playbackRate.value = rate; g.gain.setValueAtTime(volume * loud, t);
        if (stop) { g.gain.setValueAtTime(volume * loud, t + stop * .4); g.gain.linearRampToValueAtTime(.0001, t + stop); } s.connect(g).connect(out); s.start(t); if (stop) s.stop(t + stop + .02); voices++; if (e.type === 'spin') ringing.add(g); s.onended = () => { voices--; ringing.delete(g); g.disconnect(); };
      }
    };
    play.read = read; return play;
  }

  // The sound: the music (music.js) and the effects (samples.js), all of them recorded.
  const PRESS = new Set(['click', 'hover', 'back', 'toggle', 'nope', 'letter']);
  function createAudio() {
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
    data.retune(config().music); globalThis.addEventListener?.('focus', () => reread().then(fresh => { if (!fresh) return; data.retune(config().music); sampler?.read(); click?.read(); }));
    const last = {}, GAP = { fell: .1, stalk: .6, ember: .15, called: .5, rattle: .075, shot: .06, hull: .1, crash: .12, drip: .08, xp: .045, boom: .04, block: .06, blast: .06, item: .05, crumble: .05, arc: .1, burst: .07, cores: .12, slash: .1, pulsing: .12, reflect: .1, courier: 1, throb: .1, scrapfall: .06 };
    return {
      start, play(e) { if (PRESS.has(e.type)) { if (click && tap.state === 'running') click(e); return; } if (!ctx || ctx.state !== 'running' ) return; const now = ctx.currentTime; if (now - (last[e.type] ?? -1) < (GAP[e.type] || 0)) return; last[e.type] = now; sampler(e); },
      music, pause() { ctx?.suspend(); music.hold(true); }, resume() { ctx?.resume(); music.hold(false); },
      get muted() { return muted; }, toggle() { muted = !muted; kept('mute', muted ? '1' : '0'); mix(); return muted; },
      // Music and effects each have their volume: 0 is off, 3 the usual one and 4 louder.
      volume: k => level[k], turn(k) { level[k] = (level[k] + 1) % 5; kept('vol-' + k, level[k]); mix(); },
    };
  }

  exports.createAudio = createAudio;

}));
