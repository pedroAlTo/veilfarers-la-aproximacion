// What is said with a stress is written *between stars* and shown in italics. The letters appear one by one, and those still to come already have their place, so that nothing moves.
const parts = text => text.split(/\*([^*]+)\*/).map((t, i) => [t, i % 2]).filter(([t]) => t);
export const plain = text => text.replace(/\*([^*]+)\*/g, '$1');
// `n`: how many letters are seen; without it, all of them.
export function spell(root, text, n = 1e9) {
  const all = document.createElement('span'); for (const [t, slanted] of parts(text)) { const box = slanted ? document.createElement('i') : all, k = Math.max(0, Math.min(t.length, n)); n -= t.length; if (k) box.append(t.slice(0, k)); if (k < t.length) { const rest = document.createElement('span'); rest.textContent = t.slice(k); rest.style.visibility = 'hidden'; box.append(rest); } if (slanted) all.append(box); } root.replaceChildren(all);
}
// The same in a page: `html` is safe already.
export const slant = html => html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
