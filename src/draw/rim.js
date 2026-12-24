// A thin line of light around the ship, only where the region is of its own colour (`hue` in data/style.js) and it would get lost.
const TINT = '#a8d9f0', NEAR = 30, PAD = 6;
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// The colour a picture is mostly of, in degrees; null when it is grey or of many colours.
export function hueOf(d) {
  let x = 0, y = 0, all = 0, n = 0;
  for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; n++; const r = d[i], g = d[i + 1], b = d[i + 2], top = Math.max(r, g, b), much = top - Math.min(r, g, b); if (much < 8) continue; const h = (top === r ? (g - b) / much : top === g ? 2 + (b - r) / much : 4 + (r - g) / much) * Math.PI / 3; x += Math.cos(h) * much; y += Math.sin(h) * much; all += much; }
  return !n || all / n < 20 || Math.hypot(x, y) / all < .6 ? null : (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}
export const close = (a, b) => a != null && b != null && Math.abs((a - b + 540) % 360 - 180) < NEAR;
export function createRim() {
  const hues = new Map(), lines = new WeakMap();
  const hue = (id, f) => { if (!hues.has(id)) hues.set(id, hueOf(f.a.getContext('2d').getImageData(0, 0, f.a.width, f.a.height).data)); return hues.get(id); };
  function line(f) {
    let c = lines.get(f); if (c) return c; const w = f.a.width + PAD * 2, h = f.a.height + PAD * 2, solid = sheet(w, h), s = solid.getContext('2d'), k = f.a.width / f.w * .62;
    s.drawImage(f.a, PAD, PAD); s.globalCompositeOperation = 'source-in'; s.fillStyle = TINT; s.fillRect(0, 0, w, h);
    c = sheet(w, h); const x = c.getContext('2d'); x.globalAlpha = .5; x.filter = `blur(${k * 2}px)`; x.drawImage(solid, 0, 0); x.filter = 'none'; x.globalAlpha = 1;
    for (let i = 0; i < 12; i++) x.drawImage(solid, Math.cos(i * Math.PI / 6) * k, Math.sin(i * Math.PI / 6) * k); x.globalCompositeOperation = 'destination-out'; x.drawImage(f.a, PAD, PAD); lines.set(f, c); return c;
  }
  return { draw(E, id, f, x, y, region) { if (region == null || !close(hue(id, f), region)) return false; const k = f.w / f.a.width; E.save(); E.globalAlpha = .62; E.globalCompositeOperation = 'lighter'; E.drawImage(line(f), x - f.w / 2 - PAD * k, y - f.h / 2 - PAD * k, f.w + PAD * 2 * k, f.h + PAD * 2 * k); E.restore(); return true; } };
}
