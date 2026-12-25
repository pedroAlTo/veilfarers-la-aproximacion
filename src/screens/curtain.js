// The curtain between two screens: an iris shuts over what there is, the screen changes behind it once it is locked, and it opens. Its times are the author's.
import { drawIris } from './iris.js';
const SHUT = .78, WAIT = .18, OPEN = .69, FADE = .2;
// `picture`: where a file of the interface is.
export function createCurtain(sound = () => {}, picture) {
  const root = document.createElement('canvas'), pen = root.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)'), art = {}; root.id = 'curtain'; root.hidden = true; root.setAttribute('aria-hidden', 'true'); document.body.append(root); let t = -1, change = null, ready = false, fade = false;
  Promise.all(['panel', 'blade', 'hub'].map(async n => { const i = new Image(); i.src = picture(`iris-${n}.webp`); await i.decode(); art[n] = i; })).then(() => { ready = true; }, () => {});
  const fit = () => { const k = Math.min(devicePixelRatio || 1, 1920 / innerWidth), w = Math.round(innerWidth * k), h = Math.round(innerHeight * k); if (root.width !== w || root.height !== h) { root.width = w; root.height = h; } };
  // How shut it is, from 0 to 1. Whoever asks for less movement gets a fade, and so does whoever comes before its drawings.
  const set = k => { fit(); if (!fade) { drawIris(pen, art, k); return; } pen.clearRect(0, 0, root.width, root.height); pen.globalAlpha = k; pen.fillStyle = '#03070a'; pen.fillRect(0, 0, root.width, root.height); pen.globalAlpha = 1; };
  return {
    // While it moves, nobody plays or presses anything.
    get busy() { return t >= 0; },
    run(then) { if (t >= 0) return false; t = 0; change = then; fade = !ready || calm.matches; root.hidden = false; set(0); sound({ type: 'curtain' }); return true; },
    frame(dt) {
      if (t < 0) return; const shut = fade ? FADE : SHUT, open = fade ? FADE : OPEN; t += Math.min(dt, .05);
      if (change && t >= shut) { set(1); const f = change; change = null; t = shut; f(); return; } if (t >= shut + WAIT + open) { t = -1; root.hidden = true; return; } set(t < shut ? t / shut : 1 - Math.max(0, t - shut - WAIT) / open);
    },
  };
}
