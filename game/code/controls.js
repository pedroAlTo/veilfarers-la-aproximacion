define(['exports', './lang'], (function (exports, lang) { 'use strict';

  // The finger as a stick, in plain numbers, so that it can be tested without a screen.
  // Full speed is far from the start and grows with the screen: on a tablet the hand moves more than on a phone.
  const FEELS = [1.4, 1, .65];
  const DEAD$1 = .12, CURVE = 1.4, LANE = .16; // still zone, how slowly it starts, and how much of an angle still counts as straight
  const reachOf = (w, h, feel = 1) => Math.round(Math.max(56, Math.min(84, Math.min(w, h) * .11)) * FEELS[feel]);
  function steer(dx, dy, reach) {
    const d = Math.hypot(dx, dy), n = (d / reach - DEAD$1) / (1 - DEAD$1); if (n <= 0) return { x: 0, y: 0 };
    const lane = v => Math.sign(v) * Math.max(0, Math.abs(v) - LANE), x = lane(dx / d), y = lane(dy / d), k = Math.min(1, n) ** CURVE / Math.hypot(x, y); return { x: x * k, y: y * k };
  }
  // Moves the finger. Past the edge the whole stick goes with it, so that turning back answers at once.
  function drag(t, x, y) { t.dx = x - t.x; t.dy = y - t.y; const d = Math.hypot(t.dx, t.dy), k = t.reach / d; if (d > t.reach) { t.x += t.dx * (1 - k); t.y += t.dy * (1 - k); t.dx *= k; t.dy *= k; } return t; }

  // Keyboard, touch and what the gamepad says give the same answer: a direction, the order of the main button (`nova`), whether it is still held (`fire`), the order of the other one (`power`), and whether the button of the visor is held (`hold`).
  const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'nova', KeyX: 'power', KeyC: 'power', ShiftLeft: 'power', ShiftRight: 'power', Enter: 'nova', NumpadEnter: 'nova' };
  // `feel` is one of FEELS: how far the finger goes for full speed.
  function createInput(surface, feel = 1) {
    if (!FEELS[feel]) feel = 1;
    const held = new Set(); let touch = null, touched = false, nova = false, power = false, thumb = false;
    addEventListener('keydown', e => { const k = KEYS[e.code]; if (!k || e.ctrlKey || e.metaKey || e.target.closest?.('button, input')) return; e.preventDefault(); if (k === 'nova') nova ||= !e.repeat; if (k === 'power') power ||= !e.repeat; held.add(k); });
    addEventListener('keydown', e => { if (e.code === 'KeyE') held.add('hold'); }); addEventListener('keyup', e => held.delete(e.code === 'KeyE' ? 'hold' : KEYS[e.code])); addEventListener('blur', () => held.clear());
    // Touch: a stick that appears wherever the finger lands.
    surface.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || touch) return; touched = true; touch = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0, reach: reachOf(innerWidth, innerHeight, feel) }; try { surface.setPointerCapture(e.pointerId); } catch { /* the finger may be gone already */ } });
    surface.addEventListener('pointermove', e => { if (touch?.id === e.pointerId) drag(touch, e.clientX, e.clientY); });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) surface.addEventListener(type, e => { if (touch?.id === e.pointerId) touch = null; });
    return {
      press() { nova = true; }, answer(on) { if (on) held.add('hold'); else held.delete('hold'); }, special() { power = true; }, hold(on) { thumb = on; }, reset() { nova = power = false; held.delete('nova'); }, get touched() { return touched; }, get stick() { return touch; }, get feel() { return feel; }, set feel(n) { feel = n; },
      // `q` is what the gamepad says in this frame (`src/controls/pad.js`).
      read(q) { let x = held.has('right') - held.has('left') + q.x, y = held.has('down') - held.has('up') + q.y; if (touch) { const s = steer(touch.dx, touch.dy, touch.reach); x += s.x; y += s.y; } const out = { x, y, nova, power, fire: held.has('nova') || thumb || !!q.fire, hold: held.has('hold') || !!q.on?.has(3) }; nova = power = false; return out; },
    };
  }

  // One gamepad, whatever its make. Buttons are numbered by where they are, as the browsers do: 0 below, 1 right, 2 left, 3 above, 4 and 5 shoulders, 6 and 7 triggers, 8 and 9 the two in the middle.
  // The same file is used by the two VeilFarers games.
  const NAMES = {
    xbox: ['A', 'B', 'X', 'Y', 'LB', 'RB', 'LT', 'RT', 'View', 'Menu'], play: ['✕', '○', '□', '△', 'L1', 'R1', 'L2', 'R2', 'Create', 'Options'], nintendo: ['B', 'A', 'Y', 'X', 'L', 'R', 'ZL', 'ZR', '−', '+'],
  };
  const SONY = [1, 2, 0, 3, 4, 5, 6, 7, 8, 9]; // the order of a PlayStation pad that the browser passes on as it comes
  const kindOf = id => /054c|sony|playstation|dualsense|dualshock|^wireless controller/i.test(id) ? 'play' : /057e|nintendo|joy-con|switch|^pro controller/i.test(id) ? 'nintendo' : 'xbox';
  // Direction of an eight-way hat that comes as one axis (rest is out of range) or as axes 6 and 7.
  function hatOf(axes) {
    if (axes.length >= 10) { const k = (axes[9] + 1) * 3.5, i = Math.round(k); if (Math.abs(axes[9]) <= 1.01 && Math.abs(k - i) < .06) return [[0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1]][i]; } else if (axes.length === 8) return [Math.abs(axes[6]) > .9 ? Math.sign(axes[6]) : 0, Math.abs(axes[7]) > .9 ? Math.sign(axes[7]) : 0];
    return [0, 0];
  }
  const DEAD = .24, PUSH = .6, pressed = b => !!b && (b.pressed || b.value > .45);
  function createPad({ get = () => navigator.getGamepads?.(), load = () => null, save = () => {} } = {}) {
    let state = 'ok', skip = 0, id = null, index = -1, order = null, raw = [], quiet = new Set(), was = new Set(), kind = 'xbox', standard = true, live = false, way = '', wait = 0, lesson = null, shake = load('shake') !== 'no', actuator = null;
    const none = { on: new Set(), down: new Set(), x: 0, y: 0, nav: '', used: false, joined: false, left: false };
    const maps = () => { try { return JSON.parse(load('pads')) || {}; } catch { return {}; } };
    // Some viewers forbid gamepads and throw an error: the game goes on without them.
    const list = () => { if (skip > 0) { skip--; return []; } try { const all = get(); if (!all) { state = 'missing'; return []; } state = 'ok'; return [...all].filter(p => p && p.connected !== false && p.buttons.length > 1); } catch { state = 'blocked'; skip = 60; return []; } };
    // Which pads have been touched since the last look. A device that keeps a button down for ever does not count, so it cannot take the place of the real one.
    let before = new Map(); const touched = pads => { const now = new Map(), out = []; for (const q of pads) { const key = q.index + q.id, a = before.get(key), b = { on: q.buttons.map(pressed), far: Math.hypot(q.axes[0] || 0, q.axes[1] || 0) > PUSH }; now.set(key, b); if (a ? b.on.some((v, i) => v && !a.on[i]) || b.far && !a.far : b.on.includes(true)) out.push(q); } before = now; return out; };
    const natural = i => standard || kind !== 'play' ? i : SONY[i] ?? i;
    function adopt(p) { id = p.id; index = p.index; kind = kindOf(id); standard = p.mapping === 'standard'; order = maps()[id] || null; raw = p.buttons.map(pressed); was = new Set(); quiet = new Set(raw.keys()); way = 'wait'; live = true; }
    const slot = i => order ? order[i] ?? (Object.values(order).includes(natural(i)) ? -1 : natural(i)) : natural(i);
    return {
      // Once per frame. `on` are the buttons held, `down` the ones just pressed, `nav` one step through a menu.
      poll(dt = 1 / 60) {
        const pads = list(); let p = pads.find(q => q.index === index && q.id === id), joined = false; const hands = touched(pads), other = hands.includes(p) ? null : hands.find(q => q !== p); // the last one touched is in charge
        if (!p && live) { live = false; id = null; index = -1; actuator = null; lesson = null; if (!pads.length) return { ...none, left: true }; }
        if (other || !p && pads.length) { adopt(other || pads.find(q => q.mapping === 'standard') || pads.reduce((a, b) => b.buttons.length > a.buttons.length ? b : a)); p = pads.find(q => q.index === index && q.id === id); joined = true; }
        if (!p) return none; actuator = p.vibrationActuator || null; const now = p.buttons.map(pressed), fresh = now.map((b, i) => b && !raw[i]); raw = now; now.forEach((b, i) => { if (!b) quiet.delete(i); });
        if (lesson) { const i = fresh.indexOf(true); if (i >= 0 && !lesson.got.includes(i)) { lesson.got.push(i); if (lesson.got.length < lesson.slots.length) lesson.ask(lesson.slots[lesson.got.length]); else { const l = lesson, all = maps(); lesson = null; order = Object.fromEntries(l.slots.map((s, k) => [s, l.got[k]])); all[id] = order; save('pads', JSON.stringify(all)); quiet = new Set(raw.keys()); way = 'wait'; l.done(); } } return { ...none, used: i >= 0, joined }; }
        const on = new Set(), down = new Set(); for (let i = 0; i < 10; i++) { const k = slot(i); if (now[k] && !quiet.has(k)) { on.add(i); if (!was.has(i)) down.add(i); } } was = on;
        const [ax = 0, ay = 0] = p.axes, far = Math.hypot(ax, ay), k = far > DEAD ? Math.min(1, (far - DEAD) / (.95 - DEAD)) / far : 0, hat = standard ? [0, 0] : hatOf(p.axes); let x = ax * k, y = ay * k; const dx = hat[0] + (standard || p.buttons.length > 15 ? !!now[15] - !!now[14] : 0), dy = hat[1] + (standard || p.buttons.length > 15 ? !!now[13] - !!now[12] : 0); if (dx) x = Math.sign(dx); if (dy) y = Math.sign(dy); if (dx && !dy && far <= DEAD) y = 0; if (dy && !dx && far <= DEAD) x = 0;
        let nav = ''; const side = Math.max(Math.abs(x), Math.abs(y)) < .5 ? '' : Math.abs(x) > Math.abs(y) ? (x > 0 ? 'right' : 'left') : y > 0 ? 'down' : 'up'; if (way === 'wait') { if (!side) way = ''; } else if (side !== way) { way = side; nav = side; wait = .4; } else if (side && (wait -= dt) <= 0) { nav = side; wait = .13; }
        return { on, down, x, y, nav, used: joined || down.size > 0 || !!x || !!y, joined, left: false };
      },
      // What the browser says, to find out why a pad does not work. `state`: ok, missing (no gamepads here) or blocked (the viewer forbids them).
      report() { const pads = list(); return { state, pads: pads.map(p => ({ id: p.id, mine: p.index === index && p.id === id, standard: p.mapping === 'standard', on: p.buttons.flatMap((b, i) => pressed(b) ? [i + 1] : []), axes: [...p.axes].slice(0, 10).map(v => Math.round(v * 100) / 100) })) }; },
      hush() { quiet = new Set(raw.keys()); was = new Set(); way = 'wait'; }, // what is held now does not count until it is let go
      learn(slots, ask, done) { lesson = { slots, ask, done, got: [] }; ask(slots[0]); }, forget() { const all = maps(); delete all[id]; order = null; save('pads', JSON.stringify(all)); quiet = new Set(raw.keys()); }, stop() { lesson = null; quiet = new Set(raw.keys()); },
      // The name of the button that does `i` now. A pad nobody knows only has numbers.
      name(i) { const k = slot(i); return standard ? NAMES[kind][k] || lang.tr('Button {n}', { n: k + 1 }) : kind === 'play' ? NAMES.play[SONY.indexOf(k)] || lang.tr('Button {n}', { n: k + 1 }) : id ? lang.tr('Button {n}', { n: k + 1 }) : NAMES.xbox[i]; }, get kind() { return kind; }, get live() { return live; }, get standard() { return standard; }, get learned() { return !!order; }, get learning() { return !!lesson; },
      get shakes() { return !!actuator?.playEffect; }, get shake() { return shake; }, set shake(v) { shake = v; save('shake', v ? 'yes' : 'no'); },
      rumble(strong, weak, ms) { if (shake && actuator?.playEffect) try { actuator.playEffect('dual-rumble', { duration: ms, strongMagnitude: strong, weakMagnitude: weak })?.catch?.(() => {}); } catch { /* not every pad can */ } },
    };
  }
  // The nearest button on that side; if there is none, the one before or after in reading order.
  function nearest(from, boxes, dir) {
    const flat = dir === 'left' || dir === 'right', sign = dir === 'right' || dir === 'down' ? 1 : -1, a = boxes[from]; let best = -1, least = 1e9; const lo = b => flat ? b.left : b.top, hi = b => flat ? b.right : b.bottom, lo2 = b => flat ? b.top : b.left, hi2 = b => flat ? b.bottom : b.right;
    boxes.forEach((b, i) => { if (i === from) return; const gap = sign > 0 ? lo(b) - hi(a) : lo(a) - hi(b); if (gap < -4) return; const apart = Math.max(0, lo2(b) - hi2(a), lo2(a) - hi2(b)), off = Math.abs(lo2(b) + hi2(b) - lo2(a) - hi2(a)) / 2; if (flat && apart > 0) return; const score = Math.max(0, gap) + apart * 2 + off * .3; if (score < least) { least = score; best = i; } });
    return best >= 0 ? best : (from + sign + boxes.length) % boxes.length;
  }
  // Something to read that does not fit is moved with the directions while it is the chosen thing. `roll` is true when it has moved.
  const long = b => b.scrollHeight > b.clientHeight + 4 || b.scrollWidth > b.clientWidth + 4, STEP = .4;
  function roll(b, dir) {
    const flat = dir === 'left' || dir === 'right', sign = dir === 'right' || dir === 'down' ? 1 : -1, at = flat ? b.scrollLeft : b.scrollTop, most = flat ? b.scrollWidth - b.clientWidth : b.scrollHeight - b.clientHeight; if (sign > 0 ? at >= most - 2 : at <= 2) return false;
    // Held down, each step starts from where the one before was going.
    const now = performance.now(), from = now - (b.rolled || -1e9) < 300 ? b.aimed : at; b.rolled = now; b.aimed = Math.max(0, Math.min(most, from + sign * (flat ? b.clientWidth : b.clientHeight) * STEP)); b.scrollTo({ [flat ? 'left' : 'top']: b.aimed, behavior: 'smooth' }); return true;
  }
  function moveFocus(root, dir) {
    const all = [...root.querySelectorAll('button:not(:disabled),[data-roll]')].filter(b => b.offsetWidth && (b.matches('button') || long(b))); if (!all.length) return; const at = all.indexOf(document.activeElement), to = at < 0 ? root.querySelector('button.main:not(:disabled)') || all[0] : all[nearest(at, all.map(b => b.getBoundingClientRect()), dir)]; to.focus({ preventScroll: true }); to.scrollIntoView({ block: 'nearest' });
  }
  function pressFocus(root) { const b = document.activeElement; if (b?.closest?.('button') && root.contains(b)) { b.click(); return; } moveFocus(root, 'down'); }

  // Another way to a gamepad, for those that the browser does not offer as one: the player chooses it from a list and the game reads its reports.
  // Only Chrome and Edge can. Each one looks like a pad of the browser, so pad.js does not know the difference.
  const flat = q => q.isRange ? Array.from({ length: Math.min(64, q.usageMaximum - q.usageMinimum + 1) }, (_, i) => q.usageMinimum + i) : [...(q.usages || [])];
  // Where each button and stick is inside each report, from what the device tells about itself.
  function layout(collections) {
    const out = new Map(); for (const c of collections) { if (c.usagePage !== 1 || c.usage !== 4 && c.usage !== 5) continue; for (const r of c.inputReports || []) { let at = 0; const list = out.get(r.reportId) || []; for (const q of r.items || []) { const uses = flat(q); if (!q.isConstant && uses.length) for (let i = 0; i < q.reportCount; i++) { const u = uses[Math.min(i, uses.length - 1)]; list.push({ page: u >>> 16, usage: u & 0xffff, at: at + i * q.reportSize, size: q.reportSize, min: q.logicalMinimum, max: q.logicalMaximum > q.logicalMinimum ? q.logicalMaximum : q.logicalMinimum + 2 ** q.reportSize - 1, field: !!q.isArray }); } at += q.reportSize * q.reportCount; } out.set(r.reportId, list); } } return out;
  }
  function bits(view, at, size, signed) { let v = 0; for (let i = 0; i < size; i++) { const b = at + i >> 3; if (b < view.byteLength && view.getUint8(b) >> (at + i & 7) & 1) v += 2 ** i; } return signed && v >= 2 ** (size - 1) ? v - 2 ** size : v; }
  const AXIS = { 0x30: 0, 0x31: 1, 0x32: 2, 0x33: 3, 0x34: 4, 0x35: 5 }, ANDROID = [0, 1, 3, 4, 6, 7, 8, 9, 10, 11]; // 8BitDo leaves holes between its buttons
  function read(pad, fields, view, vendor) {
    const on = [], list = pad.buttons; for (const f of fields) {
      const v = bits(view, f.at, f.size, f.min < 0), k = AXIS[f.usage];
      if (f.page === 9) { if (f.field) { if (v) on.push(v - 1); } else if (v) on.push(f.usage - 1); }
      else if (f.page === 1 && f.usage === 0x39) { const i = v - f.min; pad.axes[9] = i >= 0 && i < 8 && v <= f.max ? i / 3.5 - 1 : 1.3; }
      else if (f.page === 1 && k != null) pad.axes[k] = Math.max(-1, Math.min(1, (v - f.min) / (f.max - f.min) * 2 - 1));
    }
    for (let i = 0; i < list.length; i++) { const n = vendor === 0x2dc8 ? ANDROID[i] ?? -1 : i, p = on.includes(n); list[i] = { pressed: p, value: +p }; } return pad;
  }
  function createHid(hid = globalThis.navigator?.hid) {
    const pads = new Map(); async function open(d) { if (pads.has(d)) return true; const map = layout(d.collections); if (![...map.values()].some(l => l.some(f => f.page === 9))) return false; if (!d.opened) await d.open(); const pad = { id: d.productName || 'Gamepad', index: 100 + pads.size, mapping: '', connected: true, axes: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1.3], buttons: Array.from({ length: 10 }, () => ({ pressed: false, value: 0 })) }; pads.set(d, pad); d.addEventListener('inputreport', e => { const f = map.get(e.reportId); if (f) read(pad, f, e.data, d.vendorId); }); return true; }
    // The ones chosen on another day, if the browser remembers them.
    if (hid) { hid.addEventListener?.('disconnect', e => pads.delete(e.device)); hid.addEventListener?.('connect', e => open(e.device).catch(() => {})); Promise.resolve().then(() => hid.getDevices()).then(l => l.forEach(d => open(d).catch(() => {}))).catch(() => {}); }
    return { get can() { return !!hid; }, pads: () => [...pads.values()],
      // Returns what happened: ok, none (nothing chosen), odd (it does not look like a gamepad) or the error.
      async ask() { try { const l = await hid.requestDevice({ filters: [{ usagePage: 1, usage: 5 }, { usagePage: 1, usage: 4 }] }); if (!l.length) return 'none'; let ok = false; for (const d of l) ok = await open(d) || ok; return ok ? 'ok' : 'odd'; } catch (e) { return e.message || 'error'; } } };
  }

  // Phones and tablets: the whole screen for the game, and none of the gestures of the browser.
  const handheld = () => matchMedia('(pointer:coarse)').matches;
  // `leave` is called when the system takes the game out of full screen. The next tap on a button puts it back, unless it was turned off.
  function createFullscreen({ on = true, leave }) {
    const root = document.documentElement, ask = root.requestFullscreen || root.webkitRequestFullscreen, out = document.exitFullscreen || document.webkitExitFullscreen, now = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
    const can = handheld() && !!ask && !matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches; let until = 0;
    const enter = () => { if (!can || !on || now()) return; until = performance.now() + 900; try { ask.call(root, { navigationUI: 'hide' })?.catch?.(() => {}); } catch { /* the browser says no */ } };
    if (can) { addEventListener('click', e => { if (e.isTrusted && !e.target.closest?.('[data-go=full]')) enter(); }, true); for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, () => { if (!now() && on) leave(); }); }
    return { can, get on() { return on; }, get busy() { return performance.now() < until; }, toggle() { on = !on; if (on) enter(); else if (now()) out.call(document)?.catch?.(() => {}); return on; } };
  }
  // On `glass` (what is touched while playing) nothing is left to the browser: no scroll, zoom, reload or going back. Its buttons answer to `pointerdown`.
  function hushGestures(glass) {
    const stop = e => { if (e.cancelable) e.preventDefault(); }, hard = { passive: false };
    for (const el of glass) for (const n of ['touchstart', 'touchmove', 'touchend']) el.addEventListener(n, stop, hard);
    for (const n of ['gesturestart', 'gesturechange', 'gestureend']) addEventListener(n, stop, hard);
    addEventListener('touchmove', e => { if (e.touches.length > 1) stop(e); }, hard); addEventListener('contextmenu', e => { if (handheld()) stop(e); });
  }
  // The way back of the system: `back` says whether the game stays. Browsers only count it after a tap.
  function holdBack(back) {
    if (!handheld()) return; const arm = () => { try { if (!history.state?.vf) history.pushState({ vf: 1 }, ''); } catch { /* not allowed here */ } };
    addEventListener('click', arm); addEventListener('popstate', () => { if (back()) arm(); });
  }

  exports.FEELS = FEELS;
  exports.createFullscreen = createFullscreen;
  exports.createHid = createHid;
  exports.createInput = createInput;
  exports.createPad = createPad;
  exports.handheld = handheld;
  exports.holdBack = holdBack;
  exports.hushGestures = hushGestures;
  exports.moveFocus = moveFocus;
  exports.pressFocus = pressFocus;
  exports.roll = roll;

}));
