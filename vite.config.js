// Only for `npm run dev`. The finished game is written by scripts/build.mjs.
import { shelf } from './scripts/shelf.mjs';
// Some sounds are not loose in the repository: the page asks for them as for the others.
const sounds = { name: 'sounds', configureServer(server) { let all; server.middlewares.use('/art/sonidos', (ask, answer, next) => { const own = (all ??= shelf()).get(ask.url.split('?')[0].slice(1, -4)); if (!own) { next(); return; } answer.setHeader('content-type', 'audio/ogg'); answer.end(own); }); } };
export default { server: { fs: { strict: true } }, plugins: [sounds] };
