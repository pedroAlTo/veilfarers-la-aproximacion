// Starts the game and passes from one screen to another. Each screen is in screens/, the rules in rules/,
// the numbers in data/ and everything that is seen in draw/.
import { intro } from './intro/index.js';
import { spawn, newGame, step, buy, reroll, leaveShop, STEP, target, unveiling } from './rules/game.js';
import { startEvent } from './rules/events.js';
import { createLog } from './rules/hangar.js';
import { SHIPS, UNVEIL, CLOCK, HUNT } from './data/index.js';
import { ZOOMS } from './draw/view.js';
import { createStage } from './draw/stage.js';
import { frame as picture, preview } from './draw/pictures.js';
import { createInput } from './controls/input.js';
import { createPad, moveFocus, pressFocus, roll } from './controls/pad.js';
import { createHid } from './controls/hid.js';
import { FEELS } from './controls/touch.js';
import { createSpeed } from './screens/speed.js';
import { handheld, createFullscreen, hushGestures, holdBack } from './controls/handheld.js';
import { score, dread } from './rules/score.js';
import { $, read, load, save, desktop } from './screens/common.js';
import { createFleet } from './screens/fleet.js';
import { createTitle } from './screens/title.js';
import { createWorkshop } from './screens/workshop.js';
import { createCollection } from './screens/collection.js';
import { createSongs } from './screens/songs.js';
import { placeNow } from './rules/songs.js';
import { createUpgrades } from './screens/upgrades.js';
import { createResults } from './screens/results.js';
import { createIcons } from './screens/icons.js';
import { createPadScreen } from './screens/gamepad.js';
import { createNotices } from './screens/notices.js';
import { createHud } from './screens/hud.js';
import { createPlasma } from './screens/plasma.js';
import { createRoulette } from './screens/roulette.js';
import { createAim } from './screens/aim.js';
import { createStudio } from './screens/studio.js';
import { createMerge, isBirth } from './screens/merge.js';
import { createUnlock } from './screens/unlock.js';
import { wayOut } from './screens/way-out.js';
import { createArrival } from './screens/arrival.js';
import { createCurtain } from './screens/curtain.js';
import { createStages } from './screens/stages.js';
import { createRanking } from './screens/ranking.js';
import { createDeveloper } from './screens/developer.js';
import { trial, summon } from './rules/trial.js';
import { stepTalk, press } from './rules/tale.js';
import { toll } from './rules/tale-save.js';
import { createStory, LEAVES } from './screens/story.js';
import { createRoll } from './screens/roll.js';
import { createAfter } from './screens/after.js';
import { createRecap } from './screens/recap.js';
import { createReplay } from './screens/replay.js';
import { createBenchScreen } from './screens/bench.js';
import { refit } from './rules/bench.js';
import { createDiary } from './screens/diary.js';
import { createVisor } from './screens/visor.js';
import { dress } from './screens/texts.js';
import { tr, lang, guess, READY } from './lang/index.js';

async function start() {
  dress(guess(read('lang'), navigator.languages));
  const canvas = $('stage'), menu = $('menu'), view = await createStage(canvas), icons = createIcons(view.S.icons);
  if (location.hash === '#art') { const fit = () => view.resize(innerWidth, innerHeight); addEventListener('resize', fit); fit(); window.game = { view, studio: createStudio(view) }; return; }
  // What all the screens share.
  const hid = createHid(), ui = { g: null, classic: false, view, menu, picture, preview, won: [], shown: 'vanguard', usingPad: false, input: createInput(canvas, read('feel') == null ? 1 : load('feel')), full: createFullscreen({ on: read('full') !== '0', leave: () => pause() }), audio: intro.audio, hid, pad: createPad({ load: read, save, get: () => { const seen = navigator.getGamepads?.(); return seen && [...seen].some(Boolean) || !hid.pads().length ? seen : hid.pads(); } }), log: createLog(() => read('log'), v => save('log', v)), icon: icons.html, extras: (size = '') => `${['music', 'effects'].map(k => { const v = ui.audio.volume(k); return `<button data-go="${k}" class="plain ${size}">${v ? tr(k === 'music' ? 'Music: {v}/4' : 'Effects: {v}/4', { v }) : tr(k === 'music' ? 'Music: off' : 'Effects: off')}</button>`; }).join('')}<button data-go="mute" class="plain ${size}">${tr(ui.audio.muted ? 'Sound on' : 'Mute')}</button><button data-go="pads" class="plain ${size}">${tr('Gamepad')}</button>${handheld() ? `<button data-go="feel" class="plain ${size}">${tr(['Touch: calm', 'Touch: normal', 'Touch: quick'][ui.input.feel])}</button>` : ''}${ui.full.can ? `<button data-go="full" class="plain ${size}">${tr(ui.full.on ? 'Full screen: on' : 'Full screen: off')}</button>` : ''}` };
  const { input, audio, pad, log } = ui, unlock = ui.unlock = createUnlock(ui), notices = ui.notices = createNotices(ui); ui.toast = notices.toast; const speed = createSpeed(view, ui.toast, q => save('quality', q)); if (read('quality') != null) view.turn(load('quality') - view.quality); const ranking = ui.ranking = createRanking(ui), title = ui.title = createTitle(ui), fleet = createFleet(ui), stages = createStages(ui), upgrades = ui.upgrades = createUpgrades(ui), workshop = createWorkshop(ui), collection = createCollection(ui), songs = createSongs(ui), results = createResults(ui), developer = createDeveloper(ui), padScreen = createPadScreen(ui), hud = createHud(ui), roulette = createRoulette($('fx'), icons, e => audio.play(e)), merge = createMerge(ui.icon, e => audio.play(e)), arrival = createArrival(), curtain = createCurtain(e => audio.play(e), picture), tales = createStory(ui), recap = createRecap(ui), replay = createReplay(ui), bench = createBenchScreen(ui), diary = createDiary(), visor = createVisor(ui), roll = createRoll(), after = createAfter(ui); ui.zoomName = () => tr(['Camera: near', 'Camera: medium', 'Camera: far', 'Camera: very far'][view.zoom]);
  const kept = read('fleet'); view.ship = ui.shown = kept in SHIPS && log.open(kept) ? kept : 'vanguard'; $('pilot').src = picture('pilot.webp'); view.setZoom(read('zoom') == null ? handheld() && Math.min(innerWidth, innerHeight) < 600 ? 1 : 2 : load('zoom')); // only phones start closer
  createPlasma(); const aim = createAim(menu, () => !roulette.busy);
  let screen = 'title', warm = 3, acc = 0, last = 0, guard = 0, ending = 0, tally = 0, mended = 0, workFrom = 'title', wheel = 0, meet = 0, news = [], coming = null, dawn = 0, wrote = 0; const cruise = () => { ui.g = newGame({ seed: 4, ship: view.ship }); view.reset(); }; cruise();
  view.glass = id => hud.spot(id); const fit = () => view.resize(innerWidth, innerHeight); addEventListener('resize', fit); fit(); const focusOn = q => menu.querySelector(q)?.focus({ preventScroll: true });
  function zoomBy(d) { const was = view.zoom; if (view.setZoom(was + d) !== was) { save('zoom', view.zoom); if (screen === 'play') ui.toast(ui.zoomName(), .9); if (screen === 'pause') $('zoomname').textContent = ui.zoomName(); } }

  // The graphics card has dropped the picture (draw/stage.js): the run waits on the pause until it has been painted again. If it takes too long, the browser is not going to give it back.
  let late = 0; view.told = on => { clearTimeout(late); if (on) { ui.toast(tr('The picture is back')); if (screen === 'pause') refresh(); return; } ui.toast(tr('The graphics card has dropped the picture. Painting it again…'), 1e6); late = setTimeout(() => ui.toast(tr('The graphics card does not answer. Close the whole browser and open it again.'), 1e6), 2e4); };

  // The screen that a screen was opened from.
  const under = name => name === 'pads' || name === 'learn' ? under(padScreen.from) : name === 'workshop' || name === 'collection' ? workFrom : ['fleet', 'stages', 'dares', 'ranking', 'controls', 'dev', 'stories', 'diary', 'hour', 'bench', 'after', 'songs'].includes(name) ? 'title' : name;
  const PAGES = { title: () => title.html(), controls: () => title.controls(), wipe: () => title.wipe(), fleet: () => fleet.html(), stages: () => stages.html(), dares: () => stages.levels(), ranking: () => ranking.page(), dev: () => developer.html(), workshop: () => workshop.html(), collection: () => collection.html(), songs: () => songs.html(), pads: () => padScreen.html(), learn: () => padScreen.lesson(), stories: () => tales.html(), diary: () => diary.html(), hour: () => tales.clock(), bench: () => bench.html(), after: () => after.html(), told: () => tales.told(), recap: () => recap.html(), replay: () => replay.html(), abort: () => ui.g.tale ? tales.abort() : results.abort(), pause: () => ui.g.tale ? tales.pause() : results.pause(), over: () => ui.g.classic ? ranking.end() : results.over(), win: () => ui.g.classic ? ranking.end() : results.win(), shop: () => upgrades.html(), merge: () => '', unlock: () => '', arrive: () => '' };
  function show(name, spin) {
    if (name !== 'shop') roulette.stop(); if (name !== 'merge') merge.stop(); if (name !== 'unlock') unlock.stop(); if (name !== 'arrive') arrival.stop(); if (name !== 'songs') songs.stop(); pad.hush(); screen = name; workshop.sure = name === 'workshop' && spin === 'sure'; $('hud').hidden = under(name) === 'title'; menu.className = name + (name === 'shop' || name === 'play' || name === 'arrive' ? '' : ' kit'); if (name === 'play') { menu.innerHTML = ''; document.activeElement?.blur?.(); return; } /* a button that kept the keys would leave the ship without them */
    if (name === 'win' && !ui.trial && !ui.g.classic && (!load('best') || ui.g.time < load('best'))) save('best', ui.g.time); menu.innerHTML = PAGES[name](); wayOut(menu, name); if (name === 'pause') view.map($('bigmap'), ui.g, ui.g.here, 4); if (name === 'learn') padScreen.learn(() => { show('pads'); ui.toast(tr('Buttons saved')); });
    if (name === 'shop') { if (spin) roulette.start(menu.querySelector('.store'), spin, ui.g.offers, () => { guard = performance.now() + 260; focusOn('.offer'); }, ui.g.rich); else roulette.stop(); } if (name === 'diary') { const pen = $('signed'); if (pen) { pen.focus({ preventScroll: true }); pen.select(); } else focusOn('.diary button'); return; } if (name === 'bench' && bench.talking) { focusOn('.hear'); return; } if (name === 'recap') { recap.settle(); return; } if (name === 'replay' || name === 'after') { (name === 'after' ? after : replay).settle(); focusOn('.hear'); return; }
    focusOn(menu.querySelector('.shade') ? '.shade button' : 'button[aria-pressed=true]:not([data-tab]), .slots button, .home nav button, .go button:not(.plain, :disabled)'); menu.scrollTop = 0;
  }
  // Draws the screen again and leaves the chosen button where it was. What has been bought keeps the light on its own tile.
  function refresh(d = document.activeElement?.dataset || {}) { const key = ['go', 'ship', 'perk', 'pick', 'tab', 'item', 'dev', 'stage', 'dare', 'slot', 'ware', 'shelf', 'get', 'told', 'song'].find(k => d[k]), top = menu.scrollTop, list = menu.querySelector('[data-scroll]')?.scrollTop; show(screen); if (key) focusOn(`[data-${key}=${CSS.escape(d[key])}]`); menu.scrollTop = top; if (list) menu.querySelector('[data-scroll]').scrollTop = list; }
  function look(on) { if (on === ui.usingPad) return; ui.usingPad = on; document.body.classList.toggle('pad', on); if (screen === 'controls') refresh(); }
  // A test of the author: straight to it, with a ship that may not be in the hangar yet. Whatever leaves it puts everything back.
  function endTrial() { if (!ui.trial) return; ui.shown = view.ship = ui.trial.was; ui.trial = null; log.trial = log.apart = false; }
  function tryOut() { endTrial(); ui.trial = { was: view.ship }; log.trial = true; view.ship = developer.plan.ship; begin(trial(developer.plan, { seed: Math.floor(Math.random() * 1e6) + 1, perks: log.perks, found: log.found })); }
  function begin(g, map) { ui.g = g; ui.won = []; news = []; notices.clear(); view.reset(); if (map) view.recall(g.here, map); input.reset(); hud.reset(); acc = tally = mended = ending = 0; coming = null; g.events = []; audio.resume(); show('play'); }
  // The story: like a test, it leaves the records of the other modes alone. The red ship always goes in it.
  // `test`: from the Developer screen (rules/tale-trial.js). What it earns and buys lasts as long as the test.
  const tell = (g, map) => { const on = g?.tale.test && ui.trial?.test; if (!on) endTrial(); if (!g) { show('stories'); return; } if (!on) ui.trial = { was: view.ship, tale: true, test: !!g.tale.test }; log.trial = true; log.apart = ui.trial.test; view.ship = g.ship; const S = g.tale; visor.clear(); visor.warm(tales.faces(S)); begin(g, map); wrote = 0; if (opens(S)) log_(S); };
  // A chapter that has not begun yet: its page of the log comes first.
  const opens = S => S.opening || S.chapter === 2 && S.at === 'debt';
  // The same region again: what has been seen of it is not forgotten.
  const rewind = () => { const { here } = ui.g, map = view.chart(here), next = tales.rewind(ui.g); tell(next, next.here === here && map); };
  // Between one 14:27 and the next, and between one region and the next, there is the bench of Tikka.
  const stopBy = (how, then) => curtain.run(() => { visor.clear(); bench.open(how, then); show('bench'); });
  const remember = () => { if (ui.g?.tale && ui.trial?.tale && under(screen) !== 'title' && screen !== 'hour') safely('save', () => tales.keep(ui.g)); };
  // An ending: it is written down, and then comes what is after it, the ship that it leaves and the last card.
  const finale = () => { const S = ui.g.tale, won = log.finish(S.done); visor.clear(); roll.clear(); after.open(after.plan(S, log.everybody), () => curtain.run(() => { if (won.length) { show('unlock'); unlock.start(menu, won, () => show('told')); } else show('told'); })); show('after'); };
  // The log comes before each chapter.
  const log_ = S => { diary.open(S.me, S.chapter, S.names, S); show('diary'); };
  const answer = (i = 0, exact = false) => { const g = ui.g; if (!g.tale || screen !== 'play' || curtain.busy) return false; const n = visor.ready(g, i, exact); if (n == null) return !!g.talk?.stop; g.events = []; const ok = press(g, n); news.push(...g.events); g.events = []; if (ok && g.state === 'play') input.reset(); return ok; }; ui.answer = answer;
  // The way to a run: the ship, the region, how hard it is, and off. With nothing said, what was chosen in each of them.
  function launch(route = [stages.stage], dare = stages.dare) { endTrial(); ui.g = newGame({ seed: Math.floor(Math.random() * 1e6) + 1, route, ship: view.ship, dare, classic: ui.classic, perks: log.perks, found: log.found, known: { devourer: log.totals.devourer, reach: log.totals.reach } }); ui.won = []; news = []; log.meet(ui.g); notices.clear(); notices.count('runs', 1); view.reset(); input.reset(); hud.reset(); acc = 0; tally = mended = 0; coming = null; for (const e of ui.g.events) { notices.react(e); if (e.type === 'stage') coming = e.kind; } ui.g.events = []; if (coming == null) show('play'); else { const kind = coming; coming = null; land(kind); } }
  // The illustration of the region that has just been reached. If a level-up came first, it waits for it.
  const land = kind => { show('arrive'); arrival.start(menu, kind, () => { input.reset(); show('play'); }, ui.g); };
  function arrive() { if (coming != null && ui.g.tale) { const S = ui.g.tale; coming = null; if (S.chapter === 8 && S.zone === 'Y' && !S.read) { S.read = true; curtain.run(() => { visor.clear(); after.open(after.journal(S), () => curtain.run(() => { input.reset(); show('play'); })); show('after'); }); return; } if (opens(S)) { tales.reach(ui.g); stopBy('across', () => { refit(ui.g, tales.how()); visor.warm(tales.faces(S)); log_(S); }); } return; } if (coming == null || curtain.busy || screen !== 'play' || ui.g.state !== 'play') return; const kind = coming; coming = null; curtain.run(() => land(kind)); }
  // From now on the levels with nothing to improve give this, and the run does not stop.
  const always = id => { const i = ui.g.offers?.findIndex(o => o.id === id) ?? -1; if (i < 0 || performance.now() < guard) return; ui.g.auto = id; pick(i); };
  const SIGN = () => { ranking.sign(); audio.play({ type: 'perk' }); refresh({}); focusOn('.go button'); };
  const back = () => { if (workFrom === 'pause') audio.pause(); show(workFrom); }, past = n => { workFrom = screen; recap.tab = n; audio.resume(); show('recap'); };
  // To the first screen from any other. With a run in the air it asks first; between two moments of the story there is nothing to ask, because it is kept.
  function goHome() { if (flying()) { show('abort'); return; } curtain.run(() => { const g = ui.g; if (screen === 'bench' && bench.how === 'lost') tales.rewind(g); else if (g.tale && g.state === 'play') tales.arrived(g); if (ranking.typing) ranking.sign(); endTrial(); cruise(); audio.resume(); ACTS.home(); }); }
  // A run is waiting behind this screen: the pause, an upgrade, or what was opened from them.
  const flying = (name = screen) => name === 'pads' || name === 'learn' ? flying(padScreen.from) : ['workshop', 'collection', 'recap', 'replay'].includes(name) ? flying(workFrom) : name === 'pause' || name === 'shop';
  const ACTS = {
    autorepair: () => always('repair'), autocredit: () => always('credit'), auto() { ui.g.auto = { '': 'repair', repair: 'credit', credit: '' }[ui.g.auto]; refresh(); },
    mute() { audio.toggle(); refresh(); }, music() { audio.turn('music'); refresh(); }, effects() { audio.turn('effects'); refresh(); }, pads() { if (screen !== 'pads' && screen !== 'learn') padScreen.from = screen; pad.stop(); show('pads'); }, padback() { show(padScreen.from); focusOn('[data-go=pads]'); }, learn: () => show('learn'), padreport: () => padScreen.copy(), padchoose: () => padScreen.choose().then(() => screen === 'pads' && refresh()), forget() { pad.forget(); show('pads'); }, shake() { pad.shake = !pad.shake; refresh(); pad.rumble(.5, .5, 180); },
    benchnext: () => bench.next(), benchout: () => bench.leave(), afternext: () => after.next(),
    feel() { input.feel = (input.feel + 1) % FEELS.length; save('feel', input.feel); refresh(); }, full() { save('full', +ui.full.toggle()); refresh(); },
    stories: () => { if (ui.trial) { endTrial(); cruise(); ui.shown = view.ship; } show('stories'); }, tale: () => { const g = tales.resume(); tell(g, g?.saved.spot?.map); }, taleone: () => { diary.open(tales.me, 1, tales.names); show('diary'); }, ...Object.fromEntries(LEAVES.map(([id, n]) => [id, () => tell(tales.from(n))])), taletest: () => { endTrial(); tell(tales.test(developer.tale)); }, rewind: () => { audio.resume(); rewind(); },
    sign() { if (screen !== 'diary') { SIGN(); return; } if (diary.sign($('signed').value)) audio.play({ type: 'perk' }); else audio.play({ type: 'nope' }); show('diary'); }, turn() { if (diary.page === 1) tell(tales.begin()); else { input.reset(); show('play'); } },
    play() { ui.classic = false; show('fleet'); }, classic() { ui.classic = true; show('fleet'); }, stages: () => show('stages'), dares() { stages.aim(); show('dares'); }, ranking: () => show('ranking'),
    collection() { workFrom = screen; audio.resume(); show('collection'); }, talks: () => past(0), paths: () => past(1), recapback() { back(); focusOn(`[data-go=${recap.tab ? 'paths' : 'talks'}]`); }, collectback() { back(); focusOn('[data-go=collection]'); },
    songs: () => show('songs'), listen() { songs.turn(); refresh(); },
    replay: () => show('replay'), replaynext: () => replay.next(), replayauto: () => replay.turn(), replayback() { recap.last = replay.key; show('recap'); },
    workshop() { if (screen !== 'workshop') workFrom = screen; audio.resume(); show('workshop'); }, workback() { back(); focusOn('[data-go=workshop]'); }, refund() { log.refund(); audio.play({ type: 'perk' }); show('workshop'); }, wipeask() { show('wipe'); }, wipe() { log.wipe(); ranking.wipe(); stages.reset(); tales.wipe(); endTrial(); for (const k of ['best', 'fleet', 'stage', 'dare']) save(k, k === 'fleet' ? 'vanguard' : 0); ui.won.length = 0; ui.shown = view.ship = 'vanguard'; ui.g = newGame({ ship: 'vanguard' }); view.reset(); audio.play({ type: 'perk' }); show('title'); ui.toast(tr('Progress reset')); },
    lang() { const next = READY[(READY.indexOf(lang()) + 1) % READY.length]; dress(next); save('lang', next); refresh(); }, zoom() { if (view.zoom === ZOOMS.length - 1) { view.setZoom(0); save('zoom', 0); $('zoomname').textContent = ui.zoomName(); } else zoomBy(1); }, fleet: () => show('fleet'), dev() { if (ui.trial) { endTrial(); cruise(); } audio.resume(); show('dev'); }, trial: tryOut, summon() { summon(ui.g); ACTS.resume(); }, controls: () => show('controls'), quit: () => close(), home() { if (ui.trial || ui.g.classic) { endTrial(); cruise(); } ui.shown = view.ship; show('title'); }, review: () => show('workshop', 'sure'), abortask: () => show('abort'), main: goHome, // What the run had still to note is noted before it is left.
    abort() { const g = ui.g; remember(); if (!ui.trial) { log.meet(g); notices.deeds(g); if (g.kills > tally) notices.count('kills', g.kills - tally); if (g.healed > mended) notices.count('healed', g.healed - mended); } tally = mended = 0; if (g.classic?.score) { g.state = 'over'; audio.resume(); show('over'); return; } endTrial(); cruise(); audio.resume(); ui.shown = view.ship; show('title'); },
    hangar() { endTrial(); cruise(); audio.resume(); show('fleet'); }, start: () => launch(), retry: () => launch(ui.g.route, ui.g.dare), resume() { audio.resume(); input.reset(); show(ui.g.state === 'shop' ? 'shop' : 'play'); },
    reroll() { if (reroll(ui.g)) { audio.play({ type: 'item', kind: 'credit' }); show('shop', 'reroll'); } }, leave() { leaveShop(ui.g); show('play'); },
  };
  // Something has evolved: its two parts melt into it before the run goes on. `then` is where to go afterwards.
  // Notes what has been born, and marks what had never been seen in any run.
  function discover(born) { const fresh = log.meet(ui.g).map(([kind, id]) => kind + id); for (const e of born) e.first = fresh.includes((e.type === 'evolve' ? 'evolution' : 'fusion') + e.id); }
  function evolve(list, then) { show('merge'); merge.start(menu, list, () => show(then)); input.reset(); }
  // From one full screen to another, the curtain falls.
  const FAR = new Set(['play', 'classic', 'stages', 'dares', 'ranking', 'fleet', 'dev', 'trial', 'home', 'abort', 'hangar', 'workshop', 'workback', 'collection', 'collectback', 'talks', 'paths', 'recapback', 'songs', 'replay', 'replayback', 'start', 'retry', 'stories', 'tale', 'taleone', 'taletest', ...LEAVES.map(q => q[0]), 'rewind', 'turn', 'benchout']), TURN = new Set(['mute', 'music', 'effects', 'feel', 'full', 'auto', 'replayauto', 'zoom', 'shake']), BACK = new Set(['home', 'workback', 'collectback', 'recapback', 'replayback', 'padback', 'resume', 'leave', 'main']), act = go => { audio.start(); if (curtain.busy) return; if (go !== 'replaynext' && go !== 'afternext') audio.play({ type: TURN.has(go) ? 'toggle' : BACK.has(go) ? 'back' : 'click' }); if (FAR.has(go) && ACTS[go]) curtain.run(ACTS[go]); else ACTS[go]?.(); };
  function pick(i) { if (screen !== 'shop' || performance.now() < guard) return; if (roulette.busy) { roulette.skip(); return; } const o = ui.g.offers?.[i]; ui.g.events = []; if (!buy(ui.g, i)) return; const born = ui.g.events.filter(isBirth); news.push(...ui.g.events.filter(e => !isBirth(e))); ui.g.events = []; discover(born); if (o.tier === 3) notices.count('diamonds', 1); audio.play({ type: 'item', kind: 'module' }); input.reset(); const then = ui.g.state === 'play' ? 'play' : 'shop'; if (born.length) evolve(born, then); else show(then, ui.g.chain ? 'chain' : undefined); guard = performance.now() + 180; }
  // The tiles of the hangar, the workshop and the collection: one is shown beside them.
  function choose(d) { if (d.who) tales.choose(d.who); else if (d.ship) { ui.shown = d.ship; if (log.open(d.ship)) { view.ship = ui.g.ship = d.ship; save('fleet', d.ship); } } else if (d.pick) workshop.shown = d.pick; else if (d.ware) bench.shown = d.ware; else if (d.shelf) bench.shelf = +d.shelf; else if (d.tab) collection.tab = +d.tab; else if (d.told) recap.tab = +d.told; else if (d.item) collection.item = +d.item; else if (d.song) songs.shown = d.song; else if (d.stage || d.dare) stages.choose(d); else return false; refresh(d); return true; }
  const chosen = d => d.who ? d.who === tales.me : d.ship ? d.ship === ui.shown : d.pick ? d.pick === workshop.shown : d.ware ? d.ware === bench.shown : d.shelf ? +d.shelf === bench.shelf : d.stage ? +d.stage === stages.shown : d.dare ? +d.dare === stages.level : d.song ? d.song === songs.shown : false;
  menu.addEventListener('click', e => { if (curtain.busy) return; if (screen === 'arrive') { arrival.skip(); return; } if (screen === 'merge') { merge.skip(); return; } if (screen === 'unlock') { unlock.skip(); return; } const turn = e.target.closest('[data-turn]')?.dataset.turn.split(':'); if (turn) { spell(+turn[0], +turn[1]); return; } const b = e.target.closest('button'); if (!b || b.disabled) return; if (roulette.busy) roulette.skip(); else if (b.dataset.song) { audio.start(); songs.press(b.dataset.song, !e.detail); refresh({ song: b.dataset.song }); } else if (chosen(b.dataset) && !e.detail) menu.querySelector('.glass .go button:not(:disabled)')?.click(); else if (choose(b.dataset)) { audio.start(); audio.play({ type: 'click' }); } else if (b.dataset.perk) { audio.start(); if (workshop.buy(b.dataset.perk)) refresh({ pick: b.dataset.perk }); else audio.play({ type: 'nope' }); } else if (b.dataset.get) { audio.start(); bench.buy(b.dataset.get); refresh({ ware: b.dataset.get }); } else if (b.dataset.dev) { audio.start(); audio.play({ type: 'click' }); developer.turn(b.dataset.dev); refresh(b.dataset); } else if (b.dataset.buy) pick(+b.dataset.buy); else { if (b.dataset.scene) replay.load(b.dataset.scene); act(b.dataset.go); } });
  menu.addEventListener('mouseover', e => { const b = e.target.closest('button'); if (b && !b.disabled && !b.contains(e.relatedTarget)) audio.play({ type: 'hover' }); });
  // Browsers give no sound until something is pressed; the program can start at once. Out of sight, the music waits.
  if (desktop) audio.start(); else for (const n of ['pointerdown', 'keydown']) addEventListener(n, () => audio.start(), { once: true }); document.addEventListener('visibilitychange', () => { if (document.hidden) audio.pause(); else if (screen !== 'pause') audio.resume(); });
  menu.addEventListener('dblclick', e => { if (e.target.closest('[data-ship], [data-stage], [data-dare]')) menu.querySelector('.glass .go button:not(:disabled)')?.click(); });
  const pause = () => { if (screen === 'play' && (ui.g.state === 'play' || ui.g.state === 'talk')) { remember(); audio.pause(); show('pause'); } }; addEventListener('pagehide', remember); $('bpause').onclick = e => { e.currentTarget.blur(); pause(); }; $('nova').onclick = e => { input.press(); e.currentTarget.blur(); }; $('power').onclick = e => { input.special(); e.currentTarget.blur(); }; addEventListener('blur', () => ui.full.busy || pause());
  // With a finger on the stick, the browser does not give the taps of another as clicks.
  for (const [id, f] of [['bpause', pause], ['nova', () => input.press()], ['power', () => input.special()]]) $(id).addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') f(); }); $('nova').addEventListener('pointerdown', () => input.hold(true)); for (const n of ['pointerup', 'pointercancel', 'blur']) addEventListener(n, () => input.hold(false)); hushGestures([canvas, $('hud')]); document.addEventListener('visibilitychange', () => document.hidden && pause());
  ui.act = act; const goBack = () => { if (screen === 'pause' || screen === 'abort') act('resume'); else if (screen === 'pads') act('padback'); else if (screen === 'dares') act('stages'); else if (screen === 'stages' || screen === 'ranking') act('fleet'); else if (screen === 'fleet' || screen === 'controls' || screen === 'dev' || screen === 'stories' || screen === 'songs') act('home'); else if (screen === 'diary' && diary.page === 1) act('stories'); else if (screen === 'bench') act('benchout'); else if (screen === 'workshop' && workshop.sure) act('workshop'); else if (screen === 'workshop') act('workback'); else if (screen === 'collection') act('collectback'); else if (screen === 'recap') act('recapback'); else if (screen === 'replay') act('replayback'); else if (screen === 'after') after.skip(); else if (screen === 'shop' && performance.now() > guard) act(ui.g.taken ? 'leave' : 'abortask'); };

  holdBack(() => { if (screen === 'title') return false; if (screen === 'play') pause(); else if (['pads', 'abort', 'workshop', 'collection', 'recap', 'replay', 'fleet', 'stages', 'dares', 'ranking', 'controls', 'dev', 'stories', 'diary', 'bench', 'shop', 'after', 'songs'].includes(screen)) goBack(); return true; });

  // The gamepad: in the menus a direction moves, the lower button accepts and the right one goes back.
  const RUMBLE = { clawgrab: [.9, .6, 260], clawslip: [.3, .6, 120], hull: [.8, .5, 180], shield: [.3, .6, 120], nova: [.8, .8, 300], collapse: [.6, .3, 200], boss: [.6, .3, 350], phase: [.6, .5, 300], over: [1, 1, 600], ring: [.35, .1, 420], thud: [.8, .3, 200], blackout: [.9, .6, 700], hum: [.4, .2, 900], crash: [.35, .5, 90], gate: [.8, .8, 500], rail: [.7, .7, 160], found: [.2, .4, 900], unveil: [.7, .9, 350], revive: [1, 1, 500], cross: [.7, .9, 350], wake: [.9, .4, 900], beast: [1, .8, 1200], throb: [.8, .5, 140], beastopen: [.8, .8, 300], slain: [1, 1, 1500] };
  // The tile that is reached with the arrows is shown at once.
  // Three letters for the ranking: up and down turn the one with the light, the others go from one to another.
  const spell = (i, d) => { ranking.turn(i, d); audio.play({ type: 'hover' }); refresh({ slot: String(i) }); };
  const go = way => { const was = document.activeElement, slot = was?.dataset.slot; if (slot && (way === 'up' || way === 'down')) { spell(+slot, way === 'up' ? -1 : 1); return; } if (slot === '2' && way === 'right') { focusOn('[data-go=sign]'); return; } if (was?.matches?.('[data-roll]') && (roll(was, way) || way === 'left' || way === 'right')) return; if (screen === 'recap' && recap.walk(way)) { if (document.activeElement !== was) audio.play({ type: 'hover' }); return; } moveFocus(menu, way); if (document.activeElement !== was) audio.play({ type: 'hover' }); const d = document.activeElement?.dataset; if (d && document.activeElement.getAttribute('aria-pressed') === 'false') choose(d); };
  function usePad(dt) {
    const q = pad.poll(dt), hit = i => q.down.has(i); if (screen === 'pads') padScreen.frame();
    if (q.left) { ui.toast(tr('Gamepad disconnected')); if (screen === 'learn' || screen === 'pads') show('pads'); if (ui.usingPad) pause(); look(false); return q; }
    if (intro.busy) { if (q.used) look(true); if (q.down.size) intro.press(); q.fire = false; return q; } if (curtain.busy) { q.fire = false; return q; } if (q.used) look(true); if (q.joined) { ui.toast(tr(pad.standard || pad.learned ? 'Gamepad connected' : 'Gamepad connected. If a button is wrong, change it in Gamepad')); if (screen === 'controls' || screen === 'pads') refresh(); } if (q.down.size) audio.start(); if (screen === 'learn') return q;
    if (screen === 'play' && ui.g.tale) { if (ui.g.state === 'talk') { if (hit(9)) pause(); else if (hit(0) || hit(3)) answer(0); else if (visor.choosing && (q.nav === 'up' || q.nav === 'down')) visor.move(q.nav === 'up' ? -1 : 1); return q; } if (hit(3)) answer(0); }
    if (screen === 'diary' && diary.signing && q.nav) { diary.wheel(q.nav, $('signed')); return q; } if (screen === 'hour') return q;
    if (screen === 'play') { if (hit(9)) pause(); else if (hit(4)) zoomBy(1); else if (hit(5)) zoomBy(-1); else if (hit(0)) input.press(); else if (hit(2) || hit(7)) input.special(); q.fire = q.on.has(0); return q; } const was = screen;
    if (screen === 'arrive') { if (q.down.size) arrival.skip(); return q; }
    if (screen === 'merge') { if (q.down.size) merge.skip(); return q; } if (screen === 'unlock') { if (q.down.size || q.nav) unlock.skip(); return q; }
    if (roulette.busy) { if (q.down.size) roulette.skip(); } else if (q.nav) { code(q.nav); go(q.nav); } else if ((hit(0) || hit(1)) && code(hit(1) ? 'b' : 'a')) { /* part of the code */ } else if (hit(0)) pressFocus(menu); else if (hit(1) || hit(9) && was !== 'shop') goBack(); return q;
  }
  for (const n of ['pointerdown', 'pointermove']) addEventListener(n, e => { if (n === 'pointerdown' || Math.abs(e.movementX) + Math.abs(e.movementY) > 3) look(false); });
  // The old code, in the hangar: eight directions and two buttons, in either order on a pad because they do not all name them the same way.
  const CODE = 'up up down down left right left right'.split(' '); let typed = [];
  function code(key) { if (screen !== 'fleet' || log.open('bubble')) { typed = []; return false; } if (key === 'b' || key === 'a') { const n = typed.length; if (n < 8 || typed[8] === key || typed.length === 8 && !ui.usingPad && key === 'a') { typed = []; return false; } typed.push(key); if (typed.length === 10) { typed = []; notices.count('code', 1); audio.play({ type: 'unveil', ship: 'bubble' }); ui.shown = view.ship = ui.g.ship = 'bubble'; save('fleet', 'bubble'); refresh({ ship: 'bubble' }); ui.toast(tr('{ship} has joined the hangar', { ship: SHIPS.bubble.name })); } return true; } typed = typed.length >= 8 ? [] : typed; typed.push(key); if (typed.at(-1) !== CODE[typed.length - 1]) typed = key === 'up' ? (typed.length === 3 && typed[1] === 'up' ? ['up', 'up'] : ['up']) : []; return false; }
  const WAY = { ArrowRight: 'right', KeyD: 'right', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowUp: 'up', KeyW: 'up' };
  addEventListener('keydown', e => {
    look(false); if (e.target.closest?.('input')) { if (e.key === 'Enter') { e.preventDefault(); act('sign'); } else if (e.key === 'Escape') goBack(); return; }
    if (screen === 'play' && ui.g.tale && !e.repeat && !['KeyP', 'Escape', 'Tab', 'KeyM'].includes(e.code)) { const talk = ui.g.state === 'talk', n = /^(Digit|Numpad)([1-3])$/.exec(e.code); if (talk) { e.preventDefault(); if (n && visor.choosing) answer(+n[2] - 1, true); else if (visor.choosing && (WAY[e.code] === 'up' || WAY[e.code] === 'down')) visor.move(WAY[e.code] === 'up' ? -1 : 1); else if (['KeyE', 'Enter', 'NumpadEnter', 'Space'].includes(e.code)) answer(0); return; } if (e.code === 'KeyE') { answer(0); return; } }
    if (e.repeat && !WAY[e.code]) return; if (e.code === 'KeyM') { audio.toggle(); return; } if (['-', '+', '=', '−'].includes(e.key)) { zoomBy(e.key === '-' || e.key === '−' ? 1 : -1); return; } const out = ['KeyP', 'Escape', 'Tab'].includes(e.code);
    if (screen === 'arrive') { e.preventDefault(); if (!WAY[e.code] && !e.repeat) arrival.skip(); return; }
    if (screen === 'merge') { e.preventDefault(); merge.skip(); return; } if (screen === 'unlock') { e.preventDefault(); if (!e.repeat) unlock.skip(); return; }
    if (screen === 'play') { if (out) { e.preventDefault(); pause(); } return; } if (screen === 'pause' && out) { e.preventDefault(); act('resume'); return; } if (e.code === 'Escape' && screen === 'learn') { act('pads'); return; } if (e.code === 'Escape' && screen !== 'shop') { goBack(); return; }
    const slot = document.activeElement?.dataset.slot; if (ranking.typing && slot && e.key.length === 1 && ranking.type(+slot, e.key)) { e.preventDefault(); const next = slot === '2' ? null : String(+slot + 1); refresh({ slot: next ?? slot }); if (!next) focusOn('[data-go=sign]'); return; }
    if (screen === 'shop' && roulette.busy) { e.preventDefault(); roulette.skip(); return; } if (screen === 'shop' && e.code === 'Escape') { goBack(); return; } if (screen === 'shop' && /^(Digit|Numpad)[1-5]$/.test(e.code)) { pick(+e.code.slice(-1) - 1); return; } if ((e.code === 'KeyB' || e.code === 'KeyA') && code(e.code === 'KeyB' ? 'b' : 'a')) { e.preventDefault(); return; } if (WAY[e.code]) { e.preventDefault(); if (e.code.startsWith('Arrow') && !e.repeat) code(WAY[e.code]); go(WAY[e.code]); }
  });
  addEventListener('wheel', e => { if (screen !== 'play' || performance.now() < wheel) return; wheel = performance.now() + 160; zoomBy(Math.sign(e.deltaY)); }, { passive: true });

  // What shows the run must never stop it: if a part of the picture fails, the rest goes on, and the failure is told once.
  const told = new Set(), safely = (part, f) => { try { f(); } catch (e) { if (told.has(part)) return; told.add(part); setTimeout(() => { throw e; }); } };
  function play(dt, q) {
    const g = ui.g; if (g.tale && (wrote += dt) > 4) { wrote = 0; remember(); } if ((meet -= dt) <= 0) { meet = 1; safely('log', () => { log.meet(g); notices.deeds(g); }); } speed.frame(dt);
    // On fast screens some frames have no step: the order waits.
    acc += unveiling(g) ? dt * UNVEIL.slow : dt; const ask = acc >= STEP ? input.read(q) : null, all = news; news = []; if (g.state === 'talk') { g.events = []; stepTalk(g, dt); all.push(...g.events); g.events = []; acc = 0; } const t0 = performance.now(); let n = 0; while (acc >= STEP && n++ < 5) { step(g, ask); ask.nova = ask.power = false; all.push(...g.events); acc -= STEP; if (g.state !== 'play') { acc = 0; break; } } if (acc > .1) acc = 0;
    const born = all.filter(isBirth); if (born.length) discover(born); for (const e of all) { if (isBirth(e)) continue; if (ui.usingPad && RUMBLE[e.type]) pad.rumble(...RUMBLE[e.type]); safely('notices', () => notices.react(e)); safely('hud', () => hud.react(e)); if (e.type === 'stage') coming = e.kind; if (e.type === 'saved') { tales.keep(g); log.woke(g.tale.aboard); } if (e.type === 'token') log.bench.earn(e.n); if (e.type === 'cores' && ui.trial?.tale) log.bank(e.n); if (e.type === 'due') log.bench.shown(e.id); } g.events = all; const t1 = performance.now(); safely('view', () => view.draw(g, dt, g.state !== 'talk')); const t2 = performance.now(); g.events = []; safely('hud', () => hud.frame(dt)); safely('visor', () => { visor.frame(g, dt); roll.frame(g); }); notices.frame(dt); speed.note('rules', t1 - t0); speed.note('draw', t2 - t1); speed.note('glass', performance.now() - t2);
    const over = g.state === 'over' || g.state === 'win' || g.state === 'told' || g.state === 'dawn'; if (over && !ending) notices.deeds(g); if (g.kills - tally >= 25 || over && g.kills > tally) { notices.count('kills', g.kills - tally); tally = g.kills; } if (g.healed - mended >= 25 || over && g.healed > mended) { notices.count('healed', g.healed - mended); mended = g.healed; }
    if (g.state === 'shop' && screen === 'play') { guard = performance.now() + 250; show('shop', g.shop); } else if (born.length && screen === 'play' && !over) { evolve(born, 'play'); } if (over && !ending) ending = g.state === 'over' ? 1.5 : .3; if (ending > 0 && (ending -= dt) <= 0) { ending = 0; if (g.tale && (g.state === 'over' || g.state === 'dawn')) { visor.clear(); dawn = g.state === 'dawn' || toll(g) ? 2.4 : 1.5; show('hour'); } else if (g.state === 'told') { if (g.tale.done) curtain.run(finale); else stopBy('across', () => show('told')); } else curtain.run(() => { visor.clear(); show(g.state); }); }
    // A new ship stops everything, once what it comes from has been seen.
    if (screen === 'play' && g.state === 'play' && !curtain.busy && !unveiling(g)) { const list = unlock.due(dt); if (list) { show('unlock'); unlock.start(menu, list, () => { audio.resume(); input.reset(); show('play'); }); return; } } arrive();
  }
  // What is in front of the run, for the music.
  const front = () => screen === 'songs' ? songs.sound : screen === 'after' ? after.sound : screen === 'diary' || screen === 'hour' ? 'hush' : screen === 'bench' ? 'bench' : $('hud').hidden ? 'menu' : screen === 'workshop' || screen === 'collection' ? 'bench' : '';
  function frame(now) {
    requestAnimationFrame(frame); if (view.lost && !curtain.busy) pause(); const dt = Math.min(.1, (now - last) / 1000 || 0); last = now; const q = usePad(dt); notices.always(dt, screen === 'play'); aim.frame(dt); curtain.frame(dt); if (screen !== 'play' && screen !== 'pause' && screen !== 'abort' && screen !== 'shop' && screen !== 'merge') visor.clear(); if (screen === 'hour' && (dawn -= dt) <= 0) { if (ui.g.state === 'dawn') curtain.run(() => { const g = ui.g; tell(tales.morrow(g), view.chart(g.here)); tales.keep(ui.g); }); else stopBy('lost', rewind); } if (screen === 'bench') bench.frame(dt); if (screen === 'replay' && !curtain.busy) replay.frame(dt); if (screen === 'after' && !curtain.busy) after.frame(dt); if (screen === 'shop') roulette.frame(dt); if (screen === 'merge') merge.frame(dt); if (screen === 'unlock') unlock.frame(dt); if (screen === 'arrive' && !curtain.busy) arrival.frame(dt);
    if ((screen === 'play' || ending > 0) && !curtain.busy) play(dt, q); else if (!$('hud').hidden || warm-- > 0) view.draw(ui.g, dt, false); else if (intro.busy) intro.ready(); { const on = front(), now = score(ui.g, on); audio.music.frame(dt, now); if (!ui.trial || ui.trial.tale && !ui.trial.test) songs.hear(dt, now.id, placeNow(ui.g, on)) && screen === 'songs' && refresh(); if (screen === 'songs') songs.frame(menu); if (dread(ui.g) != null) { audio.music.warm(CLOCK); audio.music.warm(HUNT); } }
  }
  window.game = { spawn, get g() { return ui.g; }, set g(v) { ui.g = v; }, step: (n, ask) => { for (let i = 0; i < n; i++) step(ui.g, ask); }, show, view, log, roulette, target, event: startEvent, fresh: o => { ui.g = newGame(o); view.reset(); } }; show('title'); requestAnimationFrame(frame);
  // Opened from docs/direccion-arte: another page chooses the screen and tries styles over the menus.
  if (location.hash === '#ui') { const look = document.head.appendChild(document.createElement('style')); let shown = 'title'; addEventListener('message', ({ data: m }) => { if (m?.kind !== 'vf-ui') return; look.textContent = String(m.css || ''); if (m.screen !== shown && ['title', 'fleet', 'workshop', 'collection'].includes(m.screen)) { show(shown = m.screen); document.activeElement?.blur(); } }); parent.postMessage({ kind: 'vf-ui-ready' }, '*'); }
}
start().catch(e => { intro.drop(); $('menu').innerHTML = `<p style="margin:auto;max-width:40ch">${tr('The game could not start. Try Chrome, Edge or Firefox.')}<br><small>${String(e.message || e)}</small></p>`; throw e; });
