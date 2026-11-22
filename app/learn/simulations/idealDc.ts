/** SI units; one ideal source, switch and fixed ohmic load. Not a graph solver. */
export const IDEAL_DC_VERSION = 1;
export type DcResult =
  | { status: "closed" | "open"; currentA: number; powerW: number }
  | { status: "invalid" | "short"; message: string };

export function idealResistiveCurrent(voltageV: number, resistanceOhm: number): number {
  if (!Number.isFinite(voltageV) || !Number.isFinite(resistanceOhm) || resistanceOhm <= 0) {
    throw new RangeError("Use finite voltage and positive finite resistance.");
  }
  const current = voltageV / resistanceOhm;
  if (!Number.isFinite(current)) throw new RangeError("Current exceeds the numerical model range.");
  return current;
}

export function solveIdealDc(voltageV: number, resistanceOhm: number, closed: boolean): DcResult {
  if (!Number.isFinite(voltageV) || !Number.isFinite(resistanceOhm) || resistanceOhm < 0) {
    return { status: "invalid", message: "Enter finite voltage and non-negative resistance." };
  }
  if (!closed) return { status: "open", currentA: 0, powerW: 0 };
  if (resistanceOhm === 0) return { status: "short", message: "An ideal zero-resistance loop has no uniquely defined finite current. Add resistance." };
  try {
    const currentA = idealResistiveCurrent(voltageV, resistanceOhm);
    const powerW = voltageV * currentA;
    if (!Number.isFinite(powerW)) return { status: "invalid", message: "Power exceeds the numerical model range." };
    return { status: "closed", currentA, powerW };
  } catch {
    return { status: "invalid", message: "Current exceeds the numerical model range." };
  }
}

/** Fixed challenge: deliver 20 mA through a closed load; compare unrounded SI values. */
export function meetsCurrentChallenge(result: DcResult): boolean {
  return result.status === "closed" && Math.abs(result.currentA - 0.02) <= 0.0001;
}
