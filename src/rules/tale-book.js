// The chapters of the story, one after another: who plays each one, and what is left behind when it has been played.
import { STAGE, STAGES, THEMES, DEEP } from '../data/index.js';
import { other } from '../story/cast.js';
import { one } from './tale-one.js';
import { two } from './tale-two.js';
import { three } from './tale-three.js';
import { four } from './tale-four.js';
import { hydros } from './tale-hydros.js';
import { five } from './tale-five.js';
import { six } from './tale-six.js';
import { seven } from './tale-seven.js';
import { eight } from './tale-eight.js';
// A chapter with two regions has two ways, A and B, and `S.ways` says which. 4.5 is Hydros Prime, between the fourth and the fifth.
// The list is made when it is asked for, because the chapters and the story know each other.
const book = () => ({ 1: one, 2: two, 3: three, 4: four, 4.5: hydros, 5: five, 6: six, 7: seven, 8: eight });
export const last = () => Math.max(...Object.keys(book()));
// A chapter that goes on in another region has more lists, with a name of their own: `S.zone`.
export const chapter = S => { const c = book()[S.chapter]; return c.step ? c : c[S.zone] || c[S.ways[S.chapter]] || c.A; };
// `path`: the regions of a chapter. `done`: how it is left if nothing goes undone, for whoever starts further on. `A`: which of the two ways.
export const PAST = {
  1: { path: () => ['threshold', 'hour'], done: S => { Object.assign(S.flags, { box: S.me, hask: true, dock: 'shuttle', named: true }); S.board('synthetic'); } },
  2: { path: A => [A ? 'belt' : 'graveyard'], done: (S, A) => { Object.assign(S.flags, { lamp: 'left', deal: 'truth', echo: false }); for (const w of A ? ['kryx', 'kryllian', 'pilot'] : ['kryx', 'pilot', 'rift-spinner']) S.board(w); } },
  3: { path: A => [A ? 'hive' : 'hollow'], done: (S, A) => { Object.assign(S.flags, A ? { hive: 'left' } : { crystal: 'left' }, { years: 'told', line3: false, away: 'kryx' }); for (const w of A ? ['bloomstrider', 'valerius'] : ['joric', 'celestiari']) S.board(w); } },
  4: { path: () => ['storm'], done: S => { Object.assign(S.flags, { day: 2, petition: 'went', receipt: S.ways[2] === 'B' ? 'ivo' : 'hask', cousin: 'left', price: 'told', unsaid: 'left', line4: false, away: '' }); S.board('lisa-park'); S.rel('lisa-park', 3); } },
  4.5: { path: () => ['slipstream:11'], done: S => { Object.assign(S.flags, { beacon: 'picked' }); S.meet('contact'); S.rel('contact', 2); } },
  5: { path: A => [A ? 'datavault' : 'garden'], done: (S, A) => { Object.assign(S.flags, A ? { signature: 'shared', index: 'burned' } : { promise: 'no' }, { whoami: 'no', line5: false }); for (const w of A ? ['amaranth', 'kurogane'] : ['kaelen', 'ethereal']) S.board(w); S.rel('contact', 2); } },
  6: { path: A => [A ? 'temple' : 'reef', 'slipstream:08'], done: (S, A) => { Object.assign(S.flags, A ? { varga: 'paid', beam: 'on' } : { capsule: 'shut' }, { row: 'truth', line6: false }); for (const w of [...A ? ['solari', 'volkov'] : [], 'celestia']) S.board(w); S.rel('contact', A ? 0 : 3); } },
  7: { path: () => ['eater', 'slipstream:12', 'slipstream:03', 'hour'], done: S => { Object.assign(S.flags, { signature: S.flags.signature || 'shared', fight: 'yield', pods: 'picked', heart: 'left', line7: false }); S.board('captain'); S.rel(other(S.me), 3); if (!S.has('rift-spinner')) S.board('rift-spinner'); else S.board('kryllian'); } },
  8: { path: () => ['maw', 'hour'], done: S => { Object.assign(S.flags, { callback: true, door: 'sound' }); } },
};
// Where a chapter starts, by its name.
export const placeOf = (n, way) => { const [id, theme] = PAST[n].path(way !== 'B')[0].split(':'); return theme ? [...THEMES, DEEP].find(t => t.id === theme).name : STAGES[STAGE[id]].name; };
export const forks = n => PAST[n].path(true)[0] !== PAST[n].path(false)[0];
