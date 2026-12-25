// The curtain between two screens: two sheets of the metal of the menus shut over what there is, the screen changes behind them, and they open.
const SHUT = .26, WAIT = .1, OPEN = .34, ease = k => k * k * (3 - 2 * k);
export function createCurtain(sound = () => {}) {
  const root = document.createElement('div'), calm = matchMedia('(prefers-reduced-motion:reduce)'); root.id = 'curtain'; root.hidden = true; root.setAttribute('aria-hidden', 'true'); root.innerHTML = '<i></i><i></i>'; document.body.append(root); let t = -1, change = null;
  // How shut it is, from 0 to 1. Whoever asks for less movement gets a fade.
  const set = k => { const [a, b] = root.children; if (calm.matches) { root.style.opacity = k; a.style.transform = b.style.transform = ''; return; } root.style.opacity = ''; a.style.transform = `translateX(${(k - 1) * 101}%)`; b.style.transform = `translateX(${(1 - k) * 101}%)`; };
  return {
    // While it moves, nobody plays or presses anything.
    get busy() { return t >= 0; },
    run(then) { if (t >= 0) return false; t = 0; change = then; root.hidden = false; set(0); sound({ type: 'curtain' }); return true; },
    frame(dt) { if (t < 0) return; t += Math.min(dt, .05); if (change && t >= SHUT) { set(1); const f = change; change = null; t = SHUT; f(); return; } if (t >= SHUT + WAIT + OPEN) { t = -1; root.hidden = true; return; } set(t < SHUT ? ease(t / SHUT) : 1 - ease(Math.max(0, t - SHUT - WAIT) / OPEN)); },
  };
}
