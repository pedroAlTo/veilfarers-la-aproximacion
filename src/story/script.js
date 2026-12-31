// A chapter written as a play, turned into the scenes that rules/tale.js knows how to say (the same ones that chapter-one.js has by hand). One thing on each line:
//   # id stop dim          a scene. `stop` holds the run while they talk; `dim`, with the lights off
//   kai laughter: Words.   who, with which face (none is neutral), and what they say. `me` is the player, `other` the one of the two who sits beside, and `friend` whoever aboard likes the player best
//   (kai) fear: Words.     only if that one of the two is the one who sits beside
//   * Words.               what is seen and nobody says
//   .gap  .cut  .thud  .ring id  .dial id     a silence, the line goes dead, a blow, a call that may be picked up, and one that may be made (they leave true or false in the flag `id`)
//   [cond]  [else]  [end]  only when it is so
//   = acts                 what changes there
//   {                      the player chooses
//   >cond mood: Words. | acts      each answer, with what comes after it below. `-` instead of words is saying nothing
//   }
// A condition: words with a space between them, all of which have to be so, and `!` before one is the opposite. `play:kai`, who the player is; `with:hask`, who is aboard; `up:hask` and `down:hask`, who answered the crew list and who did not; `A3`, the way taken in chapter three;
// `tie:hask>1`, how they get on; `flag` or `flag=value`, and `one==other`, that both hold the same. What changes: `flag=value`, `hask+1`, `other-1`, `all-1` (everybody but the player), `all-1/thread` (and but them), `board:hask`, `leave:hask`.
import { other, CAST, VOICES, GESTURES } from './cast.js';
// The names of the script, and the voices that they are (story/cast.js).
export const WHO = { kai: 'hero', juno: 'heroine', fourteen: 'synthetic', hask: 'kryx', tikka: 'kryllian', ivo: 'pilot', thread: 'rift-spinner', okoro: 'captain', contact: 'contact', corvane: 'corsair', devourer: 'devourer', linden: 'bloomstrider', odile: 'valerius', bram: 'joric', caelis: 'celestiari', lisa: 'lisa-park', vashti: 'amaranth', setsu: 'kurogane', imani: 'kaelen', eventide: 'ethereal', leandro: 'solari', varga: 'volkov', nyx: 'nyx', celestia: 'celestia', sorrel: 'thornbind' };
const id = w => WHO[w] || w, value = v => v === 'true' ? true : v === 'false' ? false : /^-?\d+$/.test(v) ? +v : v;
const one = t => {
  let m; if (t[0] === '!') { const f = one(t.slice(1)); return S => !f(S); }
  if ((m = /^play:(\w+)$/.exec(t))) return S => S.me === id(m[1]); if ((m = /^with:(\w+)$/.exec(t))) return S => S.has(id(m[1])); if ((m = /^(up|down):(\w+)$/.exec(t))) return S => S.crew?.[id(m[2])] === (m[1] === 'up'); if ((m = /^([AB])(\d)$/.exec(t))) return S => S.ways[m[2]] === m[1];
  if ((m = /^tie:(\w+)([<>])(-?\d+)$/.exec(t))) return S => { const n = S.ties[m[1] === 'other' ? other(S.me) : id(m[1])] || 0; return m[2] === '>' ? n > +m[3] : n < +m[3]; };
  if ((m = /^(\w+)==(\w+)$/.exec(t))) return S => S.flags[m[1]] === S.flags[m[2]]; if ((m = /^(\w+)=(.+)$/.exec(t))) return S => String(S.flags[m[1]]) === m[2]; if (/^\w+$/.test(t)) return S => !!S.flags[t]; throw new Error('condition? ' + t);
};
export const cond = text => { const all = text.trim().split(/\s+/).filter(Boolean).map(one); return S => all.every(f => f(S)); };
const change = t => {
  let m; if ((m = /^board:(\w+)$/.exec(t))) return S => S.board(id(m[1])); if ((m = /^leave:(\w+)$/.exec(t))) return S => S.leave(id(m[1])); if ((m = /^all([+-]\d+)(?:\/(.+))?$/.exec(t))) { const but = (m[2] || '').split('/').map(id); return S => S.all(+m[1], but.map(w => w === 'other' ? other(S.me) : w)); }
  if ((m = /^(\w+)([+-]\d+)$/.exec(t))) return S => S.rel(m[1] === 'other' ? other(S.me) : id(m[1]), +m[2]); if ((m = /^(\w+)=(.*)$/.exec(t))) return S => { S.flags[m[1]] = value(m[2]); }; throw new Error('act? ' + t);
};
export const acts = text => { const all = text.trim().split(/\s+/).filter(Boolean).map(change); return S => all.forEach(f => f(S)); };
export function script(text) {
  const out = {}, texts = []; let scene = null, stack = [];
  const add = q => stack.at(-1).list.push(q), line = (who, mood, say) => { const w = id(who); if (!(w in CAST) && !(w in VOICES) && !['me', 'other', 'friend', 'note'].includes(w)) throw new Error('who? ' + who); texts.push([scene.id, who, mood, say]); return [w, w in VOICES || w === 'note' ? '' : mood, say]; };
  for (const raw of text.split('\n')) {
    const l = raw.trim(); let m; if (!l) continue;
    if ((m = /^# (\w+)(.*)$/.exec(l))) { if (stack.length > 1) throw new Error('open in ' + scene.id); scene = { id: m[1], lines: [] }; for (const k of m[2].trim().split(/\s+/).filter(Boolean)) scene[k] = true; out[m[1]] = scene; stack = [{ list: scene.lines }]; continue; }
    if (l === '[else]') { const q = stack.pop(), n = { when: S => !q.when(S), lines: [] }; stack.at(-1).list.push(n); stack.push({ list: n.lines, when: n.when }); continue; }
    if (l === '[end]') { stack.pop(); continue; } if ((m = /^\[(.+)\]$/.exec(l))) { const n = { when: cond(m[1]), lines: [] }; add(n); stack.push({ list: n.lines, when: n.when }); continue; }
    if (l === '{') { const ways = []; add({ ask: S => ways.filter(o => o.when(S)) }); stack.push({ ways, list: null }); continue; }
    if (l === '}') { stack.pop(); continue; }
    if (l[0] === '>') { const at = l.indexOf(': '), head = l.slice(1, at).trim().split(/\s+/), mood = GESTURES.includes(head.at(-1)) ? head.pop() : 'neutral', [say, does = ''] = l.slice(at + 2).split(' | '), o = { when: cond(head.join(' ')), mood, act: acts(does), lines: [] }; if (say !== '-') { o.say = say; texts.push([scene.id, 'answer', mood, say]); } const q = stack.at(-1); q.ways.push(o); q.list = o.lines; continue; }
    if (l[0] === '=') { add({ act: acts(l.slice(1)) }); continue; } if (l === '.gap') { add({ gap: true }); continue; } if (l === '.cut') { add({ off: true }); continue; } if (l === '.thud') { add({ thud: true }); continue; } if ((m = /^\.ring (\w+)$/.exec(l))) { add({ ring: m[1] }); continue; } if ((m = /^\.dial (\w+)$/.exec(l))) { add({ ring: m[1], mine: true }); continue; }
    if (l[0] === '*') { add(line('note', '', l.slice(1).trim())); continue; }
    if ((m = /^\((\w+)\)(?: (\w+))?: (.+)$/.exec(l))) { const w = id(m[1]); add({ when: S => other(S.me) === w, lines: [line(m[1], m[2] || 'neutral', m[3])] }); continue; }
    if ((m = /^(\w+)(?: (\w+))?: (.+)$/.exec(l))) { add(line(m[1], m[2] || 'neutral', m[3])); continue; } throw new Error('line? ' + l);
  }
  Object.defineProperty(out, 'texts', { value: texts }); return out;
}
// What the visor can hold: a long line goes in several boxes, cut at the end of a sentence.
export const BOX = 118;
export function boxes(text) {
  if (text.length <= BOX) return [text]; const out = []; let now = '';
  for (const s of text.match(/[^.!?…。！？]+(?:[.!?…。！？]+["»”’']*\s*|$)|[.!?…]+\s*/g) || [text]) { const all = now + s; if (all.trim().length > BOX && now) { out.push(now.trim()); now = s; } else now = all; }
  if (now.trim()) out.push(now.trim());
  return out.flatMap(t => { const rows = []; while (t.length > BOX) { let i = Math.max(t.lastIndexOf(', ', BOX - 1), t.lastIndexOf('; ', BOX - 1), t.lastIndexOf(': ', BOX - 1)); if (i < BOX * .4) i = t.lastIndexOf(' ', BOX - 1); if (i < 1) i = BOX - 1; rows.push(t.slice(0, i + 1).trim()); t = t.slice(i + 1).trim(); } rows.push(t); return rows; });
}
