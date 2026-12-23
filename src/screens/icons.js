// The icons on the screens. Whoever writes `<img data-icon="laser">` gets the drawing at the exact size of that place, before it is seen.
export function createIcons({ names, name, picture }) {
  const paint = (img, id = img.dataset.icon) => { if (!id) return; img.dataset.icon = id; const to = picture(id, (img.clientWidth - (parseFloat(getComputedStyle(img).paddingLeft) || 0) * 2 || 64) * (devicePixelRatio || 1)); if (img.src !== to) img.src = to; };
  const all = root => { if (root.matches?.('img[data-icon]')) paint(root); root.querySelectorAll?.('img[data-icon]').forEach(i => paint(i)); };
  new MutationObserver(list => { for (const m of list) for (const n of m.addedNodes) all(n); }).observe(document.body, { childList: true, subtree: true }); let wait = 0; addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(() => all(document), 200); });
  return { names, paint, html: (id, set) => `<img class="icon" data-icon="${name(id, set)}" alt="">` };
}
