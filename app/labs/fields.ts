import type { LabKind } from "./catalogue";
export type Field = { key: string; label: string; min: number; max: number; step: number; initial: number };
export const FIELDS: Record<LabKind, Field[]> = {
  network: [{key:"v",label:"Source voltage (V)",min:1,max:24,step:1,initial:12},{key:"r1",label:"Resistor 1 (Ω)",min:10,max:1000,step:10,initial:100},{key:"r2",label:"Resistor 2 (Ω)",min:10,max:1000,step:10,initial:200}],
  switching: [], control: [],
  wave: [{key:"peak",label:"Phase peak (V)",min:1,max:400,step:1,initial:100},{key:"hz",label:"Frequency (Hz)",min:1,max:100,step:1,initial:50},{key:"time",label:"Inspect time (ms)",min:0,max:40,step:0.1,initial:5}],
  fault: [{key:"v",label:"Source voltage (V)",min:12,max:240,step:1,initial:230},{key:"r",label:"Loop impedance (Ω)",min:0.1,max:10,step:0.1,initial:1}],
  loss: [{key:"i",label:"Current (A)",min:1,max:100,step:1,initial:10},{key:"r",label:"Total loop resistance (Ω)",min:0.01,max:2,step:0.01,initial:0.2}],
  solar: [{key:"kw",label:"Rated array power (kW)",min:0.5,max:20,step:0.5,initial:4},{key:"hours",label:"Equivalent sun-hours (h/day)",min:0,max:8,step:0.1,initial:5},{key:"eff",label:"Net energy efficiency (%)",min:50,max:100,step:1,initial:80}],
  measurement: [{key:"load",label:"Component resistance (Ω)",min:0.1,max:10,step:0.1,initial:1},{key:"lead",label:"Combined lead resistance (Ω)",min:0,max:2,step:0.1,initial:0.3}],
  lighting: [{key:"flux",label:"Total luminous flux (lm)",min:500,max:20000,step:100,initial:5000},{key:"area",label:"Floor area (m²)",min:5,max:100,step:1,initial:20},{key:"use",label:"Utilization (%)",min:10,max:100,step:1,initial:60}],
};
