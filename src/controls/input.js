// Keyboard, touch and what the gamepad says give the same answer: a direction and the Nova order.
import { FEELS, reachOf, steer, drag } from './touch.js';
const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'nova', KeyX: 'nova' };
// `feel` is one of FEELS: how far the finger goes for full speed.
export function createInput(surface, feel = 1) {
  if (!FEELS[feel]) feel = 1;
  const held = new Set(); let touch = null, touched = false, nova = false;
  addEventListener('keydown', e => { const k = KEYS[e.code]; if (!k || e.ctrlKey || e.metaKey || e.target.closest?.('button')) return; e.preventDefault(); if (k === 'nova') nova ||= !e.repeat; else held.add(k); });
  addEventListener('keyup', e => held.delete(KEYS[e.code])); addEventListener('blur', () => held.clear());
  // Touch: a stick that appears wherever the finger lands.
  surface.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || touch) return; touched = true; touch = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, reach: reachOf(innerWidth, innerHeight, feel) }; try { surface.setPointerCapture(e.pointerId); } catch { /* the finger may be gone already */ } });
  surface.addEventListener('pointermove', e => { if (touch?.id === e.pointerId) drag(touch, e.clientX, e.clientY); });
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) surface.addEventListener(type, e => { if (touch?.id === e.pointerId) touch = null; });
  return {
    press() { nova = true; }, reset() { nova = false; }, get touched() { return touched; }, get stick() { return touch; }, get feel() { return feel; }, set feel(n) { feel = n; },
    // `q` is what the gamepad says in this frame (`src/controls/pad.js`).
    read(q) { let x = held.has('right') - held.has('left') + q.x, y = held.has('down') - held.has('up') + q.y; if (touch) { const s = steer(touch.dx, touch.dy, touch.reach); x += s.x; y += s.y; } const out = { x, y, nova }; nova = false; return out; },
  };
}
