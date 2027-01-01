define(['exports', './lang', './data', './story', './rules', './draw'], (function (exports, lang, data, story, rules, draw) { 'use strict';

  // Watches how fast the game runs: it lowers the picture when the machine cannot keep up and brings it back when it can. F3 shows the numbers.
  const SLOW = 1 / 40, FAST = 1 / 52, AWFUL = 1 / 22, PATIENCE = 2.5, CALM = 12, TRIAL = 4, GAIN = .88, TRUCE = 45;
  // `keep`: the next time it starts with the picture that this machine could take.
  function createSpeed(view, tell, keep = () => {}) {
    let mean = 1 / 60, bad = 0, good = 0, tired = 0, ease = 0, top = view.best, since = 99, long = 0, told = false, tried = null, truce = 0, at = 0, box = null; const software = /swiftshader|basic render|llvmpipe|software|no webgl/i.test(view.card);
    const ms = v => v == null ? '?' : v.toFixed(1), part = { rules: 0, draw: 0, glass: 0 };
    const text = () => `${Math.round(1 / mean)} images/s, ${ms(mean * 1000)} ms each\nrules ${ms(part.rules)} · drawing ${ms(part.draw)} · panel ${ms(part.glass)} · card ${ms(view.spent)} ms\n${devicePixelRatio} × ${innerWidth} × ${innerHeight} · picture ${view.quality + 1} of ${view.best + 1}\n${view.picture.join(' × ')}\n${view.pieces} pieces of map\n${view.card}${software ? '\nTHE GRAPHICS CARD IS NOT IN USE' : ''}`;
    addEventListener('keydown', e => { if (e.code !== 'F3') return; e.preventDefault(); if (box) { box.remove(); box = null; view.watch = false; return; } view.watch = true; box = document.createElement('pre'); box.id = 'speed'; box.textContent = text(); document.body.append(box); });
    return {
      get mean() { return mean; }, software,
      // What each part of a frame has taken, in ms.
      note(name, v) { part[name] += (v - part[name]) * .05; },
      // Once for each image, while playing. A single long one (a new region, another window) says nothing; several in a row are a machine that cannot keep up at all.
      frame(dt) {
        if (dt <= 0) return; long = dt < .1 ? 0 : long + 1; if (dt < .1 || long > 4) mean += (dt - mean) * Math.min(1, dt * 2); since += dt; if (box && (at -= dt) <= 0) { at = .5; box.textContent = text(); } if (software && !told) { told = true; tell(lang.tr('The graphics card is not in use: the game will be slow. Press F3')); }
        // A smaller picture that does not make it faster is only a worse picture: it is not the card that is short of breath. It goes back, and stays for a while.
        truce -= dt; if (tried && (tried.t += dt) > TRIAL) { const { was, from } = tried; tried = null; if (mean > SLOW && mean < AWFUL && mean > was * GAIN) { view.turn(from - view.quality); keep(view.quality); truce = TRUCE; bad = 0; } }
        // What is only ornament (view.lean) goes before the picture gets worse, and comes back later than it went, so that it does not come and go.
        tired = mean > SLOW ? tired + dt : 0; view.lean = tired > 1 || truce > 0 && mean > FAST || !!view.lean && ease < 6; ease = mean < FAST ? ease + dt : 0; if (tried || truce > 0) bad = 0; else bad = mean > SLOW ? bad + dt : 0; good = mean < FAST ? good + dt : 0;
        if (bad > PATIENCE) { bad = 0; if (since < 20 && !tried) top = view.quality - 1; const from = view.quality, was = mean; if (view.turn(mean > AWFUL ? -2 : -1)) { since = 99; tried = { t: 0, was, from }; } keep(view.quality); } // it went up a moment ago, and could not: it stays below
        else if (good > CALM && view.quality < top) { good = 0; if (view.turn(1)) since = 0; keep(view.quality); }
      },
    };
  }

  // Small things that all the screens use.
  // `evo_x` is the weapon x once it has evolved.
  const $ = id => document.getElementById(id), CAT = id => data.WEAPONS[id] || data.MODULES[id] || data.FUSIONS[id] || data.AMPS[id] || { ...data.WEAPONS[id.slice(4)], name: data.WEAPONS[id.slice(4)].evolution.name };
  const read = key => { try { return localStorage.getItem('vf-aprox-' + key); } catch { return null; } }, load = key => Number(read(key)) || 0, save = (key, value) => { try { localStorage.setItem('vf-aprox-' + key, value); } catch { /* storage can be blocked */ } };
  // The game inside its own window (desktop/main.cjs), not in a browser.
  const desktop = / Electron\//.test(globalThis.navigator?.userAgent || '');
  const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const cores = n => lang.tr('{n} {n:core|cores}', { n });
  // The pieces of the kit that several screens share: a row of lights, the scope with something in it, and the bar on top.
  // The name on a tile: a long one takes two lines, in a smaller letter, and leaves room for what goes below.
  const label = name => `<b${name.length > 17 ? ' class="long"' : ''}>${name}</b>`;
  const ticks = (n, max) => `<span class="ticks">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(Math.max(0, max - n))}</span>`;
  const scope = inside => `<div class="scope"><i></i>${inside}</div>`;
  const bank = n => `<p class="bank"><i class="gem"></i>${lang.tr('<b>{n}</b> {n:core|cores}', { n })}</p>`;
  const bar = (title, note, back, total, extra = '') => `<header class="bar-top"><button data-go="${back}" class="plain slim"><span aria-hidden="true">‹</span> ${lang.tr('Back')}</button><h1>${title}</h1><p class="note">${note}</p><i class="ribs"></i>${extra}${bank(total)}</header>`;

  // The hangar: all the ships, and beside them what the chosen one does.
  const FLEET = Object.keys(data.SHIPS);
  // Its tier, in words: the border of its picture says it with a colour (styles/tiers.css).
  const rank = s => `<b class="rung">${lang.tr('Tier {n}', { n: data.ROMAN[s.tier] })}</b>`;
  const meters = s => `<ul class="meters">${[lang.tr('Speed'), lang.tr('Hull'), lang.tr('Shield'), lang.tr('Attack')].map((name, i) => `<li>${name}${ticks(s.bars[i], 6)}</li>`).join('')}</ul>`;
  // What sets it apart from the others, from data/traits.js.
  const traits = s => { const list = [s.armour >= 2 && lang.tr('Armor: −{n} per hit', { n: s.armour }), s.screen && lang.tr('Bullet screen: −{n}%', { n: s.screen * 100 }), s.mend > 1 && lang.tr('Shield back {n}% faster', { n: Math.round((s.mend - 1) * 100) }), s.evolved && lang.tr('Evolved from the start'), s.speed >= 1.2 && lang.tr('Fast'), s.speed <= .8 && lang.tr('Very slow')].filter(Boolean); return list.length ? `<p class="traits">${list.map(t => `<span>${t}</span>`).join('')}</p>` : ''; };
  const guns = (ui, s) => `<p class="guns">${s.evolved ? `<span class="born">${ui.icon(s.evolved, 'evo-')}${data.WEAPONS[s.evolved].evolution.name}</span>` : ''}${Object.entries(s.start).map(([w, n]) => `<span>${ui.icon(w)}${data.WEAPONS[w].name} <b>${data.ROMAN[n]}</b></span>`).join('')}</p>`;
  const signature = id => `<p>${lang.tr('{weapon}, from level {n}: <b>{name}</b> · {text}', { weapon: data.WEAPONS[data.ownOf(id)].name, n: data.MAX_LEVEL, name: data.ownName(id), text: data.ownText(id) })}</p>`;
  function createFleet(ui) {
    const { log, view } = ui;
    const tile = (id, i) => { const open = log.open(id), secret = !open && data.SHIPS[id].secret, name = open ? data.SHIPS[id].name : secret ? lang.tr('Secret ship, locked') : lang.tr('{name}, locked', { name: data.SHIPS[id].name }); return `<button class="tile bay${open ? '' : ' shut'}${secret ? ' secret' : ''}"${secret ? '' : ` data-tier="${data.SHIPS[id].tier}"`} data-ship="${id}" aria-pressed="${ui.shown === id}" aria-label="${name}"><img src="${view.S.poster[id]}" alt=""><small>${String(i + 1).padStart(2, '0')}</small>${open ? '' : `<em>${secret ? '?' : '×'}</em>`}</button>`; };
    function sheet(id) {
      const s = data.SHIPS[id], open = log.open(id), secret = !open && s.secret, [n, need] = log.progress(id), power = `<p><b>${s.power.name}</b> · ${s.power.text}</p>`;
      return `<small>${open ? lang.tr('Selected / {role}', { role: s.role }) : secret ? lang.tr('Secret') : lang.tr('Locked / {role}', { role: s.role })}${secret ? '' : rank(s)}</small><h2>${secret ? lang.tr('Unknown ship') : s.name}</h2><div class="model${open ? '' : ' shut'}">${scope('')}<img src="${ui.picture(view.S.portrait(id))}" alt=""></div><div class="facts">${open ? `${meters(s)}${traits(s)}${guns(ui, s)}${signature(id)}<p>${s.passive}</p>${power}<p>${lang.tr('Slipstream: {name}', { name: `<b>${data.CHARGED[id].name}</b>` })} · ${data.CHARGED[id].text}</p>`
      : secret ? `<p class="lock">${s.secret}</p>` : `<p class="lock">${s.unlock?.text}</p>${need > 1 ? `<i class="count"><b style="width:${n / need * 100}%"></b></i><p>${lang.tr('{n} of {all}', { n: Math.floor(n), all: need })}</p>` : ''}${power}`}</div><div class="go">${open ? `<button data-go="${ui.classic ? 'ranking' : 'stages'}">${ui.classic ? lang.tr('Continue') : lang.tr('Choose region')}</button>` : `<button disabled>${lang.tr('Locked')}</button>`}</div>`;
    }
    return { html: () => `<div class="deck">${bar(lang.tr('Hangar'), lang.tr('{n} / {all} ships available', { n: FLEET.filter(log.open).length, all: FLEET.length }), 'home', log.totals.cores)}<div class="split"><div class="grid bays" data-scroll role="group" aria-label="${lang.tr('Ship')}">${FLEET.map(tile).join('')}</div><aside class="glass dossier"${!log.open(ui.shown) && data.SHIPS[ui.shown].secret ? '' : ` data-tier="${data.SHIPS[ui.shown].tier}"`}>${sheet(ui.shown)}</aside></div></div>` };
  }

  const version = "0.78.0";

  // The first screen, over the hangar, and how to play.
  function createTitle(ui) {
    const { log, view, pad } = ui, kbd = i => `<kbd>${pad.name(i)}</kbd>`;
    const padControls = all => `<dl><dt>${lang.tr('Move')}</dt><dd>${lang.tr('Stick or D-pad. The ship never stops; pull back to turn around')}</dd><dt>${lang.tr('Fire')}</dt><dd>${lang.tr('Automatic')}</dd><dt>${lang.tr('Power')}</dt><dd>${lang.tr('{a}, {b} or {c}. Hope charges it as you destroy enemies', { a: kbd(0), b: kbd(2), c: kbd(7) })}</dd><dt>${lang.tr('Slipstream')}</dt><dd>${lang.tr('{a} fires; hold it to charge, let go to shoot. {b} or {c}: ship power', { a: kbd(0), b: kbd(2), c: kbd(7) })}</dd><dt>${lang.tr('Zoom')}</dt><dd>${kbd(4)} · ${kbd(5)}</dd><dt>${lang.tr('Pause and map')}</dt><dd>${kbd(9)}</dd>${all ? `<dt>${lang.tr('In menus')}</dt><dd>${lang.tr('{a} accepts · {b} goes back', { a: kbd(0), b: kbd(1) })}</dd>` : ''}</dl>`;
    const controls = () => ui.usingPad ? padControls() : ui.input.touched || matchMedia('(pointer:coarse)').matches
      ? `<dl><dt>${lang.tr('Move')}</dt><dd>${lang.tr('Slide your finger: the further, the faster. The ship never stops; pull well back to turn around')}</dd><dt>${lang.tr('Fire')}</dt><dd>${lang.tr('Automatic')}</dd><dt>${lang.tr('Power')}</dt><dd>${lang.tr('Button. Hope charges it as you destroy enemies')}</dd><dt>${lang.tr('Slipstream')}</dt><dd>${lang.tr('The same button fires; hold it to charge, let go to shoot. The small one is the ship power')}</dd></dl>`
      : `<dl><dt>${lang.tr('Move')}</dt><dd>${lang.tr('Arrows or WASD. The ship never stops; press back to turn around')}</dd><dt>${lang.tr('Fire')}</dt><dd>${lang.tr('Automatic')}</dd><dt>${lang.tr('Power')}</dt><dd>${lang.tr('Space or Enter. Hope charges it as you destroy enemies')}</dd><dt>${lang.tr('Slipstream')}</dt><dd>${lang.tr('Space or Enter fires; hold it to charge, let go to shoot. X or Shift: ship power')}</dd><dt>${lang.tr('Camera')}</dt><dd>${lang.tr('Mouse wheel, + or −')}</dd><dt>${lang.tr('Pause and map')}</dt><dd>${lang.tr('P or Esc')}</dd><dt>${lang.tr('Gamepad')}</dt><dd>${pad.live ? lang.tr('Connected') : lang.tr('Plug it in and press a button. If nothing happens, open Gamepad')}</dd></dl>`;
    // The ship over the platform. The delay keeps it going when the page is written again.
    const dock = () => { const front = view.ship === 'vanguard', src = ui.picture(front ? 'hangar-vanguard.webp' : view.S.portrait(view.ship)), late = `style="animation-delay:-${(performance.now() / 1000 % 60).toFixed(2)}s"`; return `<div class="dock${front ? ' front' : ''}" aria-hidden="true"><div><i ${late}></i><img class="mirror" ${late} src="${src}" alt=""><img ${late} src="${src}" alt=""></div></div>`; };
    const keys = () => [['play', lang.tr('Start game')], ['stories', lang.tr('Story mode')], ['classic', lang.tr('Classic mode')], ['workshop', lang.tr('Workshop')], ['collection', lang.tr('Upgrades')], ['songs', lang.tr('Music')]];
    return {
      padControls,
      html() {
        const s = data.SHIPS[view.ship], t = log.totals, best = [load('best') && lang.tr('Best time {t}', { t: time(load('best')) }), t.deepest > 1 && lang.tr('Furthest: region {n}', { n: t.deepest }), t.rooms && lang.tr('Secret rooms {n}', { n: t.rooms }), ui.ranking.best() && lang.tr('Classic {n}', { n: ui.ranking.best() })].filter(Boolean).join(' · ');
        return `${dock()}<div class="deck home"><div class="tools">${bank(t.cores)}${lang.READY.length > 1 || lang.lang() !== 'en' ? `<button data-go="lang" class="plain slim">${lang.tr('Language: {name}', { name: lang.LANGS[lang.lang()] || lang.lang() })}</button>` : ''}<button data-go="controls" class="plain slim">${lang.tr('Controls')}</button><button data-go="wipeask" class="plain slim" title="${lang.tr('For testing: ships, workshop, story and records go back to nothing')}">${lang.tr('Reset progress')}</button><button data-go="dev" class="plain slim" title="${lang.tr('For testing: any boss, with any ship and equipment')}">${lang.tr('Developer')}</button>${ui.extras('slim')}${desktop ? `<button data-go="quit" class="plain slim">${lang.tr('Quit')}</button>` : ''}</div>
        <section class="lobby"><img class="logo" src="${ui.picture('logo.png')}" alt="VeilFarers"><h1>${lang.tr('The Approach')}</h1><p>${lang.tr('The <b>Prosperity</b> vanished six months ago. Its signal is back, on the far side of the storm. Reach the freighter.')}</p><nav>${keys().map(([go, name], i) => `<button data-go="${go}" class="key${i ? ' plain' : ''}"><small>0${i + 1}</small>${name}</button>`).join('')}</nav></section>
        <div class="readout panel">${scope(`<img src="${view.S.poster[view.ship]}" alt="">`)}<div><small>${lang.tr('Active ship / {role}', { role: s.role })}</small><strong>${s.name}</strong></div>${meters(s)}<div><small>${lang.tr(Object.keys(s.start).length > 1 ? 'Starting weapons' : 'Starting weapon')}</small>${guns(ui, s)}</div><div><small>${lang.tr('Special power')}</small><strong class="power">${s.power.name}</strong></div></div><p class="version">${best ? best + ' · ' : ''}${lang.tr('Version {v}', { v: version.replace(/\.0$/, '') })}</p></div>`;
      },
      wipe: () => `<div class="shade"><div class="card"><h1>${lang.tr('Reset progress?')}</h1><p>${lang.tr('Every ship you have unlocked, the workshop, your {n} {n:core|cores}, the story, missions, secrets and records go back to nothing. It cannot be undone.', { n: log.totals.cores })}</p><div class="go"><button data-go="home" class="plain">${lang.tr('Cancel')}</button><button data-go="wipe">${lang.tr('Reset everything')}</button></div></div></div>`,
      controls: () => `<div class="card"><h1>${lang.tr('Flight controls')}</h1>${controls()}<div class="go"><button data-go="home">${lang.tr('Close')}</button><button data-go="pads" class="plain">${lang.tr('Gamepad')}</button></div></div>`,
    };
  }

  // The workshop: cores in exchange for improvements that stay for ever.
  const ALL = Object.keys(data.PERKS);
  function createWorkshop(ui) {
    const { log } = ui; let shown = ALL[0], sure = false;
    const tile = id => { const p = data.PERKS[id], n = log.level(id), c = log.cost(id); return `<button data-tier="${data.perkGrade(id)}" data-pick="${id}" class="tile unit${c ? c > log.totals.cores ? ' far' : '' : ' full'}" aria-pressed="${id === shown}" aria-label="${lang.tr('{name}, level {n} of {max}. {text}.', { name: p.name, n, max: p.max, text: p.say })} ${c ? lang.tr('Costs {price}', { price: cores(c) }) : lang.tr('Complete')}">${ui.icon(id, 'perk-')}<span>${label(p.name)}${ticks(n, p.max)}</span><em>${c ? `${c}<i class="gem"></i>` : lang.tr('Max')}</em></button>`; };
    function sheet(id) {
      const p = data.PERKS[id], n = log.level(id), c = log.cost(id), short = c - log.totals.cores;
      return `<small>${lang.tr('Workshop')} / ${String(ALL.indexOf(id) + 1).padStart(2, '0')}<b class="rung">${lang.tr('Tier {n}', { n: data.ROMAN[data.perkGrade(id)] })}</b></small>${scope(ui.icon(id, 'perk-'))}<h2>${p.name}</h2><div class="facts"><p>${p.max > 1 ? lang.tr('{what} per level', { what: p.say }) : p.say}</p>${ticks(n, p.max)}<small>${lang.tr('Level {n} / {max}', { n, max: p.max })}</small></div><div class="go">${!c ? `<button disabled>${lang.tr('Complete')}</button>` : short > 0 ? `<button disabled>${lang.tr('Need {price} more', { price: cores(short) })}</button>` : `<button data-perk="${id}">${lang.tr('Buy level {n}: {price}', { n: n + 1, price: cores(c) })}</button>`}</div>`;
    }
    const refund = () => `<div class="shade"><div class="card"><h1>${lang.tr('Refund everything?')}</h1><p>${lang.tr('You get {price} back and all the workshop levels go to zero.', { price: cores(log.spent) })}</p><div class="go"><button data-go="workshop" class="plain">${lang.tr('Cancel')}</button><button data-go="refund">${lang.tr('Refund')}</button></div></div></div>`;
    return {
      get shown() { return shown; }, set shown(id) { shown = id; }, get sure() { return sure; }, set sure(v) { sure = v; },
      html: () => `<div class="deck"${sure ? ' inert' : ''}>${bar(lang.tr('Workshop'), lang.tr('Permanent upgrades'), 'workback', log.totals.cores, log.spent ? `<button data-go="review" class="plain slim warm">${lang.tr('Refund: {n}', { n: log.spent })}</button>` : '')}<div class="split"><div class="grid units" data-scroll>${ALL.map(tile).join('')}</div><aside class="glass" data-tier="${data.perkGrade(shown)}">${sheet(shown)}</aside></div></div>${sure ? refund() : ''}`,
      buy(id) { if (log.buy(id)) { ui.audio.play({ type: 'perk' }); return true; } ui.toast(log.cost(id) ? lang.tr('You need {price} more', { price: cores(log.cost(id) - log.totals.cores) }) : lang.tr('Already complete')); ui.audio.play({ type: 'locked' }); return false; },
    };
  }

  // Everything that has been carried at least once, over all the runs. What has never been carried is only a silhouette, like the ships of the hangar: its shape, and not its name nor what it does.
  function createCollection(ui) {
    const { log, icon } = ui; let tab = 0, item = 0;
    function shelves() {
      // New equipment opens with the regions crossed in one life.
      const t = log.totals, shut = (o, how) => (o.tier || 1) > data.tierOf(t.reach) ? lang.tr('Reach region {n} without dying to open this one for good.', { n: data.OPENS[o.tier] }) : how; return [
        [lang.tr('Evolutions'), lang.tr('Evolution'), Object.entries(data.FUSIONS).map(([id, f]) => ({ id, name: f.name, text: f.text, of: f.of, n: t['fusion_' + id], max: data.TOP_RANK, how: lang.tr('Two upgrades at level {n} become something new. Find this one in a run.', { n: data.MAX_LEVEL }) }))],
        [lang.tr('Evolved weapons'), lang.tr('Evolved weapon'), Object.entries(data.WEAPONS).filter(([, w]) => w.evolution).map(([id, w]) => ({ id, name: w.evolution.name, text: w.evolution.text, of: [id, w.needs], n: t['evolution_' + id], max: data.TOP_RANK, set: 'evo-', how: lang.tr('A weapon at level {n} and the module it needs. Find this one in a run.', { n: data.MAX_LEVEL }) }))],
        [lang.tr('Weapons'), lang.tr('Weapon'), Object.entries(data.WEAPONS).map(([id, w]) => ({ id, name: w.name, text: w.text, n: t['weapon_' + id], max: t['weapon_' + id] > data.MAX_LEVEL ? data.OWN_TOP : data.MAX_LEVEL, how: shut(w, lang.tr('Carry this weapon in a run to see it here.')) }))],
        [lang.tr('Modules'), lang.tr('Module'), Object.entries(data.MODULES).map(([id, m]) => ({ id, name: m.name, text: m.text, n: t['module_' + id], max: data.MAX_LEVEL, how: shut(m, lang.tr('Carry this module in a run to see it here.')) }))],
        [lang.tr('Amplifiers'), lang.tr('Amplifier'), Object.entries(data.AMPS).map(([id, a]) => ({ id, name: a.name, text: `${a.text} ${a.echo ? lang.tr('Each level reaches farther.') : lang.tr('It takes about two levels to double.')}`, n: t[id], max: data.AMP_TOP, how: lang.tr('Carry this amplifier in a run to see it here.') }))],
        [lang.tr('Workshop'), lang.tr('Permanent upgrade'), Object.entries(data.PERKS).map(([id, p]) => ({ id, name: p.name, text: p.say, n: log.level(id), max: p.max, set: 'perk-', own: true, how: lang.tr('Buy this upgrade in the workshop.') }))]];
    }
    const grade = q => q.set === 'perk-' ? data.perkGrade(q.id) : data.gradeOf(q.set === 'evo-' ? 'evo_' + q.id : q.id);
    const tile = (q, i) => q.n ? `<button class="tile find" data-tier="${grade(q)}" data-item="${i}" aria-pressed="${i === item}">${icon(q.id, q.set)}<b>${q.name}</b></button>` : `<button class="tile find hidden" data-item="${i}" aria-pressed="${i === item}" aria-label="${lang.tr('Not found yet')}">${icon(q.id, q.set)}<b>${lang.tr('Not found yet')}</b></button>`;
    const sheet = (q, kind) => `<small>${kind} / ${String(item + 1).padStart(2, '0')}${q.n ? `<b class="rung">${lang.tr('Tier {n}', { n: data.ROMAN[grade(q)] })}</b>` : ''}</small>${scope(icon(q.id, q.set))}<h2>${q.n ? q.name : lang.tr('Not found yet')}</h2><div class="facts"><p>${q.n ? q.text : q.how}</p>${q.n && q.of ? `<p class="recipe">${q.of.map(id => `<span>${icon(id)}${CAT(id).name}</span>`).join('<b>+</b>')}</p>` : ''}${q.n && q.max > 1 ? `${ticks(q.n, q.max)}<small>${lang.tr(q.own ? 'Level {n} / {max}' : 'Best level {n} / {max}', { n: q.n, max: q.max })}</small>` : ''}</div>`;
    return {
      get tab() { return tab; }, set tab(i) { tab = i; item = 0; }, get item() { return item; }, set item(i) { item = i; },
      html() {
        const all = shelves(), have = list => list.filter(q => q.n).length, [, kind, list] = all[tab], sum = f => all.reduce((n, s) => n + f(s[2]), 0);
        return `<div class="deck">${bar(lang.tr('Upgrades'), lang.tr('{n} / {all} found', { n: sum(have), all: sum(l => l.length) }), 'collectback', log.totals.cores)}<div class="tabs">${all.map(([name,, l], i) => `<button class="tile" data-tab="${i}" aria-pressed="${i === tab}">${name} <small>${have(l)}/${l.length}</small></button>`).join('')}</div><div class="split"><div class="grid finds" data-scroll>${list.map(tile).join('')}</div><aside class="glass${list[item].n ? '' : ' hidden'}"${list[item].n ? ` data-tier="${grade(list[item])}"` : ''}>${sheet(list[item], kind)}</aside></div></div>`;
      },
    };
  }

  // The words of a song while it sounds, in small letters, in the corner: the line that is being sung and the one before it. They follow the recording itself, so they are right wherever it is.
  const verse = () => '<p class="verse" aria-hidden="true"><i></i><b></b></p>';
  function sing(box, music) {
    if (!box) return; const d = music.now.find(q => q.to && !q.ring), q = d ? story.lineAt(d.id, d.at) : null, key = q ? `${d.id}/${q.i}` : ''; if ((box.dataset.at || '') === key) return; box.dataset.at = key;
    box.firstChild.textContent = q?.was || ''; box.lastChild.textContent = q?.now || ''; box.classList.toggle('on', !!q);
  }

  // The music of the game, to listen to it again. Each theme opens the first time that it is heard in a run; until then only the place where it waits is seen, in the dark.
  // How long a theme has to sound to be one that has been heard.
  const HEARD$1 = 4;
  function createSongs(ui) {
    const { log } = ui, had = id => log.totals['song_' + id]; let shown = story.TRACKS[0].id, playing = null, last = null, t = 0;
    const silent = () => ui.audio.muted || !ui.audio.volume('music'), play = id => { playing = id; if (id && silent()) ui.toast(lang.tr('The music is off')); };
    const place = id => { const list = rules.placesOf(id); return list[Math.min(list.length, had(id) || 1) - 1]; };
    const shot = id => { const at = place(id); if (!at) return ''; const [from, file] = rules.faceOfPlace(at), S = ui.view.S; return from === 'ship' ? `<span class="shot ship"><img src="${id === shown ? ui.picture(S.portrait(file)) : S.poster[file]}" alt=""></span>` : `<img class="shot" src="${from === 'previews' ? ui.preview(file) : ui.picture(file)}" alt="">`; };
    const tile = q => `<button class="tile unit${had(q.id) ? '' : ' shut'}${q.id === playing ? ' sounding' : ''}" data-song="${q.id}" aria-pressed="${q.id === shown}">${shot(q.id)}<span>${had(q.id) ? label(q.name) : `<b>${lang.tr('Not found yet')}</b>`}<small>${had(q.id) ? q.who : lang.tr('Locked§theme')}</small></span></button>`;
    const sheet = () => {
      const i = story.TRACKS.findIndex(q => q.id === shown), q = story.TRACKS[i], on = had(shown), at = place(shown);
      return `<small>${lang.tr('Theme')} / ${String(i + 1).padStart(2, '0')}</small><h2>${on ? q.name : lang.tr('Not found yet')}</h2><div class="${on ? '' : 'shut'}">${shot(shown)}</div><div class="facts"><p>${on ? q.who : lang.tr('It opens the first time that you hear it in a run.')}</p>${on && at ? `<p class="need">${lang.tr('First heard in: {place}', { place: rules.nameOfPlace(at) })}</p>` : ''}${on ? `<p class="played"><i></i><small></small></p>${verse()}` : ''}</div><div class="go">${on ? `<button data-go="listen">${playing === shown ? lang.tr('Stop') : lang.tr('Listen')}</button>` : `<button disabled>${lang.tr('Locked§theme')}</button>`}<button data-go="music" class="plain slim">${silent() ? lang.tr('Music: off') : lang.tr('Music: {v}/4', { v: ui.audio.volume('music') })}</button></div>`;
    };
    return {
      get shown() { return shown; }, set shown(id) { shown = id; }, get playing() { return playing; },
      // What the section wants to hear: the one that has been chosen, or the one of the menus.
      get sound() { return playing ? { id: playing, fade: .5 } : 'menu'; },
      turn() { play(playing === shown || !had(shown) ? null : shown); }, stop() { playing = null; },
      // Pressing a theme plays it at once. `again`: with the keys or the pad, pressing the one that sounds stops it.
      press(id, again) { shown = id; if (!had(id)) { playing = null; ui.audio.play({ type: 'nope' }); } else play(again && playing === id ? null : id); },
      // `id`: what is sounding; `at`: where. Returns true when it has just been found.
      hear(dt, id, at) { if (id !== last) { last = id; t = 0; } t += dt; return !!id && t > HEARD$1 && had(id) === 0 && log.heard(id, 1 + Math.max(0, rules.placesOf(id).indexOf(at))); },
      frame(box) { const p = box.querySelector('.played'); if (!p) return; const d = ui.audio.music.now.find(q => q.id === shown && q.to && !q.ring), all = data.LOOPS[shown]; p.classList.toggle('on', !!d && playing === shown); if (playing !== shown) { p.style.setProperty('--k', 0); p.lastChild.textContent = time(all); } else { const at = Math.min(all, d?.at || 0); p.style.setProperty('--k', at / all); p.lastChild.textContent = `${time(at)} / ${time(all)}`; } sing(playing === shown ? box.querySelector('.verse') : null, ui.audio.music); },
      html() { return `<div class="deck">${bar(lang.tr('Music'), lang.tr('{n} / {all} found§theme', { n: story.TRACKS.filter(q => had(q.id)).length, all: story.TRACKS.length }), 'home', log.totals.cores)}<div class="split"><div class="grid units scenes regions songs" data-scroll>${story.TRACKS.map(tile).join('')}</div><aside class="glass launch track">${sheet()}</aside></div></div>`; },
    };
  }

  // What is offered at each level and chest, and the list of what the ship carries.
  const pips = (n, max) => `<span class="pips${max > data.MAX_LEVEL ? ' ten' : ''}">${'<i class="on"></i>'.repeat(n)}${'<i></i>'.repeat(max - n)}</span>`;
  // «+10% damage» three times reads better as «+30% damage».
  function sum(o) { const c = data.MODULES[o.id], list = c.say.slice(o.from, o.to), n = list.length; if (o.id === 'magnet' || c.tier) return [list.at(-1)]; return [list[0].replace(/\d+(\.\d+)?/, d => +(d * n).toFixed(2))]; }
  // What an amplifier gives at a level, and what it gave before.
  const gives = (id, n, was) => { const v = { n: data.ampSay(id, n), what: data.AMPS[id].what, was: was && data.ampSay(id, was) }; return data.AMPS[id].echo ? was ? lang.tr('{n} {what}, up from {was}', v) : lang.tr('{n} {what}', v) : was ? lang.tr('+{n} {what}, up from {was}', v) : lang.tr('+{n} {what}', v); };
  function offerText(o, ui) { if (o.kind === 'evolution') return data.WEAPONS[o.id].evolution.text; const c = CAT(o.id); if (o.kind === 'amp') return `${o.from ? '' : c.text + '<br>'}${gives(o.id, o.to, o.from)}`; if (o.kind === 'fusion') return `${o.from ? '' : c.text + '<br>'}${lang.stat(c.say[o.to - 1])}`; const lines = (o.kind === 'module' ? sum(o) : ui.g.evolved[o.id] ? [] : c.say.slice(Math.max(1, o.from), o.to).filter(Boolean)).map(lang.stat); if (!o.from) lines.unshift(c.text); const rise = o.kind === 'weapon' && data.ownOf(ui.g.ship) === o.id ? [ui.g.weapons[o.id] || 0, Math.min(data.topOf(ui.g.ship, o.id), (ui.g.weapons[o.id] || 0) + o.to - o.from)] : [0, 0], above = Math.max(0, rise[1] - data.MAX_LEVEL) - Math.max(0, rise[0] - data.MAX_LEVEL); if (above > 0) lines.push(lang.tr('+{n}% weapon damage', { n: Math.round(above * data.OWN_RISE.more * 100) })); if (rise[1] >= data.MAX_LEVEL && rise[1] > rise[0]) lines.push(rise[0] < data.MAX_LEVEL ? `<b>${data.ownName(ui.g.ship)}</b>: ${data.ownText(ui.g.ship)}` : lang.tr('Stronger {name}', { name: `<b>${data.ownName(ui.g.ship)}</b>` })); if (o.power) { const evo = ui.g.evolved[o.id] && data.ownOf(ui.g.ship) !== o.id, had = ui.g.power[o.id] || 0, more = evo ? (1 + data.POWER * (had + o.power)) / (1 + data.POWER * had) * data.EVO_RISE ** (o.to - o.from) - 1 : o.power * data.POWER; lines.push(lang.tr('+{n}% damage', { n: Math.round(more * 100) })); } return lines.join('<br>'); }
  function createUpgrades(ui) {
    const { icon } = ui, knows = id => ui.log.totals['evolution_' + id] > 0, waiting = id => rules.armed(ui.g).find(k => data.WEAPONS[k].needs === id && knows(k));
    // What evolves with what is told only once that evolution has been made, in this run or in another. Of several, first the one whose other half is on board.
    const pair = id => { const list = rules.mates(ui.g.evolved[id] ? 'evo_' + id : id).filter(([f, m]) => !ui.g.fused[f] && rules.free(ui.g, m, f) && ui.log.totals['fusion_' + f] > 0); return list.find(([, m]) => rules.levelOf(ui.g, m)) || list[0]; };
    function hint(o) {
      if (o.elite) return `<small class="good">${lang.tr('Comes complete: it needs no other part')}</small>`; if (o.kind === 'evolution' || o.kind === 'fusion' && !o.from) return `<small class="good">${lang.tr('Its two parts melt into it and leave their places free')}</small>`; const q = pair(o.id), w = o.kind === 'module' && waiting(o.id), own = o.kind === 'weapon' && !ui.g.evolved[o.id] && knows(o.id) && data.WEAPONS[o.id].needs; return (own ? `<small>${lang.tr('Evolves with {name}', { name: data.MODULES[own].name })}</small>` : '') + (w ? `<small class="good">${lang.tr('Evolves your {name}', { name: data.WEAPONS[w].name })}</small>` : '') + (q ? `<small class="good">${lang.tr('Level {n} with {name} evolves', { n: data.MAX_LEVEL, name: CAT(q[1]).name })}</small>` : '');
    }
    // Hull or credits, when there is nothing left to improve.
    function aid(o, i) { const n = rules.AID[o.id][o.tier], fix = o.id === 'repair', tier = data.TIERS[o.tier]; return `<button data-buy="${i}" class="offer ${tier.id}" ${o.sold || ui.g.taken ? 'disabled' : ''}><span class="frame"><strong>${fix ? lang.tr('Repairs') : lang.tr('Credits')}</strong><span class="big">${icon(o.id)}</span><span class="slot"></span><span class="slot up">+${fix ? Math.round(n * 100) + '%' : n}</span><span class="slot"></span><em>${o.sold ? lang.tr('Taken') : `<kbd>${i + 1}</kbd> ${tier.name}`}</em></span><span class="step">${lang.tr('Supplies')}</span><span class="text">${fix ? lang.tr('Restores {n} hull', { n: Math.round(rules.stats(ui.g).hull * n) }) : lang.tr('{n} {n:credit|credits}', { n })}</span></button>`; }
    function card(o, i) {
      if (o.kind === 'aid') return aid(o, i);
      const c = CAT(o.id), fresh = !o.from && c.tier && o.kind !== 'fusion' ? ` <i class="mk" data-tier="${c.tier}">Mk ${c.tier}</i>` : '', tier = data.TIERS[o.tier], evo = o.kind === 'evolution', high = o.kind === 'weapon' && !!ui.g.evolved[o.id], first = o.kind === 'fusion' && !o.from, mate = o.kind === 'weapon' ? !ui.g.evolved[o.id] && knows(o.id) && c.needs || pair(o.id)?.[1] : o.kind === 'module' ? pair(o.id)?.[1] || waiting(o.id) : '', slots = first ? c.of.map(m => `<span class="slot">${icon(m)}</span>`).join('') + '<span class="slot">★</span>' : `<span class="slot">${evo ? '★' : `<i>${lang.tr('Lv')}</i>${o.to}`}</span><span class="slot up">${evo ? lang.tr('Evo') : `+${o.to - o.from}`}</span><span class="slot">${mate ? icon(mate) : ''}</span>`;
      return `<button data-buy="${i}" class="offer ${tier.id}${evo || first ? ' evolve' : ''}" ${o.sold ? 'disabled' : ''}><span class="frame"><strong>${evo || high ? c.evolution.name : c.name}</strong><span class="big">${icon(o.id, evo || high ? 'evo-' : '')}</span>${slots}<em>${o.sold ? lang.tr('Installed') : `<kbd>${i + 1}</kbd> ${evo || first ? lang.tr('Evolution') : tier.name}`}</em></span><span class="step">${evo ? c.name : first ? c.of.map(m => CAT(m).name).join(' + ') : !o.from ? o.kind === 'amp' ? lang.tr('Takes no place on board') : lang.tr('New') + fresh : o.from === o.to ? lang.tr('More power') : lang.tr('Level {a} → {b}', { a: o.from, b: o.to })}</span><span class="text">${offerText(o, ui)}</span>${hint(o)}</button>`;
    }
    return {
      html() {
        const g = ui.g, kind = g.shop, chain = g.chain, paid = g.taken && !chain, title = chain ? lang.tr('Draw Again') : g.rich ? lang.tr('Diamond Chest') : kind === 'elite' ? lang.tr('Elite Arsenal') : kind === 'chest' ? lang.tr('Chest') : kind === 'relic' ? lang.tr('Precursor Relic') : g.level === 1 ? lang.tr('Fit out your ship')   : lang.tr('Level {n}', { n: g.level }), cost = rules.rerollCost(g);
        return `<div class="store${g.rich ? ' rich' : ''}"><h1>${title}</h1><p>${chain ? lang.tr('Your {tier} upgrade draws once more for {name}', { tier: data.TIERS[chain.from].name.toLowerCase(), name: CAT(g.offers[0].id).name }) : paid ? lang.tr('You can buy another for {n} {n:credit|credits}', { n: rules.extraCost(g) }) : g.rich ? lang.tr('Five options and twice the luck. Choose one') : kind === 'elite' ? lang.tr('Already evolved, and it takes no place. Choose one') : g.offers.every(o => o.kind === 'aid') ? lang.tr('Everything on board is at its best. Take supplies, or choose what to take from now on without being asked') : lang.tr('Choose an upgrade')}</p><div class="offers" data-n="${g.offers.length}">${g.offers.map(card).join('')}</div><div class="go">${chain ? '' : paid ? `<button data-go="leave">${lang.tr('Continue')}</button>` : kind === 'elite' ? '' : `<button data-go="reroll" class="plain" ${g.credits < cost || g.offers.every(o => o.kind === 'aid') ? 'disabled' : ''}>${cost ? lang.tr('Reroll: {n} {n:credit|credits}', { n: cost }) : lang.tr('Reroll: free, {n} left', { n: g.free })}</button>${g.offers.every(o => o.kind === 'aid') ? `<button data-go="autorepair" class="plain">${lang.tr('Always repairs')}</button><button data-go="autocredit" class="plain">${lang.tr('Always credits')}</button>` : ''}`}<span class="purse">${lang.tr('You have {n}', { n: g.credits })}</span></div></div>`;
      },
      build() { const g = ui.g, of = list => Object.fromEntries(list.map(id => [id, g.weapons[id] || g.modules[id]])), all = { ...of(Object.keys(g.evolved).filter(id => !g.spent['evo_' + id])), ...Object.fromEntries(Object.entries(g.fused).filter(([id]) => !g.spent[id])), ...of(rules.armed(g)), ...of(rules.fitted(g)), ...g.amps }; return `<div class="build" data-roll tabindex="-1">${Object.entries(all).map(([id, n]) => { const w = data.WEAPONS[id], q = pair(id); return `<div data-tier="${data.gradeOf(g.evolved[id] ? 'evo_' + id : id)}">${icon(id, g.evolved[id] ? 'evo-' : '')}<p><b>${g.evolved[id] ? w.evolution.name : CAT(id).name}</b>${pips(w && g.evolved[id] ? rules.levelOf(g, 'evo_' + id) : n, data.AMPS[id] ? data.AMP_TOP : data.FUSIONS[id] || g.evolved[id] ? data.TOP_RANK : data.topOf(g.ship, id))}${data.ownOf(g.ship) === id && g.weapons[id] >= data.MAX_LEVEL ? `<small class="good">${data.ownName(g.ship)}</small>` : ''}${data.AMPS[id] ? `<small>${gives(id, n)}</small>` : ''}${w?.needs && !g.evolved[id] && knows(id) ? `<small>${lang.tr('Evolves with {name}', { name: data.MODULES[w.needs].name })}</small>` : ''}${data.FUSIONS[id] ? `<small>${lang.stat(data.FUSIONS[id].say[n - 1])}</small>` : ''}${q ? `<small>${lang.tr('Evolves with {name}', { name: CAT(q[1]).name })}</small>` : ''}</p></div>`; }).join('')}</div>`; },
    };
  }

  // The illustration of a region, on the way in. The curtain opens it, only once; at the end it melts into the game. The run waits behind it; any button that is not a direction skips it.
  // `wash` is the colour that a region gives to a backdrop it shares with another one.
  function scene(kind) {
    const paint = data.PAINTED[data.STAGES[kind].id], { art, wash } = draw.PLACES[kind];
    return `<div class="scene${paint ? '' : ' dim'}"><img src="${paint ? draw.frame(`paint-${paint}.webp`) : draw.backdrop(art)}" alt="">${wash && !paint ? `<i style="background:${wash[0]};opacity:${wash[1]}"></i>` : ''}</div>`;
  }
  function createArrival() {
    let run = null; const end = () => { const { done, root } = run; root.style.opacity = ''; run = null; done(); };
    return {
      start(root, kind, done, g) { const s = data.STAGES[kind], c = g.classic, way = g.lane?.theme, t = (c || way?.deep) && way; run = { t: 0, done, root }; root.style.opacity = ''; root.innerHTML = `${scene(t ? data.STAGE[t.place] : kind)}<div class="where" role="status"><small>${c ? lang.tr('Stage {n} of {all}', { n: c.stage + 1, all: rules.LAST }) : lang.tr(t ? 'Secret stage' : s.lane ? 'Extra stage' : s.room ? 'Secret room' : 'Entering')}</small><h1>${(t || s).name}</h1><p>${(t || s).text}</p></div>`; },
      frame(dt) { if (!run) return; run.t += dt; const left = data.ARRIVAL.secs + data.ARRIVAL.melt - run.t; if (left <= 0) end(); else if (left < data.ARRIVAL.melt) run.root.style.opacity = left / data.ARRIVAL.melt; }, skip() { if (run?.t > data.ARRIVAL.wait) run.t = Math.max(run.t, data.ARRIVAL.secs); }, stop() { if (run) run.root.style.opacity = ''; run = null; },
    };
  }

  // Pause, lost ship and arrival.
  function createResults(ui) {
    const mission = () => data.MISSIONS[ui.g.missions[ui.g.here]], totals = () => { const g = ui.g; return `<ul class="stats">${g.dare ? `<li><b>${data.DARES[g.dare].name}</b>${lang.tr('difficulty')}</li>` : ''}<li><b>${time(g.time)}</b>${lang.tr('time')}</li><li><b>${g.level}</b>${lang.tr('level')}</li><li><b>${g.kills}</b>${lang.tr('destroyed')}</li><li><b>${g.secrets}/${g.secretTotal}</b>${lang.tr('secrets')}</li><li class="core"><b>+${g.cores}</b>${lang.tr('cores')}</li></ul>${ui.won.length ? `<div class="prize">${ui.won.map(id => `<p><img src="${ui.view.S.poster[id]}" alt="">${lang.tr('{ship} is now in the hangar', { ship: `<b>${data.SHIPS[id].name}</b>` })}</p>`).join('')}</div>` : ''}`; };
    // The regions of the run so far, and the portals that are open.
    const way = () => { const g = ui.g; if (g.classic) return `<ol class="way" aria-label="${lang.tr('Route')}">${rules.stagesOf(g.classic, g.classic.stage + 1).map((n, i) => `<li${i === g.classic.stage ? ' aria-current="step"' : ''} style="--rim:var(--cyan)">${n}</li>`).join('')}</ol>`; return `<ol class="way" aria-label="${lang.tr('Route')}">${g.route.map((k, i) => `<li${i === g.here ? ' aria-current="step"' : ''} style="--rim:${draw.PLACES[k].rim}">${data.STAGES[k].name}</li>`).join('')}${g.portals.length ? `<li class="next">${g.portals.map(o => `<span style="--rim:${draw.rimOf(o)}">${draw.nameOf(o)}</span>`).join(`<i>${lang.tr('or')}</i>`)}</li>` : ''}</ol>`; };
    const hunt = () => { const g = ui.g, n = Math.max(0, Math.ceil(g.doom - g.time)); return g.slain || g.classic ? '' : `<p class="hunt">${g.beast || g.scent ? lang.tr('The Devourer is after you') : lang.tr('The Devourer arrives in <b>{t}</b>. Each region you pass puts it further away.', { t: time(n) })}</p>`; };
    const work = () => `<button data-go="workshop" class="plain">${lang.tr('Workshop: {n}', { n: ui.log.totals.cores })}<i class="gem"></i></button>`;
    // In a test of the author: the same again, another one, or the Devourer at once.
    const again = first => ui.trial ? `<button data-go="trial"${first ? '' : ' class="plain"'}>${lang.tr('Repeat test')}</button><button data-go="dev" class="plain">${lang.tr('Change test')}</button>` : '', call = () => ui.trial && !ui.g.beast && !rules.home(ui.g).lane ? `<button data-go="summon" class="plain">${lang.tr('Devourer: now')}</button>` : '';
    return {
      pause: () => { const g = ui.g; return `<div class="card wide paused"><div class="top"><h1>${lang.tr('Paused')}</h1><p class="note">${lang.tr('Tactical map')} / ${g.classic ? lang.tr('Classic mode') : rules.home(g).name}${g.dare ? ` / ${data.DARES[g.dare].name}` : ''}</p></div><canvas id="bigmap" aria-label="${lang.tr('Map of the region')}"></canvas>${way()}<div class="top"><p class="note">${rules.home(g).room ? lang.tr('Secret room') : g.classic ? lang.tr('Stage {n} of {all}', { n: g.classic.stage + 1, all: rules.LAST }) : rules.home(g).lane ? lang.tr('Extra stage') : lang.tr('Mission {n} of 2 · {name} {done}/{all}', { n: g.round[g.here] + 1, name: mission().name, done: Math.min(rules.BEACONS, g.beacons[g.here]), all: rules.BEACONS })}</p><p class="sums">${g.classic ? lang.tr('Score {n}', { n: g.classic.score }) : lang.tr('Secrets {n}/{all}', { n: g.secrets, all: g.secretTotal })}<span>${lang.tr('Cores {n}', { n: g.cores })}</span></p></div><p>${g.classic ? g.lane?.theme.text || '' : rules.home(g).room || rules.home(g).lane ? rules.home(g).text : mission().text}</p>${hunt()}${ui.upgrades.build()}<div class="go"><button data-go="resume">${lang.tr('Resume')}</button>${again()}${call()}<button data-go="start" class="plain">${lang.tr('Start over')}</button><button data-go="hangar" class="plain">${lang.tr('Change ship')}</button><button data-go="abortask" class="plain">${lang.tr('Main screen')}</button><button data-go="zoom" class="plain"><span id="zoomname">${ui.zoomName()}</span></button>${g.auto == null ? '' : `<button data-go="auto" class="plain">${lang.tr({ repair: 'Supplies: always repairs', credit: 'Supplies: always credits' }[g.auto] || 'Supplies: ask me')}</button>`}${ui.extras()}</div></div>`; },
      abort: () => `<div class="shade"><div class="card"><h1>${lang.tr('Abort mission?')}</h1><p>${ui.g.classic ? lang.tr('This run ends here, and its score goes into the ranking if it is one of the best.') : lang.tr('This run ends here and you go back to the main screen.')} ${lang.tr('The cores, ships and records you have earned are kept.')}</p><div class="go"><button data-go="resume">${lang.tr('Keep playing')}</button><button data-go="abort" class="plain">${lang.tr('Abort mission')}</button></div></div></div>`,
      over: () => `${scene(ui.g.route[ui.g.here])}<div class="card"><h1>${lang.tr('Ship lost')}</h1>${way()}${totals()}<div class="go">${ui.trial ? again(true) : ui.g.stage ? `<button data-go="retry">${lang.tr('Retry this region')}</button><button data-go="start" class="plain">${lang.tr('Start over')}</button>` : `<button data-go="start">${lang.tr('New run')}</button>`}${work()}<button data-go="hangar" class="plain">${lang.tr('Change ship')}</button></div></div>`,
      win: () => `<div class="scene"><img src="${draw.frame('paint-galaxy.webp')}" alt=""></div><div class="card"><h1>${lang.tr('Prosperity in Sight')}</h1><p>${lang.tr('The freighter is intact. The lights are still on and nobody answers. The hatch opens by itself.')}</p>${way()}${totals()}${ui.upgrades.build()}<div class="go">${again(true)}<button data-go="start"${ui.trial ? ' class="plain"' : ''}>${lang.tr('New run')}</button>${work()}<button data-go="hangar" class="plain">${lang.tr('Change ship')}</button></div></div>`,
    };
  }

  // The icons on the screens. Whoever writes `<img data-icon="laser">` gets the drawing at the exact size of that place, before it is seen.
  function createIcons({ names, name, picture }) {
    const paint = (img, id = img.dataset.icon) => { if (!id) return; img.dataset.icon = id; const to = picture(id, (img.clientWidth - (parseFloat(getComputedStyle(img).paddingLeft) || 0) * 2 || 64) * (devicePixelRatio || 1)); if (img.src !== to) img.src = to; };
    const all = root => { if (root.matches?.('img[data-icon]')) paint(root); root.querySelectorAll?.('img[data-icon]').forEach(i => paint(i)); };
    new MutationObserver(list => { for (const m of list) for (const n of m.addedNodes) all(n); }).observe(document.body, { childList: true, subtree: true }); let wait = 0; addEventListener('resize', () => { clearTimeout(wait); wait = setTimeout(() => all(document), 200); });
    return { names, paint, html: (id, set) => `<img class="icon" data-icon="${name(id, set)}" alt="">` };
  }

  // The gamepad screen: what the browser sees right now, what each button does and how to change it.
  const LEARN = { 0: () => lang.tr('Power and accept'), 1: () => lang.tr('Back'), 4: () => lang.tr('Zoom out'), 5: () => lang.tr('Zoom in'), 9: () => lang.tr('Pause') };
  const safe$1 = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  // The words for each case. Also used by the tests.
  const mode = () => lang.tr('8BitDo: turn it off and hold <b>Start + X</b> to turn it on, or set its switch to <b>X</b>. Windows must see it as an Xbox controller.'), ALONE = /^(Meta|Alt|Control|Shift|OS)|^(PrintScreen|Tab|Escape|F\d+)$/; // keys of Windows, not of a gamepad
  function diagnose({ state, pads, secure = true, keys = [], hand = false }) {
    keys = keys.filter(k => !ALONE.test(k));
    if (state !== 'ok' && !secure) return { look: 'bad', text: lang.tr('Browsers only allow gamepads on pages that are on this computer or use https. Open <b>index.html</b> from its folder.') };
    if (state === 'blocked') return { look: 'bad', text: lang.tr('This window does not allow gamepads. Open <b>index.html</b> in Chrome, Edge or Firefox, not in a preview.') };
    if (state === 'missing') return { look: 'bad', text: lang.tr('This browser does not support gamepads. Open <b>index.html</b> in Chrome, Edge or Firefox.') };
    if (!pads.length && keys.length) return { look: 'wait', text: lang.tr('The browser receives keys ({keys}) but no gamepad.', { keys: keys.join(', ') }), steps: [lang.tr('If you are pressing the gamepad and not the keyboard, another program is turning it into a keyboard. It is usually Steam: close it from its icon next to the clock.'), lang.tr('In Steam you can also turn it off for good: Settings, Controller, Steam Input.'), lang.tr('Then reload the page and press a button.')] };
    if (!pads.length) return { look: 'wait', text: lang.tr('Nothing yet. Press a button on the gamepad: browsers hide it until then.'), steps: [lang.tr('Check that it is on and connected, by cable or Bluetooth.'), lang.tr('Click on this page and press a button, not just the stick.'), mode(), ...(hand ? [lang.tr('Still nothing? Press <b>{button}</b> below and pick it from the list.', { button: lang.tr('Choose gamepad') })] : []), lang.tr('Close Steam: it can take over the gamepad and turn it into a keyboard.'), lang.tr('If you just plugged it in, reload the page.'), lang.tr('If it stays the same, press Copy report.')] };
    return { look: 'good', text: lang.tr(pads.length > 1 ? 'The browser sees several gamepads. The last one you touch is in charge.' : 'The browser sees the gamepad.') };
  }
  function createPadScreen(ui) {
    const { pad } = ui; let from = 'title', shot = '', keys = [], events = 0, chosen = '';
    // Some programs turn the gamepad into a keyboard: what arrives while this screen is open is shown.
    addEventListener('gamepadconnected', () => events++); addEventListener('keydown', e => { if (document.getElementById('seen') && !e.repeat && e.code) keys = [...keys.filter(k => k !== e.code), e.code].slice(-5); }, true);
    const look = () => ({ ...pad.report(), secure: isSecureContext, keys, hand: ui.hid.can });
    // For whoever has to find out what is wrong: always in English.
    const report = () => { const r = look(); return ['VeilFarers gamepad report', `Browser: ${navigator.userAgent}`, `Page: ${location.protocol} ${r.secure ? 'secure' : 'not secure'}${window.top === window ? '' : ', inside another page'}${document.hasFocus() ? '' : ', without focus'}`, `Gamepads: ${r.state}, ${r.pads.length} seen, ${events} connected`, `By hand: ${ui.hid.can ? chosen || 'not tried' : 'not possible'}, ${ui.hid.pads().length} open`, ...r.pads.map(p => `- ${p.id} | ${p.standard ? 'standard' : 'unknown layout'} | ${p.mine ? 'in use' : 'not in use'} | on: ${p.on.join(' ') || 'none'} | axes: ${p.axes.join(' ')}`), `Keys: ${keys.join(' ') || 'none'}`].join('\n'); };
    const live = () => { const r = look(), d = diagnose(r); return `<div class="seen ${d.look}"><p>${d.text}</p>${d.steps ? `<ol>${d.steps.map(s => `<li>${s}</li>`).join('')}</ol>` : ''}${r.pads.map(p => `<div class="padrow${p.mine ? ' mine' : ''}"><b>${safe$1(p.id).slice(0, 70)}</b>${p.mine ? `<em>${lang.tr('In use')}</em>` : ''}<span>${p.on.length ? lang.tr('Buttons: {list}', { list: p.on.map(n => `<kbd>${n}</kbd>`).join(' ') }) : lang.tr('Buttons: none pressed')}</span><span class="axes">${p.axes.slice(0, 4).map(v => `<i><b style="left:${50 + v * 44}%"></b></i>`).join('')}</span></div>`).join('')}</div>`; };
    return {
      get from() { return from; }, set from(v) { from = v; },
      async copy() { const text = report(), box = document.getElementById('report'); box.hidden = false; box.value = text; box.select(); let done = false; try { await navigator.clipboard.writeText(text); done = true; } catch { done = document.execCommand('copy'); } ui.toast(done ? lang.tr('Report copied') : lang.tr('Select the text and copy it')); },
      html: () => { shot = live(); return `<div class="card wide"><h1>${lang.tr('Gamepad')}</h1><div id="seen">${shot}</div>${ui.title.padControls(true)}${pad.live ? `<p style="margin-top:12px">${pad.learned ? lang.tr('You are using your own setup.') : pad.standard ? lang.tr('The buttons are recognized.') : lang.tr('The browser does not fully recognize this gamepad. If a button is wrong, change it here.')}</p>` : ''}<textarea id="report" readonly hidden rows="6" aria-label="${lang.tr('Report')}"></textarea><div class="go"><button data-go="padback">${lang.tr('Back')}</button><button data-go="padreport" class="plain">${lang.tr('Copy report')}</button>${ui.hid.can && !pad.live ? `<button data-go="padchoose" class="plain">${lang.tr('Choose gamepad')}</button>` : ''}${pad.live ? `<button data-go="learn" class="plain">${lang.tr('Change buttons')}</button>` : ''}${pad.learned ? `<button data-go="forget" class="plain">${lang.tr('Undo my changes')}</button>` : ''}${pad.shakes ? `<button data-go="shake" class="plain">${lang.tr(pad.shake ? 'Vibration: on' : 'Vibration: off')}</button>` : ''}</div></div>`; },
      async choose() { chosen = await ui.hid.ask(); ui.toast(chosen === 'ok' ? lang.tr('Gamepad open. Press a button.') : chosen === 'none' ? lang.tr('No gamepad chosen') : chosen === 'odd' ? lang.tr('That does not look like a gamepad') : lang.tr('It could not be opened: {why}', { why: chosen })); },
      // While it is open, what the browser says is shown as it changes.
      frame() { const now = live(), box = document.getElementById('seen'); if (box && now !== shot) { shot = now; box.innerHTML = now; } },
      lesson: () => `<div class="card wide"><h1>${lang.tr('Change buttons')}</h1><p>${lang.tr('Press the button on the gamepad for:')}</p><p id="asked"></p><div class="go"><button data-go="pads" class="plain">${lang.tr('Cancel')}</button></div></div>`,
      learn(done) { pad.learn(Object.keys(LEARN).map(Number), i => { document.getElementById('asked').textContent = LEARN[i](); }, done); },
    };
  }

  // A boss is here: red bands cross the screen, with a sign in the middle. The only sign over the game, asked for by the author; everything else is told by what is seen and heard.
  // It is light on the glass (styles/alarm.css): it stops nothing and lets the action be seen through it.
  const LAST = 3.2, SIGN = '<svg viewBox="0 0 40 36"><path class="rim" d="M20 3 38 34H2z"/><path d="M18 13h4l-1 11h-2zM18 27h4v4h-4z"/></svg>';
  const strip = (word, n) => `<p>${`<span>${SIGN}${word}</span>`.repeat(n)}</p>`.repeat(2);
  function createAlarm() {
    const box = $('alarm'); let left = 0;
    return {
      ring(kind) {
        left = LAST; box.innerHTML = `<div class="tape top"><i></i>${strip(lang.tr('Warning'), 9)}<i></i></div><div class="sheet"><i></i><div class="plate">${SIGN}<div><b>${lang.tr('Warning')}</b><em>${data.FOES[kind]?.boss || lang.tr('Unknown contact')}</em></div>${SIGN}</div><i></i></div><div class="tape low"><i></i>${strip(lang.tr('Warning'), 9)}<i></i></div>`;
        box.hidden = false; box.className = ''; void box.offsetWidth; box.className = 'on';
      },
      // Its time only runs while the game does.
      frame(dt, playing) { if (!left) return; box.style.visibility = playing ? '' : 'hidden'; box.classList.toggle('held', !playing); if (playing && (left = Math.max(0, left - dt)) === 0) box.hidden = true; },
      clear() { left = 0; box.hidden = true; },
    };
  }

  // What each thing that happens does outside the action: its sound, the totals it adds to and the ships it opens.
  // There are no signs over the game: the author took them all away («no son necesarios y quitan parte de la magia»), and then asked for a single one, the warning of a boss (alarm.js). What is going on is seen and heard. Only the pilot speaks, when a ship is found, and the diaries.
  function createNotices(ui) {
    let logLeft = 0, toastLeft = 0; const alarm = createAlarm();
    const count = (stat, n) => { for (const id of ui.log.add(stat, n)) { ui.won.push(id); ui.unlock.add(id, 1.7); } }, joins = list => { for (const id of list) { ui.won.push(id); ui.unlock.add(id, 1.7); } };
    const last = new Map(), say = list => { const left = list.filter(t => t !== last.get(list)), t = left[Math.floor(Math.random() * left.length)]; last.set(list, t); return t; };
    const speak = (text, secs = 8) => { $('logtext').textContent = text; $('log').className = 'on'; logLeft = secs; };
    const ON = {
      boss: e => alarm.ring(e.kind), over: () => alarm.clear(),
      stage: e => { if (ui.g.classic) return; const s = data.STAGES[e.kind], all = ui.log.totals; count('regions', 1); if (s.lane) { count('drifts', 1); return; } if (s.room) { count('rooms', 1); return; } const life = e.depth + 1 - ui.g.from; if (life > all.reach) count('reach', life - all.reach); if (e.depth + 1 > all.deepest) count('deepest', e.depth + 1 - all.deepest); },
      slain: () => count('devourer', 1), missiondone: e => { if (!ui.log.totals['done_' + e.id]) count('kinds', 1); count('done_' + e.id, 1); count('missions', 1); }, cores: e => count('cores', e.n), win: () => { if (!ui.g.classic) count('wins', 1); },
      gate: e => { count('boss' + e.kind, 1); if (ui.g.dare > 0) count('hard' + e.kind, 1); if (ui.g.dare > 1) count('extreme' + e.kind, 1); count('bosses', 1); }, beaten: e => { if (e.hidden) { count('bosses', 1); count('secrets', 1); } const kind = 'beat_' + (data.TWIN[e.kind] || e.kind); if (kind in ui.log.totals) count(kind, 1); },
      found: e => { if (!e.ship || ui.log.trial) return; ui.log.add('ship_' + e.ship, 1); ui.won.push(e.ship); ui.unlock.add(e.ship, data.UNVEIL.at + data.UNVEIL.leave + .4); }, unveil: e => speak(say(e.ship ? data.FOUND_WORDS : data.WRECK_WORDS), 5),
      item: e => { if (e.secret) count('secrets', 1); if (e.text) speak(e.text); },
    };
    return {
      deeds: g => joins(ui.log.deeds(g)), count, clear() { alarm.clear(); ui.unlock.clear(); $('log').className = ''; }, react(e) { if (e.type !== 'levelup') ui.audio.play(e); ON[e.type]?.(e); },
      // Small answers to what the player does in the menus or with the controls.
      toast(s, secs = 4) { $('toast').textContent = s; $('toast').hidden = false; toastLeft = secs; }, always(dt, playing) { alarm.frame(dt, playing); if (toastLeft > 0 && (toastLeft -= dt) <= 0) $('toast').hidden = true; },
      frame(dt) { if (logLeft > 0 && (logLeft -= dt) <= 0) $('log').className = ''; },
    };
  }

  // The story mode outside the action: who you are and which chapter, its pause, the hour that comes back when the ship is lost, and where it ends for now.
  const about = w => lang.tr(w === 'hero' ? 'Everybody in. Then we go.' : 'Check it again.'), chapter = S => story.headOf(S.chapter).join(' / ');
  // The buttons of the chapters after the first: [name, chapter]. Only those already reached are on the screen, each one as the player arrived at it, with what had been decided until then.
  const LEAVES = story.chapters().slice(1).map(n => ['tale-' + n, n]);
  const hour = S => `${Math.floor(S.min / 60)}:${String(Math.floor(S.min % 60)).padStart(2, '0')}`;
  const ENDED = { home: () => lang.tr('Home'), order: () => lang.tr("The Captain's Order"), box: () => lang.tr('One Box') };
  function createStory(ui) {
    let me = read('story-who') === 'heroine' ? 'heroine' : 'hero'; const names = () => Object.fromEntries(story.TWINS.map(w => [w, read('name-' + w) || story.DEFAULT_NAME[w]]));
    const disk = key => { try { return JSON.parse(read(key) || 'null'); } catch { return null; } }, kept = () => { const q = disk('story'); return q?.tale?.me ? q : null; };
    // The tests of the author leave nothing on the disk.
    const store = g => { if (!g.tale.test) save('story', JSON.stringify(g.saved)); };
    // How each chapter was reached, by its number. Who comes from a version without them has at least the one they are in.
    const reached = () => { const all = disk('chapters') || {}, q = kept(); if (q && q.tale.chapter > 1) all[q.tale.chapter] ||= { ...q, spot: null, check: null }; return all; };
    const how = () => { const B = ui.log.bench; return { perks: B.perks(ui.log.perks), reach: ui.log.totals.reach, bench: { tokens: B.tokens, opened: B.opened, due: B.due } }; };
    // Who is on the ship, each one with the face of how you get on.
    const crew = S => `<ul class="crew${S.aboard.length > 9 ? ' many' : ''}">${S.aboard.map(w => `<li><i style="${draw.bust(w)}"></i><b>${S.names[w] || story.CAST[w].name}</b>${w === S.me ? '' : `<em style="${draw.tie(S.ties[w] || 0)}"></em>`}</li>`).join('')}</ul>`;
    const again = () => ui.trial?.test ? `<button data-go="taletest" class="plain">${lang.tr('Repeat test')}</button><button data-go="dev" class="plain">${lang.tr('Change test')}</button>` : '';
    const back = g => { const t = rules.toll(g); return `<button data-go="rewind" class="plain">${t?.can ? lang.tr('Last checkpoint: {n} {n:credit|credits}', { n: t.cost }) : lang.tr('Start the region again')}</button>`; };
    return {
      get me() { return me; }, get names() { return names(); }, get kept() { return kept(); }, how, choose(who) { me = who; save('story-who', who); },
      // The portraits that a chapter is going to need: in colour those aboard, and those who are not, both ways.
      faces: S => S.chapter > 2 ? [...new Set(['hero', 'heroine', 'contact', 'devourer', ...S.aboard, ...story.SCRIPTS[S.chapter].texts.map(t => story.WHO[t[1]] || t[1])])].filter(w => story.CAST[w]).flatMap(w => S.has(w) ? [w] : story.CAST[w].holo ? [w + '-holo'] : [w, w + '-holo']) : ['hero', 'heroine', 'synthetic', 'contact-holo', 'kryx-holo', ...S.chapter === 1 ? ['synthetic-holo', 'captain-holo'] : ['kryx', 'pilot', 'pilot-holo', 'corsair-holo', 'devourer-holo', ...S.route === 'belt' ? ['kryllian', 'kryllian-holo'] : ['rift-spinner', 'rift-spinner-holo']]],
      // Written every few seconds, on every pause and on the way out: whoever comes back does it to the same point.
      keep(g) { if (!g.saved || g.tale.test) return; const now = rules.snap(g); if (now) g.saved.spot = { ...now, map: ui.view.chart(g.here) }; store(g); },
      // A chapter has just been reached, and nobody has said anything in it yet.
      reach(g) { if (!g.tale.test) save('chapters', JSON.stringify({ ...reached(), [g.tale.chapter]: rules.pack(g) })); },
      // Whoever leaves before the first words of a chapter finds that chapter waiting, and not the end of the one before.
      arrived(g) { g.saved = rules.pack(g); store(g); },
      // Nothing of it is left: where it was, who you were and what they are called (the tokens, the bench and the endings are in the totals, rules/hangar.js).
      wipe() { me = 'hero'; for (const k of ['story', 'chapters', 'story-who', ...story.TWINS.map(w => 'name-' + w)]) save(k, ''); },
      begin: () => rules.story(me, names()[me], how()), from: n => { const q = reached()[n]; return q && rules.goOn(rules.copy(q), how()); }, test: plan => rules.startTest(plan, names()[plan.me], how()), morrow: g => rules.morrow(g, how()), resume: () => { const q = kept(); return q && rules.goOn(q, how()); },
      // The same moment again. Only the ones who are awake remember.
      rewind(g) { const S = g.tale; if (!g.saved) { const q = S.test ? rules.startTest(S.test, S.names[S.me], how()) : S.chapter === 1 ? rules.story(S.me, S.names[S.me], how()) : rules.skipTo(S.chapter, S.ways[S.chapter], S.me, S.names[S.me], how()); q.tale.visits = S.visits; return q; } const next = rules.fallBack(g, how()); store(next); return next; },
      html() {
        const q = kept(), all = reached(), n = names(), tile = w => `<button data-who="${w}" class="tile sibling" aria-pressed="${w === me}"><i class="bust ${w}" style="${draw.poster(w)}"></i><span><b>${n[w]}</b><small>Marrow</small></span></button>`;
        return `<div class="deck">${bar(lang.tr('Story mode'), lang.tr('Who you are, and where it begins'), 'home', ui.log.totals.cores)}<div class="split"><div class="grid pair" role="group" aria-label="${lang.tr('Who you are')}">${story.TWINS.map(tile).join('')}</div><aside class="glass launch"><small>${lang.tr('You are')}</small><h2>${n[me]} Marrow</h2><div class="facts"><p class="told">${lang.tr('“{text}”', { text: about(me) })}</p>${q ? `<p class="need">${lang.tr('Your story: {name}', { name: q.tale.names[q.tale.me] })} · ${chapter(q.tale)}</p>` : ''}</div><div class="go stack">${q ? `<button data-go="tale">${lang.tr('Continue')}</button>` : ''}<button data-go="taleone"${q ? ' class="plain"' : ''}>${lang.tr('Chapter one')}</button></div>${LEAVES.some(([, n]) => all[n]) ? `<div class="leaves" role="group" aria-label="${lang.tr('Chapters')}">${LEAVES.filter(([, n]) => all[n]).map(([id, n]) => `<button data-go="${id}" class="plain"><small>${story.headOf(n)[0]}</small>${story.headOf(n)[1]} · ${all[n].tale.names[all[n].tale.me]}</button>`).join('')}</div>` : ''}<p class="need">${lang.tr('Each chapter opens when you finish the one before, with everything you decided until then.')}</p></aside></div></div>`;
      },
      pause: () => { const g = ui.g, S = g.tale; return `<div class="card wide paused"><div class="top"><h1>${lang.tr('Paused')}</h1><p class="note">${chapter(S)} / ${g.here === 1 ? lang.tr('No signal') : g.lane ? g.lane.theme.name : rules.home(g).name}</p></div><div class="board${g.lane ? ' lane' : ''}"><canvas id="bigmap" aria-label="${lang.tr('Map of the region')}"></canvas><div><div class="top"><p class="note">${g.goal || ' '}</p><p class="sums"><span>${hour(S)}</span></p></div>${crew(S)}<div class="go"><button data-go="talks" class="plain">${lang.tr('Conversations')}</button><button data-go="paths" class="plain">${lang.tr('Decisions')}</button></div></div></div>${ui.upgrades.build()}<div class="go"><button data-go="resume">${lang.tr('Resume')}</button>${back(g)}${again()}<button data-go="abortask" class="plain">${lang.tr('Main screen')}</button><button data-go="zoom" class="plain"><span id="zoomname">${ui.zoomName()}</span></button>${ui.extras()}</div></div>`; },
      abort: () => `<div class="shade"><div class="card"><h1>${lang.tr('Leave the story?')}</h1><p>${ui.trial?.test ? lang.tr('This run ends here and you go back to the main screen.') : lang.tr('It goes on from this very point.')}</p><div class="go"><button data-go="resume">${lang.tr('Keep playing')}</button><button data-go="abort" class="plain">${lang.tr('Leave')}</button></div></div></div>`,
      // What it costs, and what there is: under the hour, in ingots.
      clock: () => { if (ui.g.state === 'dawn') return '<div class="rest"><p class="hour">06:00</p></div>'; const t = rules.toll(ui.g); return `<div class="rest"><p class="hour">${ui.g.tale.chapter === 4 && ui.g.tale.pace ? '06:00' : '14:27'}</p>${t ? `<p class="toll${t.can ? '' : ' short'}">${ui.icon('credit')}<b>${t.purse}</b><i>${t.can ? '−' : '/'}</i><b>${t.cost}</b></p>` : ''}</div>`; },
      told: () => { const g = ui.g; return `<div class="scene"><img src="${draw.frame('paint-expedition.webp')}" alt=""></div><div class="card"><h1>${g.tale.done ? ENDED[g.tale.done]() : lang.tr('To be continued')}</h1>${crew(g.tale)}<ul class="stats"><li><b>${g.tale.done ? hour(g.tale) : '14:27'}</b>${lang.tr('hour')}</li><li><b>${time(g.time)}</b>${lang.tr('flown')}</li><li><b>${g.tale.aboard.length}</b>${lang.tr('aboard')}</li></ul><div class="go">${again() || `<button data-go="stories">${lang.tr('Story mode')}</button>`}<button data-go="paths" class="plain">${lang.tr('Decisions')}</button><button data-go="home" class="plain">${lang.tr('Main screen')}</button></div></div>`; },
    };
  }

  // What lights up on the glass when something is picked up: the icon that has gone up, a bar, or a counter. The light on the ship is in draw/gain-show.js.
  const HUE = { gold: '#ffcf4a', rose: '#ff7fdb', green: '#4dff9a', orange: '#ff9a2e', cyan: '#5fdcff', violet: '#c65cff', red: '#ff5040' };
  // How bright, from 0 to 1: it comes at once and dies slowly.
  const glow = t => t < 0 || t > data.GLEAM.lit ? 0 : t < .07 ? t / .07 : (1 - (t - .07) / (data.GLEAM.lit - .07)) ** 1.6;
  function createGleam(ui) {
    const lit = new Map(); let run = null, had = null;
    const PLACE = { hull: () => [$('ships').hidden ? $('hull').parentNode : $('ships')], shield: () => [$('shield')], place: () => [$('place')], money: () => [$('money')], cores: () => ui.g.tale ? [...$('purse').children] : [$('corenum'), $('coin')], tokens: () => [$('corenum'), $('coin')], guns: () => [...$('kit').querySelectorAll('.guns span')] };
    const find = id => id.startsWith('kit:') ? [...$('kit').querySelectorAll('[data-kit]')].filter(e => e.dataset.kit === id.slice(4)) : PLACE[id](), light = (id, tone, late = 0) => { const o = lit.get(id); lit.set(id, { tone, t: o && o.t > 0 && !late ? Math.min(o.t, .07) : -late }); };
    const dark = id => { for (const e of find(id)) { e.classList.remove('lit'); e.style.removeProperty('--lit'); e.style.removeProperty('--hue'); } };
    return {
      clear() { for (const id of lit.keys()) dark(id); lit.clear(); had = null; },
      react(e) { const o = data.gleamOf(e, ui.g); if (o?.to) light(o.to, o.tone, o.fly ? data.GLEAM.wait + data.GLEAM.fly * .9 : 0); },
      // Where something is, in pixels of the window.
      spot(id) { const r = find(id)[0]?.getBoundingClientRect(); return r?.width ? [r.left + r.width / 2, r.top + r.height / 2] : null; },
      frame(dt) {
        const g = ui.g; if (run !== g) { run = g; had = null; } if (had) { if (g.credits > had[0]) light('money', 'gold'); if (g.cores > had[1]) light('cores', 'cyan'); if (g.tokens > had[2]) light('tokens', 'gold'); } had = [g.credits, g.cores, g.tokens];
        // The bar of icons is written again when something changes, so each one is looked for every time.
        for (const [id, o] of lit) { o.t += dt; if (o.t > data.GLEAM.lit) { dark(id); lit.delete(id); continue; } if (o.t <= 0) continue; for (const e of find(id)) { e.classList.add('lit'); e.style.setProperty('--lit', glow(o.t).toFixed(3)); e.style.setProperty('--hue', HUE[o.tone]); } }
      },
    };
  }

  // The shield in short bars, one for each: how long it is against a whole one, and how full. `all`, how many the ship has; `on`, how many are up. Both may have decimals: a ship with a shield and a half has one bar and a shorter one.
  const barsOf = (all, on) => Array.from({ length: Math.max(1, Math.ceil(all - .05)) }, (_, k) => { const size = Math.max(.05, Math.min(1, all - k)); return { size, full: Math.max(0, Math.min(1, (on - k) / size)) }; });

  // What is on the glass while playing.
  function createHud(ui) {
    const gleam = createGleam(ui); let mapWait = 0, lastKit = ''; const put = (id, text) => { const e = $(id); if (e.textContent !== text || e.firstElementChild) e.textContent = text; };
    // The shield. In the side-scrolling stages (`whole`) one that is not full stops nothing yet, and it is dimmer.
    const cells = { all: 0, on: [] }; function shields(all, on, whole, label) {
      const root = $('shield'), bars = barsOf(all, on), n = bars.length; if (cells.all !== all || root.children.length !== n) { cells.all = all; cells.on = []; root.innerHTML = bars.map(q => `<i style="--size:${Math.max(.3, q.size).toFixed(2)}"><b></b></i>`).join(''); root.classList.toggle('many', n > 8); }
      for (let k = 0; k < n; k++) { const u = bars[k].full, full = u > .995, e = root.children[k].firstChild, was = cells.on[k]; e.style.width = u * 100 + '%'; const look = full ? 'full' : whole ? 'wait' : ''; if (look !== was) { e.className = look + (full && was != null ? ' new' : ''); cells.on[k] = look; } } if (root.ariaLabel !== label) root.ariaLabel = label;
    }
    // One ship for each life left, drawn as the one that flies. The one that is lost goes out before our eyes.
    const fleet = new WeakMap(); function ships(root, n, rest = '') {
      const g = ui.g, src = ui.view.S.poster[g.ship], was = fleet.get(root), key = src + n + '|' + rest; if (was?.key === key && root.firstChild?.className === 'lives') return; const lost = was?.g === g && was.n === n + 1, one = c => `<img src="${src}" alt=""${c}>`;
      root.innerHTML = `<span class="lives" role="img" aria-label="${fleetOf(n)}">${one('').repeat(Math.max(0, n))}${lost ? one(' class="lost"') : ''}</span>${rest ? `<span>${rest}</span>` : ''}`; fleet.set(root, { key, n, g });
    }
    // One line with what is being done now, and what opens the door in the way.
    const shut = g => lang.tr({ pass: 'Find the access pass', console: 'Hold at the console to open its door', guard: 'Take down the guard of the door', door: 'The pass opens the amber door' }[rules.target(g)?.kind] || '');
    const fleetOf = n => n === 1 ? lang.tr('Last ship') : lang.tr('{n} ships', { n });
    function goal(g, b) {
      if (g.lane && !g.lane.done) return b ? '' : lang.tr('Survive to the end of the current'); if (g.classic) return lang.tr('Go on to the next stage');
      if (g.portals.length && !b) return lang.tr(rules.home(g).room ? 'Secret room' : 'Choose a portal'); const m = data.MISSIONS[g.missions[g.here]]; if (!m) return ''; const n = g.beacons[g.here], near = g.items.find(o => o.near && !o.lit && o.region === g.here), pct = near && Math.min(99, Math.floor(near.charge * 100)), score = `${m.goal} ${Math.min(n, rules.BEACONS)}/${rules.BEACONS}`;
      if (b) return ''; if (n >= rules.BEACONS) return lang.tr('Go to the end of the region');
      const way = shut(g), now = g.load ? lang.tr('The charge blows in {n} s', { n: Math.ceil(g.load.life - g.load.t) }) : near ? lang.tr({ relay: 'Transmitting {n}%', mast: 'Repeater {n}%', probe: 'Probe {n}%', console: 'Unlocking {n}%' }[near.kind], { n: pct }) : g.cargo ? lang.tr('Aboard {n}. {score}', { n: g.cargo, score }) : way ? `${way}. ${score}` : score; return lang.tr('Mission {n} of 2. {now}', { n: g.round[g.here] + 1, now });
    }
    // The story says what has to be done, which way it is and how far, and counts whatever takes a while.
    let turn = null; const WEST = ['arena', 'gate'];
    function quest(g, b, dt) {
      const text = b || g.beast || g.state !== 'play' ? '' : !g.lane && shut(g) || g.goal, root = $('quest'); root.hidden = !text; if (text) {
        put('questtext', text); const o = !g.lane && !g.aim?.other && rules.target(g), r = o && rules.route(g, o), on = !!r && r.far > 40 && !(WEST.includes(o.kind) && r.far < 300); root.classList.toggle('two', !on); if (on) { const a = Math.atan2(r.y - g.player.y, r.x - g.player.x); turn = turn == null ? a : turn + Math.atan2(Math.sin(a - turn), Math.cos(a - turn)) * Math.min(1, dt * 6); $('questway').style.rotate = turn + 'rad'; put('questfar', `${Math.max(5, Math.round(r.far / 10) * 5)} m`); } }
      const c = b ? null : g.count, box = $('count'); box.hidden = !c; if (c) { const n = Math.ceil(c.left); put('countname', c.label); put('countleft', n < 60 ? String(n) : time(n)); box.classList.toggle('on', !!c.runs); box.classList.toggle('near', !!c.runs && n <= 5); }
    }
    // The glass shakes with the rest of the screen when the heart of the beast is hit.
    const tremble = k => { const most = 5 + 5 * k, n = 7; $('hud').animate?.(Array.from({ length: n + 1 }, (_, i) => ({ translate: i < n ? `${((Math.random() * 2 - 1) * most * (1 - i / n)).toFixed(1)}px ${((Math.random() * 2 - 1) * most * (1 - i / n)).toFixed(1)}px` : '0 0' })), { duration: 280 }); };
    return {
      reset() { lastKit = ''; gleam.clear(); $('coin').innerHTML = ui.g.tale ? ui.icon('token') : `<i class="gem" title="${lang.tr('Cores')}"></i>`; $('purse').hidden = !ui.g.tale; $('purse').title = lang.tr('Cores'); }, react(e) { gleam.react(e); if (e.type === 'throb') tremble(e.k); }, spot: gleam.spot,
      frame(dt) {
        const g = ui.g, p = g.player, C = g.classic, s = rules.stats(g), I = g.den, b = I ? I.by : rules.boss(g);
        $('xp').firstChild.style.width = (C ? 0 : g.xp / rules.needFor(g.level) * 100) + '%'; put('level', C ? lang.tr('Stage {n}', { n: C.stage + 1 }) : lang.tr('Lv {n}', { n: g.level })); $('hull').parentNode.hidden = !!C; $('ships').hidden = !C; if (C) ships($('ships'), g.lane?.lives ?? C.ships); else { $('hull').style.width = p.hull / s.hull * 100 + '%'; put('hulltext', `${Math.ceil(p.hull)}/${s.hull}`); } $('fear').style.width = g.fear + '%'; $('hud').classList.toggle('classic', !!C); put('money', C ? lang.tr('Best {n}', { n: Math.max(ui.ranking.best(), C.score) }) : lang.tr('{n} {n:credit|credits}', { n: g.credits })); put('corenum', String(g.tale ? g.tokens : g.cores)); if (g.tale) put('gems', String(g.cores)); put('clock', g.tale ? hour(g.tale) : time(g.time)); put('threat', String(g.threat)); $('hud').classList.toggle('drift', !!g.lane); $('hud').classList.toggle('fight', !!b); if (C) put('place', `${lang.num(C.score)} · ×${C.chain}`); else if (!rules.engaged(g.lane)) put('place', g.lane ? lang.tr('Slipstream: {name}', { name: g.lane.theme.name }) : g.tale && g.here === 1 ? lang.tr('No signal') : rules.home(g).name);
        const Q = rules.engaged(g.lane) ? g.lane : null, W = Q && rules.worth(g), back = Q && Q.guard < W.hits ? Math.max(0, Math.min(.99, 1 - Q.back / W.mend)) : 0, points = n => Math.round(n * rules.cell(g));
        if (Q) shields(Math.max(W.hits, Q.guard), Q.guard + back, true, lang.tr('Takes {n} {n:hit|hits}', { n: Q.guard })); else shields(s.charges, p.charges, false, `${points(p.charges)}/${points(s.charges)}`);
        if (Q && !C) ships($('place'), Q.lives, g.tale?.flags.meter && g.tale.fuel != null ? lang.tr('{n} {n:shower|showers}', { n: g.tale.fuel }) : Q.theme.name);
        const limit = rules.home(g).room ? rules.home(g).late || 80 : data.LATE, hunt = g.woken && !g.beast && !g.slain && g.time < g.doom, ev = hunt ? null : g.event, late = !hunt && !b && !g.beast && (rules.home(g).room || g.bossOf[g.here] < 2) && g.stay > limit - 30 && g.time > 5; $('event').hidden = !ev && !late; if (ev || late) { put('eventname', ev ? data.EVENTS[ev.id].name : g.stay < limit ? lang.tr('The Reaper arrives in {n} s', { n: Math.ceil(limit - g.stay) }) : lang.tr('The Reaper is after you')); $('event').className = ev && data.EVENTS[ev.id].good ? 'good' : ''; $('eventtime').style.width = (ev ? 1 - ev.t / ev.life : g.stay < limit ? (limit - g.stay) / 30 : 1) * 100 + '%'; }
        const left = rules.dread(g); $('doom').hidden = left == null; if (left != null) { put('doomleft', String(Math.ceil(left))); $('doom').className = left <= data.DREAD.theme ? 'now' : left <= data.DREAD.clock ? 'near' : ''; $('doomleft').style.transform = left <= data.DREAD.clock ? `scale(${1 + .28 * Math.max(0, left % 1 - .6) / .4})` : ''; }
        const tale = !!g.tale; $('goal').hidden = tale; if (tale) quest(g, b, dt); else { $('quest').hidden = $('count').hidden = true; put('goal', goal(g, b)); } $('goal').className = g.load && g.load.life - g.load.t < 8 ? 'hot' : ''; const q = g.beast; $('beastbar').hidden = !q; if (q) { $('beasthp').style.width = Math.max(0, q.hp / q.maxHp * 100) + '%'; $('beastbar').className = q.open > 0 ? 'open' : ''; $('beastcrack').style.width = (q.open > 0 ? q.open / data.DEVOURER.open : q.crack) * 100 + '%'; put('beaststate', lang.tr(q.open > 0 ? 'Open' : 'Hide')); } $('bossbar').hidden = !b; if (b) { put('bossname', I && I.s !== 'gulp' ? lang.tr('Inside {boss}', { boss: data.FOES[b.kind].boss }) : data.FOES[b.kind].boss); $('bosshp').style.width = Math.max(0, I && I.s !== 'gulp' ? I.life : b.hp / b.maxHp) * 100 + '%'; }
        const L = rules.engaged(g.lane) ? g.lane : null; put('novaname', L ? data.CHARGED[g.ship].name : data.SHIPS[g.ship].power.name); $('nova').className = (L ? L.charge === 1 : g.hope >= 100) ? 'ready' : ''; $('nova').firstChild.style.width = (L ? L.charge * 100 : g.special ? (1 - g.special.t / g.special.life) * 100 : g.hope) * .9 + '%';
        if (L) { put('powername', data.SHIPS[g.ship].power.name); $('power').className = g.hope >= 100 ? 'ready' : ''; $('power').firstChild.style.width = (g.special ? (1 - g.special.t / g.special.life) * 100 : g.hope) * .9 + '%'; }
        const kit = L ? 'lane' + L.gun + JSON.stringify(L.arms) : JSON.stringify([g.weapons, g.modules, g.evolved, g.fused, g.amps]); if (kit !== lastKit) { lastKit = kit; if (L) { $('kit').className = 'ladder'; const px = 78 * (devicePixelRatio || 1), all = ui.view.S.badges; $('kit').innerHTML = `<div>${[...Object.keys(data.GUNS), ...Object.keys(data.MISSILES), 'speed', 'option', 'barrier', 'coil'].filter(id => L.arms[id]).map(id => { const src = all.picture(id, px); return `<span class="badge" data-kit="${id}"><img src="${src}" alt=""><i style="-webkit-mask-image:url(${src});mask-image:url(${src})"></i><b>${L.arms[id]}</b><em>${data.LANE_ARMS[id].tag}</em></span>`; }).join('')}</div>`; } else { const some = (list, from) => Object.fromEntries(list.map(id => [id, from[id]])), born = { ...some(Object.keys(g.evolved).filter(id => !g.spent['evo_' + id]), g.weapons), ...some(Object.keys(g.fused).filter(id => !g.spent[id]), g.fused) }, rows = [g.amps, born, some(rules.armed(g), g.weapons), some(rules.fitted(g), g.modules)]; $('kit').className = rows.slice(1).some(o => Object.keys(o).length > 6) ? 'many' : ''; $('kit').innerHTML = rows.filter(o => Object.keys(o).length).map(group => `<div class="${group === g.amps ? 'amps' : group === rows[3] ? '' : 'guns'}">${Object.entries(group).map(([id, n]) => `<span data-kit="${id}" data-tier="${data.gradeOf(g.evolved[id] ? 'evo_' + id : id)}" class="${g.evolved[id] || g.fused[id] ? 'evolved' : ''}">${ui.icon(id, g.evolved[id] ? 'evo-' : '')}<b>${g.evolved[id] ? rules.levelOf(g, 'evo_' + id) : n}</b></span>`).join('')}</div>`).join(''); } }
        gleam.frame(dt); if ((mapWait -= dt) <= 0) { mapWait = .2; ui.view.map($('minimap'), g, g.here); } const t = ui.input.stick, k = $('stick'); k.hidden = !t; if (t) { k.style.left = t.x + 'px'; k.style.top = t.y + 'px'; k.style.setProperty('--r', t.reach + 'px'); k.firstChild.style.transform = `translate(${t.dx}px,${t.dy}px)`; }
      },
    };
  }

  // The two charge bars: tubes of plasma. The drawing is the author's (art/plasma/tubos.js), as it came: a clear canvas over the metal of the button.
  // Blue, the power of the ship, and gold once it is full; violet, the shot that is being held. It reads the width that hud.js gives to the `b` of each button, and its class `ready`.
  const sin=Math.sin, clamp$2=x=>Math.min(1,Math.max(0,x));
  function paint(c,w,h,value,t,ready=value>=1,reduced=false,seed=0,mode="nova"){
   const wave=mode==="wave";
   const p=clamp$2(value),on=ready&&p>=1, a=on?(wave?'#ce42ff':'#ff9b11'):(wave?'#8c55ff':'#00c7ff'), b=on?(wave?'#ffe1ff':'#fff39a'):(wave?'#ddacff':'#93fbff');
   t=reduced ? .42 : t+seed;
   c.save();c.clearRect(0,0,w,h);c.lineJoin='round';c.lineCap='round';
   const x=18,y=11,L=w-39,H=h-23,e=x+L*p;
   function path(x0,y0,l,j,r=5){c.beginPath();c.roundRect(x0,y0,l,j,r);}
   function grad(u,v,st){const g=c.createLinearGradient(0,u,0,v);st.forEach(([f,k])=>g.addColorStop(f,k));return g}
   function line(points,color,size,blur=0){c.beginPath();points.forEach(([u,v],i)=>i?c.lineTo(u,v):c.moveTo(u,v));c.lineWidth=size;c.strokeStyle=color;c.shadowColor=color;c.shadowBlur=blur;c.stroke();c.shadowBlur=0;}
   function glow(u,v,r,col,amt=1){let g=c.createRadialGradient(u,v,0,u,v,r);g.addColorStop(0,col);g.addColorStop(1,col+'00');c.save();c.globalAlpha*=amt;c.fillStyle=g;c.fillRect(u-r,v-r,r*2,r*2);c.restore();}
   path(x-3,y-3,L+6,H+6,7);c.fillStyle=grad(y-3,y+H+3,[[0,'#00060b'],[.52,'#0e1e28'],[.92,'#0a1119'],[1,'#8396a0']]);c.fill();
   path(x,y,L,H);c.fillStyle=grad(y,y+H,[[0,'#010811'],[.28,'#102632'],[.65,'#03111b'],[1,'#142d39']]);c.fill();c.save();c.clip();
   if(p>0){
   c.save();c.beginPath();c.moveTo(x-1,y);c.lineTo(e,y);c.bezierCurveTo(e-3,y+H*.28,e+4,y+H*.7,e,y+H);c.lineTo(x-1,y+H);c.closePath();c.clip();
   c.fillStyle=grad(y,y+H,on?[[0,(wave?'#470d95':'#87300d')],[.1,(wave?'#c044ff':'#ffb20e')],[.23,(wave?'#edaaff':'#ffdf67')],[.52,(wave?'#751dd0':'#cc5b00')],[.78,(wave?'#bd43fc':'#ff9907')],[.94,(wave?'#fab9ff':'#ffe270')],[1,(wave?'#570eab':'#ae4210')]]:[[0,(wave?'#2a0a61':'#023c6c')],[.1,(wave?'#5226be':'#008bc7')],[.24,(wave?'#985dff':'#1ccff3')],[.54,(wave?'#371186':'#014f93')],[.78,(wave?'#7133da':'#0589db')],[.96,(wave?'#b481ff':'#2fd9ff')],[1,(wave?'#3e1175':'#00406a')]]);c.fillRect(x,y,L,H);
   c.globalCompositeOperation='lighter';
   for(let j=0;j<6;j++){
   const pts=[];for(let i=0;i<60;i++){let f=i/59;pts.push([x+L*f,y+H*(.51+.24*sin(f*8-t*3+j*.8)+.09*sin(f*19+t*4+j))]);}
   c.globalAlpha=.12;line(pts,b,1.3);
   }
   c.globalAlpha=.35;for(let i=0;i<28;i++)glow(x+L*((i*.618+t*(.12+i%4*.04))%1),y+H*(.5+.43*sin(i*31+t*3)),1.2+i%4,b);
   c.globalAlpha=.65;glow(e-1,y+H*.5,H,a);c.restore();
   if(!on&&p<1){line([[e-1,y+2],[e,y+H*.45],[e+1,y+H*.7],[e,y+H-2]],(wave?'#f8eaff':'#dbffff'),1.4,5);}
   }
   c.fillStyle=grad(y,y+H,[[0,'#0008'],[.1,'#e7fcff66'],[.26,'#d7f6ff18'],[.32,'#0000'],[.8,'#02080e30'],[.96,'#b7fbff44'],[1,'#0014']]);c.fillRect(x,y,L,H);
   for(let i=1;i<10;i++){let u=x+i*L/10;line([[u,y+1],[u,y+(i===5?5:3)]],'#ffffff80',1);}
   c.restore();
   for(let side of [-1,1]){let u=side===-1?x-1:x+L-3;path(u,y-1,4,H+2,1.5);c.fillStyle=grad(y,y+H,[[0,'#374c56'],[.2,'#9bafbd'],[.5,'#18262d'],[.87,'#4c6671'],[1,'#000']]);c.fill();line([[u+2,y+4],[u+2,y+H-4]],on||side<0&&p>0?b:'#254049',1.25,4);}
   if(on){
   c.globalCompositeOperation='lighter';const pulse=.76+.17*sin(t*5);
   for(let i=0;i<2;i++){
   let tip=((t*.84+i*.47)%1)*1.48-.12;
   let s=i?1:-1;const Y=f=>y+H*(.5+s*(.41+.09*sin(f*15-t*6+i)+.035*sin(f*45+t*9)));
   let pts=[];for(let j=0;j<65;j++){let f=j/64;pts.push([x+f*L,Y(f)+sin(j*176.1+Math.floor(t*22)*3.1+i)*1.05]);}
   c.globalAlpha=pulse*.54;line(pts,(wave?'#c576ff':'#ffb622'),2.3,6);c.globalAlpha=.5;line(pts,(wave?'#ffedff':'#fffcd1'),.85);
   let bolts=[];for(let j=0;j<30;j++){let f=tip-(29-j)*.015;if(f<0||f>1)continue;let u=x+L*f,v=Y(f)+Math.sin(Math.floor(t*24)*18+i+j*716)*3.1;bolts.push([u,v]);if(j%7===2){c.globalAlpha=.75;line([[u,v],[u-5,v+s*4],[u-4,v+s*5],[u-13,v+s*9]],(wave?'#ffdfff':'#ffeeb5'),.8);}}
   c.globalAlpha=.92;line(bolts,(wave?'#dc8bff':'#ffcc42'),2.35,6);line(bolts,'#ffffff',1.1);if(tip>0&&tip<1){glow(x+tip*L,Y(tip),14,(wave?'#d858ff':'#ffc429'));glow(x+tip*L,Y(tip),5,'#ffffff');}
   }
   }
   c.restore();
  }
  const mounted=new WeakMap();
  function mount(el,seed=0,mode=()=>el.id==="nova"&&el.closest(".drift")?"wave":"nova"){
   if(mounted.has(el))return mounted.get(el);
   const bar=el.querySelector('b'),cv=document.createElement('canvas'),ctx=cv.getContext('2d');cv.setAttribute('aria-hidden','true');cv.className='vf-tube';el.append(cv);el.dataset.plasma='';let raf=0,w,h,ratio,prev='',last=0;
   const motion=matchMedia('(prefers-reduced-motion: reduce)');
   const size=()=>{w=el.offsetWidth;h=el.offsetHeight;ratio=Math.min(2,window.devicePixelRatio||1);cv.width=w*ratio;cv.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);prev='';};
   const ro=new ResizeObserver(size);ro.observe(el);size();
   function tick(ms){
   if(!el.isConnected){stop();return}raf=requestAnimationFrame(tick);
   if(!w||!h||document.hidden||ms-last<1000/40)return;
   let v=clamp$2((parseFloat(bar.style.width)||0)/90),ready=el.classList.contains('ready')&&v>=1,still=motion.matches||!v;
   const tone=typeof mode==='function'?mode():mode; if(el.dataset.tone!==tone)el.dataset.tone=tone;let key=tone+'-'+v+'-'+ready+'-'+still;if(key===prev&&still)return;prev=key;last=ms;
   if(el.hasAttribute('data-full')!==ready)el.toggleAttribute('data-full',ready);paint(ctx,w,h,v,ms/1000,ready,motion.matches,seed,tone);
   }
   function stop(){cancelAnimationFrame(raf);ro.disconnect();cv.remove();delete el.dataset.plasma;delete el.dataset.full;delete el.dataset.tone;mounted.delete(el);}
   mounted.set(el,stop);raf=requestAnimationFrame(tick);return stop
  }
  const createPlasma = () => ['nova', 'power'].map((id, i) => mount(document.getElementById(id), i * .38));

  // The draw of the upgrades: the frames spin through colours and things, stop one by one, and then open.
  // Nobody knows the colour of a frame until it stops.
  const COLOURS$1 = { blue: ['#2b7be0', '#6fc6ff', '#e4f6ff'], purple: ['#7a2ad8', '#c77dff', '#f6e8ff'], gold: ['#d07a10', '#ffcf4a', '#fffbe0'], diamond: ['#37b8d8', '#b8fbff', '#ffffff'] }, RAINBOW = ['#ff6f8f', '#ffcf4a', '#7dffb0', '#6fd8ff', '#c77dff'];
  const TIME = { level: [.65, .95, 1.3], chest: [1.35, 1.95, 2.65], relic: [1.6, 2.4, 3.3], jewel: [1.6, 2.4, 3.3], reroll: [.45, .65, .9], chain: [.95, .95, .95] };
  function createRoulette(canvas, icons, sound) {
    const k = canvas.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let run = null, bits = [], time = 0, W = 0, H = 0, ratio = 1;
    const pick = l => l[Math.random() * l.length | 0], spark = (x, y, c, v = 300, n = 1) => { for (let i = 0; i < n && bits.length < 420; i++) { const a = Math.random() * 6.283, s = v * (.25 + Math.random()); bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - v * .15, t: 0, life: .5 + Math.random() * .8, c: pick(c), w: 1.5 + Math.random() * 2.5 }); } };
    const places = () => { for (const c of run.cards) { const b = c.el.querySelector('.frame').getBoundingClientRect(); Object.assign(c, { x: b.x, y: b.y, w: b.width, h: b.height }); } };
    function dress(c, tier, id) { if (c.look !== tier) { c.el.classList.remove(...data.TIERS.map(t => t.id)); c.el.classList.add(tier); c.look = tier; } if (id) icons.paint(c.icon, id); }
    function stop(c) {
      c.done = true; dress(c, c.tier); icons.paint(c.icon, c.real); c.el.classList.remove('turning'); c.el.classList.add('landed'); const n = data.TIERS.findIndex(t => t.id === c.tier); c.flash = 1; sound({ type: 'land', tier: n }); const list = c.tier === 'diamond' ? [...RAINBOW, '#ffffff'] : COLOURS$1[c.tier]; if (!calm) for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1], [.5, .5]]) spark(c.x + c.w * u, c.y + c.h * v, list, 220 + n * 110, 5 + n * 9);
    }
    function open() { run.open = true; sound({ type: 'spun' }); run.root.classList.remove('spinning'); run.root.classList.add('opened'); const best = Math.max(...run.cards.map(c => data.TIERS.findIndex(t => t.id === c.tier))); sound({ type: 'levelup', tier: best }); run.best = best; run.after = 0; if (!calm) for (const c of run.cards) spark(c.x + c.w / 2, c.y + c.h * .5, COLOURS$1[c.tier], 420, 14); run.done(); }
    return {
      get busy() { return !!run && !run.open; },
      // `root` holds the cards already drawn with their final look; they are hidden until they stop.
      start(root, kind, offers, done, rich = false) {
        const cards = [...root.querySelectorAll('.offer')].map((el, i) => { const icon = el.querySelector('.big img'); return { el, icon, real: icon.dataset.icon, tier: data.TIERS[offers[i].tier].id, look: data.TIERS[offers[i].tier].id, next: 0, flash: 0 }; }); const [first, , end] = TIME[rich ? 'relic' : kind] || TIME.level, n = cards.length, stops = cards.map((_, i) => first + (end * (rich ? 1.35 : 1) - first) * (n > 1 ? i / (n - 1) : 0)); if (offers.at(-1)?.tier > 1) stops[n - 1] += .55; // the last one takes longer when it is a good one
        run = { root, kind, rich, cards, stops: calm ? cards.map(() => .05) : stops, t: 0, done, open: false, after: 0, ids: icons.names, rare: rich || kind === 'relic' || kind === 'jewel', ring: 0 }; bits = []; root.classList.add('spinning'); for (const c of cards) { c.el.classList.add('turning'); dress(c, 'blue'); } canvas.hidden = false; if (rich) { sound({ type: 'rich' }); if (!calm) for (let i = 0; i < 9; i++) spark(innerWidth * i / 8, innerHeight * .5, RAINBOW, 700, 22); }
      },
      // Any key ends the draw at once.
      skip() { if (run && !run.open && run.t > .25) run.t = 99; }, stop() { if (run && !run.open) sound({ type: 'spun' }); run = null; bits = []; canvas.hidden = true; },
      frame(dt) {
        if (!run) return; time += dt; run.t += dt; if (canvas.width !== Math.round(innerWidth * (ratio = Math.min(2, devicePixelRatio || 1))) || canvas.height !== Math.round(innerHeight * ratio)) { canvas.width = Math.round(innerWidth * ratio); canvas.height = Math.round(innerHeight * ratio); } W = innerWidth; H = innerHeight; places();
        // The sound of the draw, again and again while there is something left to stop.
        if (!run.open && !calm && run.t >= run.ring && run.stops.at(-1) - run.t > .35) { sound({ type: 'spin', rare: run.rare }); run.ring = run.t + (run.rare ? 1.8 : 1.6); }
        run.cards.forEach((c, i) => { if (c.done) return; const end = run.stops[i], left = end - run.t; if (left <= 0) { stop(c); return; } if (run.t >= c.next) { const u = run.t / end; c.next = run.t + .055 + u ** 4 * .2; c.step = (c.step ?? i) + 1; dress(c, data.TIERS[[0, 1, 0, 2, 1, 3][c.step % 6]].id, pick(run.ids)); if (!i || run.cards[i - 1].done) sound({ type: 'tick', u }); } });
        if (!run.open && run.t > run.stops.at(-1) + .3) open(); if (run.open) run.after += dt; draw(dt);
      },
    };
    // Around a diamond offer: comets that run round the frame and stars that open and close.
    function halo(c) {
      const m = 13, w = c.w + m * 2, h = c.h + m * 2, L = 2 * (w + h), at = d => { d = (d % L + L) % L; return d < w ? [d, 0] : (d -= w) < h ? [w, d] : (d -= h) < w ? [w - d, h] : [0, h - (d - w)]; };
      for (let i = 0; i < 5; i++) for (let j = 0; j < 26; j++) { const [x, y] = at(i / 5 * L + time * 330 - j * 5), z = 1 - j / 26; k.globalAlpha = z * .9; k.fillStyle = j < 3 ? '#ffffff' : RAINBOW[i]; k.beginPath(); k.arc(c.x - m + x, c.y - m + y, 1 + z * 4.5, 0, 6.3); k.fill(); }
      for (let i = 0; i < 9; i++) { const v = Math.sin(((time * .7 + i / 9) % 1) * 3.14) ** 6, [x, y] = at(i * 977 + Math.floor(time * .7 + i / 9) * 431), r = 24 * v, X = c.x - m + x, Y = c.y - m + y; if (v < .05) continue; k.globalAlpha = v; k.fillStyle = '#ffffff'; k.beginPath(); for (let q = 0; q < 8; q++) { const a = q * .7854, z = q % 2 ? r * .13 : r; k.lineTo(X + Math.cos(a) * z, Y + Math.sin(a) * z); } k.fill(); } k.globalAlpha = 1;
    }
    function draw(dt) {
      k.setTransform(ratio, 0, 0, ratio, 0, 0); k.clearRect(0, 0, W, H); if (calm) return; k.globalCompositeOperation = 'lighter'; const big = run.rich || run.kind !== 'level' && run.kind !== 'reroll' && run.kind !== 'chain', fade = run.open ? Math.max(.28, 1 - run.after * .7) : Math.min(1, run.t * 4), first = run.cards[0], last = run.cards.at(-1), cx = (first.x + last.x + last.w) / 2, cy = (first.y + last.y + last.h) / 2, top = run.rich ? 'diamond' : run.open ? data.TIERS[run.best].id : null;
      // Turning rays behind the frames.
      const rays = big || run.best > 1 ? 18 : 12, R = Math.hypot(W, H) * .62; for (let i = 0; i < rays; i++) { const a = i / rays * 6.283 + time * (run.open ? .25 : .9), w = 6.283 / rays * .28, c = top === 'diamond' ? RAINBOW[i % 5] : top ? COLOURS$1[top][1] : RAINBOW[(i + Math.floor(time * 5)) % 5], g = k.createRadialGradient(cx, cy, 30, cx, cy, R); g.addColorStop(0, c + '55'); g.addColorStop(1, c + '00'); k.globalAlpha = fade * (big ? .8 : .5); k.fillStyle = g; k.beginPath(); k.moveTo(cx, cy); k.arc(cx, cy, R, a - w, a + w); k.fill(); }
      // Bulbs that run round each frame, and its glow.
      for (const c of run.cards) {
        const col = COLOURS$1[c.look], m = 7, L = 2 * (c.w + c.h + m * 4), n = Math.round(L / 26); c.flash = Math.max(0, c.flash - dt * 1.8); const g = k.createRadialGradient(c.x + c.w / 2, c.y + c.h / 2, c.h * .2, c.x + c.w / 2, c.y + c.h / 2, c.w * .8); g.addColorStop(0, col[1] + '88'); g.addColorStop(1, col[0] + '00'); k.globalAlpha = Math.min(1, .3 + c.flash * .7) * (run.open ? .75 : 1); k.fillStyle = g; k.fillRect(c.x - c.w * .4, c.y - c.h, c.w * 1.8, c.h * 3);
        for (let i = 0; i < n; i++) { let d = i / n * L, x, y; const w = c.w + m * 2, h = c.h + m * 2; if (d < w) { x = d; y = 0; } else if ((d -= w) < h) { x = w; y = d; } else if ((d -= h) < w) { x = w - d; y = h; } else { x = 0; y = h - (d - w); } const on = c.done ? .55 + Math.sin(time * 6 + i) * .45 : ((i - Math.floor(time * 22)) % 4 + 4) % 4 === 0 ? 1 : .16; k.globalAlpha = on * fade; k.fillStyle = c.look === 'diamond' ? RAINBOW[i % 5] : col[1]; k.beginPath(); k.arc(c.x - m + x, c.y - m + y, 5.5, 0, 6.3); k.fill(); k.fillStyle = '#ffffff'; k.beginPath(); k.arc(c.x - m + x, c.y - m + y, 2.2, 0, 6.3); k.fill(); }
        if (c.done && c.look === 'diamond') halo(c);
        if (c.flash > 0) { k.globalAlpha = c.flash * .7; k.strokeStyle = col[2]; k.lineWidth = 5 * c.flash; const q = (1 - c.flash) * 46; k.strokeRect(c.x - q, c.y - q, c.w + q * 2, c.h + q * 2); }
        // A shine that crosses the open cards.
        if (run.open && run.after < 1) { const x = c.x - c.w * .4 + run.after * c.w * 1.9; k.save(); k.beginPath(); k.rect(c.x, c.y, c.w, c.h); k.clip(); const s = k.createLinearGradient(x - 46, 0, x + 46, 0); s.addColorStop(0, '#ffffff00'); s.addColorStop(.5, '#ffffffcc'); s.addColorStop(1, '#ffffff00'); k.globalAlpha = .8; k.fillStyle = s; k.transform(1, 0, -0.35, 1, c.y * .35, 0); k.fillRect(x - 46, c.y - 10, 92, c.h + 20); k.restore(); } if (run.open && c.look !== 'blue' && Math.random() < dt * (c.look === 'purple' ? 6 : 16)) spark(c.x + Math.random() * c.w, c.y + Math.random() * c.h, c.look === 'diamond' ? RAINBOW : col, 60);
      }
      for (const b of bits) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += 260 * dt; b.vx *= .985; const u = 1 - b.t / b.life; if (u <= 0) { b.gone = true; continue; } k.globalAlpha = u; k.strokeStyle = b.c; k.lineWidth = b.w * u + .4; k.beginPath(); k.moveTo(b.x, b.y); k.lineTo(b.x - b.vx * .035, b.y - b.vy * .035); k.stroke(); } bits = bits.filter(b => !b.gone); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over';
    }
  }

  // What marks the chosen thing with the gamepad or the keyboard: four corners of metal and light that slide from one to the next.
  function createAim(root, show) {
    const el = document.createElement('div'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; el.id = 'aim'; el.hidden = true; el.setAttribute('aria-hidden', 'true'); el.innerHTML = '<i></i>'; document.body.append(el); let at = null, of = null;
    return { frame(dt) {
      const b = document.activeElement, on = b && b !== root && root.contains(b) && b.matches('button:not(:disabled),[data-roll]') && show() && (document.body.classList.contains('pad') || b.matches(':focus-visible')); if (!on) { el.hidden = true; at = of = null; return; }
      // A list may cut it: only what is in sight counts.
      const r = b.getBoundingClientRect(), list = b.closest('[data-scroll]')?.getBoundingClientRect(); if (!r.width || list && (r.bottom < list.top + 8 || r.top > list.bottom - 8)) { el.hidden = true; at = null; return; }
      const to = [r.left, r.top, r.width, r.height], k = calm || !at ? 1 : 1 - Math.exp(-dt * 26); at = at ? at.map((v, i) => Math.abs(to[i] - v) < .4 ? to[i] : v + (to[i] - v) * k) : to; el.hidden = false; const [x, y, w, h] = at; el.style.cssText = `transform:translate(${x}px,${y}px);width:${w}px;height:${h}px`;
      if (of !== b) { of = b; el.className = b.classList.contains('offer') ? 'card ' + [...b.classList].filter(c => ['blue', 'purple', 'gold', 'diamond'].includes(c)).join(' ') : b.matches('.tile,[data-roll]') ? 'tile' : ''; if (!calm) { const i = el.firstChild; i.style.animation = 'none'; void i.offsetWidth; i.style.animation = ''; } }
    } };
  }

  // The game as a window on its own art: `index.html#art`, for docs/direccion-arte. It shows one place without menus, and changes its
  // style (data/style.js) when the page that holds it says so. Nothing is saved.
  const NUMBERS = { dye: 1, wall: 2, sky: 2, paint: 2 }, COLOURS = ['body', 'light'], EMPTY = { cannon: 1 };
  const SPOTS = []; for (let y = -270; y <= 270; y += 18) for (let x = -500; x <= 500; x += 20) SPOTS.push([x, y]); SPOTS.sort((a, b) => Math.hypot(a[0], a[1] * 1.4) - Math.hypot(b[0], b[1] * 1.4)); // from the ship outwards
  function createStudio(view) {
    const css = document.createElement('style'); css.textContent = 'body *{visibility:hidden!important}#stage{visibility:visible!important}'; document.head.append(css);
    let g = null, id = 'threshold', live = false, at = [0, 0], last = 0, acc = 0;
    // A spot with walls and open air in equal parts, so that everything is seen.
    function find() { const T = g.world.tiles; let best = null; for (let y = 34; y < 128; y += 2) for (let x = 50; x < 150; x += 2) { let n = 0, free = true; for (let j = -4; j <= 4 && free; j++) for (let q = -6; q <= 6; q++) if (T[(y + j) * rules.MAP_W + x + q]) { free = false; break; } if (!free) continue; for (let j = -19; j <= 19; j += 2) for (let q = -36; q <= 36; q += 2) n += T[(y + j) * rules.MAP_W + x + q] ? 0 : 1; const d = Math.abs(n - 440); if (!best || d < best[2]) best = [x, y, d]; } return [best[0] * rules.TILE, best[1] * rules.TILE]; }
    const stay = () => { Object.assign(g.player, { x: at[0], y: at[1], vx: 0, vy: 0, inv: 9 }); g.pending = []; g.offers = null; g.state = 'play'; };
    // One of each of who lives here, still, wherever there is room for it around the ship.
    function cast(s) {
      g.foes = []; g.bullets = []; const names = [...new Set([...(s.room || []).map(q => q[3]).filter(Boolean), ...Object.keys(s.mix || {}), ...(s.elites || [])])], taken = [[at[0], at[1], 50]];
      const w = f => f.size ? f.size[0] / 2 : data.FOES[f] && data.FOES[f].size ? data.FOES[f].size[0] / 2 : data.FOES[f].r * 2.2;
      for (const k of names.sort((a, b) => w(b) - w(a))) { const R = Math.max(16, w(k)); for (const [x, y] of SPOTS) { const px = at[0] + x, py = at[1] + y, open = [-1, -0.5, 0, .5, 1].every(u => [-0.5, 0, .5].every(v => !rules.solidAt(g.world, px + u * R, py + v * R))); if (!open || taken.some(([a, b, r]) => Math.abs(a - px) < r + R + 6 && Math.abs(b - py) < (r + R) * .55 + 6)) continue; const f = rules.spawn(g, k, px, py, { plain: true }); f.dir = x > 0 ? -1 : 1; taken.push([px, py, R]); break; } }
    }
    function open(name) { id = name; g = rules.newGame({ seed: 4, route: [data.STAGE[id]] }); view.reset(); rules.step(g, {}); at = find(); stay(); g.weapons = live ? EMPTY : {}; if (live) for (let i = 0; i < 240; i++) { stay(); rules.step(g, {}); } else cast(data.STAGES[data.STAGE[id]]); g.events = []; }
    function wear(name, style) { const s = data.STYLES[data.STAGE[name]]; if (!s || !style) return; for (const k in NUMBERS) if (Number.isFinite(style[k])) s[k] = Math.max(0, Math.min(NUMBERS[k], style[k])); for (const k of COLOURS) if (/^#[0-9a-f]{6}$/i.test(style[k])) s[k] = style[k]; s.fresh = true; if (name === id && g) { view.reset(); view.S.wear(s); } }
    addEventListener('message', e => { const m = e.data; if (!m || m.kind !== 'vf-art') return; if (m.style) wear(m.region, m.style); if (m.live !== undefined && !!m.live !== live) { live = !!m.live; open(m.region || id); } else if (data.STAGE[m.region] !== undefined && m.region !== id) open(m.region); });
    function frame(now) { requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; if (live) { acc += dt; let n = 0; while (acc > 1 / 60 && n++ < 3) { stay(); rules.step(g, {}); acc -= 1 / 60; } } view.draw(g, dt); g.events = []; }
    view.setZoom(2); open(id); requestAnimationFrame(frame); parent.postMessage({ kind: 'vf-art-ready' }, '*'); return { open, wear, get g() { return g; } };
  }

  // The birth of an evolution: its two parts spin round each other, melt into one light, and what comes out of it is the new piece.
  const MEET = 1.35, REST$1 = 3.3, HUES = ['#5fdcff', '#c77dff'], TAU = Math.PI * 2;
  // The events that are the birth of something: a pair of upgrades at its first level, or a weapon that evolves.
  const isBirth = e => e.type === 'evolve' || e.type === 'fusion' && e.rank === 1;
  const birth = e => e.type === 'evolve' ? { of: [e.id, data.WEAPONS[e.id].needs], id: 'evo_' + e.id, text: data.WEAPONS[e.id].evolution.text } : { of: data.FUSIONS[e.id].of, id: e.id, text: data.FUSIONS[e.id].text };
  function createMerge(icon, sound) {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let run = null;
    function next() {
      const e = run.list.shift(); if (!e) { const { done } = run; run = null; done(); return; } const b = birth(e), [p, q] = b.of; run.t = 0; run.hit = false; run.bits = []; run.trail = [[], []];
      run.root.innerHTML = `<div class="merge" role="status"><canvas></canvas><div class="part">${icon(p)}<b>${CAT(p).name}</b></div><div class="part">${icon(q)}<b>${CAT(q).name}</b></div><div class="born">${icon(b.id)}</div><div class="title"><small>${e.first ? lang.tr('New evolution discovered') : lang.tr('Evolution')}</small><h1>${CAT(b.id).name}</h1><p>${b.text}</p>${e.first ? `<p class="recipe">${CAT(p).name} + ${CAT(q).name}<br>${lang.tr('From now on you will see this recipe')}</p>` : ''}</div></div>`;
      const el = run.root.firstChild; run.k = el.querySelector('canvas').getContext('2d'); run.parts = [...el.querySelectorAll('.part')]; run.born = el.querySelector('.born'); run.title = el.querySelector('.title'); if (calm) run.t = MEET; place(0); sound({ type: 'melt', secs: MEET });
    }
    const spark = (x, y, v, c, n) => { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, s = v * (.2 + Math.random()); run.bits.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0, life: .5 + Math.random() * .9, c, w: 1.5 + Math.random() * 3 }); } };
    function place(dt) {
      const c = run.k.canvas, k = run.k, W = innerWidth, H = innerHeight, ratio = Math.min(2, devicePixelRatio || 1); if (c.width !== Math.round(W * ratio) || c.height !== Math.round(H * ratio)) { c.width = Math.round(W * ratio); c.height = Math.round(H * ratio); }
      const cx = W / 2, cy = H * .42, far = Math.min(W * .28, H * .5), t = run.t, u = Math.min(1, t / MEET), pull = Math.max(0, (u - .22) / .78), r = far * (1 - pull ** 2.2), turn = pull ** 2.4 * TAU * 1.6, big = Math.min(W, H) * .24; k.setTransform(ratio, 0, 0, ratio, 0, 0); k.clearRect(0, 0, W, H); k.globalCompositeOperation = 'lighter';
      const glow = (x, y, size, col, a) => { const g = k.createRadialGradient(x, y, 0, x, y, size); g.addColorStop(0, col); g.addColorStop(1, col.slice(0, 7) + '00'); k.globalAlpha = Math.max(0, Math.min(1, a)); k.fillStyle = g; k.fillRect(x - size, y - size, size * 2, size * 2); };
      if (!run.hit) {
        run.parts.forEach((el, i) => {
          const a = turn + i * Math.PI, x = cx - Math.cos(a) * r, y = cy - Math.sin(a) * r * .55, open = Math.min(1, u / .16), z = (.6 + .4 * open) * (1 - pull ** 5 * .55); el.style.opacity = open; el.style.width = big + 'px'; el.style.transform = `translate(${x - big / 2}px,${y - big / 2}px) scale(${z})`; el.lastChild.style.opacity = 1 - pull * 3; el.firstChild.style.filter = `brightness(${1 + pull ** 3 * 2.2})`;
          const way = run.trail[i]; way.push([x, y]); if (way.length > 16) way.shift(); glow(x, y, big * (.75 + pull * .4), HUES[i], .3 + pull * .5); k.lineCap = 'butt'; for (let j = 1; j < way.length; j++) { k.globalAlpha = j / way.length * pull; k.strokeStyle = HUES[i]; k.lineWidth = j / way.length * big * .3; k.beginPath(); k.moveTo(...way[j - 1]); k.lineTo(...way[j]); k.stroke(); }
          // Lightning from each part to the middle.
          if (pull > .05) for (let j = 0; j < 2; j++) { k.globalAlpha = .5 + pull * .5; k.strokeStyle = j ? '#ffffff' : HUES[i]; k.lineWidth = j ? 1.5 : 5; k.beginPath(); k.moveTo(x, y); for (let n = 1; n < 9; n++) { const v = n / 9, wild = 26 * (1 - v) * pull + 5; k.lineTo(x + (cx - x) * v + (Math.random() - .5) * wild, y + (cy - y) * v + (Math.random() - .5) * wild); } k.lineTo(cx, cy); k.stroke(); }
        }); glow(cx, cy, big * (.2 + pull * 1.3), '#fff2c4', pull); if (dt && pull > .2) spark(cx, cy, 120 + pull * 260, HUES[Math.random() * 2 | 0], 2); run.born.style.opacity = run.title.style.opacity = 0;
      } else {
        const v = t - MEET, w = Math.min(1, v / .32), back = 1 + 2.2 * (w - 1) ** 3 + 1.2 * (w - 1) ** 2, size = big * 1.45; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + v * .35, d = Math.hypot(W, H) * .6, h = .1, g = k.createRadialGradient(cx, cy, 20, cx, cy, d); g.addColorStop(0, i % 2 ? '#ffcf4a88' : '#c77dff66'); g.addColorStop(1, '#00000000'); k.globalAlpha = Math.min(1, v * 3) * .7; k.fillStyle = g; k.beginPath(); k.moveTo(cx, cy); k.arc(cx, cy, d, a - h, a + h); k.fill(); }
        for (const [delay, col, wide] of [[0, '#ffffff', 14], [.08, '#ffcf4a', 9], [.2, '#c77dff', 6]]) { const q = v - delay; if (q > 0 && q < .9) { k.globalAlpha = 1 - q / .9; k.strokeStyle = col; k.lineWidth = wide * (1 - q / .9) + .5; k.beginPath(); k.arc(cx, cy, big * .5 + q * W * .7, 0, TAU); k.stroke(); } } glow(cx, cy, size * 1.25, '#ffcf4a', .55 + Math.sin(t * 5) * .08); if (v < .35) { k.globalAlpha = (1 - v / .35) * .5; k.fillStyle = '#ffffff'; k.fillRect(0, 0, W, H); }
        run.parts.forEach(el => { el.style.opacity = 0; }); run.born.style.width = size + 'px'; run.born.style.opacity = 1; run.born.style.transform = `translate(${cx - size / 2}px,${cy - size / 2}px) scale(${Math.max(.01, back)})`; const o = Math.max(0, Math.min(1, (v - .25) / .3)); run.title.style.opacity = o; run.title.style.top = cy + size * .56 + (1 - o) * 26 + 'px'; if (dt && Math.random() < .5) spark(cx + (Math.random() - .5) * size, cy + (Math.random() - .5) * size, 50, '#ffe08a', 1);
      }
      for (const b of run.bits) { b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= .97; b.vy *= .97; const z = 1 - b.t / b.life; if (z <= 0) continue; k.globalAlpha = z; k.strokeStyle = b.c; k.lineWidth = b.w * z; k.beginPath(); k.moveTo(b.x, b.y); k.lineTo(b.x - b.vx * .05, b.y - b.vy * .05); k.stroke(); } run.bits = run.bits.filter(b => b.t < b.life); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; run.at = [cx, cy];
    }
    return {
      start(root, list, done) { run = { root, list: [...list], done }; next(); }, stop() { run = null; }, get busy() { return !!run; },
      // The first press goes to the end of the melt; the next one closes.
      skip() { if (!run || run.t < .25) return; if (!run.hit) run.t = MEET; else if (run.t > MEET + .35) run.t = REST$1; },
      frame(dt) { if (!run) return; run.t += dt; if (!run.hit && run.t >= MEET) { run.hit = true; sound({ type: 'fusion', rank: 1 }); for (const c of ['#ffffff', '#ffcf4a', ...HUES]) spark(...run.at, 620, c, calm ? 4 : 34); } if (run.t >= REST$1 + (run.hit ? 0 : 1)) { next(); return; } place(dt); },
    };
  }

  // A ship has just joined the hangar: the run stops and shows it, with what it does. Any button goes on.
  const LEAST = .6; // nobody closes it with the button that was already firing
  function createUnlock(ui) {
    const wait = []; let run = null;
    function next() {
      const id = run.list.shift(); if (!id) { const { done } = run; run = null; done(); return; } const s = data.SHIPS[id]; run.t = 0;
      run.root.innerHTML = `<div class="joined" role="status"><p class="kicker">${lang.tr('New ship unlocked')}</p><div class="glass dossier wide" data-tier="${s.tier}"><div class="model">${scope('')}<img src="${ui.picture(ui.view.S.portrait(id))}" alt=""></div><div class="told"><small>${s.role}${rank(s)}</small><h2>${s.name}</h2><p class="why">${lang.first(s.unlock.text)}</p><div class="facts">${meters(s)}${traits(s)}${guns(ui, s)}${signature(id)}<p>${s.passive}</p><p><b>${s.power.name}</b> · ${s.power.text}</p><p>${lang.tr('Slipstream: {name}', { name: `<b>${data.CHARGED[id].name}</b>` })} · ${data.CHARGED[id].text}</p></div></div></div><p class="any">${lang.tr('Press any button to go on')}</p></div>`;
      ui.audio.play({ type: 'unveil', ship: id });
    }
    return {
      // `secs`: what is left to see before it, like the end of a boss or a lost ship that leaves.
      add(id, secs) { if (!wait.some(q => q.id === id)) wait.push({ id, left: secs }); }, clear() { wait.length = 0; },
      // The ones whose time has come, all together.
      due(dt) { for (const q of wait) q.left -= dt; if (!wait.length || wait.some(q => q.left > 0)) return null; return wait.splice(0).map(q => q.id); },
      start(root, list, done) { run = { root, list: [...list], done, t: 0 }; next(); }, stop() { run = null; }, skip() { if (run && run.t > LEAST) next(); },
      frame(dt) { if (!run) return; run.t += dt; run.root.firstChild?.classList.toggle('ready', run.t > LEAST); },
    };
  }

  // From every screen there is a way to the first one. Nobody has to remember it when making a screen: what it lacks is put here as it is shown.
  // These need none: the first screen itself, the game (it has the pause), what lasts a moment and any key passes, and the two questions, that have their own way back.
  const MOMENTS = ['title', 'play', 'arrive', 'merge', 'unlock', 'hour', 'abort', 'wipe'];
  // Next to the button to go back when there is a bar on top, among the buttons of a card, or in a corner.
  function wayOut(menu, name) {
    if (MOMENTS.includes(name) || menu.querySelector('[data-go=home],[data-go=abortask]')) return;
    const button = (slim, corner) => `<button data-go="main" class="plain${slim ? ' slim' : ''}${corner ? ' corner' : ''}">${lang.tr('Main screen')}</button>`, bar = menu.querySelector('.bar-top'), row = menu.querySelector('.card .go:last-child, .card .go'), back = bar?.querySelector('button.slim');
    if (back) back.insertAdjacentHTML('afterend', button(true)); else if (bar) bar.insertAdjacentHTML('afterbegin', button(true)); else if (row) row.insertAdjacentHTML('beforeend', button()); else menu.insertAdjacentHTML('beforeend', button(true, true));
  }

  // The iris of the curtain: a bulkhead in two halves, and eight blades that lock in the middle. The drawing and its movement are the author's (art/diafragma/diafragma.js), as they came.
  const clamp$1 = x => Math.max(0, Math.min(1, x)), S = x => (x = clamp$1(x), x * x * (3 - 2 * x)), rad = Math.PI / 180;
  const pose = v => ({ lateral: 1 - S(v / .355), angle: 62 * (1 - S((v - .302) / .57)), lock: S((v - .872) / .128), sealed: v >= .872 });
  function shine(c, x, y, r, tint, a) { if (a <= 0) return; c.save(); const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, tint); g.addColorStop(1, tint + '00'); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore(); }
  // `art`: { panel, blade, hub }. `progress`: from 0, open, to 1, locked.
  function drawIris(c, art, progress) {
    const w = c.canvas.width, h = c.canvas.height; c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, w, h); if (!(progress > 0) || !w || !h) { c.restore(); return; }
    const { lateral, angle, lock, sealed } = pose(clamp$1(progress)); if (sealed) { c.fillStyle = '#03070a'; c.fillRect(0, 0, w, h); } // the soft edges too, once the screen may change behind
    const s = Math.max(h / 941, 0), extra = Math.max(0, (w / s - 1672) / 2), gap = (840 + extra) * lateral; c.translate((w - 1672 * s) / 2, 0); c.scale(s, s); c.imageSmoothingEnabled = true;
    if (gap < .001) {
      c.save(); c.translate(834, 467); c.beginPath(); c.arc(0, 0, 401, 0, 2 * Math.PI); c.clip(); const turn = i => { c.rotate(i * Math.PI / 4); c.translate(445, 0); c.rotate(-angle * rad); c.translate(-445, 0); };
      // An eighth of the lock goes at the tip of each blade.
      const blade = i => { c.save(); turn(i); c.drawImage(art.blade, -420, -12, 900, 440); c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(30, 0, 60, 4.32, 90, 12.96); c.lineTo(90, 110); c.lineTo(54.48, 72.8); c.bezierCurveTo(38.18, 46.5, 21.21, 21.21, 0, 0); c.closePath(); c.clip(); c.rotate(-i * Math.PI / 4); c.drawImage(art.hub, -75, -75, 150, 150); c.restore(); };
      for (let i = 0; i < 8; i++) blade(i);
      // The last blade over the first one, without a seam.
      c.save(); turn(0); c.beginPath(); c.moveTo(-420, 282.24); c.bezierCurveTo(-120, -120.96, 180, -92.16, 480, 368.64); c.lineTo(480, 428); c.lineTo(-420, 428); c.closePath(); c.clip(); c.translate(445, 0); c.rotate(angle * rad); c.translate(-445, 0); for (let i = 0; i < 4; i++) blade(i); c.restore();
      if (sealed) { c.save(); c.rotate(lock * Math.PI / 8); c.drawImage(art.hub, -75, -75, 150, 150); c.restore(); shine(c, 0, 0, 49, '#00cbff', lock * .51); shine(c, 0, 0, 14, '#dcffff', lock * .83); } c.restore();
    }
    // The opening stays round on a very wide screen.
    const panel = art.panel; if (!extra && !gap) c.drawImage(panel, 0, 0); else if (!extra) { c.drawImage(panel, 0, 0, 836, 941, -gap, 0, 836, 941); c.drawImage(panel, 836, 0, 836, 941, 836 + gap, 0, 836, 941); }
    else { c.drawImage(panel, 0, 0, 340, 941, -gap - extra, 0, 340 + extra + .6, 941); c.drawImage(panel, 1332, 0, 340, 941, 1332 + gap - .6, 0, 340 + extra + .6, 941); if (!gap) c.drawImage(panel, 340, 0, 992, 941, 340, 0, 992, 941); else { c.drawImage(panel, 340, 0, 496, 941, 340 - gap, 0, 496, 941); c.drawImage(panel, 836, 0, 496, 941, 836 + gap, 0, 496, 941); } }
    for (const x of [100 - extra * .706, 1571 + extra * .703]) for (const y of [275, 650]) shine(c, x, y, 53, '#10caff', lock * .48); c.restore();
  }

  // The curtain between two screens: an iris shuts over what there is, the screen changes behind it once it is locked, and it opens. Its times are the author's.
  const SHUT = .78, WAIT = .18, OPEN = .69, FADE$1 = .2;
  // `picture`: where a file of the interface is.
  function createCurtain(sound = () => {}, picture) {
    const root = document.createElement('canvas'), pen = root.getContext('2d'), calm = matchMedia('(prefers-reduced-motion:reduce)'), art = {}; root.id = 'curtain'; root.hidden = true; root.setAttribute('aria-hidden', 'true'); document.body.append(root); let t = -1, change = null, ready = false, fade = false;
    Promise.all(['panel', 'blade', 'hub'].map(async n => { const i = new Image(); i.src = picture(`iris-${n}.webp`); await i.decode(); art[n] = i; })).then(() => { ready = true; }, () => {});
    const fit = () => { const k = Math.min(devicePixelRatio || 1, 1920 / innerWidth), w = Math.round(innerWidth * k), h = Math.round(innerHeight * k); if (root.width !== w || root.height !== h) { root.width = w; root.height = h; } };
    // How shut it is, from 0 to 1. Whoever asks for less movement gets a fade, and so does whoever comes before its drawings.
    const set = k => { fit(); if (!fade) { drawIris(pen, art, k); return; } pen.clearRect(0, 0, root.width, root.height); pen.globalAlpha = k; pen.fillStyle = '#03070a'; pen.fillRect(0, 0, root.width, root.height); pen.globalAlpha = 1; };
    return {
      // While it moves, nobody plays or presses anything.
      get busy() { return t >= 0; },
      run(then) { if (t >= 0) return false; t = 0; change = then; fade = !ready || calm.matches; root.hidden = false; set(0); sound({ type: 'curtain' }); return true; },
      frame(dt) {
        if (t < 0) return; const shut = fade ? FADE$1 : SHUT, open = fade ? FADE$1 : OPEN; t += Math.min(dt, .05);
        if (change && t >= shut) { set(1); const f = change; change = null; t = shut; f(); return; } if (t >= shut + WAIT + open) { t = -1; root.hidden = true; return; } set(t < shut ? t / shut : 1 - Math.max(0, t - shut - WAIT) / open);
      },
    };
  }

  // After the ship: first where the run starts, and then, on a screen of its own, how hard it is. Only what has been beaten can be chosen (rules/hangar.js).
  const REGIONS = data.STAGES.map((_, i) => i).filter(i => !data.STAGES[i].room && !data.STAGES[i].lane);
  function createStages(ui) {
    const { log } = ui; let stage = load('stage'), wish = load('dare'), level = 0; const fits = (i, n) => log.beaten(i) >= n, open = i => log.starts(i, 0);
    // The one that was asked for, or the hardest that this region allows. `level`: the one that is shown, which may be locked.
    const dare = () => { let n = Math.min(wish, data.DARES.length - 1); while (n && !log.starts(stage, n)) n--; return n; }, shot = i => `<img class="shot" src="${ui.preview('region-' + data.STAGES[i].id)}" alt="">`, unknown = i => data.STAGES[i].needs && !open(i);
    const tile = i => `<button data-stage="${i}" class="tile unit${open(i) ? '' : ' shut'}" aria-pressed="${i === stage}">${shot(i)}<span><b>${unknown(i) ? lang.tr('Unknown region') : data.STAGES[i].name}</b>${open(i) ? ticks(log.beaten(i), data.DARES.length) : `<small>${lang.tr('Locked')}</small>`}</span></button>`;
    function sheet() {
      const s = data.STAGES[stage], on = open(stage);
      return `<small>${on ? lang.tr('Starting region') : lang.tr('Locked')}</small><h2>${unknown(stage) ? lang.tr('Unknown region') : s.name}</h2><div class="${on ? '' : 'shut'}">${shot(stage)}</div><div class="facts"><p>${unknown(stage) ? lang.tr('Nobody has come back from it.') : s.text}</p>${on ? `${ticks(log.beaten(stage), data.DARES.length)}<p class="need">${log.beaten(stage) ? lang.tr('Beaten on {level}', { level: data.DARES[log.beaten(stage) - 1].name }) : lang.tr('Not beaten yet')}</p>` : `<p class="lock">${lang.tr('Beat it in a run to start from here.')}</p>`}</div><div class="go">${on ? `<button data-go="dares">${lang.tr('Choose difficulty')}</button>` : `<button disabled>${lang.tr('Locked')}</button>`}</div>`;
    }
    // How much of each thing a difficulty has, as rows of lights.
    const gauge = (name, v) => `<li>${name}${ticks(Math.round((v - .4) * 3.6), 6)}</li>`, step = (d, n) => `<button data-dare="${n}" class="tile unit${log.starts(stage, n) ? '' : ' shut'}" aria-pressed="${n === level}">${shot(stage)}<span><b>${d.name}</b><em>${fits(stage, n + 1) ? lang.tr('Beaten') : log.starts(stage, n) ? lang.tr('Open§region') : lang.tr('Locked')}</em></span><ul class="meters">${gauge(lang.tr('Enemy fire'), d.foes)}${gauge(lang.tr('Enemy hull'), d.hold)}${gauge(lang.tr('Threat'), d.threat)}<li>${lang.tr('Walls')} <em>${lang.tr(d.walls ? 'They hurt' : 'They push back')}</em></li></ul></button>`;
    function orders() {
      const d = data.DARES[level], on = log.starts(stage, level), ship = ui.view.ship;
      return `<small>${on ? lang.tr('Difficulty') : lang.tr('Locked')}</small><h2>${d.name}</h2><div class="model"><img src="${ui.picture(ui.view.S.portrait(ship))}" alt=""></div><div class="facts"><p><b>${data.SHIPS[ship].name}</b> · ${data.STAGES[stage].name}</p><p class="told">${d.text}</p>${on ? '' : `<p class="lock">${lang.tr('Beat this region on {level} first.', { level: data.DARES[level - 1].name })}</p>`}</div><div class="go">${on ? `<button data-go="start">${lang.tr('Launch')}</button>` : `<button disabled>${lang.tr('Locked')}</button>`}</div>`;
    }
    return {
      get stage() { return open(stage) ? stage : 0; }, get shown() { return stage; }, get level() { return level; }, get dare() { return open(stage) ? dare() : 0; }, reset() { stage = wish = level = 0; }, aim() { level = dare(); },
      choose(d) { if (d.stage) { stage = +d.stage; if (open(stage)) save('stage', stage); } else { level = +d.dare; if (log.starts(stage, level)) { wish = level; save('dare', wish); } } },
      html() { if (!REGIONS.includes(stage)) stage = 0; return `<div class="deck">${bar(lang.tr('Starting region'), lang.tr('{n} / {all} open', { n: REGIONS.filter(open).length, all: REGIONS.length }), 'fleet', log.totals.cores)}<div class="split"><div class="grid scenes regions" data-scroll role="group" aria-label="${lang.tr('Region')}">${REGIONS.map(tile).join('')}</div><aside class="glass launch">${sheet()}</aside></div></div>`; },
      levels: () => `<div class="deck">${bar(lang.tr('Difficulty'), data.STAGES[stage].name, 'stages', log.totals.cores)}<div class="split"><div class="grid levels" role="group" aria-label="${lang.tr('Difficulty')}">${data.DARES.map(step).join('')}</div><aside class="glass launch dossier">${orders()}</aside></div></div>`,
    };
  }

  // The Classic mode outside the action: its page, with the ten best runs of this computer, and what is seen when a run ends.
  const LETTERS$1 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789', number = n => lang.num(Math.round(n));
  function createRanking(ui) {
    let list = []; try { list = JSON.parse(read('ranking') || '[]').filter(r => r.score > 0 && data.SHIPS[r.ship]).slice(0, data.CLASSIC.places); } catch { /* a broken ranking starts again */ }
    let run = null, name = null, mine = -1; const where = score => { const i = list.findIndex(r => score > r.score); return i < 0 ? list.length : i; };
    // `all`: gone through to the end. The runs from when there were twelve stages do not say it.
    const row = (r, i) => `<tr${i === mine ? ' class="mine"' : ''}><td>${i + 1}</td>${r ? `<th>${r.name}</th><td>${number(r.score)}</td><td>${r.all ?? r.stage > 12 ? lang.tr('All clear') : lang.tr('Stage {n}', { n: r.stage })}</td><td><img src="${ui.view.S.poster[r.ship]}" alt="${data.SHIPS[r.ship].name}"></td>` : '<th>---</th><td></td><td></td><td></td>'}</tr>`;
    const table = () => `<table class="ranks"><tbody>${Array.from({ length: data.CLASSIC.places }, (_, i) => row(list[i], i)).join('')}</tbody></table>`;
    return {
      best: () => list[0]?.score || 0, get typing() { return !!name; }, wipe() { list = []; run = name = null; mine = -1; save('ranking', '[]'); },
      // The page before a run.
      page() { mine = -1; const s = data.SHIPS[ui.view.ship]; return `<div class="deck">${bar(lang.tr('Classic mode'), lang.tr('{n} side stages', { n: rules.LAST }), 'fleet', ui.log.totals.cores)}<div class="split"><div class="glass board"><h2>${lang.tr('Best runs')}</h2>${table()}</div><aside class="glass dossier"><small>${lang.tr('Active ship / {role}', { role: s.role })}</small><h2>${s.name}</h2><div class="model"><img src="${ui.picture(ui.view.S.portrait(ui.view.ship))}" alt=""></div><div class="facts"><p>${lang.tr('{n} side stages in a row, and {ships} ships.', { n: rules.LAST, ships: data.CLASSIC.ships })}</p><p>${lang.tr('A hit without a shield <b>destroys the ship</b>.')}</p><p>${lang.tr('What you pick up is yours <b>to the end</b>: guns, missiles, options, extra ships.')}</p><p>${lang.tr('Whole squadrons raise the multiplier. Losing a ship ends it.')}</p><p>${lang.tr('The workshop does not count here.')}</p></div><div class="go"><button data-go="start">${lang.tr('Launch')}</button></div></aside></div></div>`; },
      // A run has ended: if it goes into the ranking, it asks for three letters first.
      end() {
        const g = ui.g, c = g.classic, won = g.state === 'win'; if (run !== g) { run = g; mine = -1; const i = where(c.score); name = c.score > 0 && i < data.CLASSIC.places ? [...(read('initials') || 'AAA')] : null; }
        const seen = won ? rules.LAST : c.stage + 1, place = where(c.score) + 1, facts = `<ul class="stats"><li class="score"><b>${number(c.score)}</b>${lang.tr('points')}</li><li><b>${won ? lang.tr('All') : seen}</b>${lang.tr(won ? 'stages' : 'stage')}</li><li><b>${time(g.time)}</b>${lang.tr('time')}</li><li><b>${g.kills}</b>${lang.tr('destroyed')}</li><li class="core"><b>+${g.cores}</b>${lang.tr('cores')}</li></ul>`;
        const ask = () => `<p class="rank">${lang.tr('Number <b>{n}</b> in the ranking', { n: place })}</p><div class="slots" role="group" aria-label="${lang.tr('Your initials')}">${name.map((l, i) => `<div><i data-turn="${i}:-1" aria-hidden="true">▲</i><button class="tile" data-slot="${i}" aria-label="${lang.tr('Letter {n}: {l}', { n: i + 1, l })}">${l}</button><i data-turn="${i}:1" aria-hidden="true">▼</i></div>`).join('')}</div><div class="go"><button data-go="sign">${lang.tr('Save')}</button></div>`;
        return `${won ? `<div class="scene"><img src="${draw.frame('paint-galaxy.webp')}" alt=""></div>` : scene(data.STAGE[g.lane?.theme.place] ?? 0)}<div class="card wide classic"><h1>${won ? lang.tr('Prosperity in Sight') : lang.tr('Game over')}</h1><ol class="way" aria-label="${lang.tr('Route')}">${rules.stagesOf(c, seen).map((n, i) => `<li${i === seen - 1 ? ' aria-current="step"' : ''} style="--rim:var(--cyan)">${n}</li>`).join('')}</ol>${facts}${name ? ask() : `${table()}<div class="go"><button data-go="start">${lang.tr('Play again')}</button><button data-go="hangar" class="plain">${lang.tr('Change ship')}</button><button data-go="home" class="plain">${lang.tr('Main screen')}</button></div>`}</div>`;
      },
      // The letters: turned with up and down, or typed.
      turn(i, d) { const n = LETTERS$1.length; name[i] = LETTERS$1[(LETTERS$1.indexOf(name[i]) + d + n) % n]; }, type(i, key) { const l = key.toUpperCase(); if (!LETTERS$1.includes(l)) return false; name[i] = l; return true; },
      sign() { if (!name) return; const c = run.classic, r = { name: name.join(''), score: c.score, stage: run.state === 'win' ? rules.LAST + 1 : c.stage + 1, ship: run.ship, all: run.state === 'win' }; mine = where(c.score); list.splice(mine, 0, r); list.length = Math.min(list.length, data.CLASSIC.places); save('ranking', JSON.stringify(list)); save('initials', r.name); name = null; },
    };
  }

  // Where the texts of data/ and of the cast are: one list, for the game, that puts them in the language chosen, and for scripts/textos.mjs, that knows from it what has to be translated.
  // What is written in the screens goes through `tr` where it is; the lines of the story, where they are said (rules/tale.js). What a level gives (`say`), where it is shown, because the cards do sums with it.
  const all = Object.values, of = (list, k) => all(list).map(q => q[k]), ships = all(data.SHIPS), rise = [...all(data.WEAPONS), ...all(data.MODULES), ...all(data.FUSIONS)];
  const LIST = [
    ['ships', ships, ['name', 'role', 'passive', 'secret']], ['ships', of(ships, 'power'), ['name', 'text']], ['ships', of(ships, 'unlock'), ['text']], ['ships', all(data.CHARGED), ['name', 'text']], ['ships', [...all(data.OWN), ...all(data.ELEMENTS)], ['text']],
    ['gear', data.TIERS, ['name']], ['gear', [...rise, ...of(data.WEAPONS, 'evolution')], ['name', 'text']], ['gear', all(data.AMPS), ['name', 'text', 'what']], ['gear', all(data.PERKS), ['name', 'say']], ['gear', all(data.LANE_ARMS), ['name', 'tag']],
    ['places', [...data.STAGES, ...data.THEMES, data.DEEP], ['name', 'text']], ['places', data.DARES, ['name', 'text']], ['places', all(data.MISSIONS), ['name', 'text', 'goal']], ['places', all(data.EVENTS), ['name']], ['places', all(data.FOES), ['boss']],
    ['words', [data.FOUND_WORDS, data.WRECK_WORDS, ...all(data.LOGS).map(l => [l].flat()), data.LOGS], null], ['people', all(story.CAST), ['name']], ['people', [story.VOICES], null], ['people', all(story.CHAPTERS), null],
  ];
  const slots = []; for (const [section, list, keys] of LIST) for (const o of list) if (o) for (const k of keys || Object.keys(o)) if (typeof o[k] === 'string' && o[k]) slots.push({ section, o, k, en: o[k], proper: k === 'name' || !keys });
  // The words of the page itself (index.html): those marked with `data-tr`, and the labels.
  let fixed = null; const page = () => fixed ||= [...document.querySelectorAll('[data-tr]')].map(e => [e, null, e.textContent]).concat([...document.body.querySelectorAll('[aria-label],[title]')].flatMap(e => ['aria-label', 'title'].filter(a => e.hasAttribute(a)).map(a => [e, a, e.getAttribute(a)])));
  // The letters with marks come apart from the others, and what is drawn on the game itself does not wait for them: they are asked for beforehand.
  const FACES = ['600 20px "Smooch Sans"', '800 20px "Smooch Sans"', '400 20px Michroma', '600 20px Cinzel'];
  function dress(id) {
    lang.speakIn(id); for (const q of slots) q.o[q.k] = lang.tr(q.en); if (typeof document === 'undefined') return; if (id !== 'en') for (const f of FACES) document.fonts?.load(f, 'Łą').catch(() => {});
    document.documentElement.lang = id === 'xx' ? 'en' : id; for (const [e, a, text] of page()) if (a) e.setAttribute(a, lang.tr(text)); else e.textContent = lang.tr(text);
  }

  // For the author: the story, from any of its regions, with other decisions behind it. The rules are in rules/tale-trial.js.
  // What the regions that are not the first of their chapter are for, in the order of the chapter.
  const PART = { B: 'The wreck', R: "Corvane's ship", C: 'The Craw', N: 'The night', H: 'Ending: Home', O: "Ending: The Captain's Order", X: 'Ending: One Box' }, step = (list, now, d) => list[Math.min(list.length - 1, Math.max(0, list.indexOf(now) + d))];
  function createTaleTest(ui, { tile, knob }) {
    let plan = rules.TEST(); try { plan = { ...plan, ...JSON.parse(read('trial-tale') || '{}') }; } catch { /* a broken plan starts again */ }
    const all = rules.spots(), name = w => read('name-' + w) || story.DEFAULT_NAME[w], is = q => q.n === plan.n && q.way === plan.way && q.zone === plan.zone; if (!all.some(is)) plan = { ...plan, n: 1, way: 'A', zone: '' };
    const shot = q => `<img class="shot" src="${ui.preview(rules.siteOf(q.n, q.way, q.zone).replace(/^slipstream:/, 'lane-').replace(/^(?!lane-)/, 'region-'))}" loading="lazy" alt="">`, head = n => `<h3>${story.headOf(n).join(' / ')}</h3>`, part = q => q.zone ? PART[q.zone] || 'Further on' : q.n > 1 && rules.forks(q.n) ? `The way ${q.way}` : 'The whole chapter', bond = n => n == null ? 'As it goes' : n > 0 ? '+' + n : n;
    const list = () => rules.decided(plan, name(plan.me)), group = (items, of, one) => items.map((q, i) => (i && of(items[i - 1]) === of(q) ? '' : head(of(q))) + one(q)).join('');
    return {
      get plan() { return plan; },
      grid: () => group(all, q => q.n, q => tile(`spot:${q.n}/${q.way}/${q.zone}`, is(q), shot(q), rules.placeOf(q.n, q.way, q.zone), `<small>${part(q)}</small>`)),
      // Each press, the next branch.
      steps() { const items = list(); return items.length ? group(items, q => q.chapter, q => { const i = q.ways.findIndex(([v]) => v === q.took); return tile(`pick:${q.id}`, q.id in plan.picks, `<i class="icon face" style="${draw.bust(q.asked)}"></i>`, q.title, `<small>${q.ways[i]?.[1] ?? ''}</small>`, `${i + 1}/${q.ways.length}`); }) : '<h3>Nothing has been decided yet at the beginning</h3>'; },
      sheet() {
        const items = list(), twice = story.other(plan.me);
        return `<small>Story / ${story.headOf(plan.n)[0]}</small><h2>${rules.placeOf(plan.n, plan.way, plan.zone)}</h2><div class="facts"><p>${part(plan)} · Threat <b>${rules.threatThen(plan, name(plan.me))}</b></p><ul class="knobs">${knob('me', 'You are', name(plan.me))}${knob('threat', 'Threat', Math.round(plan.threat * 100) + ' %')}${knob('twin', `With ${name(twice)}`, bond(plan.twin))}${knob('rest', 'With the rest', bond(plan.rest))}${knob('mortal', 'Ship can die', plan.safe ? 'No' : 'Yes')}</ul><p>${items.length} decisions behind it, ${items.filter(q => q.id in plan.picks).length} changed by you. In the story itself the threat is always whole.</p></div><div class="go"><button data-dev="unpick:0" class="plain slim">Decisions as they were</button><button data-go="taletest">Start test</button></div>`;
      },
      turn: {
        spot: v => { const [n, way, zone] = v.split('/'); Object.assign(plan, { n: +n, way, zone }); }, pick: v => rules.decide(plan, v, name(plan.me)), unpick: () => { plan.picks = {}; },
        me: () => { plan.me = story.other(plan.me); }, threat: v => { plan.threat = step(rules.THREATS, plan.threat, +v); }, twin: v => { plan.twin = step(rules.BONDS, plan.twin, +v); }, rest: v => { plan.rest = step(rules.BONDS, plan.rest, +v); }, mortal: () => { plan.safe = +!plan.safe; },
      },
      keep: () => save('trial-tale', JSON.stringify(plan)),
    };
  }

  // For the author: choose a boss or a stage, the ship, what it carries and how things stand, and go straight there. The rules are in rules/trial.js.
  // The face of each boss: the ship that it gives; those that give none have their own.
  const FACE = { ...Object.fromEntries(Object.entries(data.PRIZES).map(([ship, kind]) => [kind, ship])), hydros: 'hydros', reliquary: 'reliquary', devourer: 'devourer', ventricle: 'systole', blockade: 'goliath' }, GROUPS = [['Bosses of the regions', r => r.kind && !r.side && !r.holds && r.kind !== 'devourer'], ['Bosses of the side-scrolling stages', r => r.side], ['Others', r => !r.kind || r.holds || r.kind === 'devourer']], wrap = (n, top) => (n + top + 1) % (top + 1), next = (list, now, d) => list[(list.indexOf(now) + d + list.length) % list.length], clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const EVOLVED = Object.keys(data.WEAPONS).filter(id => data.WEAPONS[id].evolution);
  const SHELVES = [['weapons', 'Weapons', Object.keys(data.WEAPONS), data.MAX_LEVEL, id => data.WEAPONS[id].name], ['modules', 'Modules', Object.keys(data.MODULES), data.MAX_LEVEL, id => data.MODULES[id].name], ['evolved', 'Evolved', EVOLVED, data.TOP_RANK, id => data.WEAPONS[id].evolution.name, 'evo-'], ['fused', 'Evolutions', Object.keys(data.FUSIONS), data.TOP_RANK, id => data.FUSIONS[id].name], ['amps', 'Amplifiers', Object.keys(data.AMPS), data.AMP_TOP, id => data.AMPS[id].name]], TABS = ['Boss', 'Stages', 'Story', 'Decisions', 'Ship', ...SHELVES.map(s => s[1]), 'Language'], TALE = 2, SHIP = 4, TALK = TABS.length - 1;
  function createDeveloper(ui) {
    let tab = 0, plan = rules.PLAN(); try { const old = JSON.parse(read('trial') || '{}'); plan = { ...plan, ...old, gear: { ...rules.NOTHING(), ...old.gear } }; } catch { /* a broken plan starts again */ }
    if (!data.SHIPS[plan.ship]) plan.ship = 'vanguard';
    const boss = () => rules.rival(plan), shot = r => `<img class="shot" src="${ui.preview(r.kind)}" loading="lazy" alt="">`, poster = id => id ? `<img class="icon" src="${ui.view.S.poster[id]}" alt="">` : '<i class="icon"></i>', tile = (act, on, face, name, more, end = '') => `<button data-dev="${act}" class="tile unit" aria-pressed="${on}">${face}<span><b>${name}</b>${more}</span><em>${end}</em></button>`;
    const most = (key, id, top) => key === 'weapons' ? data.topOf(plan.ship, id) : top, shelf = ([key, , list, all, name, set]) => list.map(id => { const top = most(key, id, all), least = key === 'weapons' && data.SHIPS[plan.ship].start[id] || 0, n = Math.max(least, plan.gear[key][id] || 0); return tile(`gear:${key}.${id}`, n > 0, ui.icon(id, set), name(id), top > data.MAX_LEVEL ? '' : ticks(n, top), n ? `${n}/${top}` : ''); }).join('');
    // Every language, also those that are not whole yet: what is missing is seen in English. `Test` is not a language (lang/index.js).
    const tongues = () => [...Object.entries(lang.LANGS), [lang.TRIAL, 'Test']].map(([id, name]) => tile(`lang:${id}`, id === lang.lang(), `<i class="icon" style="display:grid;place-items:center">${id.toUpperCase()}</i>`, name, `<small>${id === 'en' ? 'Original' : id === lang.TRIAL ? 'Longer, marked' : `${lang.size(id)} texts`}</small>`, lang.READY.includes(id) ? 'Ready' : '')).join('');
    const grid = () => tab === TALK ? tongues() : tab === 0 ? GROUPS.map(([title, of]) => `<h3>${title}</h3>` + rules.RIVALS.filter(of).map(r => tile(`boss:${r.kind}`, r === boss(), poster(FACE[r.kind]), r.name, `<small>${r.place}</small>`)).join('')).join('') + '<h3>Mid-bosses</h3>' + rules.MIDDLES.map(r => tile(`boss:${r.kind}`, r.kind === boss().kind, `<img class="icon" src="${ui.preview(r.kind)}" loading="lazy" alt="">`, r.name, `<small>${r.place}</small>`)).join('') : tab === 1 ? [['Side-scrolling stages', true], ['Regions', false]].map(([title, side]) => `<h3>${title}</h3>` + rules.PHASES.filter(r => !!r.theme === side).map(r => tile(`boss:${r.kind}`, r === boss(), shot(r), r.name, `<small>${r.place}</small>`)).join('')).join('') : tab === TALE ? tale.grid() : tab === TALE + 1 ? tale.steps() : tab === SHIP ? Object.keys(data.SHIPS).map(id => tile(`ship:${id}`, id === plan.ship, poster(id), data.SHIPS[id].name, `<small>${data.SHIPS[id].role}</small>`)).join('') : shelf(SHELVES[tab - SHIP - 1]);
    const knob = (key, name, value) => `<li><span>${name}</span><button data-dev="${key}:-1" class="plain slim" aria-label="${name}: less">−</button><b>${value}</b><button data-dev="${key}:1" class="plain slim" aria-label="${name}: more">+</button></li>`;
    const tale = createTaleTest(ui, { tile, knob }), onTale = () => tab === TALE || tab === TALE + 1;
    const sheet = () => {
      if (onTale()) return tale.sheet();
      const r = boss(), lane = !!r.theme, held = SHELVES.map(([key,, , , , set]) => Object.entries(plan.gear[key]).map(([id, n]) => `<span>${ui.icon(id, set)}${n}</span>`).join('')).join('');
      return `<small>Test / ${r.place}</small><h2>${r.name}</h2>${r.phase ? shot(r) : ''}<div class="facts"><p>${data.SHIPS[plan.ship].name} · Threat <b>${rules.threatAt(plan)}</b></p><ul class="knobs">${knob('dare', 'Difficulty', data.DARES[plan.dare].name)}${r.mid ? knob('where', 'Where', rules.WHERE[plan.where]) : ''}${lane && r.phase ? knob('start', 'Begin at', rules.STARTS[plan.start][0]) : ''}${knob('depth', 'Regions behind', plan.depth)}${knob('minute', 'Clock', time(plan.minute * 60))}${knob('level', 'Ship level', plan.level)}${knob('work', 'Workshop', rules.WORKS[plan.work])}${lane ? knob('gun', 'Gun', data.LANE_ARMS[plan.gun].name) + knob('guns', 'Gun level', plan.guns) + knob('missile', 'Missiles', plan.missile ? data.LANE_ARMS[plan.missile].name : 'None') + (plan.missile ? knob('missiles', 'Missile level', plan.missiles) : '') : r.kind === 'devourer' ? '' : knob('hunt', 'Devourer timer', rules.HUNTS[plan.hunt])}${knob('safe', 'Ship can die', plan.safe ? 'No' : 'Yes')}</ul>${lane ? '<p>In the Slipstream only the gun and the missiles fire; the modules still count.</p>' : ''}<p class="held">${held}</p></div><div class="go"><button data-dev="kit:0" class="plain slim">Random kit, level ${plan.level}</button><button data-dev="clear:0" class="plain slim">Clear kit</button><button data-go="trial">Start test</button></div>`;
    };
    const turn = {
      ...tale.turn,
      lang: v => { dress(v); save('lang', v); },
      tab: v => { tab = +v; }, boss: v => { plan.boss = v; }, ship: v => { plan.ship = v; }, depth: v => { plan.depth = clamp(plan.depth + +v, 0, 12); }, minute: v => { plan.minute = clamp(plan.minute + v * 3, 0, 120); }, level: v => { const was = plan.level, step = was + +v < 10 || was === 10 && v < 0 ? 1 : 5; plan.level = clamp(was + v * step, 1, 150); },
      dare: v => { plan.dare = wrap(plan.dare + +v, data.DARES.length - 1); }, work: v => { plan.work = wrap(plan.work + +v, 2); }, hunt: v => { plan.hunt = wrap(plan.hunt + +v, 3); }, where: () => { plan.where = +!plan.where; }, start: v => { plan.start = wrap(plan.start + +v, rules.STARTS.length - 1); }, safe: () => { plan.safe = +!plan.safe; }, gun: v => { plan.gun = next(Object.keys(data.GUNS), plan.gun, +v); }, missile: v => { plan.missile = next(['', ...Object.keys(data.MISSILES)], plan.missile, +v); }, guns: v => { plan.guns = clamp(plan.guns + +v, 1, data.ARM_TOP); }, missiles: v => { plan.missiles = clamp(plan.missiles + +v, 1, data.ARM_TOP); },
      // One more level with each press, and after the last one, nothing.
      gear: v => { const [key, id] = v.split('.'), top = most(key, id, SHELVES.find(s => s[0] === key)[3]), least = key === 'weapons' && data.SHIPS[plan.ship].start[id] || 0, n = Math.max(least, plan.gear[key][id] || 0) + 1; if (n > top) delete plan.gear[key][id]; else plan.gear[key][id] = n; delete plan.gear.power[id]; },
      kit: () => { plan.gear = rules.draft(plan, { seed: 1 + Math.floor(Math.random() * 1e6), perks: ui.log.perks }); }, clear: () => { plan.gear = rules.NOTHING(); },
    };
    return {
      get plan() { return plan; }, get tale() { return tale.plan; }, turn(d) { const at = d.indexOf(':'); turn[d.slice(0, at)](d.slice(at + 1)); save('trial', JSON.stringify(plan)); tale.keep(); },
      html: () => `<div class="deck"><header class="bar-top"><button data-go="home" class="plain slim"><span aria-hidden="true">‹</span> Back</button><h1>Developer</h1><p class="note">Tests do not count for the records</p><i class="ribs"></i></header><div class="tabs">${TABS.map((name, i) => `<button class="tile" data-dev="tab:${i}" aria-pressed="${i === tab}">${name}</button>`).join('')}</div><div class="split"><div class="grid units ${['groups', 'groups scenes', 'groups scenes', 'groups steps'][tab] || ''}" data-scroll>${grid()}</div><aside class="glass trial">${sheet()}</aside></div></div>`,
    };
  }

  // The crew list of the last chapter: a face for each one aboard, at the foot of the screen, small and half transparent. Each one lights up on answering, and again when they do something in the fight. Whoever has not answered stays dark.
  const SHOWN = new Set(['roll', 'bridge', 'boss']);
  function createRoll() {
    const root = document.createElement('div'); root.id = 'roll'; root.hidden = true; root.setAttribute('aria-hidden', 'true'); document.body.append(root); let was = '', heard = new Set(), of = null;
    return {
      clear() { root.hidden = true; was = ''; heard = new Set(); of = null; },
      frame(g) {
        const S = g?.tale, on = !!(S?.crew && SHOWN.has(S.at) && g.state !== 'over'); if (!on) { if (!root.hidden) this.clear(); return; } root.hidden = false; if (of !== S.crew) { of = S.crew; heard = new Set(); }
        const l = g.talk?.line; if (S.at !== 'roll') for (const w in S.crew) heard.add(w); else if (l && l.who in S.crew) heard.add(l.who); const acts = g.help?.who || [];
        const list = story.ANSWERS.filter(w => w in S.crew), look = list.map(w => w + (S.crew[w] && heard.has(w) ? acts.includes(w) ? 2 : 1 : 0)).join(' '); if (look === was) return;
        if (!was || root.childElementCount !== list.length) root.innerHTML = list.map(w => `<i style="${draw.bust(w)};--c:${story.CAST[w]?.c || '#cfe6ee'}"></i>`).join(''); was = look; list.forEach((w, i) => { const c = root.children[i].classList, on = !!S.crew[w] && heard.has(w); c.toggle('on', on); c.toggle('now', on && acts.includes(w)); });
      },
    };
  }

  // The sound of the old role-playing games while a text is written: a very short blip every few letters, and each speaker has one of its own (`letter:<who>` in data/sounds.json).
  const EVERY = .055, HEARD = /[\p{L}\p{N}]/u; // seconds from one to the next, and what is heard: neither the spaces nor the stops, so that a comma is a breath
  function createLetters(audio) {
    let rest = 0; // `from` and `to`: how many letters were written, and how many are now. All of them at once make no sound.
    return (who, text, from, to, dt) => { rest -= dt; const a = from | 0, b = Math.min(to | 0, text.length); if (b <= a || to - from > 30 || rest > 0) return; const c = [...text.slice(a, b)].reverse().find(l => HEARD.test(l)); if (!c) return; rest = EVERY; audio.play({ type: 'letter', who: story.VOICES[who] ? 'machine' : who, c: c.toLowerCase().codePointAt(0) }); };
  }

  // What is said with a stress is written *between stars* and shown in italics. The letters appear one by one, and those still to come already have their place, so that nothing moves.
  const parts = text => text.split(/\*([^*]+)\*/).map((t, i) => [t, i % 2]).filter(([t]) => t);
  const plain = text => text.replace(/\*([^*]+)\*/g, '$1');
  // `n`: how many letters are seen; without it, all of them.
  function spell(root, text, n = 1e9) {
    const all = document.createElement('span'); for (const [t, slanted] of parts(text)) { const box = slanted ? document.createElement('i') : all, k = Math.max(0, Math.min(t.length, n)); n -= t.length; if (k) box.append(t.slice(0, k)); if (k < t.length) { const rest = document.createElement('span'); rest.textContent = t.slice(k); rest.style.visibility = 'hidden'; box.append(rest); } if (slanted) all.append(box); } root.replaceChildren(all);
  }
  // The same in a page: `html` is safe already.
  const slant = html => html.replace(/\*([^*]+)\*/g, '<em>$1</em>');

  // The console of the visor inside a screen: who speaks, with the portrait, and the words letter by letter. The bench of Tikka and the scenes that are played again use it; in flight it is visor.js.
  const PACE = 62; // letters each second
  const panel = (more = '') => `<div class="console" style="background-image:url(${draw.comm('console')})"><canvas class="face"></canvas><b class="who"></b><i class="tie"></i><canvas class="signal"></canvas><p class="said" role="status"></p><kbd class="call"></kbd>${more}</div>`;
  function createConsole(ui) {
    const letters = createLetters(ui.audio), calm = matchMedia('(prefers-reduced-motion:reduce)'); let line = null, typed = 0, time = 0, face = null;
    const put = (e, t) => { if (e.textContent !== t) e.textContent = t; return e; };
    return {
      clear() { line = face = null; }, get line() { return line; }, get full() { return !line || typed >= line.text.length; }, finish() { typed = 1e4; },
      // { who, name, mood, text, holo: from another ship, tie: how you get on, or nothing }. `lost`: nobody is there, only static.
      say(l) { line = l; typed = 0; if (l.who === 'note') { face ||= { name: '', holo: false, t: 9, hiss: 0 }; return; } const holo = !!(l.holo || l.lost), name = l.lost ? 'static' : draw.faceOf(l); if (face?.name !== name) face = { name, holo, t: 0, hiss: holo ? 1 : 0 }; else if (face.mood !== l.mood && !holo) face.t = Math.max(face.t, .37); face.mood = l.mood; },
      // `more`: whether there is something after this line, for the button that goes on.
      frame(root, dt, more) {
        const pad = root?.querySelector('.face'); if (!pad || !line) return; const $ = c => root.querySelector('.' + c), was = typed; time += dt; face.t += dt; face.hiss = Math.max(0, face.hiss - dt * 3.4); typed += dt * (calm.matches ? 1e4 : PACE); root.querySelector('.console').classList.toggle('note', line.who === 'note'); if (line.who && line.who !== 'note') letters(line.who, line.text, was, typed, dt);
        const sig = $('signal'), z = $('console').clientWidth / draw.WIDE * Math.min(2, devicePixelRatio || 1), full = typed >= line.text.length; if (Math.abs(z - (pad.z || 0)) > 1e-4) { pad.z = z; pad.width = Math.round(draw.SHOT[2] * z); pad.height = Math.round(draw.SHOT[3] * z); sig.width = Math.round(255 * z); sig.height = Math.round(50 * z); }
        put($('who'), line.name || '').style.color = story.CAST[line.who]?.c || '#cfe6ee';
        const said = $('said'), stamp = line.text + Math.min(typed | 0, line.text.length); if (said.stamp !== stamp) { said.stamp = stamp; spell(said, line.text, typed | 0); }
        const cap = $('call'); cap.hidden = !more || !full; if (more) put(cap, ui.usingPad ? ui.pad.name(0) : '›');
        const mark = $('tie'), n = line.tie ?? null; if (mark.n !== n) { mark.n = n; mark.style.cssText = n == null ? 'display:none' : draw.tie(n); }
        draw.portrait(pad.getContext('2d'), { name: face.name, mood: face.mood, holo: face.holo, t: face.t, noise: face.hiss }, time, pad.z || .1); draw.signal(sig.getContext('2d'), sig.width, sig.height, time, line.text ? full ? .22 : 1 : .05);
      },
    };
  }

  // What comes after any of the three endings: the years, a page for each thing that was decided; whoever got to the hearts; the credits, with the author's song; and two travellers, when nothing else is expected.
  // It also shows the notebook of whoever went home, in the middle of *One Box*. The words are in story/after.js and story/chapter-ends.js.
  // Seconds: how long the credits take (as long as the song of each one of the two), and how long a page stays for each letter, once it is written.
  const AFTER_PACE = { credits: { hero: 214, heroine: 246 }, hurry: 9, base: 2.1, letter: .034, wait: 5, fade: .9 };
  const HUSH$1 = { gap: 1.5, cut: 1.3, thud: 1 }, strike = t => t.replace(/~([^~]+)~/g, '$1');
  // The author's posts, as the trade names them. The first three are the ones they asked for; the rest, because their name goes in everything.
  const ROLES = () => [lang.tr('Creative Director'), lang.tr('Game Design Director'), lang.tr('Narrative Director'), lang.tr('Art Director'), lang.tr('Programming'), lang.tr('Sound Design')];
  function createAfter(ui) {
    const con = createConsole(ui); let list = [], at = -1, done = null, t = 0, typed = 0, lines = [], hold = 0, y = 0, rush = 0; const now = () => list[at] || {}, $ = q => document.querySelector('.after ' + q), S = () => ui.g.tale;
    // Whoever has been met in this run, with the two of the ship first.
    const met = () => [...story.TWINS, 'synthetic', ...Object.keys(story.CAST).filter(w => !story.TWINS.includes(w) && !['synthetic', 'devourer'].includes(w) && (S().has(w) || w in S().ties))];
    const block = (head, inside) => `<section><h2>${head}</h2>${inside}</section>`, roll = () => `<div class="roll"><img src="${ui.picture('logo.png')}" alt="VeilFarers"><h1>${lang.tr('The Approach')}</h1>${ROLES().map(r => block(r, `<p>${story.AUTHOR}</p>`)).join('')}${block(lang.tr('Aboard'), `<ul>${met().map(w => `<li><i style="${draw.bust(w, 'complicity')}"></i><b>${draw.nameOf$1({ who: w }, S())}${story.TWINS.includes(w) ? ' Marrow' : ''}</b></li>`).join('')}</ul>`)}${block(lang.tr('Music'), story.MUSIC.map(([who, themes]) => `<div class="themes">${themes.map(n => `<p>${n}</p><p>${who}</p>`).join('')}</div>`).join(''))}<small>${lang.tr('With recordings and typefaces by {list}', { list: story.SOURCES.join(' · ') })}</small>${block(lang.tr('Thank you for playing'), '')}</div>`;
    function set() {
      const q = now(), shots = $('.shots'), leaf = $('.leaf'); if (!shots) return; t = 0; typed = 0; y = 0; rush = 0; $('.console').classList.add('hush'); con.clear();
      if (q.kind === 'page') { const p = q.page; if (!shots.lastChild || shots.dataset.of !== p.place) { shots.dataset.of = p.place; shots.insertAdjacentHTML('beforeend', `<div class="shot">${p.place ? scene(data.STAGE[p.place]) : ''}</div>`); while (shots.children.length > 2) shots.firstChild.remove(); } leaf.className = `leaf${p.who ? ' heart' : ''}${p.eyes ? ' eyes' : ''}`; leaf.innerHTML = `${p.eyes ? `<div class="gaze${p.text === '"Fine?"' ? ' near' : ''}"><i></i><i></i></div>` : ''}<div>${p.who ? `<i class="bust" style="${draw.bust(p.who, p.mood)}"></i>` : ''}<small>${p.year ? lang.tr('Year {n}', { n: p.year }) : '&nbsp;'}</small><p></p></div>`; leaf.text = strike(rules.words(S(), p.text)); spell(leaf.querySelector('p'), leaf.text, 0); return; }
      shots.innerHTML = ''; delete shots.dataset.of; leaf.className = 'leaf'; leaf.innerHTML = '';
      if (q.kind === 'credits') { leaf.classList.add('credits'); leaf.innerHTML = roll(); return; }
      if (q.place) shots.innerHTML = `<div class="shot">${scene(data.STAGE[q.place])}</div>`; lines = rules.reel(S(), q.scene); draw.warm(new Set(lines.filter(l => l[2]).map(l => draw.faceOf({ who: l[0], holo: l[3] })))); hold = q.kind === 'far' ? AFTER_PACE.wait : AFTER_PACE.fade;
    }
    function next() { if (at + 1 < list.length) { at++; set(); return; } const f = done; list = []; at = -1; done = null; f?.(); }
    function line() {
      if (!lines.length) { next(); return; } const [who, mood, text, holo] = lines.shift(), off = !who; $('.console').classList.toggle('hush', off && mood !== 'cut'); if (off) { if (mood !== 'gap') ui.audio.play({ type: mood }); if (mood === 'cut') con.say({ who: '', mood: 'neutral', text: '', lost: true }); else con.clear(); hold = HUSH$1[mood]; return; }
      con.say({ who, mood, text, holo, name: draw.nameOf$1({ who }, S()) }); hold = 1.4 + text.length * .045;
    }
    return {
      get sound() { return now().kind === 'credits' ? 'credits' : 'hush'; }, get kind() { return now().kind; },
      // Everything after an ending. `all`: everybody has been woken, in this run or in another one.
      plan(S_, all) { const pages = story.pagesOf(S_).map(page => ({ kind: 'page', page })); return [...pages, ...S_.done === 'order' && all ? [{ kind: 'scene', scene: story.ENDS.extra, place: 'threshold' }] : [], { kind: 'credits' }, { kind: 'far', scene: S_.flags.beacon === 'left' ? story.ENDS.callin : story.ENDS.passby }]; },
      journal: S_ => story.JOURNAL[story.other(S_.flags.stays)].map(page => ({ kind: 'page', page })),
      open(cards, then) { list = cards; at = -1; done = then; },
      html: () => `<div class="after replay"><div class="shots"></div><div class="leaf" role="status"></div><button data-go="afternext" class="tile hear" aria-label="${lang.tr('Go on')}"></button>${panel().replace('class="console"', 'class="console hush"')}${verse()}</div>`,
      settle() { if (at < 0) next(); else set(); },
      // The letters that were left first, and then what comes after it. In the credits it only makes them go faster for a while.
      next() { const q = now(); if (q.kind === 'credits') { rush = rush > 0 ? 0 : 2.6; return; } if (q.kind === 'page') { const all = plain($('.leaf').text).length; if (typed < all) typed = all; else next(); return; } if (con.line?.text && !con.full) con.finish(); else if (t > .4) line(); }, skip: () => next(),
      frame(dt) {
        const q = now(); if (!q.kind || !$('.leaf')) return; t += dt; sing($('.verse'), ui.audio.music);
        if (q.kind === 'page') { const leaf = $('.leaf'), all = plain(leaf.text).length, was = typed | 0; if (t > .5) typed += dt * PACE * .62; if ((typed | 0) !== was) spell(leaf.querySelector('p'), leaf.text, typed | 0); if (typed > all + PACE * .62 * (AFTER_PACE.base + all * AFTER_PACE.letter + (q.page.eyes && q.page.text === '…' ? 2.5 : 0))) next(); return; }
        if (q.kind === 'credits') { const box = $('.roll'), far = box.offsetHeight + innerHeight; rush = Math.max(0, rush - dt); y += dt * far / AFTER_PACE.credits[S().me] * (rush ? AFTER_PACE.hurry : 1); box.style.transform = `translate(-50%,${innerHeight - y}px)`; if (y > far) next(); return; }
        con.frame($('.console').parentNode, dt, true); if ((hold -= con.full ? dt : 0) <= 0) line();
      },
    };
  }

  // The story so far, from the pause: everything that has been said, to be read again, and the tree of what has been decided. It tells what happened and nothing else.
  const HOLO$1 = 1, MINE = 2, safe = t => t.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
  const clock = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  function createRecap(ui) {
    let tab = 0, last = null; const act = (n, more = '') => `<h2>${more}${story.headOf(n)[0]} <small>${story.headOf(n)[1]}</small></h2>`;
    // The button that plays one conversation, or a whole chapter: replay.js.
    const again = (key, what) => `<button class="tile again" data-go="replay" data-scene="${key}" aria-label="${lang.tr('Play {what}', { what })}"></button>`;
    // A line that was the answer of the player has a mark of its own. A call without words is one that nobody picked up.
    const line = S => ([who, mood, text, k]) => { const l = { who, holo: !!(k & HOLO$1) }; if (who === 'note') return `<li class="aside"><span>${slant(safe(rules.words(S, text)))}</span></li>`; return `<li class="${k & MINE ? 'mine' : ''}${text ? '' : ' lost'}"><i style="${draw.bust(text ? draw.faceOf(l) : 'static', mood || 'neutral')}"></i><b style="color:${story.CAST[who]?.c || '#cfe6ee'}">${safe(draw.nameOf$1(l, S))}</b><span>${text ? slant(safe(rules.words(S, text))) : lang.tr('Missed call')}</span></li>`; };
    const talks = S => { let n = 0; return (S.log || []).map((q, i) => { const head = q.c === n ? '' : act(n = q.c, again('c' + q.c, lang.tr('the whole chapter'))), said = q.l.filter(l => l[0]); return said.length ? `${head}<section><h3>${again(i, clock(q.m))}${clock(q.m)}</h3><ul>${said.map(line(S)).join('')}</ul></section>` : head; }).join(''); };
    // The conversations are walked one by one, and what does not fit of one is moved first. True when it has done something.
    function walk(way) {
      const box = $('past'), b = document.activeElement; if (tab || !box?.contains(b) || way !== 'up' && way !== 'down') return false; const all = [...box.querySelectorAll('[data-scene]')], down = way === 'down', of = e => (e.closest('section') || e.parentNode).getBoundingClientRect(), { top, bottom } = box.getBoundingClientRect(), lid = top + (box.querySelector('h2')?.offsetHeight || 0), r = of(b), left = down ? r.bottom - bottom : lid - r.top;
      if (left > 6 && b.closest('section')) { box.scrollTop += (down ? 1 : -1) * Math.min(left + 4, box.clientHeight * .6); return true; }
      const to = all[all.indexOf(b) + (down ? 1 : -1)]; if (!to) return false; to.focus({ preventScroll: true }); const q = of(to); box.scrollTop += down || q.height > bottom - lid ? down ? q.top - lid : q.bottom - bottom + 4 : Math.min(0, q.top - lid); return true;
    }
    // The steps go from left to right. The heights are shares of the column, so the lines need no measuring.
    function tree(S) {
      let from = .5, n = 0; return story.paths(S).map(q => {
        const y = i => (i + .5) / q.ways.length, on = q.ways.findIndex(w => w.on), link = (to, c) => `<path class="${c}" d="M0 ${from * 100}C50 ${from * 100} 50 ${to * 100} 100 ${to * 100}"/>`;
        const out = `<section>${q.chapter === n ? '<h2></h2>' : act(n = q.chapter)}<header><i style="${draw.bust(q.asked)}"></i><p><small>${q.hour}</small><b>${q.title}</b></p></header><div class="fork"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${q.ways.map((w, i) => w.on ? '' : link(y(i), 'off')).join('')}${link(y(on), 'on')}</svg><ul>${q.ways.map(w => `<li class="${w.on ? 'on' : w.say ? '' : 'unknown'}"${w.on ? ' aria-current="true"' : ''}${w.say ? '' : ` aria-label="${lang.tr('Not found yet')}"`}><span>${safe(w.say || '?')}</span></li>`).join('')}</ul></div></section>`; from = y(on); return out;
      }).join('');
    }
    return {
      get tab() { return tab; }, set tab(i) { tab = i; last = null; }, set last(key) { last = key; }, walk,
      html() {
        const S = ui.g.tale, body = tab ? tree(S) : talks(S), note = story.headOf(S.chapter).join(' / ');
        return `<div class="deck"><header class="bar-top"><button data-go="recapback" class="plain slim"><span aria-hidden="true">‹</span> ${lang.tr('Back')}</button><h1>${lang.tr('Story so far')}</h1><p class="note">${note}</p><i class="ribs"></i></header><div class="tabs">${[lang.tr('Conversations'), lang.tr('Decisions')].map((t, i) => `<button class="tile" data-told="${i}" aria-pressed="${i === tab}">${t}</button>`).join('')}</div><div class="glass past"><div id="past" class="${tab ? 'tree" data-roll tabindex="0' : 'talks'}" role="region" aria-label="${tab ? lang.tr('Decisions') : lang.tr('Conversations')}">${body || `<p class="none">${tab ? lang.tr('Nothing decided yet.') : lang.tr('Nobody has said anything yet.')}</p>`}</div></div></div>`;
      },
      // It opens at the latest, or at the one that has just been played, and a wheel moves the tree sideways.
      settle() { const e = $('past'); if (!e) return; const all = e.querySelectorAll('[data-scene]'), b = last == null ? all[all.length - 1] : e.querySelector(`[data-scene="${last}"]`); e.scrollTop = e.scrollHeight; if (last != null && b) e.scrollTop = b.closest('section')?.offsetTop - 60 || 0; (b || e).focus({ preventScroll: true }); e.scrollLeft = e.scrollWidth; if (tab) e.addEventListener('wheel', w => { if (!w.deltaX) { e.scrollLeft += w.deltaY; w.preventDefault(); } }, { passive: false }); },
    };
  }

  // A scene of the story again, as it was: the same faces, gestures, silences and blows, over the picture of the place. It goes on by itself, like a film, or line by line.
  // It only shows what the log of the run keeps (rules/tale.js), so nothing can be decided here.
  const HOLO = 1, HUSH = { gap: rules.PACE.gap, cut: 1.1, thud: .8, lost: 2.4 }, FADE = .7;
  // What is played: one conversation, or all those of a chapter. `key`: the place of the conversation in the log, or 'c' and the chapter.
  const reelOf = (log = [], key) => { const n = key?.[0] === 'c' ? +key.slice(1) : 0; return n ? log.filter(q => q.c === n) : log[+key] ? [log[+key]] : []; };
  function createReplay(ui) {
    const con = createConsole(ui); let reel = [], at = 0, left = [], hold = 0, auto = true, key = null; const $ = c => document.querySelector('.replay .' + c), ear = t => ui.audio.play({ type: t });
    const about = q => `${story.headOf(q.c)[0]} / ${clock(q.m)}`, far = l => !!(l[3] & HOLO), place = q => q.p in data.STAGE ? scene(data.STAGE[q.p]) : '';
    function set() { const q = reel[at], box = $('shots'); if (!box) return; box.insertAdjacentHTML('beforeend', `<div class="shot${q.d ? ' dim' : ''}">${place(q)}</div>`); while (box.children.length > 2) box.firstChild.remove(); $('about').textContent = about(q); $('nth').textContent = reel.length > 1 ? `${at + 1} / ${reel.length}` : ''; }
    function step() {
      if (!left.length) { if (at + 1 < reel.length) { at++; left = [...reel[at].l]; con.clear(); hold = FADE; set(); $('console').classList.add('hush'); return; } reel = []; ui.act('replayback'); return; }
      const l = left.shift(), [who, mood] = l, [text, ...more] = story.boxes(rules.words(ui.g.tale, l[2])), quiet = !who ? mood : text ? '' : 'lost'; if (more.length) left.unshift(...more.map(t => [who, mood, t, l[3]])); $('console').classList.toggle('hush', quiet === 'gap' || quiet === 'thud'); hold = HUSH[quiet] || rules.PACE.base + text.length * rules.PACE.letter;
      if (!quiet) { if (far(l) && con.line?.who !== who) ear('link'); con.say({ who, mood, text, holo: far(l), name: draw.nameOf$1({ who }, ui.g.tale) }); } else if (quiet === 'lost') { ear('ring'); con.say({ who: '', mood: 'neutral', text: '', lost: true, name: lang.tr('Missed call') }); } else { if (quiet !== 'gap') ear(quiet); if (quiet === 'cut') con.say({ who: '', mood: 'neutral', text: '', lost: true }); else con.clear(); }
    }
    return {
      get key() { return key; }, load(k) { key = k; reel = reelOf(ui.g.tale.log, k); at = 0; left = [...reel[0]?.l || []]; hold = FADE; con.clear(); draw.warm(new Set(reel.flatMap(q => q.l.filter(l => l[2]).map(l => draw.faceOf({ who: l[0], holo: far(l) }))))); return !!reel.length; },
      html: () => `<div class="replay"><div class="shots"></div><button data-go="replaynext" class="tile hear" aria-label="${lang.tr('Go on')}"></button><header class="bar-top"><button data-go="replayback" class="plain slim"><span aria-hidden="true">‹</span> ${lang.tr('Back')}</button><p class="note about"></p><p class="note nth"></p><i class="ribs"></i><button data-go="replayauto" class="plain slim auto">${lang.tr(auto ? 'Auto: on' : 'Auto: off')}</button></header>${panel().replace('class="console"', 'class="console hush"')}</div>`,
      settle: set, turn() { auto = !auto; $('auto').textContent = lang.tr(auto ? 'Auto: on' : 'Auto: off'); },
      // The letters that were left first, and then the next line.
      next() { if (!con.full) con.finish(); else step(); },
      frame(dt) { con.frame($('console')?.parentNode, dt, !auto); if (!reel.length) return; hold -= dt; if (hold <= 0 && (auto || !con.line?.text) && con.full) step(); },
    };
  }

  // The bench of Tikka, in the story: her shelves, and under them the console of the visor, where she is heard. What it sells is in rules/bench.js, and what is said, in story/bench.js.
  const grade = id => id in data.BENCH ? data.perkGrade(id) : data.gradeOf(id);
  function createBenchScreen(ui) {
    const W = ui.log.bench; let S = null, how = 'lost', then = null, shelf = 0, shown = 'hull', left = [], turn = 0, quiet = 0; const con = createConsole(ui);
    const awake = () => S.has('kryllian'), what = id => data.PERKS[id] && id in data.BENCH ? { ...data.PERKS[id], icon: ui.icon(id, 'perk-') } : { ...data.WEAPONS[id], icon: ui.icon(id) }, ware = () => W.ware(ui.log.totals.reach), words = t => lang.tr(t, { K: S.names.hero, J: S.names.heroine, W: what(shown).name, me: S.me });
    const coins = n => lang.tr('{n} {n:gate token|gate tokens}', { n }), price = n => `${n}${ui.icon('token')}`;
    // One after another; the last one stays there while the player looks at the shelves.
    function next() { if (!con.full) { con.finish(); return; } if (!left.length) return; const [who, mood, text] = left.shift(), holo = who === 'kryllian' && !awake(); if (who === 'note') { con.say({ who, text: words(text) }); return; } con.say({ who, mood, text: words(text), holo, name: S.names[who] || (holo ? lang.tr('Unknown mechanic') : story.CAST[who].name), tie: who !== S.me && !holo ? S.ties[who] : null }); }
    const speak = list => { left = [...list]; con.finish(); next(); }, one = (list, n) => { const l = list[n % list.length]; speak(Array.isArray(l[0]) ? l : [['kryllian', ...l]]); };
    // The first talk of each kind comes once in a story, and the others take turns.
    function talk() { const mine = story.ownTalk(S, how), say = l => Array.isArray(l) ? [l] : !l.when || l.when(S) ? l.lines.flatMap(say) : []; if (mine) { (S.visits ||= {})[mine.key] = 1; speak(mine.lines.flatMap(say)); return; } const book = (awake() ? story.AWAKE : story.DREAM)[how], key = (awake() ? 'awake-' : 'dream-') + how, n = (S.visits ||= {})[key] || 0, c = { bought: W.bought }; S.visits[key] = n + 1; const flat = l => Array.isArray(l) ? [l] : !l.when || l.when(c) ? l.lines.flatMap(flat) : []; speak(book[n && book.length > 1 ? 1 + (n - 1) % (book.length - 1) : 0].flatMap(flat)); }
    function tile(id) {
      const p = what(id), c = W.cost(id), up = id in data.BENCH, n = up ? W.level(id) : 0, max = up ? data.BENCH[id][0] : 1;
      return `<button data-tier="${grade(id)}" data-ware="${id}" class="tile unit${c ? c > W.tokens ? ' far' : '' : ' full'}" aria-pressed="${id === shown}" aria-label="${p.name}. ${c ? lang.tr('Costs {price}', { price: coins(c) }) : lang.tr('Yours')}">${p.icon}<span>${label(p.name)}${up ? ticks(n, max) : `<small>${lang.tr('Tier {n}', { n: data.ROMAN[p.tier] })}</small>`}</span><em>${c ? price(c) : lang.tr(up ? 'Max' : 'Yours')}</em></button>`;
    }
    function sheet(id) {
      const p = what(id), c = W.cost(id), up = id in data.BENCH, n = up ? W.level(id) : 0, short = c - W.tokens, also = up ? ui.log.level(id) : 0;
      return `<small>${lang.tr(up ? 'Upgrade' : 'Weapon')}<b class="rung">${lang.tr('Tier {n}', { n: data.ROMAN[grade(id)] })}</b></small>${scope(p.icon)}<h2>${p.name}</h2><div class="facts"><p>${!up ? p.text : data.BENCH[id][0] > 1 ? lang.tr('{what} per level', { what: p.say }) : p.say}</p>${up ? `${ticks(n, data.BENCH[id][0])}<small>${lang.tr('Level {n} / {max}', { n, max: data.BENCH[id][0] })}</small>${also ? `<p>${lang.tr('+ level {n} of the main workshop', { n: also })}</p>` : ''}` : ''}</div><div class="go stack">${!c ? `<button disabled>${up ? lang.tr('Complete') : lang.tr('Yours')}</button>` : `<button data-get="${id}"${short > 0 ? ' class="plain"' : ''}>${short > 0 ? lang.tr('Need {price} more', { price: short }) : up ? lang.tr('Level {n}: {price}', { n: n + 1, price: price(c) }) : lang.tr('Buy: {price}', { price: price(c) })}</button>`}<button data-go="benchout" class="plain">${how === 'lost' ? lang.tr('Back to 14:27') : lang.tr('Fly on')}</button></div>`;
    }
    const $ = c => document.querySelector('.bench .' + c);
    return {
      // `how`: 'lost', when the ship has been lost, or 'across', between two regions. `then`: what comes after it.
      open(why, after) { S = ui.g.tale; how = why; then = after; shelf = 0; shown = 'hull'; con.clear(); turn = 0; draw.warm(['kryllian', 'kryllian-holo', 'hero', 'heroine', 'kryx', 'synthetic', ...['lisa-park', 'ethereal', 'volkov', 'nyx'].filter(w => S.has(w)), 'console']); talk(); },
      leave() { const f = then; then = null; f?.(); }, next, get how() { return how; }, get talking() { return !!left.length; }, get shelf() { return shelf; }, set shelf(n) { shelf = n; shown = ware()[n][0]; }, get shown() { return shown; }, set shown(id) { shown = id; },
      // They come in order, by how many of that kind there are already.
      buy(id) { const ok = W.buy(id), kind = story.OF[id] || 'arm'; if (ok) one(story.FITTED[kind], (kind === 'arm' ? W.opened.length : Object.keys(story.OF).filter(k => story.OF[k] === kind).reduce((n, k) => n + W.level(k), 0)) - 1); else one(story.SHORT, turn++); ui.audio.play({ type: ok ? 'perk' : 'locked' }); return ok; },
      html() {
        const all = ware();
        return `<div class="deck bench${awake() ? '' : ' dream'}"><header class="bar-top"><h1>${lang.tr('Workshop')}</h1><p class="note">${awake() ? lang.tr('The hold') : lang.tr('Between one 14:27 and the next')}</p><i class="ribs"></i><p class="bank coins">${ui.icon('token')}${lang.tr('<b>{n}</b> {n:gate token|gate tokens}', { n: W.tokens })}</p></header><div class="split"><div class="stall">${all[1].length ? `<div class="tabs">${[lang.tr('Upgrades'), lang.tr('Weapons')].map((name, i) => `<button data-shelf="${i}" class="tile" aria-pressed="${i === shelf}">${name}</button>`).join('')}</div>` : ''}<div class="grid units" data-scroll>${all[shelf].map(tile).join('')}</div>
      ${panel(`<button data-go="benchnext" class="tile hear" aria-label="${lang.tr('Go on')}"></button>`)}</div><aside class="glass" data-tier="${grade(shown)}">${sheet(shown)}</aside></div></div>`;
      },
      frame(dt) {
        // While something else has the light, what she says goes on by itself, once there has been time to read it.
        quiet = left.length && con.full && document.activeElement !== $('hear') ? quiet + dt : 0; if (quiet > 1.1 + (con.line?.text.length || 0) * .045) { quiet = 0; next(); }
        const more = !!left.length, hear = $('hear'); con.frame($('console')?.parentNode, dt, more); if (!hear) return;
        if (hear.hidden === more) { const had = document.activeElement === hear; hear.hidden = !more; if (had) document.querySelector('.bench .units [aria-pressed=true]')?.focus({ preventScroll: true }); }
      },
    };
  }

  // The ship's log, on black, letter by letter. The first page is signed by the player, and the other one of the two crosses the name out.
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function createDiary() {
    let me = 'hero', page = 1, stage = 'sign', names = { ...story.DEFAULT_NAME }, wrong = '', tale = null;
    // Each letter comes a little after the one before. How a page is written: story/pages.js. A long one goes faster.
    function type(rows, notes) {
      let n = 0; const step = notes.length ? .018 : .032, up = ch => '¹²³'.indexOf(ch) + 1;
      const run = (t, tag = 'span', c = 'run') => { const from = n, words = t.split(' ').map(w => `<span class="word">${[...w].map(ch => `<i style="animation-delay:${(n++ * step).toFixed(2)}s">${up(ch) ? `<sup>${up(ch)}</sup>` : ch}</i>`).join('')}</span>`).join(' '); if (tag === 's') { n += 14; return `<s style="--at:${((from + t.length + 9) * step).toFixed(2)}s">${words}</s>`; } return tag === 'b' ? `<b class="${c}">${words}</b>` : words; };
      const lines = (list, mark) => list.map((row, i) => { const out = `<p>${mark ? run('¹²³'[i]) + ' ' : ''}${row.split(/([~*#][^~*#]+[~*#])/).map(q => !q.trim() ? q : q[0] === '~' ? run(q.slice(1, -1), 's') : q[0] === '*' ? run(q.slice(1, -1), 'b', mate()) : q[0] === '#' ? run(q.slice(1, -1), 'b', 'synthetic') : q.replace(/^(\s*)(.*?)(\s*)$/, (_, a, t, b) => a + run(t) + b)).join('')}</p>`; n += 8; return out; }).join(''); const page = lines(rows); return notes.length ? `${page}<div class="notes">${lines(notes, true)}</div>` : page;
    }
    const mate = () => story.other(me);
    // Who is aboard, by their names, for the page that says so.
    const sheet = () => { const { rows, notes = [] } = story.PAGES[page]({ me: names[me], mate: names[mate()], who: me, S: tale, crew: (tale?.aboard || []).map(w => names[w] || story.CAST[w].name).join(', ') }); return type(rows, notes); };
    return {
      open(who, n, list, S = null) { me = who; page = n; tale = S; names = { ...story.DEFAULT_NAME, ...list }; stage = n === 1 ? 'sign' : 'read'; wrong = ''; if (n === 1) names[me] = (read('name-' + me) || story.DEFAULT_NAME[me]).slice(0, story.NAME_MOST); },
      get signing() { return stage === 'sign'; }, get name() { return names[me]; }, get page() { return page; },
      html: () => `<div class="diary"><small>${story.headOf(page).join(' / ')}</small>${stage === 'sign' ? `<p class="line"><span>${lang.tr("SHIP'S LOG. Captain", { who: me })}</span> <input id="signed" value="${names[me].replace(/[^\p{L}' -]/gu, '')}" maxlength="${story.NAME_MOST}" autocomplete="off" spellcheck="false" aria-label="${lang.tr('Your name')}"></p><p class="wrong" role="status">${wrong ? `<s>${wrong[0]}</s> ${wrong[1]}` : '&nbsp;'}</p><div class="go"><button data-go="sign" class="plain">${lang.tr('Sign')}</button></div>` : `${sheet()}<div class="go"><button data-go="turn" class="plain">${lang.tr('Continue')}</button></div>`}</div>`,
      // True when the name is good. The one of the other is taken, and nobody signs as «Captain».
      sign(text) {
        const t = text.replace(/\s+/g, ' ').trim().slice(0, story.NAME_MOST) || story.DEFAULT_NAME[me], low = t.toLowerCase(); wrong = low === names[mate()].toLowerCase() ? [t, lang.tr("That one's taken.")] : /^(captain|capt\.?|cap)$/.test(low) ? [t, lang.tr('Nice try.')] : '';
        if (wrong) { names[me] = story.DEFAULT_NAME[me]; return false; } names[me] = t; save('name-' + me, t); stage = 'read'; return true;
      },
      // With the pad: up and down turn the last letter, right adds one and left takes one away.
      wheel(way, input) { let t = input.value; if (way === 'left') t = t.slice(0, -1); else if (way === 'right') { if (t.length < story.NAME_MOST) t += t ? 'a' : 'A'; } else { const c = t.at(-1) || 'A', i = LETTERS.indexOf(c.toUpperCase()), q = LETTERS[(Math.max(0, i) + (way === 'up' ? 1 : 25)) % 26]; t = t.slice(0, -1) + (t.length > 1 ? q.toLowerCase() : q); } input.value = t; },
    };
  }

  // The visor of the ship: the author's console with who speaks, in colour if they are aboard and as a hologram if they are in another ship.
  // Two sizes: the big one when everything stops to talk, and the small one while flying. A call only rings: nothing says what the button is for.
  const REST = .3; // letters each second, and how long a line cannot be passed: a button pressed for something else does not eat it
  function createVisor(ui) {
    const root = document.createElement('div'); root.id = 'visor'; root.hidden = true; document.body.append(root);
    root.innerHTML = `<div class="ways" role="group"></div><div class="console" style="background-image:url(${draw.comm('console')})"><canvas class="face"></canvas><b class="who"></b><i class="tie"></i><canvas class="signal"></canvas><p class="said" role="status"></p><kbd class="call"></kbd></div>`;
    const missed = document.createElement('p'); missed.id = 'missed'; missed.hidden = true; document.body.append(missed);
    // A green light on the panel that does something if it is held down. It is all that there is to it.
    const green = document.createElement('div'); green.id = 'green'; green.hidden = true; green.innerHTML = '<i></i><kbd></kbd>'; document.body.append(green); green.addEventListener('pointerdown', e => { e.preventDefault(); ui.input.answer(true); }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { if (!green.hidden) ui.input.answer(false); });
    const part = c => root.querySelector('.' + c), face = part('face'), sig = part('signal'), pen = face.getContext('2d'), ink = sig.getContext('2d'), ways = part('ways'), calm = matchMedia('(prefers-reduced-motion:reduce)'), letters = createLetters(ui.audio);
    let time = 0, line = null, shown = 0, seen = { name: null, holo: false, t: 9 }, asked = null, sel = 0, big = null, tied = null, was = '';
    const put = (c, text) => { const e = part(c); if (e.textContent !== text) e.textContent = text; }, key = () => ui.usingPad ? ui.pad.name(3) : 'E';
    function fit() { const w = part('console').clientWidth, z = w / draw.WIDE * Math.min(2, devicePixelRatio || 1); if (Math.abs(z - (face.z || 0)) < 1e-4 || !w) return; face.z = z; face.width = Math.round(draw.SHOT[2] * z); face.height = Math.round(draw.SHOT[3] * z); sig.width = Math.round(255 * z); sig.height = Math.round(50 * z); }
    function choices(T) { ways.setAttribute('aria-label', lang.tr('Answers')); ways.innerHTML = T.ask.map((o, i) => `<button class="plain" data-say="${i}"><small>${i + 1}</small><span>${slant(o.say || '…')}</span></button>`).join(''); sel = -1; }
    const mark = () => [...ways.children].forEach((b, i) => b.classList.toggle('on', i === sel));
    root.addEventListener('pointerdown', e => { const b = e.target.closest('[data-say]'); e.preventDefault(); ui.answer(b ? +b.dataset.say : 0, !!b); });
    return {
      warm: draw.warm, clear() { root.hidden = missed.hidden = green.hidden = true; line = asked = big = null; seen = { name: null, holo: false, t: 9 }; document.body.classList.remove('talking', 'calling'); $hud(false); },
      get choosing() { return !!asked; }, move(d) { if (!asked) return; sel = sel < 0 ? (d > 0 ? 0 : asked.length - 1) : (sel + d + asked.length) % asked.length; mark(); ui.audio.play({ type: 'hover' }); },
      // What a button does here before the rules hear of it: the letters that were left, all at once. `i`: which answer, or -1 for the one with the light. Returns the answer, or null when there is nothing to press yet.
      ready(g, i, exact) { const T = g.talk; if (g.ring || T?.ring) return 0; if (!T) return null; if (T.ask) return asked ? exact ? i : sel >= 0 ? sel : null : null; if (!T.line) return null; if (T.stop && shown < T.line.text.length) { if (T.t > .12) shown = 1e4; return null; } return T.stop || T.t > REST ? 0 : null; },
      frame(g, dt) {
        const S = g?.tale; document.getElementById('hud').classList.toggle('dead', S?.at === 'dark'); document.getElementById('hud').classList.toggle('peace', !!g?.peace); if (!S) { if (!root.hidden || !missed.hidden) this.clear(); return; } time += dt; const T = g.talk, call = g.ring ? { who: g.ring.who } : T?.ring ? T.ring.mine ? { who: 'kryx', mine: true } : { who: 'devourer' } : null;
        const lost = S.missed && !S.has('kryx') && g.state !== 'told'; missed.hidden = !lost; if (lost && missed.textContent !== lang.tr('1 missed call')) missed.textContent = lang.tr('1 missed call'); if (lost) missed.className = S.at === 'table' ? 'blink' : '';
        const lit = !!S.flags.button && !T?.stop && g.state === 'play'; if (green.hidden === lit) green.hidden = !lit; if (lit) { green.style.setProperty('--held', S.held || 0); const k = green.lastChild; if (k.textContent !== key()) k.textContent = key(); }
        const on = !!(T || call) && g.state !== 'over'; root.hidden = !on; document.body.classList.toggle('talking', on); document.body.classList.toggle('calling', !!call); $hud(!!T?.stop); if (!on) { line = asked = null; seen.name = null; return; }
        const size = T?.stop ? 'big' : 'small'; if (size !== big) { big = size; face.z = 0; } root.className = `${size}${T?.dim ? ' dim' : ''}${T?.line?.who === 'note' && !call ? ' note' : ''}${call ? ' ring' : ''}`; fit();
        // A new line. Whoever comes from another ship enters through the static, and so does whoever is cut.
        const l = call ? null : T.line; if (l !== line) { line = l; shown = 0; if (l) { const name = l.who === 'note' ? seen.name : draw.faceOf(l); if (l.who === 'note') ; else if (name !== seen.name) { seen = { name, holo: l.holo, t: 0, hiss: l.holo ? 1 : 0 }; } else if (l.mood !== seen.mood && !l.holo) seen.t = Math.max(seen.t, .37); if (l.who !== 'note') seen.mood = l.mood; } }
        if (call && seen.name !== 'static') seen = { name: 'static', holo: true, t: 0, hiss: 0 }; seen.t += dt; seen.hiss = T?.off && !call ? 1 : Math.max(0, (seen.hiss || 0) - dt * 3.4); if (T?.off && !call) { seen.name = 'static'; seen.holo = true; line = undefined; }
        if (l) { const from = shown; shown += dt * (calm.matches ? 1e4 : T.stop ? PACE : PACE * 1.5); if (l.who !== 'note') letters(l.who, l.text, from, shown, dt); } const text = l?.text || '', full = shown >= text.length, who = call ? { who: call.who} : l; if (who) put('who', draw.nameOf$1(who, S)); else if (!T?.ask) put('who', ''); part('who').style.color = story.CAST[who?.who]?.c || '#cfe6ee';
        const said = part('said'), body = call ? call.mine ? S.flags.hask ? lang.tr('“Call me after the gate.”') : lang.tr('1 missed call') : call.who === 'devourer' ? '' : lang.tr('calling') : text; const stamp = body + '|' + Math.min(shown | 0, body.length) + !!call; if (stamp !== was) { was = stamp; spell(said, body, call || full ? undefined : shown | 0); }
        const cap = part('call'), press = !!call || T?.stop && l && full && !T.ask; cap.hidden = !press; if (press) { if (cap.textContent !== key()) cap.textContent = key(); cap.className = 'call' + (call ? call.mine ? ' wait' : ' now' : ''); }
        const n = l && l.who !== S.me ? S.ties[l.who] : undefined, box = part('tie'); if (n !== tied) { tied = n; box.style.cssText = n == null ? 'display:none' : draw.tie(n); box.classList.remove('new'); void box.offsetWidth; if (n != null) box.classList.add('new'); }
        const ask = T?.ask || null; if (ask !== asked) { asked = ask; if (ask) choices(T); else ways.innerHTML = ''; } root.classList.toggle('ask', !!ask);
        draw.portrait(pen, { name: seen.name && (seen.name === 'static' || !T?.ask) ? seen.name : seen.name, mood: seen.mood, holo: seen.holo, t: seen.t, noise: seen.hiss }, time, face.z || .1); draw.signal(ink, sig.width, sig.height, time, call ? (!call.mine && time % 1.08 < .55 ? 1 : .08) : l && !full ? 1 : l ? .22 : .05);
      },
    };
  }
  const $hud = on => document.getElementById('hud').classList.toggle('talk', on);

  exports.$ = $;
  exports.LEAVES = LEAVES;
  exports.createAfter = createAfter;
  exports.createAim = createAim;
  exports.createArrival = createArrival;
  exports.createBenchScreen = createBenchScreen;
  exports.createCollection = createCollection;
  exports.createCurtain = createCurtain;
  exports.createDeveloper = createDeveloper;
  exports.createDiary = createDiary;
  exports.createFleet = createFleet;
  exports.createHud = createHud;
  exports.createIcons = createIcons;
  exports.createMerge = createMerge;
  exports.createNotices = createNotices;
  exports.createPadScreen = createPadScreen;
  exports.createPlasma = createPlasma;
  exports.createRanking = createRanking;
  exports.createRecap = createRecap;
  exports.createReplay = createReplay;
  exports.createResults = createResults;
  exports.createRoll = createRoll;
  exports.createRoulette = createRoulette;
  exports.createSongs = createSongs;
  exports.createSpeed = createSpeed;
  exports.createStages = createStages;
  exports.createStory = createStory;
  exports.createStudio = createStudio;
  exports.createTitle = createTitle;
  exports.createUnlock = createUnlock;
  exports.createUpgrades = createUpgrades;
  exports.createVisor = createVisor;
  exports.createWorkshop = createWorkshop;
  exports.desktop = desktop;
  exports.dress = dress;
  exports.isBirth = isBirth;
  exports.load = load;
  exports.read = read;
  exports.save = save;
  exports.wayOut = wayOut;

}));
