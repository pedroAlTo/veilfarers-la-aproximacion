// Keyboard, gamepad and touch give the same answer: a direction and the Nova order.
const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'nova', KeyX: 'nova' };
export function createInput(surface) {
  const held = new Set(), pads = {}; let touch = null, touched = false, nova = false; let blocked = false;
  // Some viewers forbid gamepads and throw an error: the game goes on without them.
  const pad = () => { if (blocked) return null; try { return [...(navigator.getGamepads?.() || [])].find(Boolean); } catch { blocked = true; return null; } };
  addEventListener('keydown', e => { const k = KEYS[e.code]; if (!k || e.ctrlKey || e.metaKey || e.target.closest?.('button')) return; e.preventDefault(); if (k === 'nova') nova ||= !e.repeat; else held.add(k); });
  addEventListener('keyup', e => held.delete(KEYS[e.code])); addEventListener('blur', () => held.clear());
  // Touch: a stick that appears wherever the finger lands.
  surface.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || touch) return; touched = true; touch = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; try { surface.setPointerCapture(e.pointerId); } catch { /* the finger may be gone already */ } });
  surface.addEventListener('pointermove', e => { if (touch?.id !== e.pointerId) return; touch.dx = e.clientX - touch.x; touch.dy = e.clientY - touch.y; const d = Math.hypot(touch.dx, touch.dy); if (d > 46) { touch.x += touch.dx * (1 - 46 / d); touch.y += touch.dy * (1 - 46 / d); touch.dx *= 46 / d; touch.dy *= 46 / d; } });
  for (const type of ['pointerup', 'pointercancel']) surface.addEventListener(type, e => { if (touch?.id === e.pointerId) touch = null; });
  return {
    press() { nova = true; }, reset() { nova = false; }, get touched() { return touched; }, get stick() { return touch; },
    pressed() { const p = pad(), out = {}; if (!p) return out; for (const [name, i] of [['a', 0], ['b', 1], ['x', 2], ['y', 3], ['start', 9], ['up', 12], ['down', 13], ['left', 14], ['right', 15]]) { const down = p.buttons[i]?.pressed; out[name] = down && !pads[name]; pads[name] = down; } return out; },
    read(buttons) { let x = held.has('right') - held.has('left'), y = held.has('down') - held.has('up'); const p = pad(); if (p) { const [ax = 0, ay = 0] = p.axes; if (Math.hypot(ax, ay) > .25) { x += ax; y += ay; } x += (p.buttons[15]?.pressed || 0) - (p.buttons[14]?.pressed || 0); y += (p.buttons[13]?.pressed || 0) - (p.buttons[12]?.pressed || 0); } if (touch) { x += touch.dx / 30; y += touch.dy / 30; } const out = { x, y, nova: nova || buttons.a || buttons.x }; nova = false; return out; },
  };
}
