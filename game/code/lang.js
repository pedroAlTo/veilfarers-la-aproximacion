define(['exports'], (function (exports) { 'use strict';

  // español: `npm run textos es` writes here every text of the game that is missing, with nothing after it, and keeps what is done.
  const es = {
  };

  // polaco: `npm run textos pl` writes here every text of the game that is missing, with nothing after it, and keeps what is done.
  const pl = {
  };

  // alemán: `npm run textos de` writes here every text of the game that is missing, with nothing after it, and keeps what is done.
  const de = {
  };

  // francés: `npm run textos fr` writes here every text of the game that is missing, with nothing after it, and keeps what is done.
  const fr = {
  };

  // japonés: `npm run textos ja` writes here every text of the game that is missing, with nothing after it, and keeps what is done.
  const ja = {
  };

  // The languages of the game. The English text is the key: `tr('Start game')` gives it back in the language chosen, or as it is when nobody has translated it.
  // A text is always a whole sentence, with gaps: `{name}` is filled with a value, and `{n:ship|ships}` chooses by it. A number chooses the form of the plural (as many forms as each
  // language has: one in Japanese, three in Polish); 'hero' or 'heroine', the first or the second, for what changes with who is spoken to.
  // It imports nothing but the tables, so that any folder can use it. What is in data/ and story/ is translated all at once by screens/texts.js.
  const TABLES = { en: {}, es, pl, de, fr, ja, xx: {} };
  const LANGS = { en: 'English', es: 'Español', pl: 'Polski', de: 'Deutsch', fr: 'Français', ja: '日本語' };
  // The ones that the player can choose: only what is whole (tests/lang.test.js). To open a language, add it here.
  const READY = ['en'];
  // Not a language: every text longer, with accents and between marks. What is seen without marks is not translated, and what does not fit will not fit in German.
  const TRIAL = 'xx';
  let now = 'en', table = TABLES.en, plural = new Intl.PluralRules('en'), number = new Intl.NumberFormat('en-US'), share = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 });
  const lang = () => now, tag = () => now === TRIAL ? 'en' : now, size = id => Object.values(TABLES[id]).filter(Boolean).length;
  function speakIn(id) {
    now = id in TABLES ? id : 'en'; table = TABLES[now]; const t = tag(); plural = new Intl.PluralRules(t); const area = t === 'en' ? 'en-US' : t; number = new Intl.NumberFormat(area); share = new Intl.NumberFormat(area, { style: 'percent', maximumFractionDigits: 1 }); return now;
  }
  // The one that was saved; if there is none, the one of the computer when it is ready.
  const guess = (saved, theirs = []) => saved in TABLES ? saved : theirs.map(l => String(l).slice(0, 2).toLowerCase()).find(l => READY.includes(l)) || 'en';
  const num = n => number.format(n), pct = n => share.format(n);

  const ORDER = ['one', 'few', 'many', 'other'], GAP = /\{(\w+)(?::([^{}]*))?\}/g, DIGITS = /\d+(?:\.\d+)?/g;
  // Which of the forms: the ones that this language has, in the order of ORDER. A language with a single form writes no bars.
  const formOf = (v, n) => { if (typeof v !== 'number') return v === 'heroine' ? 1 : 0; const has = ORDER.filter(k => plural.resolvedOptions().pluralCategories.includes(k)), i = has.indexOf(plural.select(v)); return Math.min(n - 1, i < 0 ? n - 1 : i); };
  const fill = (text, v) => v ? text.replace(GAP, (all, key, forms) => { if (!(key in v)) return all; if (forms == null) return typeof v[key] === 'number' ? num(v[key]) : v[key]; const f = forms.split('|'); return f[formOf(v[key], f.length)]; }) : text;
  // A text of the data with its numbers taken out: «+12% damage» and «+15% damage» are the same one to translate, «+{1}% damage».
  const mould = text => { let i = 0; return text.replace(DIGITS, () => `{${++i}}`); };
  const numbers = text => Object.fromEntries((text.match(DIGITS) || []).map((d, i) => [i + 1, Number(d)]));
  const ACCENTS = { a: 'á', e: 'ë', i: 'î', o: 'ö', u: 'ü', c: 'ç', n: 'ñ', s: 'ś', z: 'ż', A: 'Â', E: 'É', I: 'Î', O: 'Ø', U: 'Ü', C: 'Ç', N: 'Ñ', S: 'Š', Z: 'Ż' };
  const disguise = text => `⟦${text.replace(/<[^>]*>|\{[^{}]*\}|&\w+;|[a-zA-Z]/g, m => m.length > 1 ? m : ACCENTS[m] || m)}${'·'.repeat(Math.ceil(text.replace(/<[^>]*>|\{[^{}]*\}/g, '').length * .35))}⟧`;
  const seek = (text, v) => { if (table[text]) return fill(table[text], v); if (!/\d/.test(text)) return null; const t = table[mould(text)]; return t ? fill(t, { ...v, ...numbers(text) }) : null; };
  // When the same English word is two things, a note behind it tells them apart: `tr('Open§region')`. The note is never seen.
  const bare = text => text.split('§')[0];
  function tr(text, v) { if (!text || now === 'en') return fill(bare(text || ''), v); if (now === TRIAL) return fill(disguise(bare(text)), v); return seek(text, v) ?? fill(bare(text), v); }
  // What a level gives: «+2 lasers, +20% damage». Whole if it is known, and if not, each part on its own.
  const stat = text => now === 'en' || !text ? text || '' : now === TRIAL ? disguise(text) : seek(text) ?? text.split(', ').map(q => tr(q)).join(', ');
  // The first sentence of a text.
  const first = text => text.split(/(?<=\.)\s+|(?<=。)/)[0].replace(/[.。]$/, '');

  exports.LANGS = LANGS;
  exports.READY = READY;
  exports.TRIAL = TRIAL;
  exports.first = first;
  exports.guess = guess;
  exports.lang = lang;
  exports.num = num;
  exports.pct = pct;
  exports.size = size;
  exports.speakIn = speakIn;
  exports.stat = stat;
  exports.tr = tr;

}));
