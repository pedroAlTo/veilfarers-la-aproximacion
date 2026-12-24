// Revisión de arte: cada pieza a su tamaño real sobre el fondo de su región. Lo decidido se guarda en este navegador.
const KEY = 'vf-aprox-review', $ = q => document.querySelector(q), make = (tag, more = {}, ...kids) => { const e = Object.assign(document.createElement(tag), more); e.append(...kids); return e; };
const VOTES = { ok: 'Encaja', out: 'Quitar de aquí', tint: 'Teñir', redo: 'Cambiar dibujo' }, { places, pieces, scale } = REVIEW;
let marks = read(), here = places[0].id, chosen = null; const past = [];
function read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
const id = (place, piece) => `${place}/${piece}`, all = p => p.groups.flatMap(g => g.list), idea = (place, piece) => OPINION(place, piece), mark = (place, piece) => marks[id(place, piece)];
function put(change) { past.push(JSON.stringify(marks)); change(); for (const k in marks) if (!marks[k].v && !marks[k].note) delete marks[k]; try { localStorage.setItem(KEY, JSON.stringify(marks)); } catch { } draw(); }
function vote(place, piece, v) { put(() => { const k = id(place, piece), m = marks[k] ||= {}; m.v = m.v === v ? undefined : v; }); }

function draw() {
  const total = places.reduce((n, p) => n + all(p).length, 0), done = places.reduce((n, p) => n + all(p).filter(q => mark(p.id, q)?.v).length, 0); $('#state').textContent = `${done} de ${total} piezas decididas`; $('#undo').disabled = !past.length;
  $('#places').replaceChildren(...places.map(p => { const n = all(p).filter(q => mark(p.id, q)?.v).length, b = make('button', { onclick: () => { here = p.id; chosen = null; draw(); scrollTo(0, 0); } }, p.name, make('small', { textContent: `${n}/${all(p).length}`, className: n === all(p).length ? 'done' : '' })); if (p.id === here) b.setAttribute('aria-current', 'page'); return b; }));
  const p = places.find(q => q.id === here), left = all(p).filter(q => !mark(here, q)?.v), ideas = left.filter(q => idea(here, q)), y = scrollY, focus = document.activeElement?.dataset?.piece;
  $('#page').replaceChildren(make('div', { className: 'top' }, make('div', {}, make('h2', { textContent: p.name }), make('p', { textContent: SUMMARY[here] || '' })),
    make('div', { className: 'go' }, make('button', { textContent: `Aceptar mis propuestas (${ideas.length})`, disabled: !ideas.length, onclick: () => put(() => ideas.forEach(q => { const k = id(here, q); (marks[k] ||= {}).v = idea(here, q).v; })) }), make('button', { textContent: 'El resto encaja', disabled: !left.length, onclick: () => put(() => left.filter(q => !idea(here, q)).forEach(q => { const k = id(here, q); (marks[k] ||= {}).v = 'ok'; })) }))),
    ...(p.scene ? [make('img', { className: 'scene', src: p.scene, alt: `Una pantalla de ${p.name}`, onclick: () => { $('#big img').src = p.scene; $('#big').hidden = false; } })] : []),
    ...p.groups.filter(g => g.list.length).flatMap(g => { const shelf = make('div', { className: 'shelf' }, ...g.list.map(q => card(p, q))); if (p.back) shelf.style.backgroundImage = `linear-gradient(#0b101855,#0b101855),url(${p.back})`; return [make('h3', { textContent: g.name }), shelf]; }));
  scrollTo(0, y); if (focus) $(`[data-piece="${focus}"]`)?.focus({ preventScroll: true }); sheet(p);
}
function card(p, q) {
  const o = pieces[q], m = mark(p.id, q), guess = !m?.v && idea(p.id, q), v = m?.v || guess?.v, n = p.count?.[q], b = make('button', { className: `piece ${v || ''} ${guess ? 'maybe' : ''}`, onclick: () => { chosen = chosen === q ? null : q; draw(); } },
    make('img', { src: o.src, alt: '', width: Math.round(o.w * scale), height: Math.round(o.h * scale) }), make('span', {}, o.name, ...(n ? [make('i', { textContent: ` ×${n}` })] : [])));
  if (v) b.append(make('b', { textContent: (guess ? '¿' : '') + VOTES[v] + (guess ? '?' : '') + (m?.note ? ' ✎' : '') })); else if (m?.note) b.append(make('b', { textContent: '✎', style: 'background:#dfe8f1' })); b.dataset.piece = q; b.setAttribute('aria-pressed', chosen === q); return b;
}
function sheet(p) {
  const s = $('#sheet'), q = chosen; s.hidden = !q; document.body.classList.toggle('picked', !!q); if (!q) return; const o = pieces[q], m = mark(p.id, q) || {}, guess = idea(p.id, q), other = places.filter(r => r.id !== p.id && all(r).includes(q)).map(r => r.name);
  const votes = make('div', { className: 'votes' }, ...Object.entries(VOTES).map(([v, name]) => { const b = make('button', { textContent: name, onclick: () => vote(p.id, q, v) }); b.dataset.v = v; b.setAttribute('aria-pressed', m.v === v); return b; }));
  const note = make('textarea', { value: m.note || '', placeholder: 'Nota: qué no encaja o qué pondrías', onchange: e => put(() => { (marks[id(p.id, q)] ||= {}).note = e.target.value.trim() || undefined; }) }); note.setAttribute('aria-label', 'Nota');
  s.replaceChildren(make('h2', { textContent: o.name }), make('div', { className: 'view' }, make('img', { src: o.src, alt: o.name })), ...(guess ? [make('p', { className: 'why', textContent: `Mi propuesta: ${VOTES[guess.v].toLowerCase()}. ${guess.why}` })] : []), votes, note,
    ...(other.length && m.v ? [make('button', { textContent: 'Lo mismo en todas sus regiones', onclick: () => put(() => { for (const r of places) if (all(r).includes(q)) (marks[id(r.id, q)] ||= {}).v = m.v; }) })] : []), make('p', { className: 'soft', textContent: other.length ? `También en: ${other.join(', ')}.` : 'Solo sale aquí.' }), make('p', { className: 'soft', textContent: `En el código: ${q.slice(2)}` }));
}
const result = () => ({ game: 'veilfarers-survivors', kind: 'revision-arte', version: REVIEW.version, marks });
const tell = text => { $('#state').textContent = text; setTimeout(draw, 1800); };
$('#undo').onclick = () => { marks = JSON.parse(past.pop()); localStorage.setItem(KEY, JSON.stringify(marks)); draw(); };
$('#copy').onclick = async () => { const lines = [`REVISIÓN DE ARTE ${REVIEW.version}`]; for (const p of places) { const by = {}; for (const q of all(p)) { const m = mark(p.id, q); if (!m) continue; (by[m.v || 'nota'] ||= []).push(q + (m.note ? ` (${m.note})` : '')); } if (Object.keys(by).length) lines.push(`${p.id}: ` + Object.entries(by).map(([v, l]) => v === 'ok' ? `ok ${l.some(x => x.includes('(')) ? l.filter(x => x.includes('(')).join(', ') + ' y otras ' : ''}${l.length}` : `${v} ${l.join(', ')}`).join(' | ')); }
  const text = lines.join('\n'); try { await navigator.clipboard.writeText(text); } catch { const t = make('textarea', { value: text }); document.body.append(t); t.select(); document.execCommand('copy'); t.remove(); } tell('Copiado: pégalo en el chat'); };
$('#save').onclick = () => { const a = make('a', { href: URL.createObjectURL(new Blob([JSON.stringify(result(), null, 1)], { type: 'application/json' })), download: 'revision-arte.json' }); a.click(); };
$('#open').onclick = () => $('#file').click(); $('#file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const d = JSON.parse(await f.text()); if (d.kind !== 'revision-arte') throw 0; const good = {}; for (const [k, m] of Object.entries(d.marks || {})) if (m && (VOTES[m.v] || typeof m.note === 'string')) good[k] = { v: VOTES[m.v] ? m.v : undefined, note: typeof m.note === 'string' ? m.note : undefined }; put(() => { marks = good; }); } catch { tell('Ese archivo no es una revisión de arte'); } };
$('#big').onclick = () => { $('#big').hidden = true; };
addEventListener('keydown', e => { if (e.target.matches('textarea,input')) return; if (e.key === 'Escape') { $('#big').hidden = true; if (chosen) { chosen = null; draw(); } } const v = Object.keys(VOTES)[+e.key - 1]; if (chosen && v) vote(here, chosen, v); });
draw();
