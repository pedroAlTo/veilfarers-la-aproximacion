// The words of a song while it sounds, in small letters, in the corner: the line that is being sung and the one before it. They follow the recording itself, so they are right wherever it is.
import { lineAt } from '../story/lyrics.js';
export const verse = () => '<p class="verse" aria-hidden="true"><i></i><b></b></p>';
export function sing(box, music) {
  if (!box) return; const d = music.now.find(q => q.to && !q.ring), q = d ? lineAt(d.id, d.at) : null, key = q ? `${d.id}/${q.i}` : ''; if ((box.dataset.at || '') === key) return; box.dataset.at = key;
  box.firstChild.textContent = q?.was || ''; box.lastChild.textContent = q?.now || ''; box.classList.toggle('on', !!q);
}
