/** Display only. Keep source values unrounded for calculations and comparisons. */
export function formatLabNumber(value: number, digits = 2): string {
  const display = value.toLocaleString("en", { maximumFractionDigits: digits });
  return /^-0(?:\.0*)?$/.test(display) ? display.slice(1) : display;
}
