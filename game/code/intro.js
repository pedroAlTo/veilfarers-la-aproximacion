define(['exports', './sound', './lang', './data'], (function (exports, sound, lang, data) { 'use strict';

  // The opening, as the author asked: black, the studio presents, the name of the game, and then the game. Here is its order; what is seen is in index.js.
  // It starts with the music. A browser gives no sound until something is pressed, so there it first asks for that; the program for Windows starts at once.
  // Seconds. Each logo: coming in, staying and going away, never less than four in all. With them the name of the game is whole when the drums of the song come in (8.5), and the cover opens as it grows again (13.0).
  const OPENING = { lead: 1.3, studio: [2, 1.2, 2], game: [2, 2.2, 2], open: 1.5, cut: .35, patience: 4 };
  const sum = l => l.reduce((a, b) => a + b, 0);
  // When each logo starts, and when there is nothing left.
  const starts = () => { const studio = OPENING.lead, game = studio + sum(OPENING.studio); return { studio, game, end: game + sum(OPENING.game) }; };
  // `see(state)`: what has to be shown now. quiet: black, waiting for the music · ask: something has to be pressed · reel: the two logos · load: black until the game is there · open: it gives way · done.
  function createOpening({ audio, see = () => {} }) {
    let state = 'quiet', t = 0, asked = false, tried = false, here = false; const go = s => { state = s; t = 0; see(s); }, music = audio.music;
    return {
      get state() { return state; },
      // While it is there, nobody plays or presses anything of the game.
      get busy() { return state !== 'open' && state !== 'done'; },
      // The game is there, and takes care of the music.
      ready() { here = true; },
      // Something has been pressed: first it lets the music start, and then it goes straight to the game.
      press() { audio.start(); if (state === 'ask') { asked = true; go('quiet'); } else if (state === 'reel') go('load'); },
      frame(dt) {
        if (state === 'done') return; t += dt; if (!here) music.frame(Math.min(dt, .1), { id: data.MENU, fade: .3, back: true });
        if (state === 'quiet') {
          if (audio.muted || !audio.volume('music')) { go('reel'); return; } if (!tried) { tried = true; music.start(); return; }
          if (music.now.some(d => d.at > 0)) { audio.start(); go('reel'); } else if (music.refused && !asked) go('ask'); else if (t > OPENING.patience || music.refused) go('reel');
        } else if (state === 'reel') { if (t >= starts().end) go('load'); } else if (state === 'load') { if (here && t >= OPENING.cut) go('open'); } else if (state === 'open' && t >= OPENING.open) go('done');
      },
    };
  }

  // What is seen and pressed in the opening (opening.js). In the finished game it is the first thing that runs, before the drawings are read: scripts/build.mjs puts this folder, and what it needs, in front.
  // It is not shown when the address says something else (#ui, #art, or #play, which is how the scripts open the game).
  const art = name => (globalThis.ART ? 'art/interface/' : '/src/art/interface/') + name, kept = key => { try { return localStorage.getItem('vf-aprox-' + key); } catch { return null; } };
  function create() {
    const audio = sound.createAudio(), root = document.getElementById('intro'), none = { audio, busy: false, ready() {}, press() {}, drop() {} }; if (!root || location.hash) { root?.remove(); return none; }
    lang.speakIn(lang.guess(kept('lang'), navigator.languages));
    root.innerHTML = `<div class="studio"><img src="${art('altor.webp')}" alt="Altor Games Studio"><p>${lang.tr('Presents')}</p></div><div class="game"><img src="${art('logo.png')}" alt="VeilFarers"><p>${lang.tr('The Approach')}</p></div><p class="ask">${lang.tr('Press any button')}</p><p class="wait">${lang.tr('Loading…')}</p>`;
    root.dataset.at = 'quiet'; const $ = q => root.querySelector(q), fades = [];
    // The whole of each fade is given at once, so that it goes on smoothly while the game is being read.
    const fade = (el, at, [into, stay, out]) => { const all = into + stay + out; fades.push(el.animate([{ opacity: 0, easing: 'ease-in-out' }, { opacity: 1, offset: into / all }, { opacity: 1, offset: (into + stay) / all, easing: 'ease-in-out' }, { opacity: 0 }], { delay: at * 1000, duration: all * 1000, fill: 'both' })); };
    const opening = createOpening({ audio, see(state) {
      root.dataset.at = state; const at = starts();
      if (state === 'reel') { fade($('.studio'), at.studio, OPENING.studio); fade($('.game'), at.game, OPENING.game); }
      // Cut short: what was lit goes out from where it was.
      if (state === 'load') for (const el of [$('.studio'), $('.game')]) { const was = getComputedStyle(el).opacity; if (+was) el.animate([{ opacity: was }, { opacity: 0 }], { duration: OPENING.cut * 1000, fill: 'forwards' }); else el.style.visibility = 'hidden'; }
      if (state === 'open') root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: OPENING.open * 1000, easing: 'ease-in-out', fill: 'forwards' });
      if (state === 'done') drop();
    } });
    // Whatever is pressed meanwhile belongs to the opening. A key that is still down when it ends goes on being its own.
    let held = null, last = 0, pads = null, mine = true; const stop = e => { e.stopImmediatePropagation(); e.preventDefault(); };
    function key(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || /^F\d+$/.test(e.key)) return; if (!opening.busy) { if (e.repeat && e.code === held) stop(e); else removeEventListener('keydown', key, true); return; }
      stop(e); if (e.repeat || ['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return; held = e.code; opening.press();
    }
    function touch(e) { if (!opening.busy) { removeEventListener('pointerdown', touch, true); return; } e.stopImmediatePropagation(); opening.press(); }
    root.addEventListener('mousedown', e => e.preventDefault()); // the button that the cover has chosen stays chosen
    addEventListener('keydown', key, true); addEventListener('pointerdown', touch, true);
    // A gamepad, until the game is there to look at it. What was already down does not count.
    const pad = () => { let now = []; try { now = [...navigator.getGamepads?.() || []].filter(Boolean).flatMap(p => p.buttons.map((b, i) => b.pressed ? p.index + ':' + i : '').filter(Boolean)); } catch { /* some viewers forbid them */ } const fresh = pads && now.some(b => !pads.includes(b)); pads = now; if (fresh) opening.press(); };
    function drop() { root.remove(); for (const f of fades) f.cancel(); removeEventListener('pointerdown', touch, true); gone = true; }
    let gone = false; (function frame(now) { if (gone) return; if (mine) pad(); opening.frame(last ? (now - last) / 1000 : 0); last = now; requestAnimationFrame(frame); })(0);
    return { audio, get busy() { return opening.busy; }, get state() { return opening.state; }, ready() { mine = false; opening.ready(); }, press: () => opening.press(), drop };
  }
  const intro = create();

  exports.intro = intro;

}));
