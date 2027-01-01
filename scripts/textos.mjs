// The texts of the game, all of them, and what is missing in each language.
//   npm run textos         how many there are and how many each language has
//   npm run textos es      writes src/lang/es.js again: every text, by section, with what was already translated and '' in what is missing
// The tests use `collect` (all the texts) and `loose` (what is written in the code and does not go through `tr`).
import { registerHooks } from 'node:module';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { parseAst } from 'rollup/parseAst';
const ROOT = resolve(import.meta.dirname, '..'), at = (...p) => resolve(ROOT, ...p), read = f => readFileSync(at(f), 'utf8');
registerHooks({ load(url, context, next) { return url.endsWith('.json') ? { format: 'module', shortCircuit: true, source: 'export default ' + readFileSync(new URL(url), 'utf8') } : next(url, context); } });
const files = dir => readdirSync(at('src', dir)).filter(f => f.endsWith('.js')).map(f => `src/${dir}/${f}`), CODE = ['src/main.js', ...['intro', 'screens', 'draw', 'controls', 'rules', 'story', 'data'].flatMap(files)];
// Only for the author: what they show stays in English, except what goes through `tr`.
const OWN = ['src/screens/developer.js', 'src/screens/developer-tale.js', 'src/screens/speed.js', 'src/screens/studio.js', 'src/draw/bench.js', 'src/rules/trial.js'];
const CALLS = ['tr', 'stat', 'words'], children = n => Object.values(n).flatMap(v => Array.isArray(v) ? v : [v]).filter(v => v && typeof v.type === 'string');
const isCall = n => n.type === 'CallExpression' && n.callee.type === 'Identifier' && CALLS.includes(n.callee.name);
// Every text that can come out of the first thing given to `tr`: a text, or one of several.
const texts = n => !n ? [] : n.type === 'Literal' ? typeof n.value === 'string' ? [n.value] : [] : n.type === 'TemplateLiteral' ? n.expressions.length ? null : [n.quasis[0].value.cooked] : n.type === 'ConditionalExpression' ? both(n.consequent, n.alternate) : n.type === 'LogicalExpression' ? both(n.left, n.right) : n.type === 'MemberExpression' ? n.object.type === 'ObjectExpression' ? both(...n.object.properties.map(p => p.value)) : n.object.type === 'ArrayExpression' ? both(...n.object.elements) : [] : [];
const both = (...l) => { const all = l.map(texts); return all.includes(null) ? null : all.flat(); };

// A line of the story: [who, gesture, text], [gesture, text] or { say: text }. With who says it, for whoever translates.
const MOODS = new Set(['neutral', 'surprise', 'complicity', 'fear', 'laughter', 'embarrassment', 'flirtation', 'boredom', 'fury', 'sadness']);
const spoken = (n, path) => { if (n.type === 'Property' && (n.key.name || n.key.value) === 'say') return (texts(n.value) || []).map(t => [t, [path[0], 'answer'].join(' · ')]); if (n.type !== 'ArrayExpression') return []; const i = n.elements.findIndex(e => e?.type === 'Literal' && MOODS.has(e.value)); return i < 0 || i > 1 || !n.elements[i + 1] || MOODS.has(n.elements[i + 1].value) ? [] : (texts(n.elements[i + 1]) || []).map(t => [t, [...path.slice(0, 2), ...(i ? [n.elements[0].value] : []), n.elements[i].value].join(' · ')]); };

// ── All the texts, by section: Map(text → { section, note }) ──
export async function collect() {
  const all = new Map(), put = (section, text, note = '') => { if (text && !all.has(text)) all.set(text, { section, note }); };
  for (const [, , text, , label, title] of read('index.html').split('<body>')[1].matchAll(/(data-tr>([^<]+)<)|((?:aria-label="([^"]+)")|(?:title="([^"]+)"))/g)) put('screens', text || label || title);
  for (const f of CODE) (function walk(n) { if (isCall(n)) for (const t of texts(n.arguments[0]) || []) put(f.split('/')[1] === 'story' ? 'story' : 'screens', t); children(n).forEach(walk); })(parseAst(read(f)));
  for (const f of files('story')) (function walk(n, path) { spoken(n, path).forEach(([t, who]) => put('story', t, who)); const key = n.type === 'Property' && (n.key.name || n.key.value), here = key && !['lines', 'left', 'ask'].includes(key) ? [...path, key] : path; children(n).forEach(c => walk(c, here)); })(parseAst(read(f)), []);
  const { SCRIPTS } = await import(at('src/story/scripts.js')), { BENCH_TALKS } = await import(at('src/story/bench-chapters.js')); for (const [scene, who, , text] of BENCH_TALKS.texts) put('story', text, `bench · ${scene} · ${who}`); for (const [n, s] of Object.entries(SCRIPTS)) for (const [scene, who, , text] of s.texts) put('story', text, `${n} · ${scene} · ${who}`);
  await import(at('src/rules/game.js')); const { everything } = await import(at('src/screens/texts.js')); for (const [section, text] of everything()) put(section, text);
  return all;
}

// ── What is written in the code and nobody would translate ──
const TAGS = /<[^>]*>/g, LABELS = /(?:aria-label|title|alt|placeholder)="([^"]*)"/g, WORDY = /[A-Za-z]{2,}/, SENTENCE = /^[A-Z][a-z]+(?:[ ,.'’-]+[A-Za-z0-9\u0001]+)*[.?!…]?$|[a-z]{2,} [a-z]{2,}/;
const CODEY = /^[\d\s.,-]*(?:px|deg|ms|rad|scale|translate|rotate|rgba?|linear-gradient|blur|brightness|normal|italic)|^[.#[]|[{};=]|\)$|^\w+[-_]\w+|^\d+ \d+px|^(?:M|m)?-?\d/;
// Not to be translated: keys, what is printed on a gamepad, names of people, and words that are never seen.
const KEPT = new Set(['Escape', 'Tab', 'Enter', 'Space', 'Arrow', 'View', 'Menu', 'Create', 'Options', 'Gamepad', 'As', 'up up down down left right left right', 'Mk', 'Marrow', 'VeilFarers', 'Altor Games Studio', 'Shift', 'Control', 'Alt', 'Meta', 'tree" data-roll']);
export function looseIn(source, name = '') {
  const out = [], add = (n, t) => out.push(`${name}:${source.slice(0, n.start).split('\n').length} ${t.replaceAll('\u0001', '…').trim().slice(0, 90)}`);
  const judge = (n, text) => {
    if (/<\w|<\/|\w="/.test(text)) { for (const [, l] of text.matchAll(LABELS)) if (WORDY.test(l.replace(/&\w+;/g, '')) && !KEPT.has(l)) add(n, l); const bare = text.replace(/^[^<>]*"[^<>]*>/, '').replace(TAGS, '\u0002').replace(/<[^>]*$/, '').replace(/\s?[\w-]+="[^"]*"?/g, '').replace(/&#?\w+;/g, ''); for (const t of bare.split('\u0002')) if (WORDY.test(t.replaceAll('\u0001', '')) && !KEPT.has(t.replaceAll('\u0001', '').trim())) add(n, t); return; }
    if (SENTENCE.test(text.trim()) && !CODEY.test(text.trim()) && !KEPT.has(text.trim())) add(n, text);
  };
  (function walk(n, up) {
    if (isCall(n)) { n.arguments.slice(1).forEach(a => walk(a, n)); return; }
    if (n.type.startsWith('Import') || n.type.startsWith('Export') && n.source) return; if (n.type === 'BinaryExpression' && /==/.test(n.operator) || n.type === 'ThrowStatement') return; if (n.type === 'SwitchCase') { n.consequent.forEach(c => walk(c, n)); return; }
    if (n.type === 'VariableDeclarator' && n.id.name === 'report') return; if (n.type === 'Property') { walk(n.value, n); return; } if (n.type === 'NewExpression' && n.callee.name === 'Error') return;
    if (n.type === 'Literal' && typeof n.value === 'string') { judge(n, n.value); return; }
    if (n.type === 'TemplateLiteral') { judge(n, n.quasis.map(q => q.value.cooked).join('\u0001')); n.expressions.forEach(e => walk(e, n)); return; }
    children(n).forEach(c => walk(c, n));
  })(parseAst(source), null);
  return out;
}
export const loose = () => CODE.filter(f => !OWN.includes(f) && !/^src\/(data|story)\//.test(f)).flatMap(f => looseIn(read(f), f));

// ── The files of the languages ──
const TITLES = { screens: 'Menus and signs', ships: 'Ships', gear: 'Weapons, modules and evolutions', places: 'Regions, missions and events', words: 'What the pilot and the diaries say', people: 'Who speaks in the story', story: 'The story' }, quote = s => JSON.stringify(s);
export async function write(id) {
  const { default: was } = await import(at(`src/lang/${id}.js`)), all = await collect(), top = read(`src/lang/${id}.js`).split('\n')[0], out = [top, 'export default {']; let done = 0;
  for (const [section, title] of Object.entries(TITLES)) { const list = [...all].filter(([, q]) => q.section === section); if (!list.length) continue; out.push(`  // ── ${title} ──`); for (const [text, { note }] of list) { if (was[text]) done++; out.push(`  ${quote(text)}: ${quote(was[text] || '')},${note && ` // ${note}`}`); } }
  const old = Object.keys(was).filter(k => was[k] && !all.has(k)); writeFileSync(at(`src/lang/${id}.js`), out.join('\n') + '\n};\n'); return { all: all.size, done, old: old.map(k => [k, was[k]]) };
}
if (process.argv[1] === import.meta.filename) {
  const { LANGS, size } = await import(at('src/lang/index.js')), id = process.argv[2];
  if (id && id !== 'en' && id in LANGS) { const q = await write(id); console.log(`src/lang/${id}.js: ${q.done} of ${q.all} done${q.old.length ? `\nNo longer in the game (their translation, in case it is useful):\n${q.old.map(([k, v]) => `  ${k} → ${v}`).join('\n')}` : ''}`); }
  else { const all = await collect(), by = {}; let words = 0; for (const [t, { section: s }] of all) { by[s] = (by[s] || 0) + 1; words += t.split(/\s+/).filter(w => /\p{L}/u.test(w)).length; } console.log(`${all.size} texts, about ${words} words:`, Object.entries(by).map(([s, n]) => `${TITLES[s]} ${n}`).join(' · ')); for (const l of Object.keys(LANGS).filter(l => l !== 'en')) console.log(`  ${LANGS[l].padEnd(9)} ${size(l)} done, ${all.size - size(l)} missing`); }
}
