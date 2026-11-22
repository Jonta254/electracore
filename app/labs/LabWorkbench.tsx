"use client";

import { useEffect, useId, useState } from "react";
import type { Lab } from "./catalogue";
import { averageLux, balancedWaves, cableLoss, faultCurrent, motorTransition, resistanceReading, resistorNetwork, solarEnergy } from "./models";
import LiveTopology from "./LiveTopology";
import EquipmentIllustration from "./EquipmentIllustration";
import ModelDiagram from "./ModelDiagram";
import ResearchPanel from "./ResearchPanel";
import { COMPONENT_NOTES } from "./references";

import { FIELDS } from "./fields";
import { formatLabNumber as fmt } from "./format";
import { deleteSavedExperiment, loadSavedExperiment, saveExperiment } from "./savedExperiments";
import type { SavedExperiment } from "./savedExperiments";

export default function LabWorkbench({ lab }: { lab: Lab }) {
  const id=useId();
  const fields=FIELDS[lab.kind];
  const [values,setValues]=useState<Record<string,string>>(()=>Object.fromEntries(fields.map(f=>[f.key,String(f.initial)])));
  const [alternate,setAlternate]=useState(false);
  const [switch2,setSwitch2]=useState(false);
  const [motor,setMotor]=useState({running:false,overloaded:false});
  const [reveal,setReveal]=useState(false);
  const [prediction,setPrediction]=useState("");
  const [drawingView,setDrawingView]=useState<"equipment"|"diagram">("equipment");
  const [saved,setSaved]=useState<SavedExperiment|null>(null);
  const [saveNotice,setSaveNotice]=useState<{message:string;error:boolean}|null>(null);
  useEffect(()=>{
    try {
      const result=loadSavedExperiment(localStorage,lab.slug);
      if(result.ok)setSaved(result.saved);
      else setSaveNotice({message:result.message,error:true});
    } catch {setSaveNotice({message:"Browser storage is unavailable. You can still use this experiment.",error:true});}
  },[lab.slug]);
  const read=(key:string)=>values[key]?.trim() ? Number(values[key]) : NaN;
  const valid=fields.every(f=>Number.isFinite(read(f.key))&&read(f.key)>=f.min&&read(f.key)<=f.max);
  let metrics: {label:string;value:string}[]=[];
  let formula="";let explanation="";
  if(valid){
    if(lab.kind==="network") {const n=resistorNetwork(read("v"),read("r1"),read("r2"),alternate);metrics=[{label:"Equivalent resistance",value:`${fmt(n.ohms)} Ω`},{label:"Source current",value:`${fmt(n.amps*1000)} mA`},{label:"Source power",value:`${fmt(n.watts)} W`}];formula=alternate?"1/R = 1/R₁ + 1/R₂":"R = R₁ + R₂";explanation=alternate?`Branch currents are ${fmt(n.branch1*1000)} and ${fmt(n.branch2*1000)} mA. Their sum equals source current.`:"The same current flows through both resistors. Their voltage drops sum to the source voltage.";}
    if(lab.kind==="wave") {const waves=balancedWaves(read("peak"),read("hz"),read("time")/1000);metrics=waves.map((v,i)=>({label:`Phase ${"ABC"[i]} at cursor`,value:`${fmt(v)} V`}));formula="vₖ(t) = Vpeak sin(2πft + φₖ)";explanation=`Phase RMS: ${fmt(read("peak")/Math.sqrt(2))} V. Period: ${fmt(1000/read("hz"))} ms. Instantaneous phase sum: ${fmt(waves.reduce((a,b)=>a+b,0),6)} V.`;}
    if(lab.kind==="fault") {metrics=[{label:"Prospective current",value:`${fmt(faultCurrent(read("v"),read("r")))} A`}];formula="I = U / Zloop";explanation="Idealized source and supplied loop impedance only. No breaker curve, trip time or compliance decision is modeled.";}
    if(lab.kind==="loss") {const n=cableLoss(read("i"),read("r"));metrics=[{label:"Voltage lost in loop",value:`${fmt(n.dropV)} V`},{label:"Heat in conductors",value:`${fmt(n.watts)} W`}];formula="ΔV = IR · Ploss = I²R";explanation="Fixed loop resistance, steady DC/resistive conditions. No temperature feedback, current-capacity selection or protection coordination.";}
    if(lab.kind==="solar") {metrics=[{label:"Modeled daily energy",value:`${fmt(solarEnergy(read("kw"),read("hours"),read("eff")/100))} kWh`},{label:"Before net losses",value:`${fmt(read("kw")*read("hours"))} kWh`}];formula="E = Prated × Hsun × η";explanation="Equivalent sun-hours are daily irradiation expressed at reference irradiance, not simply daylight duration. Net efficiency bundles losses; no yield forecast or battery sizing.";}
    if(lab.kind==="lighting") {metrics=[{label:"Ideal mean illuminance",value:`${fmt(averageLux(read("flux"),read("area"),read("use")/100))} lx`},{label:"Useful flux",value:`${fmt(read("flux")*read("use")/100)} lm`}];formula="Eavg = Φ × utilization / area";explanation="Uniform average with maintenance factor fixed to 1. Actual room reflectance, luminaire distribution, glare and maintenance require a full lighting model.";}
    if(lab.kind==="measurement") {metrics=[{label:"Meter reading",value:`${fmt(resistanceReading(read("load"),read("lead"),alternate))} Ω`},{label:"Known component",value:`${fmt(read("load"))} Ω`}];formula=alternate?"Rdisplay = Rtotal − Rleads":"Rdisplay = Rcomponent + Rleads";explanation="Fictional isolated component; known constant lead resistance, no contact error or instrument uncertainty. This is not a procedure for testing live equipment.";}
    if(lab.kind==="switching") {metrics=[{label:"Lamp state",value:alternate===switch2?"ON":"OFF"},{label:"Switch positions",value:`${alternate?"B":"A"} / ${switch2?"B":"A"}`}];formula="Path complete when S₁ = S₂";explanation="Abstract two-changeover-switch topology with ideal wires and lamp. Terminal positions vary between products; this diagram is not an installation instruction.";}
    if(lab.kind==="control") {metrics=[{label:"Contactor state",value:motor.running?"RUNNING":"STOPPED"},{label:"Overload state",value:motor.overloaded?"TRIPPED":"CLEAR"}];formula="Latch = Start or Hold; Stop/Trip clears";explanation="A fictional command-state latch. No real motor electrical behavior, safety function or automatic restart authorization is modeled.";}
  }
  const reset=()=>{setValues(Object.fromEntries(fields.map(f=>[f.key,String(f.initial)])));setAlternate(false);setSwitch2(false);setMotor({running:false,overloaded:false});setReveal(false);setPrediction("");};
  const save=()=>{
    try {
      const snapshot:SavedExperiment={modelVersion:1,courseSlug:lab.slug,lessonId:lab.lesson,values:Object.fromEntries(fields.map(f=>[f.key,read(f.key)])),alternate,switch2,overloaded:motor.overloaded,drawingView,prediction,savedAt:new Date().toISOString()};
      const result=saveExperiment(localStorage,snapshot);
      if(result.ok){setSaved(result.saved);setSaveNotice({message:lab.kind==="control"?"Controls saved. Restoring this lab always starts the motor stopped.":"Experiment and explanation saved on this browser.",error:false});}
      else setSaveNotice({message:result.message,error:true});
    } catch {setSaveNotice({message:"Storage is unavailable. No save was confirmed.",error:true});}
  };
  const restore=()=>{
    try {
      const result=loadSavedExperiment(localStorage,lab.slug);
      if(!result.ok){setSaveNotice({message:result.message,error:true});return;}
      setSaved(result.saved);
      if(!result.saved){setSaveNotice({message:"There is no saved experiment for this lab.",error:false});return;}
      const s=result.saved;setValues(Object.fromEntries(Object.entries(s.values).map(([k,v])=>[k,String(v)])));setAlternate(s.alternate);setSwitch2(s.switch2);setMotor({running:false,overloaded:s.overloaded});setDrawingView(s.drawingView);setPrediction(s.prediction);setReveal(false);
      setSaveNotice({message:lab.kind==="control"?"Saved controls restored. The motor remains stopped until Start is pressed.":"Saved experiment restored.",error:false});
    } catch {setSaveNotice({message:"Storage is unavailable. Current controls were left unchanged.",error:true});}
  };
  const removeSaved=()=>{
    try {const result=deleteSavedExperiment(localStorage,lab.slug);if(result.ok){setSaved(null);setSaveNotice({message:"Saved copy deleted for this lab. Current controls and lesson progress were left unchanged.",error:false});}else setSaveNotice({message:result.message,error:true});}
    catch {setSaveNotice({message:"Storage is unavailable. No deletion was confirmed.",error:true});}
  };
  const matchesSaved=saved&&valid&&fields.every(f=>saved.values[f.key]===read(f.key))&&saved.alternate===alternate&&saved.switch2===switch2&&saved.overloaded===motor.overloaded&&saved.drawingView===drawingView&&saved.prediction===prediction;
  return <div className="lab-workbench" style={{"--lab-accent":lab.accent} as React.CSSProperties}>
    <div className="lab-experiment-grid">
      <section className="lab-stage" aria-label="Experiment visualization">
        <div className="lab-stage-top"><span className="studio-dot"/>LIVE MODEL<span>01 / EXPLORE</span></div>
        <div className="lab-drawing-switch" role="group" aria-label="Drawing view"><button type="button" aria-pressed={drawingView==="equipment"} onClick={()=>setDrawingView("equipment")}>Equipment illustration</button><button type="button" aria-pressed={drawingView==="diagram"} onClick={()=>setDrawingView("diagram")}>Model diagram</button></div>
        {!valid?<div className="lab-drawing-paused">Drawing paused. Correct the input values to inspect the model.</div>:drawingView==="equipment"?<EquipmentIllustration kind={lab.kind} accent={lab.accent} primary={metrics[0]?.value} secondary={metrics[1]?.value} voltage={Number.isFinite(read("v"))?read("v"):12} r1={Number.isFinite(read("r1"))?read("r1"):100} r2={Number.isFinite(read("r2"))?read("r2"):200} parallel={alternate} switch1={alternate} switch2={switch2} running={motor.running} overloaded={motor.overloaded} compensated={alternate} peak={Number.isFinite(read("peak"))?read("peak"):100} hz={Number.isFinite(read("hz"))?read("hz"):50} timeMs={Number.isFinite(read("time"))?read("time"):5}/>:lab.kind==="network" ? <LiveTopology parallel={alternate} voltage={read("v")} r1={read("r1")} r2={read("r2")}/> : lab.kind==="wave" ? <svg className="lab-wave-chart" viewBox="0 0 600 260" role="img" aria-label="Three balanced phase voltages across a fixed 40 millisecond window. Vertical scale is fixed at plus/minus 400 volts; numeric cursor readings follow below.">
          <path d="M35 130H580M35 25V235" stroke="#737c91" fill="none"/>
          {[0,1,2].map(phase=><polyline key={phase} fill="none" stroke={[lab.accent,"#6ed7bd","#ffbc78"][phase]} strokeWidth="3" points={Array.from({length:201},(_,i)=>`${35+i*2.7},${(130-balancedWaves(read("peak"),read("hz"),i/200*.04)[phase]/400*90).toFixed(3)}`).join(" ")}/>)}
          <text x="45" y="22" fill="currentColor" fontSize="14">Fixed scale: ±400 V · A / B / C</text>
          <path d={`M${35+read("time")/.04/1000*540} 25V235`} stroke="white" strokeDasharray="4 4"/><text x="35" y="255" fill="currentColor" fontSize="14">0 ms</text><text x="530" y="255" fill="currentColor" fontSize="14">40 ms</text>
        </svg> : <ModelDiagram kind={lab.kind} switch1={alternate} switch2={switch2} running={motor.running} overloaded={motor.overloaded}/>}
        <p className="lab-drawing-note">{drawingView==="equipment"?"Original generic equipment illustration. Housings and dimensions are illustrative; readings follow the declared model.":"Conceptual model diagram. Contact positions and paths explain the model; they are not an installation or product wiring drawing."}</p>
        <details className="lab-component-key"><summary>Identify the components</summary><dl>{COMPONENT_NOTES[lab.kind].map(n=><div key={n.name}><dt>{n.name}</dt><dd>{n.role}</dd></div>)}</dl></details>
        <div className="lab-meter-grid" role="status">{valid?metrics.map(m=><div key={m.label}><span>{m.label}</span><strong>{m.value}</strong></div>):<p>Enter values within the labelled ranges. The model is paused.</p>}</div>
        <div className="lab-equation"><span>THE RELATIONSHIP</span><code>{valid?formula:"Check inputs"}</code></div>
      </section>
      <section className="lab-controls" aria-labelledby={`${id}-controls`}>
        <p className="studio-kicker">Your experiment</p><h2 id={`${id}-controls`}>Change one thing.</h2><p>Make a prediction, adjust a control, then compare the result.</p>
        {fields.map(f=>{const invalid=!Number.isFinite(read(f.key))||read(f.key)<f.min||read(f.key)>f.max;return <div className="lab-field" key={f.key}><label htmlFor={`${id}-${f.key}`}>{f.label}</label><div><input aria-label={`${f.label} slider`} aria-describedby={`${id}-${f.key}-hint`} type="range" min={f.min} max={f.max} step={f.step} value={Number.isFinite(read(f.key))?Math.max(f.min,Math.min(f.max,read(f.key))):f.initial} onChange={e=>setValues(v=>({...v,[f.key]:e.target.value}))}/><input id={`${id}-${f.key}`} aria-invalid={invalid} aria-describedby={`${id}-${f.key}-hint${invalid?` ${id}-${f.key}-error`:""}`} type="number" min={f.min} max={f.max} step="any" value={values[f.key]} onChange={e=>setValues(v=>({...v,[f.key]:e.target.value}))}/></div><small id={`${id}-${f.key}-hint`}>Range: {f.min}–{f.max}. Type a precise value or use the slider.</small>{invalid?<p className="lab-field-error" id={`${id}-${f.key}-error`}>Enter a finite number from {f.min} to {f.max}.</p>:null}</div>;})}
        {lab.kind==="network" || lab.kind==="measurement" ? <button className="studio-button" type="button" aria-pressed={alternate} onClick={()=>setAlternate(a=>!a)}>{lab.kind==="network"?`Connection: ${alternate?"parallel":"series"}`:`Lead compensation: ${alternate?"on":"off"}`}</button>:null}
        {lab.kind==="switching" ? <div className="lab-switches"><button className="studio-button" type="button" aria-pressed={alternate} onClick={()=>setAlternate(a=>!a)}>Switch 1: {alternate?"B":"A"}</button><button className="studio-button" type="button" aria-pressed={switch2} onClick={()=>setSwitch2(a=>!a)}>Switch 2: {switch2?"B":"A"}</button></div>:null}
        {lab.kind==="control" ? <div className="lab-switches">{(["start","stop","trip","clear"] as const).map(action=><button className="studio-button" key={action} type="button" disabled={action==="start"&&motor.overloaded||action==="clear"&&!motor.overloaded} onClick={()=>setMotor(s=>motorTransition(s,action))}>{action==="trip"?"Simulate overload":action==="clear"?"Clear overload":action==="start"?"Start":"Stop"}</button>)}</div>:null}
        <button className="studio-reset" type="button" onClick={reset}>↺ Reset experiment</button>
        <section className="lab-save-panel" aria-labelledby={`${id}-save-title`}>
          <h3 id={`${id}-save-title`}>Keep your experiment.</h3><p>Save controls, drawing view and your explanation on this browser. Lesson progress stays separate.</p>
          <div><button className="studio-button is-primary" type="button" disabled={!valid} onClick={save}>Save experiment</button><button className="studio-button" type="button" disabled={!saved} onClick={restore}>Restore saved</button>{saved?<button className="lab-delete-saved" type="button" onClick={removeSaved}>Delete saved copy</button>:null}</div>
          {saved?<p className="lab-save-state">{matchesSaved?"Controls match the saved copy.":"Current controls or explanation differ from the saved copy."}<span>Saved {new Date(saved.savedAt).toLocaleString(undefined,{dateStyle:"medium",timeStyle:"short"})}</span></p>:null}
          {saveNotice?<p className={saveNotice.error?"lab-save-error":"lab-save-confirmation"} role="status">{saveNotice.message}</p>:null}
        </section>
      </section>
    </div>
    <section className="lab-prediction"><div><span className="studio-kicker">02 / THINK IT THROUGH</span><h2>{lab.prompt}</h2></div><div><label htmlFor={`${id}-prediction`}>Your explanation (optional)</label><textarea id={`${id}-prediction`} value={prediction} onChange={e=>setPrediction(e.target.value)} placeholder="I think… because…" maxLength={2000}/><div className="lab-reflection-actions"><button className="studio-button" type="button" aria-expanded={reveal} onClick={()=>setReveal(v=>!v)}>{reveal?"Hide reasoning":"Reveal the reasoning"}</button><button className="studio-button" type="button" disabled={!valid} onClick={save}>Save explanation</button></div><p className="lab-reflection-save-hint">{saveNotice?.error?saveNotice.message:saved&&saved.prediction===prediction?"This explanation matches your saved copy.":"This draft is unsaved. Save explanation to keep it with the current controls on this browser."}</p>{reveal?<p className="lab-insight">{lab.insight}</p>:null}</div></section>
    <details className="lab-model-notes"><summary>Model assumptions & limitations</summary><p>{valid?explanation:"Correct the input values to inspect the model."}</p><p>Educational model only. Displayed values are rounded; calculations use unrounded values. Interactions do not change lesson completion. Your explanation remains in this open page unless you explicitly save it. Reset clears current controls and the draft; deleting a saved copy is a separate action.</p></details>
    <ResearchPanel kind={lab.kind}/>
  </div>;
}
