// Every name of the data that a file uses has to be imported or made there. A missing one only fails when its line runs: the bar of the Devourer did it with its hide open, and the end of the run never came.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { parseAst } from 'rollup/parseAst';
const files = (readdirSync('src', { recursive: true })).map(f => `src/${f}`.replaceAll('\\', '/')).filter(f => f.endsWith('.js'));
// The names that a file declares anywhere, and those that it reads. Scopes are not told apart: a name of another function counts as known.
function names(code) {
  const made = new Set(), used = new Map(), bind = p => { if (!p) return; if (p.type === 'Identifier') made.add(p.name); else if (p.type === 'ObjectPattern') p.properties.forEach(q => bind(q.value || q.argument)); else if (p.type === 'ArrayPattern') p.elements.forEach(bind); else if (p.type === 'AssignmentPattern') bind(p.left); else if (p.type === 'RestElement') bind(p.argument); };
  const walk = (n, up, key) => {
    if (!n || typeof n.type !== 'string') return; if (n.type === 'VariableDeclarator') bind(n.id); if (/Function/.test(n.type)) { bind(n.id); n.params.forEach(bind); } if (n.type === 'ClassDeclaration') bind(n.id); if (n.type === 'CatchClause') bind(n.param); if (/^Import.*Specifier$/.test(n.type)) { made.add(n.local.name); return; } if (/^Export(All|Named)Declaration$/.test(n.type) && n.source || n.type === 'ExportSpecifier' && key === 'specifiers' && up.source) return;
    if (n.type === 'Identifier' && !(up.type === 'MemberExpression' && key === 'property' && !up.computed) && !(up.type === 'Property' && key === 'key' && !up.computed) && !/^(Labeled|Break|Continue)/.test(up.type) && !(up.type === 'MethodDefinition' && key === 'key') && !(up.type === 'ExportSpecifier' && key === 'exported')) used.set(n.name, n.start);
    for (const [k, v] of Object.entries(n)) if (Array.isArray(v)) v.forEach(q => walk(q, n, k)); else if (v && typeof v === 'object') walk(v, n, k);
  };
  walk(parseAst(code), {}, ''); return [...used].filter(([id]) => !made.has(id));
}
// What the browser gives.
const GIVEN = new Set([...Object.getOwnPropertyNames(globalThis), 'undefined', 'arguments', ...'window document location navigator localStorage Image Audio AudioContext OfflineAudioContext requestAnimationFrame cancelAnimationFrame innerWidth innerHeight devicePixelRatio addEventListener removeEventListener isSecureContext matchMedia getComputedStyle screen parent close alert HTMLElement OffscreenCanvas Path2D FontFace DOMMatrix ImageData MutationObserver ResizeObserver CSS postMessage history'.split(' ')]);
test('ningún archivo usa un nombre que no ha traído', () => { const lost = files.flatMap(f => names(readFileSync(f, 'utf8')).filter(([id]) => !GIVEN.has(id)).map(([id]) => `${f}: ${id}`)); assert.deepEqual(lost, []); });
