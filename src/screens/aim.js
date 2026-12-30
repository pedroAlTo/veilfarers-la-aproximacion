// What marks the chosen thing with the gamepad or the keyboard: four corners of metal and light that slide from one to the next.
export function createAim(root, show) {
  const el = document.createElement('div'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; el.id = 'aim'; el.hidden = true; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<i></i>'; document.body.append(el); let at = null, of = null;
  return { frame(dt) {
    const b = document.activeElement, on = b && b !== root && root.contains(b) && b.matches('button:not(:disabled),[data-roll]') && show() && (document.body.classList.contains('pad') || b.matches(':focus-visible')); if (!on) { el.hidden = true; at = of = null; return; }
    // A list may cut it: only what is in sight counts.
    const r = b.getBoundingClientRect(), list = b.closest('[data-scroll]')?.getBoundingClientRect(); if (!r.width || list && (r.bottom < list.top + 8 || r.top > list.bottom - 8)) { el.hidden = true; at = null; return; }
    const to = [r.left, r.top, r.width, r.height], k = calm || !at ? 1 : 1 - Math.exp(-dt * 26); at = at ? at.map((v, i) => Math.abs(to[i] - v) < .4 ? to[i] : v + (to[i] - v) * k) : to; el.hidden = false; const [x, y, w, h] = at; el.style.cssText = `transform:translate(${x}px,${y}px);width:${w}px;height:${h}px`;
    if (of !== b) { of = b; el.className = b.classList.contains('offer') ? 'card ' + [...b.classList].filter(c => ['blue', 'purple', 'gold', 'diamond'].includes(c)).join(' ') : b.matches('.tile,[data-roll]') ? 'tile' : ''; if (!calm) { const i = el.firstChild; i.style.animation = 'none'; void i.offsetWidth; i.style.animation = ''; } }
  } };
}
