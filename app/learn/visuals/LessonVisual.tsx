"use client";

import Link from "next/link";
import { useId, useState } from "react";
import LessonDrawing from "./LessonDrawing";
import type { LessonVisualSpec } from "./registry";

export default function LessonVisual({ spec, courseSlug, lessonId }: { spec: LessonVisualSpec; courseSlug: string; lessonId: string }) {
  const id = useId().replace(/:/g, "");
  const [step, setStep] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  return <section id={`visual-${lessonId}`} className="lesson-visual" aria-labelledby={`${id}-heading`}>
    <header><span className="lesson-visual-eyebrow">Explore the idea · original drawing</span><h3 id={`${id}-heading`}>{spec.title}</h3><p>Follow the three steps, then explain the relationship in your own words.</p></header>
    <div className="lesson-visual-controls lesson-visual-steps" aria-label="Diagram steps">{spec.steps.map((item, index) => <button type="button" key={item.title} aria-pressed={index === step} onClick={() => setStep(index)}><span>{index + 1}</span>{item.title}</button>)}</div>
    <figure>
      <div id={`${id}-viewport`} className={`lesson-visual-viewport${enlarged ? " is-enlarged" : ""}`} tabIndex={0} role="region" aria-label="Diagram viewport">
        <LessonDrawing spec={spec} step={step} id={id} courseSlug={courseSlug}/>
      </div>
      <figcaption aria-live="polite" aria-atomic="true"><strong>{step + 1}. {spec.steps[step].title}</strong><p>{spec.steps[step].body}</p></figcaption>
    </figure>
    <div className="lesson-visual-controls lesson-visual-navigation"><button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}>Previous step</button><span>{step + 1} / {spec.steps.length}</span><button type="button" disabled={step === spec.steps.length - 1} onClick={() => setStep(step + 1)}>Next step</button><button type="button" aria-pressed={enlarged} aria-controls={`${id}-viewport`} onClick={() => setEnlarged(!enlarged)}>{enlarged ? "Fit drawing" : "Enlarge drawing"}</button></div>
    <p className="lesson-visual-scroll-hint lesson-visual-controls">Enlarge for small labels. Focus the drawing to scroll with arrow keys.</p>
    <details className="lesson-visual-equivalent"><summary>Text equivalent: all three steps</summary><ol>{spec.steps.map(item => <li key={item.title}><strong>{item.title}.</strong> {item.body}</li>)}</ol></details>
    <p className="lesson-visual-limit"><strong>Model boundary:</strong> {spec.limit}</p>
    <nav className="lesson-visual-controls lesson-visual-links" aria-label="Continue visual learning"><Link href="/learn/visuals">Browse the visual library →</Link><Link href={`/labs/${courseSlug}`}>Explore this course’s lab ↗</Link></nav>
    {spec.reference && <p className="lesson-visual-source">Concept reference: <a href={spec.reference.url} target="_blank" rel="noopener noreferrer">{spec.reference.title}</a> · checked {spec.reference.reviewedOn}. Drawing by ElectraCore.</p>}
  </section>;
}
