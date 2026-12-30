// The amplifiers: they take no place on board, and each level multiplies the one before, so two of them come to about twice as much: from 1 % up to 512 %.
import { pct } from '../lang/index.js';
export const AMP_TOP = 20, ampGain = n => n > 0 ? 2 ** ((n - 1) * 9 / (AMP_TOP - 1)) / 100 : 0;
export const ampText = n => { const v = ampGain(n); return pct(v < .1 ? v : Math.round(v * 100) / 100); };
// What a repair amplifier gives by itself, in hull per second: with nothing to multiply it would do nothing.
export const AMP_REPAIR = .2;
export const AMPS = {
  amp_damage: { name: 'Damage Amplifier', what: 'damage', text: 'Multiplies all your damage.' },
  amp_regen: { name: 'Repair Amplifier', what: 'hull regeneration', text: `Repairs ${AMP_REPAIR} hull per second and multiplies all your regeneration.` },
  amp_luck: { name: 'Luck Amplifier', what: 'rare upgrades', text: 'Multiplies the chance of rare, epic and diamond upgrades.' },
  amp_area: { name: 'Area Amplifier', what: 'area', text: 'Multiplies the surface that your attacks cover.' },
  amp_duration: { name: 'Duration Amplifier', what: 'duration', text: 'Multiplies how long your fires, fields, traps and states last.' },
  amp_haste: { name: 'Frequency Amplifier', what: 'fire frequency', text: 'Multiplies how often your weapons fire.' },
  // This one multiplies nothing: it listens (rules/sounder.js).
  amp_echo: { name: 'Echo Sounder', what: 'reach', echo: true, text: 'Marks the secrets that the ship passes near.' },
};
// How far it hears, in units of the map: from what is about to be touched to more than a screen away.
export const ECHO = { near: 240, far: 1200 }, echoReach = n => n > 0 ? Math.round((ECHO.near + (ECHO.far - ECHO.near) * (Math.min(n, AMP_TOP) - 1) / (AMP_TOP - 1)) / 10) * 10 : 0;
// What one gives at a level, as it is written on the cards.
export const ampSay = (id, n) => AMPS[id].echo ? `${echoReach(n)} m` : ampText(n);
