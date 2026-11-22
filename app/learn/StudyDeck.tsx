"use client";
import { useId, useState } from "react";
import type { EnhancedLesson } from "./enhancedLessons";

export default function StudyDeck({lesson}:{lesson:EnhancedLesson}){
  const cardId = useId();
  const [notice, setNotice] = useState("");
  const [mode,setMode]=useState<"concepts"|"example"|"reflection">("concepts");
  const [card,setCard]=useState(0);const [flipped,setFlipped]=useState(false);const [step,setStep]=useState(0);
  const [reflection,setReflection]=useState("");
  const term=lesson.terms[card];
  const next=(delta:number)=>{setCard(c=>Math.max(0,Math.min(lesson.terms.length-1,c+delta)));setFlipped(false);};
  const downloadReflection = () => {
    const url = URL.createObjectURL(new Blob([`${lesson.knowledgeCheck.question}\n\n${reflection}\n`], { type: "text/plain;charset=utf-8" }));
    const link = document.createElement("a"); link.href = url; link.download = "electracore-reflection.txt"; link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 30000);
    setNotice("Reflection downloaded. Keep the file to revisit your explanation.");
  };
  return <section className="study-deck" aria-label="Interactive study tools">
    <div className="study-deck-head"><div><p className="studio-kicker">MAKE IT STICK</p><h3>A little practice. A stronger idea.</h3></div><span>Go at your own pace</span></div>
    <div className="study-mode-controls" role="group" aria-label="Study activity">{(["concepts","example","reflection"] as const).map(m=><button key={m} type="button" aria-pressed={mode===m} onClick={()=>setMode(m)}>{m==="concepts"?"Concept cards":m==="example"?"Guided example":"Explain it back"}</button>)}</div>
    {mode==="concepts"?<div className="study-concept-panel">
      {term?<><button type="button" className={`study-flashcard ${flipped?"is-flipped":""}`} aria-expanded={flipped} aria-controls={cardId} onClick={()=>setFlipped(f=>!f)}><span>{flipped?"THE MEANING":"CAN YOU EXPLAIN THIS?"}</span><strong>{term.term}</strong>{flipped?<span id={cardId} className="study-card-explanation">{term.meaning}{term.symbol?` Symbol: ${term.symbol}.`:""}{term.unit?` Unit: ${term.unit}.`:""}</span>:<span id={cardId} className="study-card-explanation">Say it in your own words, then reveal the meaning.</span>}<small>{flipped?"↺ Back to the question":"↗ Reveal the meaning"}</small></button><div className="study-card-navigation"><button type="button" disabled={card===0} onClick={()=>next(-1)}>← Previous</button><span aria-live="polite">{card+1} / {lesson.terms.length}<span className="sr-only">: {term.term}</span></span><button type="button" disabled={card===lesson.terms.length-1} onClick={()=>next(1)}>Next →</button></div></>:<p>This lesson has no concept cards. Try the guided example.</p>}
    </div>:mode==="example"?<div className="study-walkthrough"><p className="studio-kicker">WORK IT OUT, ONE STEP AT A TIME</p><h4>{lesson.workedExample.problem}</h4><p className="study-assumptions">Assume: {lesson.workedExample.assumptions.join("; ")}</p><p className="sr-only" role="status">{step === 0 ? "No steps revealed yet." : `${lesson.workedExample.steps[step - 1].label}: ${lesson.workedExample.steps[step - 1].detail}${step === lesson.workedExample.steps.length ? ` Answer: ${lesson.workedExample.answer}` : ""}`}</p><ol>{lesson.workedExample.steps.slice(0,step).map((s,i)=><li key={`${i}-${s.label}`}><span>{String(i+1).padStart(2,"0")}</span><div><strong>{s.label}</strong><p>{s.detail}</p></div></li>)}</ol>{step>=lesson.workedExample.steps.length?<div className="study-example-answer"><strong>{lesson.workedExample.answer}</strong><p>{lesson.workedExample.reasonableness}</p></div>:null}<div className="study-card-navigation"><button type="button" disabled={step===0} onClick={()=>setStep(0)}>Start again</button><span>{step} / {lesson.workedExample.steps.length} steps</span><button type="button" disabled={step>=lesson.workedExample.steps.length} onClick={()=>setStep(s=>s+1)}>Reveal next step →</button></div></div>:<div className="study-reflection"><p>{lesson.knowledgeCheck.question}</p><label>Explain the idea to a new learner.<textarea value={reflection} onChange={e=>{setReflection(e.target.value);setNotice("");}} maxLength={3000} placeholder="The key idea is… A practical example would be…"/></label><details><summary>Compare with the lesson explanation</summary><p><strong>{lesson.knowledgeCheck.answer}.</strong> {lesson.knowledgeCheck.feedback}</p></details><button type="button" className="study-reflection-download" disabled={!reflection.trim()} onClick={downloadReflection}>Download my reflection</button><p role="status" className="study-reflection-notice">{notice}</p><small>Your draft stays in this open lesson; use lesson notes below to save it. These activities do not mark the lesson complete.</small></div>}
  </section>;
}
