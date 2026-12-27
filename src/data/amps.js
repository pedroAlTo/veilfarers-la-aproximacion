// The amplifiers: they take no place on board, and each level multiplies the one before, so two of them come to about twice as much: from 1 % up to 512 %.
export const AMP_TOP = 20, ampGain = n => n > 0 ? 2 ** ((n - 1) * 9 / (AMP_TOP - 1)) / 100 : 0;
export const ampText = n => { const v = ampGain(n) * 100; return `${v < 10 ? +v.toFixed(1) : Math.round(v)}%`; };
// What a repair amplifier gives by itself, in hull per second: with nothing to multiply it would do nothing.
export const AMP_REPAIR = .2;
export const AMPS = {
  amp_damage: { name: 'Damage Amplifier', what: 'damage', text: 'Multiplies all your damage.' },
  amp_regen: { name: 'Repair Amplifier', what: 'hull regeneration', text: `Repairs ${AMP_REPAIR} hull per second and multiplies all your regeneration.` },
  amp_luck: { name: 'Luck Amplifier', what: 'rare upgrades', text: 'Multiplies the chance of rare, epic and diamond upgrades.' },
  amp_area: { name: 'Area Amplifier', what: 'area', text: 'Multiplies the surface that your attacks cover.' },
  amp_duration: { name: 'Duration Amplifier', what: 'duration', text: 'Multiplies how long your fires, fields, traps and states last.' },
  amp_haste: { name: 'Frequency Amplifier', what: 'fire frequency', text: 'Multiplies how often your weapons fire.' },
};
