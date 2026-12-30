// From every screen there is a way to the first one.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { wayOut, MOMENTS } from '../src/screens/way-out.js';
const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8'), PAGES = [...main.match(/const PAGES = \{(.+)\};/)[1].matchAll(/(\w+): \(\) =>/g)].map(q => q[1]);
// A menu with only the pieces that matter: what is in it, and what is put in each of them.
const piece = (own = []) => { const put = []; return { put, querySelector: q => own.find(([k]) => q.split(',').includes(k))?.[1] || null, insertAdjacentHTML: (where, html) => put.push([where, html]) }; };

test('Toda pantalla del juego tiene salida a la principal, menos lo que dura un momento', () => {
  assert.ok(PAGES.length > 20); for (const name of PAGES) { const menu = piece(); wayOut(menu, name); assert.equal(menu.put.length, MOMENTS.includes(name) ? 0 : 1, name); }
  for (const name of MOMENTS) assert.ok(name === 'play' || PAGES.includes(name), name);
});
test('Va junto al botón de volver, entre los de una ficha o en una esquina', () => {
  const back = piece(), bar = piece([['button.slim', back]]), bare = piece(), row = piece(), put = own => { const menu = piece(own); wayOut(menu, 'x'); return menu; };
  put([['.bar-top', bar]]); assert.equal(back.put[0][0], 'afterend'); put([['.bar-top', bare]]); assert.equal(bare.put[0][0], 'afterbegin'); put([['.card .go:last-child', row]]); assert.equal(row.put[0][0], 'beforeend');
  assert.match(put([]).put[0][1], /data-go="main".*corner/); assert.equal(put([['[data-go=home]', piece()]]).put.length, 0); assert.equal(put([['[data-go=abortask]', piece()]]).put.length, 0);
});
