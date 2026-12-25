// The iris of the curtain: a bulkhead in two halves, and eight blades that lock in the middle. The drawing and its movement are the author's (art/diafragma/diafragma.js), as they came.
const clamp = x => Math.max(0, Math.min(1, x)), S = x => (x = clamp(x), x * x * (3 - 2 * x)), rad = Math.PI / 180;
const pose = v => ({ lateral: 1 - S(v / .355), angle: 62 * (1 - S((v - .302) / .57)), lock: S((v - .872) / .128), sealed: v >= .872 });
function shine(c, x, y, r, tint, a) { if (a <= 0) return; c.save(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, tint); g.addColorStop(1, tint + '00'); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
// `art`: { panel, blade, hub }. `progress`: from 0, open, to 1, locked.
export function drawIris(c, art, progress) {
  const w = c.canvas.width, h = c.canvas.height; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, h); if (!(progress > 0) || !w || !h) { c.restore(); return; }
  const { lateral, angle, lock, sealed } = pose(clamp(progress)); if (sealed) { c.fillStyle = '#03070a'; c.fillRect(0, 0, w, h); } // the soft edges too, once the screen may change behind
  const s = Math.max(h / 941, 0), extra = Math.max(0, (w / s - 1672) / 2), gap = (840 + extra) * lateral; c.translate((w - 1672 * s) / 2, 0); c.scale(s, s); c.imageSmoothingEnabled = true;
  if (gap < .001) {
    c.save(); c.translate(834, 467); c.beginPath(); c.arc(0, 0, 401, 0, 2 * Math.PI); c.clip(); const turn = i => { c.rotate(i * Math.PI / 4); c.translate(445, 0); c.rotate(-angle * rad); c.translate(-445, 0); };
    // An eighth of the lock goes at the tip of each blade.
    const blade = i => { c.save(); turn(i); c.drawImage(art.blade, -420, -12, 900, 440); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(30, 0, 60, 4.32, 90, 12.96); c.lineTo(90, 110); c.lineTo(54.48, 72.8); c.bezierCurveTo(38.18, 46.5, 21.21, 21.21, 0, 0); c.closePath(); c.clip(); c.rotate(-i * Math.PI / 4); c.drawImage(art.hub, -75, -75, 150, 150); c.restore(); };
    for (let i = 0; i < 8; i++) blade(i);
    // The last blade over the first one, without a seam.
    c.save(); turn(0); c.beginPath(); c.moveTo(-420, 282.24); c.bezierCurveTo(-120, -120.96, 180, -92.16, 480, 368.64); c.lineTo(480, 428); c.lineTo(-420, 428); c.closePath(); c.clip(); c.translate(445, 0); c.rotate(angle * rad); c.translate(-445, 0); for (let i = 0; i < 4; i++) blade(i); c.restore();
    if (sealed) { c.save(); c.rotate(lock * Math.PI / 8); c.drawImage(art.hub, -75, -75, 150, 150); c.restore(); shine(c, 0, 0, 49, '#00cbff', lock * .51); shine(c, 0, 0, 14, '#dcffff', lock * .83); } c.restore();
  }
  // The opening stays round on a very wide screen.
  const panel = art.panel; if (!extra && !gap) c.drawImage(panel, 0, 0); else if (!extra) { c.drawImage(panel, 0, 0, 836, 941, -gap, 0, 836, 941); c.drawImage(panel, 836, 0, 836, 941, 836 + gap, 0, 836, 941); }
  else { c.drawImage(panel, 0, 0, 340, 941, -gap - extra, 0, 340 + extra + .6, 941); c.drawImage(panel, 1332, 0, 340, 941, 1332 + gap - .6, 0, 340 + extra + .6, 941); if (!gap) c.drawImage(panel, 340, 0, 992, 941, 340, 0, 992, 941); else { c.drawImage(panel, 340, 0, 496, 941, 340 - gap, 0, 496, 941); c.drawImage(panel, 836, 0, 496, 941, 836 + gap, 0, 496, 941); } }
  for (const x of [100 - extra * .706, 1571 + extra * .703]) for (const y of [275, 650]) shine(c, x, y, 53, '#10caff', lock * .48); c.restore();
}
