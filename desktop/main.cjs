// The window of the game for Windows. It opens game/index.html as a browser would, with nothing else around it.
// F11 or Alt+Enter: full screen or window. The progress is kept in %APPDATA%\Veilfarers Survivors.
const { app, BrowserWindow, Menu, shell } = require('electron'), { join } = require('node:path'), fs = require('node:fs');
app.setName('Veilfarers Survivors'); app.setPath('userData', join(app.getPath('appData'), 'Veilfarers Survivors'));
app.commandLine.appendSwitch('force_high_performance_gpu'); // laptops with two graphics cards
app.commandLine.appendSwitch('ignore-gpu-blocklist'); // without this, some cards are left out and the processor does it all
app.commandLine.appendSwitch('enable-gpu-rasterization');
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
const file = () => join(app.getPath('userData'), 'window.json'), read = () => { try { return JSON.parse(fs.readFileSync(file(), 'utf8')); } catch { return {}; } };
let win = null;
function open() {
  win = new BrowserWindow({ width: 1280, height: 720, minWidth: 800, minHeight: 450, fullscreen: read().full !== false, backgroundColor: '#05090f', show: false, title: 'Veilfarers Survivors', icon: join(__dirname, 'icon.png'), webPreferences: { nodeIntegration: false, contextIsolation: true, sandbox: true, spellcheck: false } }); // the speller asks the internet for a dictionary
  const page = win.webContents, keep = full => { try { fs.writeFileSync(file(), JSON.stringify({ full })); } catch { /* the folder can be read only */ } };
  win.once('ready-to-show', () => win.show()); win.on('enter-full-screen', () => keep(true)); win.on('leave-full-screen', () => keep(false));
  page.on('before-input-event', (e, k) => { if (k.type === 'keyDown' && !k.isAutoRepeat && (k.key === 'F11' || k.key === 'Enter' && k.alt)) { e.preventDefault(); win.setFullScreen(!win.isFullScreen()); } });
  // It never leaves the game: links go to the browser of the player.
  page.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; }); page.on('will-navigate', e => e.preventDefault());
  // The second way to a gamepad (src/controls/hid.js) asks for a device: the first one that fits.
  page.session.on('select-hid-device', (e, ask, choose) => { e.preventDefault(); choose(ask.deviceList[0]?.deviceId ?? ''); }); page.session.setDevicePermissionHandler(d => d.deviceType === 'hid');
  win.loadFile(join(__dirname, 'game', 'index.html'));
}
if (!app.requestSingleInstanceLock()) app.quit();
else { app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } }); Menu.setApplicationMenu(null); app.whenReady().then(open); app.on('window-all-closed', () => app.quit()); }
