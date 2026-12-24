// Another way to a gamepad, for those that the browser does not offer as one: the player chooses it from a list and the game reads its reports.
// Only Chrome and Edge can. Each one looks like a pad of the browser, so pad.js does not know the difference.
const flat = q => q.isRange ? Array.from({ length: Math.min(64, q.usageMaximum - q.usageMinimum + 1) }, (_, i) => q.usageMinimum + i) : [...(q.usages || [])];
// Where each button and stick is inside each report, from what the device tells about itself.
export function layout(collections) {
  const out = new Map(); for (const c of collections) { if (c.usagePage !== 1 || c.usage !== 4 && c.usage !== 5) continue; for (const r of c.inputReports || []) { let at = 0; const list = out.get(r.reportId) || []; for (const q of r.items || []) { const uses = flat(q); if (!q.isConstant && uses.length) for (let i = 0; i < q.reportCount; i++) { const u = uses[Math.min(i, uses.length - 1)]; list.push({ page: u >>> 16, usage: u & 0xffff, at: at + i * q.reportSize, size: q.reportSize, min: q.logicalMinimum, max: q.logicalMaximum > q.logicalMinimum ? q.logicalMaximum : q.logicalMinimum + 2 ** q.reportSize - 1, field: !!q.isArray }); } at += q.reportSize * q.reportCount; } out.set(r.reportId, list); } } return out;
}
export function bits(view, at, size, signed) { let v = 0; for (let i = 0; i < size; i++) { const b = at + i >> 3; if (b < view.byteLength && view.getUint8(b) >> (at + i & 7) & 1) v += 2 ** i; } return signed && v >= 2 ** (size - 1) ? v - 2 ** size : v; }
const AXIS = { 0x30: 0, 0x31: 1, 0x32: 2, 0x33: 3, 0x34: 4, 0x35: 5 }, ANDROID = [0, 1, 3, 4, 6, 7, 8, 9, 10, 11]; // 8BitDo leaves holes between its buttons
export function read(pad, fields, view, vendor) {
  const on = [], list = pad.buttons; for (const f of fields) {
    const v = bits(view, f.at, f.size, f.min < 0), k = AXIS[f.usage];
    if (f.page === 9) { if (f.field) { if (v) on.push(v - 1); } else if (v) on.push(f.usage - 1); }
    else if (f.page === 1 && f.usage === 0x39) { const i = v - f.min; pad.axes[9] = i >= 0 && i < 8 && v <= f.max ? i / 3.5 - 1 : 1.3; }
    else if (f.page === 1 && k != null) pad.axes[k] = Math.max(-1, Math.min(1, (v - f.min) / (f.max - f.min) * 2 - 1));
  }
  for (let i = 0; i < list.length; i++) { const n = vendor === 0x2dc8 ? ANDROID[i] ?? -1 : i, p = on.includes(n); list[i] = { pressed: p, value: +p }; } return pad;
}
export function createHid(hid = globalThis.navigator?.hid) {
  const pads = new Map(); async function open(d) { if (pads.has(d)) return true; const map = layout(d.collections); if (![...map.values()].some(l => l.some(f => f.page === 9))) return false; if (!d.opened) await d.open(); const pad = { id: d.productName || 'Gamepad', index: 100 + pads.size, mapping: '', connected: true, axes: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1.3], buttons: Array.from({ length: 10 }, () => ({ pressed: false, value: 0 })) }; pads.set(d, pad); d.addEventListener('inputreport', e => { const f = map.get(e.reportId); if (f) read(pad, f, e.data, d.vendorId); }); return true; }
  // The ones chosen on another day, if the browser remembers them.
  if (hid) { hid.addEventListener?.('disconnect', e => pads.delete(e.device)); hid.addEventListener?.('connect', e => open(e.device).catch(() => {})); Promise.resolve().then(() => hid.getDevices()).then(l => l.forEach(d => open(d).catch(() => {}))).catch(() => {}); }
  return { get can() { return !!hid; }, pads: () => [...pads.values()],
    // Returns what happened: ok, none (nothing chosen), odd (it does not look like a gamepad) or the error.
    async ask() { try { const l = await hid.requestDevice({ filters: [{ usagePage: 1, usage: 5 }, { usagePage: 1, usage: 4 }] }); if (!l.length) return 'none'; let ok = false; for (const d of l) ok = await open(d) || ok; return ok ? 'ok' : 'odd'; } catch (e) { return e.message || 'error'; } } };
}
