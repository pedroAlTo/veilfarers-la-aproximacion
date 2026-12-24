// A thin line of light around the player's ship, so that it is found at once in any region.
const TINT = '#a8d9f0', PAD = 6;
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export function createRim() {
  const lines = new WeakMap();
  function line(f) {
    let c = lines.get(f); if (c) return c; const w = f.a.width + PAD * 2, h = f.a.height + PAD * 2, solid = sheet(w, h), s = solid.getContext('2d'), k = f.a.width / f.w * .62;
    s.drawImage(f.a, PAD, PAD); s.globalCompositeOperation = 'source-in'; s.fillStyle = TINT; s.fillRect(0, 0, w, h);
    c = sheet(w, h); const x = c.getContext('2d'); x.globalAlpha = .5; x.filter = `blur(${k * 2}px)`; x.drawImage(solid, 0, 0); x.filter = 'none'; x.globalAlpha = 1;
    for (let i = 0; i < 12; i++) x.drawImage(solid, Math.cos(i * Math.PI / 6) * k, Math.sin(i * Math.PI / 6) * k); x.globalCompositeOperation = 'destination-out'; x.drawImage(f.a, PAD, PAD); lines.set(f, c); return c;
  }
  return { draw(E, f, x, y) { const k = f.w / f.a.width; E.save(); E.globalAlpha = .62; E.globalCompositeOperation = 'lighter'; E.drawImage(line(f), x - f.w / 2 - PAD * k, y - f.h / 2 - PAD * k, f.w + PAD * 2 * k, f.h + PAD * 2 * k); E.restore(); } };
}
