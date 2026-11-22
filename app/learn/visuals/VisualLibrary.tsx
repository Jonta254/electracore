"use client";

import Link from "next/link";
import { useState } from "react";
import { VISUAL_COURSES, VISUAL_LESSONS } from "../../data/visualLessons";
import { LESSON_VISUALS } from "./registry";
import LessonDrawing from "./LessonDrawing";
import { findVisualLessons, visualLessonHref, VISUAL_PATHS } from "./library";

const PAGE_SIZE = 9;
export default function VisualLibrary() {
  const [query, setQuery] = useState("");
  const [course, setCourse] = useState("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [view, setView] = useState<"gallery" | "list">("gallery");
  const results = findVisualLessons(query, course);
  const reset = () => { setQuery(""); setCourse("all"); setVisible(PAGE_SIZE); };
  return <>
    <header className="visual-library-hero">
      <div><Link href="/learn" className="visual-library-back">← All courses</Link><p className="studio-kicker">THE VISUAL LEARNING LIBRARY</p><h1>See the idea.<br/><em>Make the connection.</em></h1><p>Follow a current. Compare two waves. Watch energy change form. Find an illustrated explanation, then explore it inside the lesson.</p><div className="visual-library-facts"><span><strong>{VISUAL_LESSONS.length}</strong> visual guides</span><span><strong>9</strong> courses</span><span><strong>3</strong> steps per guide</span></div><a className="studio-button is-primary" href="#visual-library-results">Find a visual guide ↓</a></div>
      <div className="visual-library-hero-art" aria-hidden="true"><LessonDrawing spec={LESSON_VISUALS["electrical-fundamentals:l30"]} step={0} id="library-hero" courseSlug="electrical-fundamentals"/><span>VOLTAGE + CURRENT · A DIFFERENT WAY TO SEE IT</span></div>
    </header>
    <section className="visual-paths" aria-labelledby="visual-paths-title"><div className="studio-section-head"><div><p className="studio-kicker">START WITH A QUESTION</p><h2 id="visual-paths-title">Three small journeys.</h2></div><span>Suggested connections, at your pace</span></div><div className="visual-path-grid">{VISUAL_PATHS.map((path, index) => <article key={path.title}><span className="visual-path-number">0{index + 1}</span><h3>{path.title}</h3><p>{path.description}</p><ol>{path.keys.map(key => { const item = VISUAL_LESSONS.find(row => `${row.courseSlug}:${row.lessonId}` === key)!; return <li key={key}><Link href={visualLessonHref(item)}>{item.title}<span aria-hidden="true"> ↗</span></Link></li>; })}</ol></article>)}</div></section>
    <section id="visual-library-results" className="visual-library-browser" aria-labelledby="visual-browse-title">
      <p className="studio-kicker">PICK AN IDEA TO EXPLORE</p><h2 id="visual-browse-title">Your next lightbulb moment.</h2>
      <div className="visual-library-filters"><label>Search visual guides<input type="search" value={query} onChange={event => {setQuery(event.target.value);setVisible(PAGE_SIZE);}} placeholder="Try capacitor, voltage or solar…"/></label><div className="visual-library-course-filter"><label htmlFor="visual-library-course">Course</label><select id="visual-library-course" value={course} onChange={event => {setCourse(event.target.value);setVisible(PAGE_SIZE);}}><option value="all">All courses</option>{Object.entries(VISUAL_COURSES).map(([slug, title]) => <option key={slug} value={slug}>{title}</option>)}</select></div><button type="button" onClick={reset}>Clear filters</button></div>
      <div className="visual-library-results-bar"><p role="status" aria-atomic="true">{results.length} {results.length === 1 ? "guide" : "guides"} found · showing {Math.min(visible, results.length)}</p><div role="group" aria-label="Result view"><button type="button" aria-pressed={view === "gallery"} onClick={() => setView("gallery")}>Gallery</button><button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>Compact list</button></div></div>
      {results.length ? <div className={`visual-library-grid is-${view}`}>{results.slice(0, visible).map(item => <article className="visual-library-card" key={`${item.courseSlug}:${item.lessonId}`}>
        {view === "gallery" && <div className="visual-library-card-art" aria-hidden="true"><LessonDrawing spec={LESSON_VISUALS[`${item.courseSlug}:${item.lessonId}`]} step={0} id={`library-${item.courseSlug}-${item.lessonId}`} courseSlug={item.courseSlug}/></div>}
        <div className="visual-library-card-copy"><p>{VISUAL_COURSES[item.courseSlug]} · Lesson {item.lessonId.slice(1)}</p><h3><Link href={visualLessonHref(item)}>{item.title}<span aria-hidden="true"> ↗</span></Link></h3><p>{LESSON_VISUALS[`${item.courseSlug}:${item.lessonId}`].steps[0].body}</p><span className="visual-library-card-meta">3 guided steps · text equivalent · printable</span></div>
      </article>)}</div> : <div className="visual-library-empty"><h3>No guides match those filters.</h3><p>Try a shorter search or choose another course.</p><button type="button" onClick={reset}>Show all visual guides</button></div>}
      {visible < results.length && <button className="visual-library-more" type="button" onClick={() => setVisible(count => count + PAGE_SIZE)}>Show {Math.min(PAGE_SIZE, results.length - visible)} more guides</button>}
      <p className="visual-library-boundary">These guides cover selected reading lessons, including every Electrical Fundamentals reading. Drawings explain idealized relationships; each lesson states its assumptions, references and model limits.</p>
    </section>
    <aside className="visual-library-next"><div><p className="studio-kicker">PUT THE IDEA TO WORK</p><h2>Ready to change a value?</h2><p>Take your understanding to a focused teaching lab and test a prediction.</p></div><Link className="studio-button is-primary" href="/labs">Explore the nine labs ↗</Link></aside>
  </>;
}
