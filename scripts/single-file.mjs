// Puts the built script and stylesheet inside dist/index.html and writes juego.html beside it.
import { readFileSync, writeFileSync } from 'node:fs';
let html = readFileSync('dist/index.html', 'utf8');
const read = path => readFileSync('dist/' + path.replace(/^\.\//, ''), 'utf8');
html = html.replace(/<link rel="stylesheet"[^>]*href="(\.\/[^"]+)"[^>]*>/, (_, path) => `<style>${read(path)}</style>`);
let code = '';
html = html.replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/, (_, path) => { code = read(path); return ''; });
if (!code) throw new Error('No se encontró el script compilado.');
html = html.replace('</body>', () => `<script type="module">${code.replaceAll('</script', '<\\/script')}</script></body>`);
writeFileSync('dist/juego.html', html);
console.log('dist/juego.html ·', Math.round(html.length / 1024), 'KB');
