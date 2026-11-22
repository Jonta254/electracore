"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { LABS } from "./catalogue";
import type { Lab } from "./catalogue";
import { EXPERIMENTS_KEY, loadSavedExperiment } from "./savedExperiments";

export default function SavedExperimentsStrip(){
  const [savedLabs,setSavedLabs]=useState<Lab[]>([]);
  useEffect(()=>{
    const refresh=()=>{
      try {setSavedLabs(LABS.filter(l=>{const result=loadSavedExperiment(localStorage,l.slug);return result.ok&&result.saved!==null;}));}
      catch {setSavedLabs([]);}
    };
    const changed=(event:StorageEvent)=>{if(event.key===EXPERIMENTS_KEY||event.key===null)refresh();};
    refresh();window.addEventListener("storage",changed);return()=>window.removeEventListener("storage",changed);
  },[]);
  if(!savedLabs.length)return null;
  return <section className="saved-labs-strip" aria-labelledby="saved-labs-title"><div><p className="studio-kicker">PICK UP YOUR EXPERIMENT</p><h2 id="saved-labs-title">Your saved workbench.</h2><p>Saved on this browser. Open a lab, then choose Restore saved.</p></div><div>{savedLabs.map(l=><Link key={l.slug} href={`/labs/${l.slug}`}><span>{l.concept}</span><strong>{l.title} ↗</strong></Link>)}</div></section>;
}
