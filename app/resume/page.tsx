import type { Metadata } from "next";
import Link from "next/link";
import { experience, skills, projects, github, email } from "@/lib/portfolio";
import { PrintButton } from "./print-button";
export const metadata: Metadata = { title:"Résumé" };
export default function Resume(){
  return <main id="main" className="shell resume">
    <div className="resume-tools"><Link className="text-link" href="/">← Portfolio</Link><PrintButton/></div>
    <header><h1>Masoomeh Mokhtari</h1><p className="accent">AI Software Engineer · Applied AI, Backend & MLOps</p><p><a href={"mailto:"+email}>{email}</a> · <a href={github}>GitHub</a></p></header>
    <section><h2>Profile</h2><p>Software engineer with over three years of experience in frontend, backend and deployment, currently focused on applied AI, business process automation, LLM integration and Python services.</p></section>
    <section><h2>Professional experience</h2>{experience.map(e=><article key={e.period}><h3>{e.role} — {e.domain}</h3><p className="mono muted small">{e.period}</p><p>{e.description}</p></article>)}</section>
    <section><h2>Selected projects</h2>{projects.filter(p=>p.slug!=="business-automation").map(p=><article key={p.slug}><h3><Link href={"/work/"+p.slug}>{p.title}</Link></h3><p>{p.summary}</p></article>)}</section>
    <section><h2>Technical skills</h2>{skills.map(g=><p key={g.label}><strong>{g.label}:</strong> {g.items.join(", ")}</p>)}</section>
    <section><h2>Education</h2><p>M.Sc. Computer Engineering (Software Engineering), Tarbiat Modares University — in progress.</p><p>B.Sc. Computer Engineering, University of Guilan.</p></section>
  </main>;
}
