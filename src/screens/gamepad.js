// The gamepad screen: what the browser sees right now, what each button does and how to change it.
const LEARN = [[0, 'Power and accept'], [1, 'Back'], [4, 'Zoom out'], [5, 'Zoom in'], [9, 'Pause']];
const safe = s => s.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
// The words for each case. Also used by the tests.
export function diagnose({ state, pads, secure = true, keys = [] }) {
  if (state !== 'ok' && !secure) return { look: 'bad', text: 'Browsers only allow gamepads on pages that are on this computer or use https. Open <b>index.html</b> from its folder.' };
  if (state === 'blocked') return { look: 'bad', text: 'This window does not allow gamepads. Open <b>index.html</b> in Chrome, Edge or Firefox, not in a preview.' };
  if (state === 'missing') return { look: 'bad', text: 'This browser does not support gamepads. Open <b>index.html</b> in Chrome, Edge or Firefox.' };
  if (!pads.length && keys.length) return { look: 'wait', text: `The browser receives keys (${keys.join(', ')}) but no gamepad.`, steps: ['If you are pressing the gamepad and not the keyboard, another program is turning it into a keyboard. It is usually Steam: close it from its icon next to the clock.', 'In Steam you can also turn it off for good: Settings, Controller, Steam Input.', 'Then reload the page and press a button.'] };
  if (!pads.length) return { look: 'wait', text: 'Nothing yet. Press a button on the gamepad: browsers hide it until then.', steps: ['Check that it is on and connected, by cable or Bluetooth.', 'Click on this page and press a button, not just the stick.', 'Close Steam: it can take over the gamepad and turn it into a keyboard.', 'If you just plugged it in, reload the page.', 'If it stays the same, press Copy report.'] };
  return { look: 'good', text: pads.length > 1 ? 'The browser sees several gamepads. The last one you touch is in charge.' : 'The browser sees the gamepad.' };
}
export function createPadScreen(ui) {
  const { pad } = ui; let from = 'title', shot = '', keys = [], events = 0;
  // Some programs turn the gamepad into a keyboard: what arrives while this screen is open is shown.
  addEventListener('gamepadconnected', () => events++); addEventListener('keydown', e => { if (document.getElementById('seen') && !e.repeat && e.code) keys = [...keys.filter(k => k !== e.code), e.code].slice(-5); }, true);
  const look = () => ({ ...pad.report(), secure: isSecureContext, keys });
  const report = () => { const r = look(); return ['VeilFarers gamepad report', `Browser: ${navigator.userAgent}`, `Page: ${location.protocol} ${r.secure ? 'secure' : 'not secure'}${window.top === window ? '' : ', inside another page'}${document.hasFocus() ? '' : ', without focus'}`, `Gamepads: ${r.state}, ${r.pads.length} seen, ${events} connected`, ...r.pads.map(p => `- ${p.id} | ${p.standard ? 'standard' : 'unknown layout'} | ${p.mine ? 'in use' : 'not in use'} | on: ${p.on.join(' ') || 'none'} | axes: ${p.axes.join(' ')}`), `Keys: ${keys.join(' ') || 'none'}`].join('\n'); };
  const live = () => { const r = look(), d = diagnose(r); return `<div class="seen ${d.look}"><p>${d.text}</p>${d.steps ? `<ol>${d.steps.map(s => `<li>${s}</li>`).join('')}</ol>` : ''}${r.pads.map(p => `<div class="padrow${p.mine ? ' mine' : ''}"><b>${safe(p.id).slice(0, 70)}</b>${p.mine ? '<em>In use</em>' : ''}<span>Buttons: ${p.on.length ? p.on.map(n => `<kbd>${n}</kbd>`).join(' ') : 'none pressed'}</span><span class="axes">${p.axes.slice(0, 4).map(v => `<i><b style="left:${50 + v * 44}%"></b></i>`).join('')}</span></div>`).join('')}</div>`; };
  return {
    get from() { return from; }, set from(v) { from = v; },
    async copy() { const text = report(), box = document.getElementById('report'); box.hidden = false; box.value = text; box.select(); let done = false; try { await navigator.clipboard.writeText(text); done = true; } catch { done = document.execCommand('copy'); } ui.toast(done ? 'Report copied' : 'Select the text and copy it'); },
    html: () => { shot = live(); return `<div class="card wide"><h1>Gamepad</h1><div id="seen">${shot}</div>${ui.title.padControls(true)}${pad.live ? `<p style="margin-top:12px">${pad.learned ? 'You are using your own setup.' : pad.standard ? 'The buttons are recognized.' : 'The browser does not fully recognize this gamepad. If a button is wrong, change it here.'}</p>` : ''}<textarea id="report" readonly hidden rows="6" aria-label="Report"></textarea><div class="go"><button data-go="padback">Back</button><button data-go="padreport" class="plain">Copy report</button>${pad.live ? '<button data-go="learn" class="plain">Change buttons</button>' : ''}${pad.learned ? '<button data-go="forget" class="plain">Undo my changes</button>' : ''}${pad.shakes ? `<button data-go="shake" class="plain">Vibration: ${pad.shake ? 'on' : 'off'}</button>` : ''}</div></div>`; },
    // While it is open, what the browser says is shown as it changes.
    frame() { const now = live(), box = document.getElementById('seen'); if (box && now !== shot) { shot = now; box.innerHTML = now; } },
    lesson: () => '<div class="card wide"><h1>Change buttons</h1><p>Press the button on the gamepad for:</p><p id="asked"></p><div class="go"><button data-go="pads" class="plain">Cancel</button></div></div>',
    learn(done) { pad.learn(LEARN.map(l => l[0]), i => { document.getElementById('asked').textContent = LEARN.find(l => l[0] === i)[1]; }, done); },
  };
}
