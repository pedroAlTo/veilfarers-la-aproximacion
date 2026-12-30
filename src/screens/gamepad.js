// The gamepad screen: what the browser sees right now, what each button does and how to change it.
import { tr } from '../lang/index.js';
const LEARN = { 0: () => tr('Power and accept'), 1: () => tr('Back'), 4: () => tr('Zoom out'), 5: () => tr('Zoom in'), 9: () => tr('Pause') };
const safe = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
// The words for each case. Also used by the tests.
const mode = () => tr('8BitDo: turn it off and hold <b>Start + X</b> to turn it on, or set its switch to <b>X</b>. Windows must see it as an Xbox controller.'), ALONE = /^(Meta|Alt|Control|Shift|OS)|^(PrintScreen|Tab|Escape|F\d+)$/; // keys of Windows, not of a gamepad
export function diagnose({ state, pads, secure = true, keys = [], hand = false }) {
  keys = keys.filter(k => !ALONE.test(k));
  if (state !== 'ok' && !secure) return { look: 'bad', text: tr('Browsers only allow gamepads on pages that are on this computer or use https. Open <b>index.html</b> from its folder.') };
  if (state === 'blocked') return { look: 'bad', text: tr('This window does not allow gamepads. Open <b>index.html</b> in Chrome, Edge or Firefox, not in a preview.') };
  if (state === 'missing') return { look: 'bad', text: tr('This browser does not support gamepads. Open <b>index.html</b> in Chrome, Edge or Firefox.') };
  if (!pads.length && keys.length) return { look: 'wait', text: tr('The browser receives keys ({keys}) but no gamepad.', { keys: keys.join(', ') }), steps: [tr('If you are pressing the gamepad and not the keyboard, another program is turning it into a keyboard. It is usually Steam: close it from its icon next to the clock.'), tr('In Steam you can also turn it off for good: Settings, Controller, Steam Input.'), tr('Then reload the page and press a button.')] };
  if (!pads.length) return { look: 'wait', text: tr('Nothing yet. Press a button on the gamepad: browsers hide it until then.'), steps: [tr('Check that it is on and connected, by cable or Bluetooth.'), tr('Click on this page and press a button, not just the stick.'), mode(), ...(hand ? [tr('Still nothing? Press <b>{button}</b> below and pick it from the list.', { button: tr('Choose gamepad') })] : []), tr('Close Steam: it can take over the gamepad and turn it into a keyboard.'), tr('If you just plugged it in, reload the page.'), tr('If it stays the same, press Copy report.')] };
  return { look: 'good', text: tr(pads.length > 1 ? 'The browser sees several gamepads. The last one you touch is in charge.' : 'The browser sees the gamepad.') };
}
export function createPadScreen(ui) {
  const { pad } = ui; let from = 'title', shot = '', keys = [], events = 0, chosen = '';
  // Some programs turn the gamepad into a keyboard: what arrives while this screen is open is shown.
  addEventListener('gamepadconnected', () => events++); addEventListener('keydown', e => { if (document.getElementById('seen') && !e.repeat && e.code) keys = [...keys.filter(k => k !== e.code), e.code].slice(-5); }, true);
  const look = () => ({ ...pad.report(), secure: isSecureContext, keys, hand: ui.hid.can });
  // For whoever has to find out what is wrong: always in English.
  const report = () => { const r = look(); return ['VeilFarers gamepad report', `Browser: ${navigator.userAgent}`, `Page: ${location.protocol} ${r.secure ? 'secure' : 'not secure'}${window.top === window ? '' : ', inside another page'}${document.hasFocus() ? '' : ', without focus'}`, `Gamepads: ${r.state}, ${r.pads.length} seen, ${events} connected`, `By hand: ${ui.hid.can ? chosen || 'not tried' : 'not possible'}, ${ui.hid.pads().length} open`, ...r.pads.map(p => `- ${p.id} | ${p.standard ? 'standard' : 'unknown layout'} | ${p.mine ? 'in use' : 'not in use'} | on: ${p.on.join(' ') || 'none'} | axes: ${p.axes.join(' ')}`), `Keys: ${keys.join(' ') || 'none'}`].join('\n'); };
  const live = () => { const r = look(), d = diagnose(r); return `<div class="seen ${d.look}"><p>${d.text}</p>${d.steps ? `<ol>${d.steps.map(s => `<li>${s}</li>`).join('')}</ol>` : ''}${r.pads.map(p => `<div class="padrow${p.mine ? ' mine' : ''}"><b>${safe(p.id).slice(0, 70)}</b>${p.mine ? `<em>${tr('In use')}</em>` : ''}<span>${p.on.length ? tr('Buttons: {list}', { list: p.on.map(n => `<kbd>${n}</kbd>`).join(' ') }) : tr('Buttons: none pressed')}</span><span class="axes">${p.axes.slice(0, 4).map(v => `<i><b style="left:${50 + v * 44}%"></b></i>`).join('')}</span></div>`).join('')}</div>`; };
  return {
    get from() { return from; }, set from(v) { from = v; },
    async copy() { const text = report(), box = document.getElementById('report'); box.hidden = false; box.value = text; box.select(); let done = false; try { await navigator.clipboard.writeText(text); done = true; } catch { done = document.execCommand('copy'); } ui.toast(done ? tr('Report copied') : tr('Select the text and copy it')); },
    html: () => { shot = live(); return `<div class="card wide"><h1>${tr('Gamepad')}</h1><div id="seen">${shot}</div>${ui.title.padControls(true)}${pad.live ? `<p style="margin-top:12px">${pad.learned ? tr('You are using your own setup.') : pad.standard ? tr('The buttons are recognized.') : tr('The browser does not fully recognize this gamepad. If a button is wrong, change it here.')}</p>` : ''}<textarea id="report" readonly hidden rows="6" aria-label="${tr('Report')}"></textarea><div class="go"><button data-go="padback">${tr('Back')}</button><button data-go="padreport" class="plain">${tr('Copy report')}</button>${ui.hid.can && !pad.live ? `<button data-go="padchoose" class="plain">${tr('Choose gamepad')}</button>` : ''}${pad.live ? `<button data-go="learn" class="plain">${tr('Change buttons')}</button>` : ''}${pad.learned ? `<button data-go="forget" class="plain">${tr('Undo my changes')}</button>` : ''}${pad.shakes ? `<button data-go="shake" class="plain">${tr(pad.shake ? 'Vibration: on' : 'Vibration: off')}</button>` : ''}</div></div>`; },
    async choose() { chosen = await ui.hid.ask(); ui.toast(chosen === 'ok' ? tr('Gamepad open. Press a button.') : chosen === 'none' ? tr('No gamepad chosen') : chosen === 'odd' ? tr('That does not look like a gamepad') : tr('It could not be opened: {why}', { why: chosen })); },
    // While it is open, what the browser says is shown as it changes.
    frame() { const now = live(), box = document.getElementById('seen'); if (box && now !== shot) { shot = now; box.innerHTML = now; } },
    lesson: () => `<div class="card wide"><h1>${tr('Change buttons')}</h1><p>${tr('Press the button on the gamepad for:')}</p><p id="asked"></p><div class="go"><button data-go="pads" class="plain">${tr('Cancel')}</button></div></div>`,
    learn(done) { pad.learn(Object.keys(LEARN).map(Number), i => { document.getElementById('asked').textContent = LEARN[i](); }, done); },
  };
}
