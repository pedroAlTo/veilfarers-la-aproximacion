// Writes docs/objetos/index.html, the list of all that can be picked up and what it does, in one file that opens with a double click.
// The numbers come from src/data; the Spanish texts, from docs/objetos/textos.mjs and docs/evoluciones. `npm run objetos`.
import { readFileSync, writeFileSync } from 'node:fs';
import * as D from '../src/data/index.js';
import { AID } from '../src/rules/game.js';
import * as T from '../docs/objetos/textos.mjs';
const at = p => new URL('../' + p, import.meta.url), text = p => readFileSync(at(p), 'utf8'), data = (p, kind) => `data:${kind};base64,${readFileSync(at(p)).toString('base64')}`;
const window = {}; for (const f of ['pieces', 'iconos', 'proposal', 'ideas', 'model']) new Function('window', text(`docs/evoluciones/${f}.js`))(window);
const kit = window.createModel(window), ICONS = JSON.parse(text('src/art/icons.json')), SPRITES = JSON.parse(text('docs/objetos/objetos.json')), BADGES = ['laser', 'focus', 'spread', 'ground', 'homing', 'atomic', 'shield', 'life', 'speed', 'option', 'barrier', 'coil'];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/(\d) %/g, '$1&nbsp;%'), es = v => String(+(+v).toFixed(2)).replace('.', ','), rich = s => esc(s).replace(/\*(.+?)\*/g, '<i>$1</i>');
const { WEAPONS, MODULES, FUSIONS, AMPS, AMP_TOP, PERKS, TIERS, MAX_LEVEL, TOP_RANK, OPENS, ampSay, perkCost } = D;

// ── The numbers of the texts ───────────────────────────────────────────────────────────────
const sum = Object.values(D.ITEMS).reduce((n, i) => n + i.weight, 0);
export const NUMBERS = {
  level: 6, credit: 1, creditOdds: 8, laneCredit: 16, step: 3, log: 12, over: 9, repair: 30, aid: AID.credit[0], odds: Object.fromEntries(Object.entries(D.ITEMS).map(([id, i]) => [id, Math.round(i.weight / sum * 100)])),
  rich: D.RICH.offers, richOdds: es(D.RICH.chance * 100), cores: D.CORES, tokens: D.TOKENS, arms: D.ARMS_COST, benchRise: D.BENCH_RISE, benchFrom: Math.min(...Object.values(D.BENCH).map(b => b[1])), benchTo: Math.max(...Object.values(D.BENCH).map(b => b[1])), scale: Math.round((D.DEVOURER.scale - 1) * 100), console: D.DOOR.time, stay: D.ROAM.stay, turn: es(D.CAPSULE.turn), loss: Math.round(D.LOSS * 100), arm: D.ARM_TOP,
  guns: D.GUNS, miss: { ...D.MISSILES, atomic: { ...D.MISSILES.atomic, every: D.MISSILES.atomic.every.map(es) } }, help: D.HELP, life: Math.round(D.HELP.life.part * 100), coil: Math.round(D.CLASSIC.coil * 100), lives: D.CLASSIC.most, pts: D.CLASSIC.points,
  prize: 60, prizeCores: D.CORES.boss * 1.5, reroll: 5, rerollMore: 5, extra: 25, extraMore: 20,
};

// ── Pieces ─────────────────────────────────────────────────────────────────────────────────
const nums = s => (s.match(/\d+(\.\d+)?/) || [''])[0], fill = (s, a, b) => s.replace('{a}', es(nums(a))).replace('{b}', es(nums(b)));
const codeOf = id => id.startsWith('evo_') ? (WEAPONS[id.slice(4)].code ? WEAPONS[id.slice(4)].code + 'E' : id) : (WEAPONS[id] || FUSIONS[id]).code || id;
export const what = id => T.PIECES[id] || MODULES[id] && fill(T.MODULES[id] || '', MODULES[id].say[0], MODULES[id].say[MAX_LEVEL - 1]) || (kit.get(codeOf(id))?.what || '').trim();
const nameOf = id => id.startsWith('evo_') ? WEAPONS[id.slice(4)].evolution.name : (WEAPONS[id] || MODULES[id] || FUSIONS[id]).name;
const icon = (id, px = 60) => { const n = ICONS[id.replace('evo_', 'evo-')] ?? ICONS[id.replace(/^(evo_|perk-)/, '')]; if (!n) throw new Error('no icon for ' + id); return `<i class="icon" style="--px:${px}px;--x:${(n - 1) % 10};--y:${Math.floor((n - 1) / 10)}"></i>`; };
const picture = o => { if (o.icon) return icon(o.icon, 60); if (o.badge) { const n = BADGES.indexOf(o.badge); return `<i class="badge" style="--x:${n % 3};--y:${Math.floor(n / 3)}"></i>`; } if (!o.art) return '<i class="hoop"></i>'; const [x, y, w, h] = SPRITES[o.art], k = Math.min(1, 76 / w, 66 / h); return `<i class="sprite" style="width:${(w * k).toFixed(1)}px;height:${(h * k).toFixed(1)}px;background-position:${(-x * k).toFixed(1)}px ${(-y * k).toFixed(1)}px;background-size:${(SPRITES.size[0] * k).toFixed(1)}px"></i>`; };
const levels = list => `<details><summary>Niveles</summary><ol lang="en">${list.map(([n, s]) => `<li value="${n}">${esc(s)}</li>`).join('')}</ol></details>`;
const link = id => `<a class="part" href="#${id}">${icon(id, 30)}${esc(nameOf(id))}</a>`, mark = t => `<b class="mark m${t || 1}">Mk ${t || 1}</b>`;
// The first pieces have a name in Spanish in the kit: the search finds them by it too.
const SPANISH = Object.assign({}, ...window.PIECES.map(p => Object.fromEntries(Object.entries(p[1]).map(([id, o]) => [id, o[1]]))));
const piece = (id, pic, name, tag, body, side, more) => `<article id="${id}"${SPANISH[id] ? ` data-find="${esc(SPANISH[id])}"` : ''}>${pic}<div><h4>${esc(name)}${tag}</h4><p>${rich(body)}</p>${more || ''}</div><div class="side">${side}</div></article>`;
const depth = id => id.startsWith('evo_') ? 1 : FUSIONS[id] ? 1 + Math.max(...FUSIONS[id].of.map(depth)) : 0, steps = say => [1, 5, 10, 15, 20].filter(n => say[n - 1]).map(n => [n, say[n - 1]]);
const weapon = ([id, w]) => { const [a, b] = [w.levels[0], w.levels[MAX_LEVEL - 1]], bits = []; if (a.dmg) bits.push(`Daño <b>${es(a.dmg)}</b> → <b>${es(b.dmg)}</b>`); if (a.cd) bits.push(`Cada <b>${es(a.cd)}</b> → <b>${es(b.cd)}</b> s`); return piece(id, icon(id), w.name, mark(w.tier), what(id), bits.map(s => `<span>${s}</span>`).join('') + (w.evolution ? `<span class="to">Con ${link(w.needs)} pasa a ${link('evo_' + id)}</span>` : ''), levels(w.say.map((s, i) => [i + 1, s]).slice(1))); };
const evolved = ([id, w]) => piece('evo_' + id, icon('evo_' + id), w.evolution.name, '', what('evo_' + id), `<span class="to">${link(id)} + ${link(w.needs)}</span>`);
const module = ([id, m]) => piece(id, icon(id), m.name, mark(m.tier), what(id), '', levels(m.say.map((s, i) => [i + 1, s])));
const fusion = ([id, f]) => piece(id, icon(id), f.name, '', what(id), `<span class="to">${f.of.map(link).join(' + ')}</span>`, levels(steps(f.say)));
const amp = ([id, a]) => piece(id, icon(id), a.name, '', T.AMPS[id].replace('{repair}', es(D.AMP_REPAIR)), [1, 5, 10, AMP_TOP].map(n => `<span>Nivel ${n}: <b>${a.echo ? ampSay(id, n) : '+' + ampSay(id, n).replace('.', ',').replace('%', '&nbsp;%')}</b></span>`).join(''));
const perk = ([id, p]) => piece('perk-' + id, icon(ICONS['perk-' + id] ? 'perk-' + id : ICONS[id] ? id : id.replace('rise_', '')), p.name, '', fill(T.PERKS[id], p.say, ''), `<span>${p.max > 1 ? `<b>${p.max}</b> niveles` : '<b>1</b> nivel'}</span><span>${Array.from({ length: p.max }, (_, i) => perkCost(id, i)).join(' · ')} núcleos</span>`);

// ── The page ───────────────────────────────────────────────────────────────────────────────
const fusions = Object.entries(FUSIONS), byDepth = n => fusions.filter(([id]) => depth(id) === n), arms = Object.entries(WEAPONS), CLASS = ['blue', 'purple', 'gold', 'diamond'], COLOUR = ['Azul', 'Morada', 'Dorada', 'Diamante'];
const THEN = ['Sube 1 nivel.', 'Sube 1 nivel y vuelve a girar: sale una azul.', 'Sube 1 nivel y vuelve a girar: morada la mitad de las veces, azul la otra mitad.', 'Sube 2 niveles y vuelve a girar: dorada la mitad de las veces, azul la otra mitad.'];
const row = o => `<article class="thing"><span class="pic">${picture(o)}</span><div><h4>${esc(o.name)} <small>${esc(o.es)}</small></h4><p>${rich(o.does)}</p></div><div class="notes">${o.sign ? `<p><b>Se nota</b> ${esc(o.sign)}</p>` : ''}${o.idle ? `<p class="idle"><b>Ojo</b> ${esc(o.idle)}</p>` : ''}${o.from ? `<p><b>Sale de</b> ${esc(o.from)}</p>` : ''}</div></article>`;
const part = (id, title, lead, body, list = 'list') => `<section id="${id}"><h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}<div class="${list}">${body}</div></section>`, N = NUMBERS;
export function page() {
  const lists = T.LISTS(N), nav = [['dudas', 'Dudas'], ...lists.map(l => [l.id, l.tab]), ['gastar', 'Gastar'], ['ruleta', 'Ruleta'], ['armas', 'Armas'], ['modulos', 'Módulos'], ['evoluciones', 'Evoluciones'], ['amplificadores', 'Amplificadores'], ['taller', 'Taller']];
  const groups = [['Un arma y su módulo', arms.filter(([, w]) => w.evolution).map(evolved)], ['Dos mejoras', byDepth(1).map(fusion)], ['Con una evolución', byDepth(2).map(fusion)], ['Con una evolución de otra evolución', fusions.filter(([id]) => depth(id) > 2).map(fusion)]];
  return `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Objetos y mejoras de Veilfarers Survivors</title>
<!-- Lo escribe scripts/items.mjs (npm run objetos). No se edita a mano. -->
<style>${text('docs/revision-arte/font.css')}@font-face{font-family:Cinzel;font-weight:600;src:url(${data('docs/direccion-arte/fonts/cinzel.woff2', 'font/woff2')})}
:root{--icons:url(${data('docs/evoluciones/iconos.webp', 'image/webp')});--badges:url(${data('docs/objetos/insignias.webp', 'image/webp')});--sprites:url(${data('docs/objetos/objetos.webp', 'image/webp')})}
${text('docs/objetos/style.css')}</style>
</head>
<body>
<header><h1>Objetos y mejoras</h1><p>Veilfarers Survivors ${JSON.parse(text('package.json')).version.replace(/\.0$/, '')}. Los nombres y los niveles están en inglés, como en el juego.</p></header>
<nav aria-label="Secciones"><input id="find" type="search" placeholder="Buscar" aria-label="Buscar un objeto o una mejora">${nav.map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</nav>
<main>
<p id="none" hidden>Nada coincide con esa búsqueda.</p>
${part('dudas', 'Lo que parece que no hace nada', 'Todos los objetos hacen algo. Estos son los que apenas se notan al jugar.', T.DOUBTS(N).map(o => `<article class="doubt"><span class="pic">${picture(o)}</span><div><h4>${esc(o.name)}</h4><p>${rich(o.why)}</p></div></article>`).join(''), 'doubts')}
${lists.map(l => part(l.id, l.title, esc(l.lead), l.rows.map(row).join(''))).join('\n')}
${part('gastar', 'En qué se gastan', '', T.SPEND(N).map(o => `<article class="spend"><span class="pic">${picture(o)}</span><div><h4>${esc(o.name)} <small>${esc(o.es)}</small></h4><dl>${o.uses.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></div></article>`).join('') + `<article class="spend"><span></span><div><h4>Naves que cambian lo que recoges</h4><dl>${T.SHIPS.map(([id, s]) => `<dt>${esc(D.SHIPS[id].name)}</dt><dd>${esc(s[0].toUpperCase() + s.slice(1))}.</dd>`).join('')}</dl></div></article>`)}
${part('ruleta', 'La ruleta', `Gira al subir de nivel y al abrir un cofre. La primera carta es gratis. El color dice cuánto sube. Si a una mejora le quedan pocos niveles, la carta baja de color. Cuando no queda nada que mejorar, ofrece casco o créditos.`, TIERS.map((t, i) => `<article class="tier ${CLASS[i]}"><h4>${COLOUR[i]} <small>${t.name}</small></h4><b>${es(t.odds)}&nbsp;%</b><p>${THEN[i]}</p></article>`).join(''), 'tiers')}
${part('armas', 'Armas', `${arms.length} armas, hasta ${D.WEAPON_SLOTS} a la vez. Llegan al nivel ${MAX_LEVEL}, y el arma propia de cada nave al ${D.OWN_TOP}. Las Mk 1 están desde el principio. Las Mk 2, 3 y 4 se abren para siempre la primera vez que llegas a la región ${OPENS[2]}, a la ${OPENS[3]} y a la ${OPENS[4]} en una partida.`, arms.map(weapon).join(''))}
${part('modulos', 'Módulos', `${Object.keys(MODULES).length} módulos, hasta ${D.MODULE_SLOTS} a la vez. Llegan al nivel ${MAX_LEVEL}.`, Object.entries(MODULES).map(module).join(''))}
<section id="evoluciones"><h2>Evoluciones</h2><p class="lead">Un arma en el nivel ${MAX_LEVEL} evoluciona si llevas su módulo. Dos mejoras en el nivel ${MAX_LEVEL} se funden en una nueva. Las dos piezas dejan libre su hueco y siguen haciendo efecto. Cada evolución llega al nivel ${TOP_RANK} y, desde el ${MAX_LEVEL}, sirve para otra.</p>
${groups.map(([t, l]) => `<div class="group"><h3>${t} <small>${l.length}</small></h3><div class="list">${l.join('')}</div></div>`).join('\n')}</section>
${part('amplificadores', 'Amplificadores', `No ocupan hueco. Llegan al nivel ${AMP_TOP}: empiezan casi sin notarse y cada nivel multiplica el anterior.`, Object.entries(AMPS).map(amp).join(''))}
${part('taller', 'Taller', 'Mejoras permanentes que se compran con núcleos entre partidas. A la derecha, lo que cuesta cada nivel.', Object.entries(PERKS).map(perk).join(''))}
</main>
<script>
const find = document.getElementById('find'), plain = s => s.normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').toLowerCase(), rows = [...document.querySelectorAll('article')].map(e => [e, plain(e.textContent + ' ' + (e.dataset.find || ''))]), boxes = [...document.querySelectorAll('.group, section')];
const sift = () => { const q = plain(find.value.trim()); let n = 0; for (const [e, t] of rows) { e.hidden = !!q && !t.includes(q); n += !e.hidden; } for (const b of boxes) b.hidden = ![...b.querySelectorAll('article')].some(e => !e.hidden); document.getElementById('none').hidden = n > 0; };
find.addEventListener('input', sift); document.addEventListener('click', e => { if (find.value && e.target.closest('a[href^="#"]')) { find.value = ''; sift(); } });
</script>
</body>
</html>
`;
}
if (process.argv[1]?.endsWith('items.mjs')) { const out = page(); writeFileSync(at('docs/objetos/index.html'), out); console.log(`docs/objetos/index.html, ${(out.length / 1e6).toFixed(1)} MB`); }
