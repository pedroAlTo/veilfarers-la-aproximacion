define(['./rules', './data', './draw', './controls', './sound', './screens'], (function (rules, data, draw, controls, sound, screens) { 'use strict';

  // Starts the game and passes from one screen to another. Each screen is in screens/, the rules in rules/,
  // the numbers in data/ and everything that is seen in draw/.

  async function start() {
    const canvas = screens.$('stage'), menu = screens.$('menu'), view = draw.createView(canvas, await draw.createArt()), icons = screens.createIcons(view.S.icons);
    if (location.hash === '#art') { const fit = () => view.resize(innerWidth, innerHeight); addEventListener('resize', fit); fit(); window.game = { view, studio: screens.createStudio(view) }; return; }
    // What all the screens share.
    const hid = controls.createHid(), ui = { g: null, view, menu, picture: draw.frame, won: [], shown: 'vanguard', usingPad: false, input: controls.createInput(canvas, screens.read('feel') == null ? 1 : screens.load('feel')), full: controls.createFullscreen({ on: screens.read('full') !== '0', leave: () => pause() }), audio: sound.createAudio(), hid, pad: controls.createPad({ load: screens.read, save: screens.save, get: () => { const seen = navigator.getGamepads?.(); return seen && [...seen].some(Boolean) || !hid.pads().length ? seen : hid.pads(); } }), log: rules.createLog(() => screens.read('log'), v => screens.save('log', v)), icon: icons.html, extras: (size = '') => `<button data-go="mute" class="plain ${size}">${ui.audio.muted ? 'Sound on' : 'Mute'}</button><button data-go="pads" class="plain ${size}">Gamepad</button>${controls.handheld() ? `<button data-go="feel" class="plain ${size}">Touch: ${controls.FEELS[ui.input.feel][0].toLowerCase()}</button>` : ''}${ui.full.can ? `<button data-go="full" class="plain ${size}">Full screen: ${ui.full.on ? 'on' : 'off'}</button>` : ''}` };
    const { input, audio, pad, log } = ui, notices = ui.notices = screens.createNotices(ui); ui.toast = notices.toast; const title = ui.title = screens.createTitle(ui), fleet = screens.createFleet(ui), upgrades = ui.upgrades = screens.createUpgrades(ui), workshop = screens.createWorkshop(ui), collection = screens.createCollection(ui), results = screens.createResults(ui), padScreen = screens.createPadScreen(ui), hud = screens.createHud(ui), roulette = screens.createRoulette(screens.$('fx'), icons, e => audio.play(e)), merge = screens.createMerge(ui.icon, e => audio.play(e)), arrival = screens.createArrival();
    const kept = screens.read('fleet'); view.ship = ui.shown = kept in data.SHIPS && log.open(kept) ? kept : 'vanguard'; screens.$('pilot').src = draw.frame('pilot.webp'); view.setZoom(screens.read('zoom') == null ? controls.handheld() && Math.min(innerWidth, innerHeight) < 600 ? 1 : 2 : screens.load('zoom')); // only phones start closer
    const aim = screens.createAim(menu, () => !roulette.busy);
    let screen = 'title', warm = 3, acc = 0, last = 0, guard = 0, ending = 0, slow = 0, tally = 0, workFrom = 'title', wheel = 0, meet = 0, news = [], coming = null; const cruise = () => { ui.g = rules.newGame({ seed: 4, ship: view.ship }); view.reset(); }; cruise();
    const fit = () => view.resize(innerWidth, innerHeight); addEventListener('resize', fit); fit(); const focusOn = q => menu.querySelector(q)?.focus({ preventScroll: true });
    function zoomBy(d) { const was = view.zoom; if (view.setZoom(was + d) !== was) { screens.save('zoom', view.zoom); if (screen === 'play') notices.banner(`Camera: ${draw.ZOOMS[view.zoom][1].toLowerCase()}`, '', '', .9); if (screen === 'pause') screens.$('zoomname').textContent = draw.ZOOMS[view.zoom][1]; } }

    // The screen that a screen was opened from.
    const under = name => name === 'pads' || name === 'learn' ? under(padScreen.from) : name === 'workshop' || name === 'collection' ? workFrom : name === 'fleet' || name === 'controls' ? 'title' : name;
    const PAGES = { title: () => title.html(), controls: () => title.controls(), fleet: () => fleet.html(), workshop: () => workshop.html(), collection: () => collection.html(), pads: () => padScreen.html(), learn: () => padScreen.lesson(), pause: () => results.pause(), over: () => results.over(), win: () => results.win(), shop: () => upgrades.html(), merge: () => '', arrive: () => '' };
    function show(name, spin) {
      if (name !== 'shop') roulette.stop(); if (name !== 'merge') merge.stop(); if (name !== 'arrive') arrival.stop(); pad.hush(); screen = name; workshop.sure = name === 'workshop' && spin === 'sure'; screens.$('hud').hidden = under(name) === 'title'; menu.className = name + (name === 'shop' || name === 'play' || name === 'arrive' ? '' : ' kit'); screens.$('banner').hidden = name !== 'play'; if (name === 'play') { menu.innerHTML = ''; return; }
      if (name === 'win' && (!screens.load('best') || ui.g.time < screens.load('best'))) screens.save('best', ui.g.time); menu.innerHTML = PAGES[name](); if (name === 'pause') view.map(screens.$('bigmap'), ui.g, ui.g.here, 4); if (name === 'learn') padScreen.learn(() => { show('pads'); ui.toast('Buttons saved'); });
      if (name === 'shop') { if (spin) roulette.start(menu.querySelector('.store'), spin, ui.g.offers, () => { guard = performance.now() + 260; focusOn('.offer'); }, ui.g.rich); else roulette.stop(); } focusOn(menu.querySelector('.shade') ? '.shade button' : 'button[aria-pressed=true]:not([data-tab]), .home nav button, .go button:not(.plain, :disabled)'); menu.scrollTop = 0;
    }
    // Draws the screen again and leaves the chosen button where it was.
    function refresh(d = document.activeElement?.dataset || {}) { const key = ['go', 'ship', 'perk', 'pick', 'tab', 'item'].find(k => d[k]), top = menu.scrollTop, list = menu.querySelector('[data-scroll]')?.scrollTop; show(screen); if (key) focusOn(`[data-${key}=${CSS.escape(d[key])}]`); menu.scrollTop = top; if (list) menu.querySelector('[data-scroll]').scrollTop = list; }
    function look(on) { if (on === ui.usingPad) return; ui.usingPad = on; document.body.classList.toggle('pad', on); if (screen === 'controls') refresh(); }
    function launch(route) { ui.g = rules.newGame({ seed: Math.floor(Math.random() * 1e6) + 1, route, ship: view.ship, hard: !!screens.load('hard'), perks: log.perks, found: log.found, known: { devourer: log.totals.devourer, reach: log.totals.reach } }); ui.won = []; news = []; log.meet(ui.g); notices.clear(); notices.count('runs', 1); view.reset(); input.reset(); hud.reset(); acc = 0; tally = 0; coming = null; for (const e of ui.g.events) { notices.react(e); if (e.type === 'stage') coming = e.kind; } show('play'); arrive(); }
    // The illustration of the region that has just been reached. If a level-up came first, it waits for it.
    function arrive() { if (coming == null || screen !== 'play' || ui.g.state !== 'play') return; const kind = coming; coming = null; show('arrive'); arrival.start(menu, kind, () => { input.reset(); show('play'); }); }
    // From now on the levels with nothing to improve give this, and the run does not stop.
    const always = id => { const i = ui.g.offers?.findIndex(o => o.id === id) ?? -1; if (i < 0 || performance.now() < guard) return; ui.g.auto = id; pick(i); };
    const ACTS = {
      autorepair: () => always('repair'), autocredit: () => always('credit'), auto() { ui.g.auto = { '': 'repair', repair: 'credit', credit: '' }[ui.g.auto]; refresh(); },
      mute() { audio.toggle(); refresh(); }, pads() { if (screen !== 'pads' && screen !== 'learn') padScreen.from = screen; pad.stop(); show('pads'); }, padback() { show(padScreen.from); focusOn('[data-go=pads]'); }, learn: () => show('learn'), padreport: () => padScreen.copy(), padchoose: () => padScreen.choose().then(() => screen === 'pads' && refresh()), forget() { pad.forget(); show('pads'); }, shake() { pad.shake = !pad.shake; refresh(); pad.rumble(.5, .5, 180); },
      feel() { input.feel = (input.feel + 1) % controls.FEELS.length; screens.save('feel', input.feel); refresh(); }, full() { screens.save('full', +ui.full.toggle()); refresh(); },
      hard() { screens.save('hard', screens.load('hard') ? 0 : 1); refresh(); }, collection() { workFrom = screen; show('collection'); }, collectback() { show(workFrom); focusOn('[data-go=collection]'); },
      workshop() { if (screen !== 'workshop') workFrom = screen; show('workshop'); }, workback() { show(workFrom); focusOn('[data-go=workshop]'); }, refund() { log.refund(); audio.play({ type: 'perk' }); show('workshop'); },
      zoom() { if (view.zoom === draw.ZOOMS.length - 1) { view.setZoom(0); screens.save('zoom', 0); screens.$('zoomname').textContent = draw.ZOOMS[0][1]; } else zoomBy(1); }, fleet: () => show('fleet'), controls: () => show('controls'), home() { ui.shown = view.ship; show('title'); }, review: () => show('workshop', 'sure'), hangar() { cruise(); audio.resume(); show('fleet'); }, start: () => launch(), retry: () => launch(ui.g.route), resume() { audio.resume(); input.reset(); show('play'); },
      reroll() { if (rules.reroll(ui.g)) { audio.play({ type: 'item', kind: 'credit' }); show('shop', 'reroll'); } }, leave() { rules.leaveShop(ui.g); show('play'); },
    };
    // Something has evolved: its two parts melt into it before the run goes on. `then` is where to go afterwards.
    // Notes what has been born, and marks what had never been seen in any run.
    function discover(born) { const fresh = log.meet(ui.g).map(([kind, id]) => kind + id); for (const e of born) e.first = fresh.includes((e.type === 'evolve' ? 'evolution' : 'fusion') + e.id); }
    function evolve(list, then) { show('merge'); merge.start(menu, list, () => show(then)); input.reset(); }
    const act = go => { audio.start(); ACTS[go]?.(); };
    function pick(i) { if (screen !== 'shop' || performance.now() < guard) return; if (roulette.busy) { roulette.skip(); return; } const o = ui.g.offers?.[i]; ui.g.events = []; if (!rules.buy(ui.g, i)) return; const born = ui.g.events.filter(screens.isBirth); news.push(...ui.g.events.filter(e => !screens.isBirth(e))); ui.g.events = []; discover(born); if (o.tier === 3) notices.count('diamonds', 1); audio.play({ type: 'item', kind: 'module' }); input.reset(); const then = ui.g.state === 'play' ? 'play' : 'shop'; if (born.length) evolve(born, then); else show(then); guard = performance.now() + 180; }
    // The tiles of the hangar, the workshop and the collection: one is shown beside them.
    function choose(d) { if (d.ship) { ui.shown = d.ship; if (log.open(d.ship)) { view.ship = ui.g.ship = d.ship; screens.save('fleet', d.ship); } } else if (d.pick) workshop.shown = d.pick; else if (d.tab) collection.tab = +d.tab; else if (d.item) collection.item = +d.item; else return false; refresh(d); return true; }
    const chosen = d => d.ship ? d.ship === ui.shown : d.pick ? d.pick === workshop.shown : false;
    menu.addEventListener('click', e => { if (screen === 'arrive') { arrival.skip(); return; } if (screen === 'merge') { merge.skip(); return; } const b = e.target.closest('button'); if (!b || b.disabled) return; if (roulette.busy) roulette.skip(); else if (chosen(b.dataset) && !e.detail) menu.querySelector('.glass .go button:not(:disabled)')?.click(); else if (choose(b.dataset)) audio.start(); else if (b.dataset.perk) { audio.start(); if (workshop.buy(b.dataset.perk)) refresh(); } else if (b.dataset.buy) pick(+b.dataset.buy); else act(b.dataset.go); });
    menu.addEventListener('dblclick', e => { if (e.target.closest('[data-ship]') && log.open(ui.shown)) act('start'); });
    const pause = () => { if (screen === 'play' && ui.g.state === 'play') { audio.pause(); show('pause'); } }; screens.$('bpause').onclick = pause; screens.$('nova').onclick = e => { input.press(); e.currentTarget.blur(); }; addEventListener('blur', () => ui.full.busy || pause());
    // With a finger on the stick, the browser does not give the taps of another as clicks.
    for (const [id, f] of [['bpause', pause], ['nova', () => input.press()]]) screens.$(id).addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') f(); }); controls.hushGestures([canvas, screens.$('hud')]); document.addEventListener('visibilitychange', () => document.hidden && pause());
    const goBack = () => { if (screen === 'pause') act('resume'); else if (screen === 'pads') act('padback'); else if (screen === 'fleet' || screen === 'controls') act('home'); else if (screen === 'workshop' && workshop.sure) act('workshop'); else if (screen === 'workshop') act('workback'); else if (screen === 'collection') act('collectback'); else if (screen === 'shop' && ui.g.taken) act('leave'); };

    controls.holdBack(() => { if (screen === 'title') return false; if (screen === 'play') pause(); else if (['pads', 'workshop', 'collection', 'fleet', 'controls'].includes(screen)) goBack(); return true; });

    // The gamepad: in the menus a direction moves, the lower button accepts and the right one goes back.
    const RUMBLE = { hull: [.8, .5, 180], shield: [.3, .6, 120], nova: [.8, .8, 300], collapse: [.6, .3, 200], boss: [.6, .3, 350], phase: [.6, .5, 300], over: [1, 1, 600], gate: [.8, .8, 500], rail: [.7, .7, 160], found: [.2, .4, 900], unveil: [.7, .9, 350], revive: [1, 1, 500], cross: [.7, .9, 350], wake: [.9, .4, 900], beast: [1, .8, 1200], beastopen: [.8, .8, 300], slain: [1, 1, 1500] };
    // The tile that is reached with the arrows is shown at once.
    const go = way => { controls.moveFocus(menu, way); const d = document.activeElement?.dataset; if (d && document.activeElement.getAttribute('aria-pressed') === 'false') choose(d); };
    function usePad(dt) {
      const q = pad.poll(dt), hit = i => q.down.has(i); if (screen === 'pads') padScreen.frame();
      if (q.left) { ui.toast('Gamepad disconnected'); if (screen === 'learn' || screen === 'pads') show('pads'); if (ui.usingPad) pause(); look(false); return q; }
      if (q.used) look(true); if (q.joined) { ui.toast(pad.standard || pad.learned ? 'Gamepad connected' : 'Gamepad connected. If a button is wrong, change it in Gamepad'); if (screen === 'controls' || screen === 'pads') refresh(); } if (q.down.size) audio.start(); if (screen === 'learn') return q;
      if (screen === 'play') { if (hit(9)) pause(); else if (hit(4)) zoomBy(1); else if (hit(5)) zoomBy(-1); else if (hit(0) || hit(2) || hit(7)) input.press(); return q; } const was = screen;
      if (screen === 'arrive') { if (q.down.size) arrival.skip(); return q; }
      if (screen === 'merge') { if (q.down.size) merge.skip(); return q; }
      if (roulette.busy) { if (q.down.size) roulette.skip(); } else if (q.nav) { code(q.nav); go(q.nav); } else if ((hit(0) || hit(1)) && code(hit(1) ? 'b' : 'a')) ; else if (hit(0)) controls.pressFocus(menu); else if (hit(1) || hit(9) && was !== 'shop') goBack(); return q;
    }
    for (const n of ['pointerdown', 'pointermove']) addEventListener(n, e => { if (n === 'pointerdown' || Math.abs(e.movementX) + Math.abs(e.movementY) > 3) look(false); });
    // The old code, in the hangar: eight directions and two buttons, in either order on a pad because they do not all name them the same way.
    const CODE = 'up up down down left right left right'.split(' '); let typed = [];
    function code(key) { if (screen !== 'fleet' || log.open('bubble')) { typed = []; return false; } if (key === 'b' || key === 'a') { const n = typed.length; if (n < 8 || typed[8] === key || typed.length === 8 && !ui.usingPad && key === 'a') { typed = []; return false; } typed.push(key); if (typed.length === 10) { typed = []; notices.count('code', 1); audio.play({ type: 'unveil', ship: 'bubble' }); ui.shown = view.ship = ui.g.ship = 'bubble'; screens.save('fleet', 'bubble'); refresh({ ship: 'bubble' }); ui.toast('Bubblefin has joined the hangar'); } return true; } typed = typed.length >= 8 ? [] : typed; typed.push(key); if (typed.at(-1) !== CODE[typed.length - 1]) typed = key === 'up' ? (typed.length === 3 && typed[1] === 'up' ? ['up', 'up'] : ['up']) : []; return false; }
    const WAY = { ArrowRight: 'right', KeyD: 'right', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowUp: 'up', KeyW: 'up' };
    addEventListener('keydown', e => {
      look(false); if (e.repeat && !WAY[e.code]) return; if (e.code === 'KeyM') { audio.toggle(); return; } if (['-', '+', '=', '−'].includes(e.key)) { zoomBy(e.key === '-' || e.key === '−' ? 1 : -1); return; } const out = ['KeyP', 'Escape', 'Tab'].includes(e.code);
      if (screen === 'arrive') { e.preventDefault(); if (!WAY[e.code] && !e.repeat) arrival.skip(); return; }
      if (screen === 'merge') { e.preventDefault(); merge.skip(); return; }
      if (screen === 'play') { if (out) { e.preventDefault(); pause(); } return; } if (screen === 'pause' && out) { e.preventDefault(); act('resume'); return; } if (e.code === 'Escape' && screen === 'learn') { act('pads'); return; } if (e.code === 'Escape' && screen !== 'shop') { goBack(); return; }
      if (screen === 'shop' && roulette.busy) { e.preventDefault(); roulette.skip(); return; } if (screen === 'shop' && /^(Digit|Numpad)[1-5]$/.test(e.code)) { pick(+e.code.slice(-1) - 1); return; } if ((e.code === 'KeyB' || e.code === 'KeyA') && code(e.code === 'KeyB' ? 'b' : 'a')) { e.preventDefault(); return; } if (WAY[e.code]) { e.preventDefault(); if (e.code.startsWith('Arrow') && !e.repeat) code(WAY[e.code]); go(WAY[e.code]); }
    });
    addEventListener('wheel', e => { if (screen !== 'play' || performance.now() < wheel) return; wheel = performance.now() + 160; zoomBy(Math.sign(e.deltaY)); }, { passive: true });

    function play(dt, q) {
      const g = ui.g; if ((meet -= dt) <= 0) { meet = 1; log.meet(g); } slow += ((dt > .026) - slow) * .015; if (slow > .7) { slow = 0; view.lower(); }
      // On fast screens some frames have no step: the order waits.
      acc += rules.unveiling(g) ? dt * data.UNVEIL.slow : dt; const ask = acc >= rules.STEP ? input.read(q) : null, all = news; news = []; let n = 0; while (acc >= rules.STEP && n++ < 5) { rules.step(g, ask); ask.nova = false; all.push(...g.events); acc -= rules.STEP; if (g.state !== 'play') { acc = 0; break; } } if (acc > .1) acc = 0;
      const born = all.filter(screens.isBirth); if (born.length) discover(born); for (const e of all) { if (screens.isBirth(e)) continue; if (ui.usingPad && RUMBLE[e.type]) pad.rumble(...RUMBLE[e.type]); notices.react(e); if (e.type === 'stage') coming = e.kind; } g.events = all; view.draw(g, dt); g.events = []; hud.frame(dt); notices.frame(dt);
      const over = g.state === 'over' || g.state === 'win'; if (g.kills - tally >= 25 || over && g.kills > tally) { notices.count('kills', g.kills - tally); tally = g.kills; }
      if (g.state === 'shop' && screen === 'play') { guard = performance.now() + 250; show('shop', g.shop); } else if (born.length && screen === 'play' && !over) { evolve(born, 'play'); } if (over && !ending) ending = g.state === 'over' ? 1.5 : .3; if (ending > 0 && (ending -= dt) <= 0) { ending = 0; show(g.state); } arrive();
    }
    function frame(now) {
      requestAnimationFrame(frame); const dt = Math.min(.1, (now - last) / 1000 || 0); last = now; const q = usePad(dt); notices.always(dt); aim.frame(dt); if (screen === 'shop') roulette.frame(dt); if (screen === 'merge') merge.frame(dt); if (screen === 'arrive') arrival.frame(dt);
      if (screen === 'play' || ending > 0) play(dt, q); else if (!screens.$('hud').hidden || warm-- > 0) view.draw(ui.g, dt, false); audio.mood(screens.$('hud').hidden ? 0 : rules.boss(ui.g) ? 2 : 1);
    }
    window.game = { get g() { return ui.g; }, set g(v) { ui.g = v; }, step: (n, ask) => { for (let i = 0; i < n; i++) rules.step(ui.g, ask); }, show, view, log, roulette, target: rules.target, event: rules.startEvent, fresh: o => { ui.g = rules.newGame(o); view.reset(); } }; show('title'); requestAnimationFrame(frame);
    // Opened from docs/direccion-arte: another page chooses the screen and tries styles over the menus.
    if (location.hash === '#ui') { const look = document.head.appendChild(document.createElement('style')); let shown = 'title'; addEventListener('message', ({ data: m }) => { if (m?.kind !== 'vf-ui') return; look.textContent = String(m.css || ''); if (m.screen !== shown && ['title', 'fleet', 'workshop', 'collection'].includes(m.screen)) { show(shown = m.screen); document.activeElement?.blur(); } }); parent.postMessage({ kind: 'vf-ui-ready' }, '*'); }
  }
  start().catch(e => { screens.$('menu').innerHTML = `<p style="margin:auto;max-width:40ch">The game could not start. Try Chrome, Edge or Firefox.<br><small>${String(e.message || e)}</small></p>`; throw e; });

}));
