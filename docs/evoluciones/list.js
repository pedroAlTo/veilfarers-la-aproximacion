// Marks combinations, keeps what is written in this browser and turns it into text for the chat.
const $ = id => document.getElementById(id), KEY = 'vf-evolutions', ALL = Object.assign({}, ...PIECES.map(p => p[1])), MAX = 3;
const safe = s => String(s ?? '').replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`), icon = id => ALL[id]?.[3] ? `<span class="made">${safe(ALL[id][0].slice(0, 2))}</span>` : `<img src="${window.ICONS?.[id] || `icons/${id}.png`}" alt="">`;
let data = { mine: [], notes: {}, own: [] }, picked = [];
try { data = { ...data, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; localStorage.setItem(KEY, JSON.stringify(data)); } catch { $('nosave').hidden = false; }
// Pieces that the author makes up: they are not in the game yet.
const learn = () => { for (const o of data.own) ALL[o.id] = [o.name, o.name, o.what, true]; }; learn();
// What the author asked for and is now in the game leaves the list of new ones. The text is kept in `old`.
function settle() {
  const known = Object.fromEntries(PIECES.flatMap(p => Object.entries(p[1])).map(([id, p]) => [p[0].toLowerCase(), id])), made = DONE.flatMap(d => Object.values(d[2])).map(v => [...v[0]].sort().join()), old = [];
  for (const o of data.own) { const id = known[o.name.trim().toLowerCase()]; if (id) { old.push(o); for (const c of data.mine) c.parts = c.parts.map(p => p === o.id ? id : p); } }
  old.push(...data.mine.filter(c => made.includes([...c.parts].sort().join()))); if (!old.length) return; data.old = [...(data.old || []), ...old]; data.own = data.own.filter(o => !old.includes(o)); data.mine = data.mine.filter(c => !old.includes(c));
}
settle();
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* the page already says so */ } $('count').textContent = data.mine.length || ''; if (!$('out').hidden) $('text').value = text(); };
const names = parts => parts.map(id => ALL[id][0] + (ALL[id][3] ? ' (pieza nueva)' : '')).join(' + '), gloss = parts => parts.map(id => ALL[id][1]).join(' + '), parts = list => `<div class="parts">${list.map(icon).join('<span>+</span>')}</div>`;
const uses = id => [...DONE.flatMap(d => Object.values(d[2])).filter(v => v[0].includes(id)).map(v => v[1]), ...data.mine.filter(c => c.parts.includes(id)).map(c => c.name || 'nueva, sin nombre')];

function pieces() {
  $('pieces').innerHTML = '<h2>Piezas</h2><p class="note">En dorado, las evoluciones en las que ya se usa cada una. Una pieza puede servir para varias.</p>' + [...PIECES, ['Piezas inventadas por ti', Object.fromEntries(data.own.map(o => [o.id, ALL[o.id]]))]].map(([title, group]) => `<h3>${title}</h3><div class="grid">${Object.entries(group).map(([id, [name, es, what]]) => { const u = uses(id); return `<button class="piece" data-piece="${id}" aria-pressed="${picked.includes(id)}">${icon(id)}<span><b>${safe(name)}</b>${es !== name ? `<i>${es}</i>` : ''}<small>${safe(what)}</small>${u.length ? `<small class="used">Da: ${safe(u.join(', '))}</small>` : ''}</span></button>`; }).join('')}</div>`).join('') + '<form id="own"><label>Nombre de la pieza<input id="ownname" required maxlength="40"></label><label>Qué es y qué hace<input id="ownwhat"></label><button class="plain">Añadir pieza</button></form>' + (data.own.length ? `<p class="note">${data.own.map(o => `<button class="drop" data-gone="${o.id}">Quitar ${safe(o.name)}</button>`).join(' ')}</p>` : '');
}
function bar() { $('picked').innerHTML = picked.length ? picked.map(icon).join('') + `<span>${safe(names(picked))}</span>` : 'Marca las piezas que se combinan'; $('make').disabled = picked.length < 2; for (const b of document.querySelectorAll('[data-piece]')) b.setAttribute('aria-pressed', picked.includes(b.dataset.piece)); }
function mine() {
  $('mine').innerHTML = data.mine.length ? data.mine.map((c, i) => `<article class="combo new" data-i="${i}">${parts(c.parts)}<div><h4>${safe(names(c.parts))}</h4><p class="rank">${safe(gloss(c.parts))}</p><label>Nombre de la evolución<input data-f="name" value="${safe(c.name)}"></label><label>Qué hace<textarea data-f="what">${safe(c.what)}</textarea></label><label>Qué mejora en cada rango<textarea data-f="ranks">${safe(c.ranks)}</textarea></label><button class="drop" data-drop="${i}">Quitar</button></div></article>`).join('') : '<p class="empty">Todavía no hay ninguna. Marca las piezas arriba y pulsa Crear evolución.</p>';
}
function done() { $('done').innerHTML = '<h2>Ya están en el juego</h2><p class="note">Si quieres cambiar algo, escríbelo en su casilla.</p>' + DONE.map(([title, how, list]) => `<h3>${title}</h3><p class="note">${how}</p>${Object.entries(list).map(([id, [from, name, what, ranks]]) => `<article class="combo">${parts(from)}<div><h4>${name}</h4><p class="rank">${names(from)}</p><p>${what}</p>${ranks ? `<p class="rank">${ranks}</p>` : ''}<label>Cambios<input data-note="${id}" value="${safe(data.notes[id])}"></label></div></article>`).join('')}`).join(''); }
function text() {
  const line = (t, v) => v?.trim() ? `   ${t}: ${v.trim().replace(/\s*\n\s*/g, ' / ')}\n` : '', notes = DONE.flatMap(d => Object.entries(d[2])).filter(([id]) => data.notes[id]?.trim());
  return (data.own.length ? 'PIEZAS NUEVAS\n' + data.own.map(o => `- ${o.name}${o.what ? `: ${o.what}` : ''}\n`).join('') + '\n' : '') + 'EVOLUCIONES NUEVAS\n' + (data.mine.map((c, i) => `${i + 1}. ${names(c.parts)} (${gloss(c.parts)})\n${line('Nombre', c.name)}${line('Qué hace', c.what)}${line('En cada rango', c.ranks)}`).join('') || 'Ninguna todavía\n') + (notes.length ? '\nCAMBIOS EN LAS QUE YA ESTÁN\n' + notes.map(([id, v]) => `- ${v[1]}: ${data.notes[id].trim()}\n`).join('') : '');
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-piece]'), drop = e.target.closest('[data-drop]'), gone = e.target.closest('[data-gone]')?.dataset.gone;
  if (gone) { const n = data.mine.filter(c => c.parts.includes(gone)).length; if (n && !confirm(`Esta pieza está en ${n} de tus combinaciones, que también se quitan. ¿Seguir?`)) return; data.own = data.own.filter(o => o.id !== gone); data.mine = data.mine.filter(c => !c.parts.includes(gone)); picked = picked.filter(p => p !== gone); keep(); mine(); pieces(); bar(); }
  if (b) { const id = b.dataset.piece; picked = picked.includes(id) ? picked.filter(p => p !== id) : [...picked, id].slice(-MAX); bar(); }
  if (drop) { const c = data.mine[+drop.dataset.drop]; if ((c.name || c.what || c.ranks) && !confirm(`¿Quitar ${names(c.parts)}? Se pierde lo que has escrito.`)) return; data.mine.splice(+drop.dataset.drop, 1); keep(); mine(); pieces(); }
});
document.addEventListener('input', e => { const { f, note } = e.target.dataset; if (f) data.mine[+e.target.closest('[data-i]').dataset.i][f] = e.target.value; if (note) data.notes[note] = e.target.value; if (f || note) keep(); });
document.addEventListener('submit', e => { if (e.target.id !== 'own') return; e.preventDefault(); const name = $('ownname').value.trim(); if (!name) return; data.own.push({ id: 'own' + Date.now(), name, what: $('ownwhat').value.trim() }); learn(); keep(); pieces(); bar(); $('ownname').focus(); });
document.addEventListener('change', e => { if (e.target.dataset.f === 'name') pieces(); });
$('make').onclick = () => { data.mine.push({ parts: picked, name: '', what: '', ranks: '' }); picked = []; keep(); mine(); pieces(); bar(); const box = $('mine').lastElementChild; box.scrollIntoView({ block: 'center' }); box.querySelector('input').focus({ preventScroll: true }); };
$('copy').onclick = async () => { $('text').value = text(); let ok = false; try { await navigator.clipboard.writeText(text()); ok = true; } catch { $('out').hidden = false; $('text').select(); try { ok = document.execCommand('copy'); } catch { /* the text is on the screen */ } $('out').scrollIntoView({ block: 'center' }); } $('copy').textContent = ok ? 'Copiado' : 'Cópialo de aquí'; setTimeout(() => { $('copy').textContent = 'Copiar todo'; }, 2500); };
$('save').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text()], { type: 'text/plain;charset=utf-8' })); a.download = 'evoluciones.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
pieces(); mine(); done(); bar(); keep();
