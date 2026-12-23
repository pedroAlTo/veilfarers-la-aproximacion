// What the newest weapons look like: the turret that runs round the hull, its tracers and the micro-missiles.
const TILT = 2.755; // The gun is drawn pointing up and to the left: this turns it to face right.
export function createWeaponShow({ A, Nn, E, S, energy, line, lamp, X, Y, puff }) {
  const at = (k, x, y, c, s, f) => { k.save(); k.transform(c, s, -s, c, x, y); f(k); k.restore(); };
  return {
    turret(g, time) {
      const t = g.turret; if (!g.weapons.turret || !t || t.x == null) return; const c = Math.cos(t.a), s = Math.sin(t.a), up = c >= 0 ? -1 : 1, m = S.turretgun, x = X(t.x - c * t.kick * 2.2), y = Y(t.y - s * t.kick * 2.2);
      for (const [k, z] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) at(k, x, y, c, s, q => { q.scale(1, up); q.rotate(TILT); q.drawImage(m.left[0][z], -m.w / 2, -m.h / 2, m.w, m.h); });
      if (t.kick > .35) { energy.burst('gold', X(t.x + c * 14), Y(t.y + s * 14), 8 + Math.random() * 5, time * 30, t.kick); lamp(t.x + c * 16, t.y + s * 16, 60, [1.5, 1, .35], t.kick); }
    },
    // One tracer: true when `q` was one.
    round(q, moving) { if (q.kind !== 'round') return false; const l = Math.hypot(q.vx, q.vy), c = q.vx / l, s = q.vy / l, x = X(q.x), y = Y(q.y); line(E, x - c * 15, y - s * 15, x, y, '#ff8a1e', 2.8); line(E, x - c * 8, y - s * 8, x + c * 2, y + s * 2, '#fff2b8', 1.5); return true; },
    micro(q, moving) { if (q.id !== 'micro') return false; const c = Math.cos(q.a), s = Math.sin(q.a), x = X(q.x), y = Y(q.y), m = S.missile; for (const [k, z] of [[A, 'a'], [Nn, 'n'], [E, 'e']]) at(k, x, y, c, s, w => w.drawImage(m.right[0][z], -m.w * .3, -m.h * .3, m.w * .6, m.h * .6)); energy.comet('orange', x - c * 5, y - s * 5, c, s, .3); if (moving && Math.random() < .25) puff({ look: 'spark', x: q.x, y: q.y, vx: -c * 60, vy: -s * 60, life: .2, c: '#ffb347' }); return true; },
  };
}
