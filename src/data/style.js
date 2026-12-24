// The art direction, in numbers: what each region looks like. The reasons are in docs/direccion-arte/DIRECCION.md, and
// docs/direccion-arte/index.html changes these values over the game itself. One line for each region.
//   `body` and `light`: the two colours of whatever comes to live there from another place: its matter, and what shines in it.
//   `dye`: how much of them it takes, from 0 to 1. `foes` and `props`: who takes them (`p11_` and the like never do: they are already from there).
//   `wall`, `sky`: light of the walls and of the backdrop (1 is as drawn). `paint`: how much colour the walls keep.
//   `hue`: the colour of the whole place, in degrees, when it has a clear one. A ship of that colour gets a thin line of light (draw/rim.js).
import { STAGES } from './regions.js';
const list = s => s.split(' '), BEASTS = 'swarmer parasite finned beetle mosquito carapace reaper xiphos weaver carrier plasma cannon bioturret spike behemoth leviathan', FLEET = 'blade disk mechabug wasp stalker sentry skimmer strike barrier bomber dart rail artillery laserturret emp barrel walker dread';
const FLESH = { body: '#b98f6e', light: '#ff8a3c', dye: .8, foes: list(BEASTS + ' brooder'), props: list('glands drip geyser cellviolet cellgold isle isle2 clutch') }, MARBLE = { body: '#cdb996', light: '#ffc04a', dye: .82, wall: .72, foes: list('brood parasite shardling iris geode golem pillarlaser laserturret crystalmine barrel'), props: [] };
const AMBER = { body: '#a8713c', light: '#ffc02e', dye: .82, wall: .85, foes: list(BEASTS + ' brooder brood hunter'), props: [] }, DATA = { body: '#6a72c4', light: '#4dffc0', dye: .66, wall: .85, foes: list(FLEET), props: list('cube debris') };
export const STYLE = {
  threshold: { body: '#c8bca6', light: '#46e0ff', dye: .7, props: list('cube crateface debris') },
  belt: { body: '#9a7350', light: '#ffc24a', dye: .75, props: list('rubble rockmid rockbig') },
  eater: { ...FLESH, wall: .78, paint: .9 },
  storm: { body: '#8a62c4', light: '#d06bff', dye: .72, wall: .85, props: list('gemceil icicles gemfloat glasspillar glasspillar2 bluecube islemid islebig pedestal pedestal2 gemrock arch spikes gemfloor') },
  graveyard: { body: '#96604e', light: '#ff9a4a', dye: .7, props: list('debris cube rubble rockmid') },
  hollow: { body: '#7fb0dc', light: '#6fe6ff', dye: .78, wall: .7, paint: .8, foes: list(BEASTS + ' spinner2 hunter fang'), props: [] },
  forge: { body: '#b07a48', light: '#ff8a2e', dye: .6, foes: list(FLEET), props: list('debris cube') },
  maw: { ...FLESH, wall: .82 },
  vault: DATA,
  hour: MARBLE,
  cradle: { ...AMBER, wall: 1 },
  garden: { body: '#7d9c42', light: '#ff5c9a', dye: .8, wall: .82, paint: .9, foes: list(BEASTS + ' brooder'), props: [] },
  hive: AMBER,
  reef: { body: '#3f98a0', light: '#ffa03c', dye: .8, wall: .85, foes: list(BEASTS + ' spinner2 fang cruiser'), props: [] },
  temple: MARBLE,
  datavault: DATA,
};
// Measured on the screen, walls and backdrop together. Temple, belt and the two places of violet and marble have no clear one.
const HUE = { threshold: 226, eater: 347, storm: 256, graveyard: 344, hollow: 213, forge: 7, garden: 110, hive: 13, reef: 203, maw: 67, vault: 249, datavault: 242 };
// The style of each region, by its number, with what is not said.
export const STYLES = STAGES.map(s => ({ id: s.id, body: '#888888', light: '#ffffff', dye: 0, foes: [], props: [], wall: 1, sky: 1, paint: 1, hue: HUE[s.id], ...STYLE[s.id] }));
