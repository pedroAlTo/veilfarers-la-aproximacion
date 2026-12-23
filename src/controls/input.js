// Keyboard, touch and what the gamepad says give the same answer: a direction and the Nova order.
const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'nova', KeyX: 'nova' };
export function createInput(surface) {
  const held = new Set(); let touch = null, touched = false, nova = false;
  addEventListener('keydown', e => { const k = KEYS[e.code]; if (!k || e.ctrlKey || e.metaKey || e.target.closest?.('button')) return; e.preventDefault(); if (k === 'nova') nova ||= !e.repeat; else held.add(k); });
  addEventListener('keyup', e => held.delete(KEYS[e.code])); addEventListener('blur', () => held.clear());
  // Touch: a stick that appears wherever the finger lands.
  surface.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || touch) return; touched = true; touch = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 }; try { surface.setPointerCapture(e.pointerId); } catch { /* the finger may be gone already */ } });
  surface.addEventListener('pointermove', e => { if (touch?.id !== e.pointerId) return; touch.dx = e.clientX - touch.x; touch.dy = e.clientY - touch.y; const d = Math.hypot(touch.dx, touch.dy); if (d > 46) { touch.x += touch.dx * (1 - 46 / d); touch.y += touch.dy * (1 - 46 / d); touch.dx *= 46 / d; touch.dy *= 46 / d; } });
  for (const type of ['pointerup', 'pointercancel']) surface.addEventListener(type, e => { if (touch?.id === e.pointerId) touch = null; });
  return {
    press() { nova = true; }, reset() { nova = false; }, get touched() { return touched; }, get stick() { return touch; },
    // `q` is what the gamepad says in this frame (`src/controls/pad.js`).
    read(q) { let x = held.has('right') - held.has('left') + q.x, y = held.has('down') - held.has('up') + q.y; if (touch) { x += touch.dx / 30; y += touch.dy / 30; } const out = { x, y, nova }; nova = false; return out; },
  };
}
