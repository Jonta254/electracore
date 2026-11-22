import Link from "next/link";
import { notFound } from "next/navigation";
import { LABS, findLab } from "../catalogue";
import LabWorkbench from "../LabWorkbench";
import { COURSE_TITLES } from "../../learn/courseTopology";
export const generateStaticParams=()=>LABS.map(l=>({slug:l.slug}));
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const l=findLab((await params).slug);return {title:l?`${l.title} · Labs`:"Lab not found"};}
export default async function LabPage({params}:{params:Promise<{slug:string}>}){const lab=findLab((await params).slug);if(!lab)notFound();return <main className="studio-page studio-detail" style={{"--lab-accent":lab.accent} as React.CSSProperties}>
  <nav className="studio-breadcrumb" aria-label="Breadcrumb"><Link href="/labs">All labs</Link><span>/</span><Link href={`/learn/${lab.slug}`}>{COURSE_TITLES[lab.slug]}</Link></nav>
  <header className="studio-detail-head"><div><p className="studio-kicker">{lab.concept} / INTERACTIVE LAB</p><h1>{lab.title}</h1><p>{lab.description}</p></div><Link className="studio-button" href={`/learn/${lab.slug}/${lab.lesson}`}>Read the related lesson →</Link></header>
  <LabWorkbench key={lab.slug} lab={lab}/>
  <section className="studio-next-labs"><div><p className="studio-kicker">KEEP THE CURIOSITY GOING</p><h2>One idea leads to another.</h2></div><div>{LABS.filter(l=>l.slug!==lab.slug).slice(0,3).map(l=><Link key={l.slug} href={`/labs/${l.slug}`}><span>{l.concept}</span><strong>{l.title} ↗</strong></Link>)}</div></section>
</main>;}
