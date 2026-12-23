// The author's desk: the pieces on the left, the tree in the middle and the sheet of the chosen one on the right.
const $ = id => document.getElementById(id), KEY = 'vf-evokit', OLD = 'vf-evolutions', SHEET = window.SHEET || 'iconos.webp', safe = s => String(s ?? '').replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const read = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
const model = createModel(window, read(KEY)), { get, tier } = model; let tab = 'weapon', at = 'BL', mode = 'one', asking = null, past = [], typing = '';
const TABS = [['weapon', 'Armas'], ['module', 'Módulos'], ['1', 'Evol. 1'], ['2', 'Evol. 2'], ['3', 'Evol. 3']], WORD = { weapon: 'Arma', module: 'Módulo' }, kind = n => WORD[n.kind] || `Evolución ${tier(n.id)}`, shelf = n => n.kind === 'evo' ? String(Math.min(3, tier(n.id))) : n.kind;
let canSave = true; const say = s => { $('state').textContent = s; };
function keep() { try { localStorage.setItem(KEY, JSON.stringify(model.data)); canSave = true; say('Guardado en este navegador'); } catch { canSave = false; say('Aquí no se guarda solo: usa «Guardar archivo»'); } }
// Before each change the state is noted, so that it can be undone. While a box is being written it counts as one.
function edit(f, tag = '') { if (!tag || tag !== typing) past = [...past, JSON.stringify([model.data, at])].slice(-80); typing = tag; f(); keep(); $('undo').disabled = false; }
const icon = (n, px) => n?.icon ? `<i class="icon" style="--at:${(n.icon - 1) % 10} ${Math.floor((n.icon - 1) / 10)};--x:${(n.icon - 1) % 10};--y:${Math.floor((n.icon - 1) / 10)};${px ? `--px:${px}px` : ''}"></i>` : `<i class="icon none" ${px ? `style="--px:${px}px"` : ''}>${safe((n?.name || '?').slice(0, 2))}</i>`;
const mark = n => n.from === 'game' ? '<em class="game">En el juego</em>' : n.vote === 'yes' ? '<em class="yes">Elegida</em>' : n.vote === 'no' ? '<em class="no">Descartada</em>' : '';

function shown() {
  const only = $('only').value, q = $('search').value.trim().toLowerCase();
  return model.all().filter(n => shelf(n) === tab && (!q || `${n.name} ${n.es || ''} ${n.what} ${n.code} ${(n.of || []).map(p => get(p)?.name).join(' ')}`.toLowerCase().includes(q)) && (only === 'all' || only === 'game' && n.from === 'game' || only === 'mine' && (n.from === 'mine' || model.changed(n.id)) || only === 'open' && n.from !== 'game' && !n.vote || n.from !== 'game' && n.vote === only));
}
function list() {
  const every = model.all(); $('tabs').innerHTML = TABS.map(([k, t]) => `<button data-tab="${k}" aria-pressed="${k === tab}">${t}<small>${every.filter(n => shelf(n) === k).length}</small></button>`).join('');
  const bad = asking && new Set([asking.id, ...every.filter(n => model.above(n.id).has(asking.id)).map(n => n.id), get(asking.id).of[1 - asking.slot]]);
  $('list').innerHTML = shown().map(n => `<button class="piece${n.vote === 'no' ? ' off' : ''}" draggable="true" data-piece="${n.id}" aria-pressed="${n.id === at}" ${bad?.has(n.id) ? 'disabled' : ''}>${icon(n)}<span><b>${safe(n.name || 'Sin nombre')}</b><small>${n.of ? n.of.map(p => safe(get(p)?.name || '¿?')).join(' + ') : safe(n.es && n.es !== n.name ? n.es : n.what)}</small>${mark(n)}</span></button>`).join('') || '<p class="empty">No hay ninguna con ese filtro.</p>';
  $('asking').hidden = !asking; if (asking) $('asking').innerHTML = `Elige la pieza ${asking.slot + 1} de <b>${safe(get(asking.id).name || 'la evolución nueva')}</b> <button data-do="cancel">Cancelar</button>`;
  $('new').innerHTML = '<button data-new="weapon">+ Arma</button><button data-new="module">+ Módulo</button><button data-new="evo" class="main">+ Evolución</button>';
}
// A tree reads from left to right: the pieces, and what they become.
const tile = (id, main) => { const n = id && get(id); return n ? `<button class="node t${tier(id)}${main ? ' main' : ''}${n.vote === 'no' ? ' off' : ''}" draggable="true" data-piece="${id}" title="${safe(n.what)}">${icon(n)}<span><b>${safe(n.name || 'Sin nombre')}</b><small>${kind(n)}</small></span></button>` : '<span class="node gap"><span><b>Falta elegir</b></span></span>'; };
const branch = (id, main) => { const n = id && get(id); return `<div class="branch">${n?.of ? `<div class="kids">${n.of.map(p => branch(p)).join('')}</div>` : ''}${tile(id, main)}</div>`; };
function tree() {
  $('modes').innerHTML = [['one', 'Árbol de esta pieza'], ['chosen', 'Mis elegidas'], ['all', 'Todo el árbol']].map(([k, t]) => `<button data-mode="${k}" aria-pressed="${k === mode}">${t}</button>`).join('');
  if (mode === 'one') { const next = model.users(at); $('branches').innerHTML = `<h3>De dónde sale</h3>${branch(at, true)}<h3>En qué se convierte</h3>${next.length ? next.map(n => branch(n.id)).join('') : '<p class="empty">Todavía en nada. Crea una evolución con esta pieza, o arrastra otra encima de ella.</p>'}`; return; }
  // Only the last of each line: what it comes from is already drawn inside.
  const ok = n => n.kind === 'evo' && n.vote !== 'no' && (mode === 'all' || n.from === 'game' || n.vote === 'yes'), evos = model.all().filter(ok), last = evos.filter(n => !evos.some(o => o.of.includes(n.id))).sort((a, b) => tier(b.id) - tier(a.id));
  $('branches').innerHTML = `<p class="note">${evos.length} evoluciones. ${mode === 'chosen' ? 'Las que has elegido y las que ya están en el juego.' : 'Todas menos las descartadas.'} Pulsa una para verla.</p>` + [6, 5, 4, 3, 2, 1].map(t => { const l = last.filter(n => tier(n.id) === t); return l.length ? `<h3>Terminan en evolución ${t}</h3>${l.map(n => branch(n.id)).join('')}` : ''; }).join('');
}
function sheet() {
  const n = get(at), made = model.isMade(at), room = model.room(at), same = n.of && model.twin(n.of[0], n.of[1], at), word = n.kind === 'evo' ? 'Rango' : 'Nivel', next = model.users(at);
  $('sheet').innerHTML = `<div class="head"><button id="pickicon" title="Cambiar el icono">${icon(n, 128)}</button><div><small>${kind(n)}${n.code ? ` · ${n.code}` : ''}</small><p>${n.icon ? `Icono ${n.icon}: ${safe(ARSENAL[n.icon - 1])}` : 'Sin icono'}</p><button data-do="icon">Cambiar icono</button></div></div>
    ${n.from === 'game' ? '<p class="note">Ya está en el juego. Lo que cambies aquí me llega como un cambio que hay que hacer.</p>' : `<div class="vote" role="group" aria-label="Decisión"><button data-vote="yes" aria-pressed="${n.vote === 'yes'}">La quiero</button><button data-vote="no" aria-pressed="${n.vote === 'no'}">Descartar</button></div>`}
    <label>Nombre<input data-f="name" value="${safe(n.name)}"></label>
    ${n.of ? `<div class="pair"><p>Se combinan</p>${n.of.map((p, i) => { const q = p && get(p); return `<button data-slot="${i}" aria-pressed="${asking?.id === at && asking.slot === i}">${q ? icon(q, 56) : '<i class="icon none">+</i>'}<b>${q ? safe(q.name || 'Sin nombre') : 'Elegir pieza'}</b></button>`; }).join('<span>+</span>')}</div>
      <p class="room${room.weapons > 4 || room.modules > 6 ? ' bad' : ''}">Ocupa ${room.weapons} de 4 armas y ${room.modules} de 6 módulos${room.weapons > 4 || room.modules > 6 ? '. No cabe en la nave' : ''}.</p>${same ? `<p class="room bad">Esta pareja ya la tiene ${safe(same.name || same.code)}.</p>` : ''}` : ''}
    <label>Descripción<textarea data-f="what" rows="4">${safe(n.what)}</textarea></label><label>Qué mejora, en general<textarea data-f="grow" rows="2">${safe(n.grow)}</textarea></label>
    <fieldset><legend>Mejoras de cada ${word.toLowerCase()}</legend>${n.ranks.map((r, i) => `<label><span>${word} ${i + 1}</span><input data-rank="${i}" value="${safe(r)}"></label>`).join('')}</fieldset>
    <label>Notas para el chat<textarea data-f="note" rows="2">${safe(n.note)}</textarea></label>
    ${next.length ? `<p class="note">Se usa en: ${next.map(o => `<a href="#" data-piece="${o.id}">${safe(o.name || 'sin nombre')}</a>`).join(', ')}</p>` : ''}
    <div class="go"><button data-do="evolve">Evolucionar esta pieza</button>${made ? '<button data-do="drop" class="danger">Borrar</button>' : model.changed(at) ? '<button data-do="restore">Volver al original</button>' : ''}</div>`;
}
const draw = () => { list(); tree(); sheet(); };
function look(id, jump = true) { at = id; if (jump) tab = shelf(get(id)); if (mode !== 'one' && jump) mode = 'one'; draw(); $('sheet').scrollTop = 0; if (jump) document.querySelector(`#list [data-piece="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'nearest' }); }
function evolve(a = null, b = null) { let id; edit(() => { id = model.make('evo', { of: [a, b] }); }); asking = a && b ? null : { id, slot: a ? 1 : 0 }; const was = tab; look(id); if (asking) { tab = ['weapon', 'module', '1', '2'].includes(was) ? was : 'weapon'; $('search').value = ''; $('only').value = 'all'; list(); } }
function choose(id) {
  if (!asking) { look(id, !document.querySelector(`#list [data-piece="${CSS.escape(id)}"]`)); if (mode !== 'one') { mode = 'one'; tree(); } return; }
  const { id: to, slot } = asking, of = [...get(to).of]; if (id === to || model.above(id).has(to) || of[1 - slot] === id) return; of[slot] = id; edit(() => model.change(to, { of })); const left = of.indexOf(null); asking = left < 0 ? null : { id: to, slot: left }; at = to; if (!asking) tab = shelf(get(to)); draw();
}
// Icons.
function gallery() { const q = $('iconsearch').value.trim().toLowerCase(), used = {}; for (const n of model.all()) (used[n.icon] ||= []).push(n.name); $('iconlist').innerHTML = ARSENAL.map((t, i) => [t, i + 1]).filter(([t, i]) => !q || t.toLowerCase().includes(q) || String(i) === q).map(([t, i]) => `<button data-icon="${i}" aria-pressed="${get(at).icon === i}" title="${used[i] ? `Lo usa ${safe(used[i].join(', '))}` : 'Libre'}">${icon({ icon: i }, 64)}<small>${i}. ${safe(t)}</small>${used[i] ? '<em>En uso</em>' : ''}</button>`).join(''); }
const DO = {
  icon() { $('iconsearch').value = ''; gallery(); $('icons').showModal(); }, cancel() { asking = null; draw(); }, evolve: () => evolve(at), restore() { edit(() => model.restore(at)); draw(); },
  drop() { const n = get(at), used = model.users(at); if (used.length && !confirm(`${n.name || 'Esta pieza'} se usa en ${used.map(o => o.name || 'una sin nombre').join(', ')}. Ahí quedará un hueco. ¿Borrarla?`)) return; edit(() => model.drop(at)); asking = null; at = used[0]?.id || 'BL'; look(at); },
};
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return; const d = b.dataset; if (b.tagName === 'A') e.preventDefault();
  if (d.piece) choose(d.piece); else if (d.tab) { tab = d.tab; list(); } else if (d.mode) { mode = d.mode; tree(); } else if (d.do) DO[d.do](); else if (b.id === 'pickicon') DO.icon();
  else if (d.new === 'evo') evolve(); else if (d.new) { let id; edit(() => { id = model.make(d.new); }); asking = null; look(id); $('sheet').querySelector('[data-f=name]').focus(); }
  else if (d.vote) { const v = get(at).vote === d.vote ? '' : d.vote; edit(() => model.change(at, { vote: v })); draw(); }
  else if (d.slot) { const s = +d.slot; asking = asking?.id === at && asking.slot === s ? null : { id: at, slot: s }; if (asking) { $('search').value = ''; $('only').value = 'all'; const p = get(at).of[s]; tab = p ? shelf(get(p)) : 'weapon'; } draw(); }
  else if (d.icon) { edit(() => model.change(at, { icon: +d.icon })); $('icons').close(); draw(); }
});
document.addEventListener('input', e => {
  const d = e.target.dataset; if (e.target.id === 'search' || e.target.id === 'only') { list(); return; } if (e.target.id === 'iconsearch') { gallery(); return; }
  if (d.f) edit(() => model.change(at, { [d.f]: e.target.value }), at + d.f); else if (d.rank) edit(() => { const ranks = [...get(at).ranks]; ranks[+d.rank] = e.target.value; model.change(at, { ranks }); }, at + 'r' + d.rank); else return; list(); tree();
});
document.addEventListener('focusout', () => { typing = ''; });
// One piece over another makes an evolution of both.
let held = null; const under = e => e.target.closest?.('[data-piece],[data-slot]');
document.addEventListener('dragstart', e => { held = e.target.closest?.('[data-piece]')?.dataset.piece || null; if (held) e.dataTransfer.setData('text/plain', get(held).name); });
document.addEventListener('dragover', e => { const b = under(e); if (held && b && b.dataset.piece !== held) { e.preventDefault(); document.querySelector('.over')?.classList.remove('over'); b.classList.add('over'); } });
document.addEventListener('dragend', () => { held = null; document.querySelector('.over')?.classList.remove('over'); });
document.addEventListener('drop', e => { const b = under(e); if (!held || !b) return; e.preventDefault(); const id = held; held = null; if (b.dataset.slot) { asking = { id: at, slot: +b.dataset.slot }; choose(id); return; } const to = b.dataset.piece; if (to === id) return; const same = model.twin(id, to); if (same) { say(`Esa pareja ya la tiene ${same.name || same.code}`); look(same.id); } else evolve(to, id); });
$('undo').onclick = () => { const last = past.pop(); if (!last) return; const [d, id] = JSON.parse(last); model.data = d; at = get(id) ? id : 'BL'; asking = null; typing = ''; keep(); $('undo').disabled = !past.length; look(at); };
$('save').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ kit: 'veilfarers-evoluciones', ...model.data }, null, 1)], { type: 'application/json' })); a.download = `evoluciones-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); say('Archivo guardado en tus descargas'); };
$('open').onclick = () => $('file').click();
$('file').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const { kit, ...d } = JSON.parse(await f.text()); if (kit !== 'veilfarers-evoluciones') throw 0; edit(() => { model.data = d; }); at = get(at) ? at : 'BL'; asking = null; look(at); say(`Abierto: ${f.name}`); } catch { say('Ese archivo no es de este kit'); } };
$('copy').onclick = async () => { const t = model.text(); let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch { /* it is shown below */ } if (ok) say('Copiado. Pégalo en el chat'); else { const box = $('text').querySelector('textarea'); box.value = t; $('text').showModal(); box.select(); } };
$('iconclose').onclick = () => $('icons').close(); $('textclose').onclick = () => $('text').close();
document.documentElement.style.setProperty('--sheet', `url(${SHEET})`);
const old = read(OLD); if (!read(KEY) && old) model.inherit(old); keep(); look('BL');
window.kit = { model, look };
