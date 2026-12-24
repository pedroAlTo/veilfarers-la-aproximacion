// All the pieces together, what the author changes in them, and the rules: what comes from what and how much room it takes.
// Only the changes are kept, so that the lists can grow without touching what the author has written.
window.createModel = function ({ PIECES, DONE, PROPOSAL, IDEAS, GAME_ICONS }, kept) {
  const base = {}, add = (id, o) => { base[id] = { id, code: '', grow: '', ranks: ['', '', '', '', ''], of: null, note: '', from: 'idea', ...o }; }, five = s => s.split('|');
  PIECES.forEach(([, group], i) => { for (const [id, [name, es, what]] of Object.entries(group)) if (i < 2) { const [a, b] = what.split(/Al subir: /); add(id, { kind: i ? 'module' : 'weapon', from: 'game', icon: GAME_ICONS[id], name, es, what: a.trim(), grow: (b || '').trim() }); } });
  for (const [, , list] of DONE) for (const [id, [of, name, what, grow = '']] of Object.entries(list)) add(id, { kind: 'evo', from: 'game', icon: GAME_ICONS[id], name, what, grow, of });
  for (const [list, kind] of [[PROPOSAL.weapons, 'weapon']]) for (const [code, icon, name, what, grow] of list) add(code, { kind, code, icon, name, what, grow });
  for (const [code, icon, name, a, b, what, grow] of PROPOSAL.evolutions) add(code, { kind: 'evo', code, icon, name, of: [a, b], what, grow });
  for (const [list, kind] of [[IDEAS.weapons, 'weapon'], [IDEAS.modules, 'module']]) for (const [code, icon, name, what, ranks] of list) add(code, { kind, code, icon, name, what, ranks: five(ranks) });
  for (const [code, icon, name, a, b, what, ranks] of [...IDEAS.one, ...IDEAS.two, ...IDEAS.three]) add(code, { kind: 'evo', code, icon, name, of: [a, b], what, ranks: five(ranks) });
  // Since 0.13 all of these are in the game. What is made from now on in the page is what is still an idea.
  for (const o of Object.values(base)) o.from = 'game';
  let data = { v: 1, edits: {}, made: {}, count: 0, ...kept };
  const get = id => { const o = base[id] || data.made[id]; return o ? { ...o, ...data.edits[id] } : null; }, all = () => [...Object.keys(base), ...Object.keys(data.made).filter(id => !base[id])].map(get);
  const parts = id => (get(id)?.of || []).filter(p => p && get(p));
  // Nothing can come from itself, whatever the author joins.
  const above = (id, seen = new Set()) => { for (const p of parts(id)) if (!seen.has(p)) { seen.add(p); above(p, seen); } return seen; };
  const tier = id => get(id)?.kind === 'evo' ? 1 + Math.max(0, ...parts(id).map(tier)) : 0, users = id => all().filter(n => n.of?.includes(id));
  const room = id => { const list = [...above(id), id].map(get); return { weapons: list.filter(n => n.kind === 'weapon').length, modules: list.filter(n => n.kind === 'module').length }; };
  const twin = (a, b, but) => all().find(n => n.id !== but && n.of && a && b && [...n.of].sort().join() === [a, b].sort().join());
  function change(id, o) { if (data.made[id]) Object.assign(data.made[id], o); else data.edits[id] = { ...data.edits[id], ...o }; }
  function make(kind, o = {}) { let id; do id = 'N' + ++data.count; while (base[id] || data.made[id]); data.made[id] = { id, code: id, kind, from: 'mine', vote: 'yes', icon: 0, name: '', what: '', grow: '', ranks: ['', '', '', '', ''], note: '', of: kind === 'evo' ? [null, null] : null, ...o }; return id; }
  const changed = id => Object.keys(data.edits[id] || {}).some(k => k !== 'vote' && k !== 'note');
  function drop(id) { delete data.made[id]; for (const n of all()) if (n.of?.includes(id)) change(n.id, { of: n.of.map(p => p === id ? null : p) }); }
  // What was written in the page there was before this one.
  function inherit(old) {
    const names = Object.fromEntries(all().map(n => [n.name.trim().toLowerCase(), n.id])), moved = {}; let n = 0;
    for (const o of old.own || []) { const key = o.name.trim().toLowerCase(); moved[o.id] = names[key] || make('weapon', { name: o.name, what: o.what || '' }); if (!names[key]) n++; }
    for (const c of old.mine || []) { const [a, b, ...more] = c.parts.map(p => moved[p] || p), same = twin(a, b); if (same && !c.name && !c.what && !c.ranks) continue; make('evo', { name: c.name || '', what: c.what || '', grow: c.ranks || '', of: [a, b].map(p => p && get(p) ? p : null), note: more.length ? `También pide ${more.map(p => get(p)?.name || p).join(', ')}` : '' }); n++; }
    for (const [id, note] of Object.entries(old.notes || {})) if (note?.trim() && get(id)) { change(id, { note }); n++; } return n;
  }
  function text() {
    const list = all(), label = id => { const n = id && get(id); return n ? n.name || '(sin nombre)' : '(falta elegir)'; }, TITLE = { weapon: 'ARMAS', module: 'MÓDULOS' }, picked = list.filter(n => n.from !== 'game' && n.vote === 'yes'), need = new Set();
    for (const n of picked) for (const id of above(n.id)) { const p = get(id); if (p.from !== 'game' && p.vote !== 'yes') need.add(id); }
    const line = (t, v) => v?.trim() ? `   ${t}: ${v.trim().replace(/\s*\n\s*/g, ' / ')}\n` : '', full = n => `- ${n.code ? `[${n.code}] ` : ''}${n.name || '(sin nombre)'}${n.icon ? ` · icono ${n.icon}` : ''}${need.has(n.id) ? ' · hace falta para otra' : ''}\n${n.of ? `   Se combinan: ${n.of.map(label).join(' + ')}\n` : ''}${line('Qué hace', n.what)}${line('Qué mejora', n.grow)}${n.ranks.some(r => r.trim()) ? `   Niveles: ${n.ranks.map((r, i) => `${i + 1}) ${r.trim() || '—'}`).join('  ')}\n` : ''}${line('Nota', n.note)}`;
    const take = [...picked, ...[...need].map(get)], group = (t, l) => l.length ? `\n${t}\n${l.map(full).join('')}` : '', edits = list.filter(n => n.from === 'game' && (changed(n.id) || n.note)), no = list.filter(n => n.vote === 'no');
    return 'EVOLUCIONES DE VEILFARERS SURVIVORS\n' + ['weapon', 'module'].map(k => group(TITLE[k], take.filter(n => n.kind === k))).join('') + [1, 2, 3, 4, 5, 6].map(t => group(`EVOLUCIONES DE NIVEL ${t}`, take.filter(n => n.kind === 'evo' && tier(n.id) === t))).join('') + group('CAMBIOS EN LO QUE YA ESTÁ', edits) + (no.length ? `\nDESCARTADAS\n${no.map(n => n.name || n.code).join(', ')}\n` : '');
  }
  return { get, all, parts, above, tier, users, room, twin, change, make, drop, changed, inherit, text, isMade: id => !!data.made[id], restore(id) { const { vote, note } = data.edits[id] || {}; data.edits[id] = { ...(vote && { vote }), ...(note && { note }) }; }, get data() { return data; }, set data(d) { data = { v: 1, edits: {}, made: {}, count: 0, ...d }; } };
};
