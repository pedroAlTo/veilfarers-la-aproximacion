// Phones and tablets: the whole screen for the game, and none of the gestures of the browser.
export const handheld = () => matchMedia('(pointer:coarse)').matches;
// `leave` is called when the system takes the game out of full screen. The next tap on a button puts it back, unless it was turned off.
export function createFullscreen({ on = true, leave }) {
  const root = document.documentElement, ask = root.requestFullscreen || root.webkitRequestFullscreen, out = document.exitFullscreen || document.webkitExitFullscreen, now = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
  const can = handheld() && !!ask && !matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches; let until = 0;
  const enter = () => { if (!can || !on || now()) return; until = performance.now() + 900; try { ask.call(root, { navigationUI: 'hide' })?.catch?.(() => {}); } catch { /* the browser says no */ } };
  if (can) { addEventListener('click', e => { if (e.isTrusted && !e.target.closest?.('[data-go=full]')) enter(); }, true); for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, () => { if (!now() && on) leave(); }); }
  return { can, get on() { return on; }, get busy() { return performance.now() < until; }, toggle() { on = !on; if (on) enter(); else if (now()) out.call(document)?.catch?.(() => {}); return on; } };
}
// On `glass` (what is touched while playing) nothing is left to the browser: no scroll, zoom, reload or going back. Its buttons answer to `pointerdown`.
export function hushGestures(glass) {
  const stop = e => { if (e.cancelable) e.preventDefault(); }, hard = { passive: false };
  for (const el of glass) for (const n of ['touchstart', 'touchmove', 'touchend']) el.addEventListener(n, stop, hard);
  for (const n of ['gesturestart', 'gesturechange', 'gestureend']) addEventListener(n, stop, hard);
  addEventListener('touchmove', e => { if (e.touches.length > 1) stop(e); }, hard); addEventListener('contextmenu', e => { if (handheld()) stop(e); });
}
// The way back of the system: `back` says whether the game stays. Browsers only count it after a tap.
export function holdBack(back) {
  if (!handheld()) return; const arm = () => { try { if (!history.state?.vf) history.pushState({ vf: 1 }, ''); } catch { /* not allowed here */ } };
  addEventListener('click', arm); addEventListener('popstate', () => { if (back()) arm(); });
}
