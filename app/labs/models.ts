/** Bounded teaching relationships in SI units; no installation or device approvals. */
function finiteRange(value: number, min: number, max: number) {
  if (!Number.isFinite(value) || value < min || value > max) throw new RangeError(`Expected a finite value between ${min} and ${max}.`);
}
export function resistorNetwork(volts: number, r1: number, r2: number, parallel: boolean) {
  finiteRange(volts, 1, 24); finiteRange(r1, 10, 1000); finiteRange(r2, 10, 1000);
  const ohms = parallel ? (r1 * r2) / (r1 + r2) : r1 + r2;
  const amps = volts / ohms;
  return { ohms, amps, watts: volts * amps, branch1: parallel ? volts / r1 : amps, branch2: parallel ? volts / r2 : amps };
}
export function balancedWaves(peak: number, hz: number, timeSeconds: number) {
  finiteRange(peak, 1, 400); finiteRange(hz, 1, 100); finiteRange(timeSeconds, 0, 1);
  return [0, -2 * Math.PI / 3, 2 * Math.PI / 3].map(phase => peak * Math.sin(2 * Math.PI * hz * timeSeconds + phase));
}
export function cableLoss(amps: number, loopOhms: number) {
  finiteRange(amps, 1, 100); finiteRange(loopOhms, 0.01, 2);
  return { dropV: amps * loopOhms, watts: amps ** 2 * loopOhms };
}
export function faultCurrent(volts: number, loopOhms: number) {
  finiteRange(volts, 12, 240); finiteRange(loopOhms, 0.1, 10);
  return volts / loopOhms;
}
export function solarEnergy(kw: number, sunHours: number, efficiency: number) {
  finiteRange(kw, 0.5, 20); finiteRange(sunHours, 0, 8); finiteRange(efficiency, 0.5, 1);
  return kw * sunHours * efficiency;
}
export function resistanceReading(loadOhms: number, leadOhms: number, compensated: boolean) {
  finiteRange(loadOhms, 0.1, 10); finiteRange(leadOhms, 0, 2);
  return loadOhms + (compensated ? 0 : leadOhms);
}
export function averageLux(lumens: number, area: number, utilization: number) {
  finiteRange(lumens, 500, 20000); finiteRange(area, 5, 100); finiteRange(utilization, 0.1, 1);
  return lumens * utilization / area;
}
export type MotorState = { running: boolean; overloaded: boolean };
export function motorTransition(state: MotorState, action: "start" | "stop" | "trip" | "clear"): MotorState {
  if (action === "trip") return { running: false, overloaded: true };
  if (action === "clear") return { running: false, overloaded: false };
  if (action === "stop") return { ...state, running: false };
  return { ...state, running: !state.overloaded };
}
