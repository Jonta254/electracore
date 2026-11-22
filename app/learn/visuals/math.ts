export function normalizedCharge(timeConstants:number):number {
  if(!Number.isFinite(timeConstants)||timeConstants<0||timeConstants>20)throw new RangeError("Use 0 to 20 time constants.");
  return 1-Math.exp(-timeConstants);
}
export function normalizedSine(angle:number,phase=0):number {return Math.sin(angle+phase);}
export const SCOPE_FIXTURE={voltsPerDivision:2,secondsPerDivision:0.001,peakDivisions:3,periodDivisions:4,probeFactor:1} as const;
export function scopeReadings(){return {peakV:SCOPE_FIXTURE.voltsPerDivision*SCOPE_FIXTURE.peakDivisions*SCOPE_FIXTURE.probeFactor,periodS:SCOPE_FIXTURE.secondsPerDivision*SCOPE_FIXTURE.periodDivisions,frequencyHz:1/(SCOPE_FIXTURE.secondsPerDivision*SCOPE_FIXTURE.periodDivisions)};}
export const LOOP_FIXTURE={sourceV:15,r1:2,r2:3};
export function loopReadings(){const currentA=LOOP_FIXTURE.sourceV/(LOOP_FIXTURE.r1+LOOP_FIXTURE.r2);return {currentA,drop1V:currentA*LOOP_FIXTURE.r1,drop2V:currentA*LOOP_FIXTURE.r2};}
