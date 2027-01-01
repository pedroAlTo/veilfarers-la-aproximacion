window.ART ??= {}; // the finished game: its files are loose
// Joins the scripts of this folder: each one leaves here what the next ones need.
{ const done = {}; window.define = (needs, make) => { const out = {}, name = document.currentScript.src.split('/').pop().replace(/\.js.*$/, ''); done[name] = out; make(...needs.map(n => n === 'exports' ? out : done[n.replace('./', '')])); }; }
