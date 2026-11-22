import Link from "next/link";
import Image from "next/image";
import type { LabKind } from "./catalogue";
import { LAB_REFERENCES, REFERENCES, RESEARCH_DATE } from "./references";

export default function ResearchPanel({kind}:{kind:LabKind}){return <section className="lab-research" aria-labelledby={`research-${kind}`}>
 <div className="studio-section-head"><div><p className="studio-kicker">FOLLOW THE EVIDENCE</p><h2 id={`research-${kind}`}>References behind this lab.</h2></div><Link href="/labs/references">Research & illustration register ↗</Link></div>
 <p className="lab-research-intro">Original drawings informed by the sources below. Source content was retrieved on {RESEARCH_DATE}; a reference is not professional approval or permission to reuse its artwork.</p>
 <div className="lab-reference-grid">{LAB_REFERENCES[kind].map(key=>{const r=REFERENCES[key];return <article key={key}><span>{r.publisher}</span><h3><a href={r.url} target="_blank" rel="noreferrer">{r.title} ↗</a></h3><p><strong>Supports:</strong> {r.supports}</p><p><strong>Limits:</strong> {r.limits}</p></article>;})}</div>
 {kind==="measurement"?<figure className="lab-authentic-photo"><Image src="/electracore-lab-multimeter.jpg" width={1024} height={768} sizes="(max-width:700px) 100vw, 500px" alt="Authentic analog multimeter with test leads stored alongside its case"/><figcaption><span className="studio-kicker">REAL-WORLD CONTEXT</span><h3>A real analog multimeter.</h3><p>This authentic photograph shows an analog instrument. The interactive illustration above uses a generic digital display. The photo is context, not a validated setup for this exercise.</p><p>Aldestyo · 20 December 2023 · <a href="https://commons.wikimedia.org/wiki/File:Multimeter_Lab.jpg" target="_blank" rel="noreferrer">Wikimedia Commons</a> · <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noreferrer">CC0 1.0</a>. Licence rechecked {RESEARCH_DATE}.</p></figcaption></figure>:null}
 </section>;}
