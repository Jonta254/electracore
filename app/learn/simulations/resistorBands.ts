/** Vishay document 20143: supported axial marking scheme, not all manufacturers. */
export const DIGITS = ["black", "brown", "red", "orange", "yellow", "green", "blue", "violet", "grey", "white"] as const;
export const MULTIPLIERS: Record<string, number> = Object.fromEntries([...DIGITS.map((c, i) => [c, 10 ** i]), ["gold", 0.1], ["silver", 0.01]]);
export const TOLERANCES: Record<string, number> = { brown: 1, red: 2, green: 0.5, blue: 0.25, violet: 0.1, grey: 0.05, gold: 5, silver: 10 };
export const TCR: Record<string, number> = { brown: 100, red: 50, orange: 15, yellow: 25, blue: 10, violet: 5 };
export type BandResult = { valid: false; message: string } | { valid: true; nominalOhm: number; minOhm: number; maxOhm: number; tolerancePercent: number; coefficientPpm?: number; significant: number; multiplier: number };

export function decodeResistorBands(bands: readonly string[]): BandResult {
  if (![4, 5, 6].includes(bands.length)) return { valid: false, message: "Choose four, five or six bands." };
  const digitCount = bands.length === 4 ? 2 : 3;
  const digits = bands.slice(0, digitCount).map(color => DIGITS.indexOf(color as typeof DIGITS[number]));
  if (digits.some(d => d < 0) || digits[0] === 0) return { valid: false, message: "Significant bands need digit colours; the first digit must be non-zero. Zero-ohm links use a separate marking." };
  const multiplierColor = bands[digitCount];
  const toleranceColor = bands[digitCount + 1];
  if (!Object.hasOwn(MULTIPLIERS, multiplierColor)) return { valid: false, message: "Unsupported multiplier colour." };
  if (!Object.hasOwn(TOLERANCES, toleranceColor)) return { valid: false, message: "Unsupported tolerance colour." };
  if (bands.length === 6 && !Object.hasOwn(TCR, bands[5])) return { valid: false, message: "Unsupported temperature coefficient for this marking scheme." };
  const significant = digits.reduce((value, digit) => value * 10 + digit, 0);
  const multiplier = MULTIPLIERS[multiplierColor];
  const nominalOhm = significant * multiplier;
  const tolerancePercent = TOLERANCES[toleranceColor];
  return { valid: true, significant, multiplier, nominalOhm, tolerancePercent, minOhm: nominalOhm * (1 - tolerancePercent / 100), maxOhm: nominalOhm * (1 + tolerancePercent / 100), ...(bands.length === 6 ? { coefficientPpm: TCR[bands[5]] } : {}) };
}

export function formatResistance(ohms: number): string {
  const scale = ohms >= 1e9 ? 1e9 : ohms >= 1e6 ? 1e6 : ohms >= 1e3 ? 1e3 : 1;
  const unit = scale === 1e9 ? "GΩ" : scale === 1e6 ? "MΩ" : scale === 1e3 ? "kΩ" : "Ω";
  return `${Number((ohms / scale).toPrecision(8))} ${unit}`;
}
