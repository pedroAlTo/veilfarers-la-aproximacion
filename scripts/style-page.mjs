// Junta las preguntas de docs/direccion-arte con los colores que tiene ahora el juego (src/data/style.js).
import { writeFileSync, readFileSync } from 'node:fs';
import { STAGES, STYLES } from '../src/data/index.js'; import { PILLARS, BRAND, COLORS, QUESTIONS, ADVICE, WORDS } from '../docs/direccion-arte/questions.mjs';
const keep = ({ body, light, dye, wall, sky, paint }) => ({ body, light, dye, wall, sky, paint }), places = STAGES.filter(s => !s.lane).map(s => { const st = STYLES.find(q => q.id === s.id); return { id: s.id, name: s.name, words: WORDS[s.id], now: keep(st), advice: { ...keep(st), ...ADVICE[s.id] }, foes: st.foes.length > 0 }; });
writeFileSync(new URL('../docs/direccion-arte/data.js', import.meta.url), `// Lo escribe scripts/style-page.mjs\nconst ART = ${JSON.stringify({ version: JSON.parse(readFileSync(new URL('../package.json', import.meta.url))).version, pillars: PILLARS, brand: BRAND, colors: COLORS, questions: QUESTIONS, places })};\n`);
