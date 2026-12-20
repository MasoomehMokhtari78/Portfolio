import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { projects } from "@/lib/portfolio";

export function generateStaticParams() { return projects.map(p=>({slug:p.slug})); }
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
  const {slug}=await params; const project=projects.find(p=>p.slug===slug);
  return project ? {title:project.title,description:project.summary} : {title:"Project not found"};
}
export default async function CaseStudy({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const p=projects.find(p=>p.slug===slug); if(!p) notFound();
  return <main id="main" className="shell case">
    <Link href="/#work" className="text-link">← All work</Link>
    <header className="case-header"><p className="eyebrow">CASE STUDY / {p.category}</p><h1>{p.title}</h1><p className="hero-copy">{p.summary}</p><div className="tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div><div className="actions">{p.links.map(l=><a key={l.url} className="button secondary" href={l.url}>{l.label} ↗</a>)}</div></header>
    {p.image&&<figure className="case-figure"><div className="case-image"><Image src={p.image} alt={p.imageAlt||p.title} fill unoptimized sizes="(max-width: 700px) 90vw, 900px"/></div><figcaption>{p.imageAlt}</figcaption></figure>}
    <div className="case-content">
      <section><p className="eyebrow">01 / CONTEXT</p><h2>Problem</h2><p>{p.problem}</p><h3>My contribution</h3><p>{p.role}</p></section>
      <section><p className="eyebrow">02 / SYSTEM</p><h2>Architecture at a glance</h2><ol className="architecture">{p.architecture.map((step,i)=><li key={step}><span className="mono accent">0{i+1}</span><span>{step}</span></li>)}</ol><p className="small muted">Simplified view of the documented workflow.</p></section>
      <section><p className="eyebrow">03 / DECISIONS</p><h2>Engineering trade-offs</h2><div className="decisions">{p.decisions.map(([title,desc])=><article key={title}><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
      <section><p className="eyebrow">04 / EVIDENCE</p><h2>What is demonstrated</h2><p>{p.evidence}</p><div className="limits"><h3>Scope & limitations</h3><p>{p.limits}</p></div></section>
      {p.gallery&&<section><p className="eyebrow">05 / PRODUCT</p><h2>Actual application screenshots</h2><div className="gallery">{p.gallery.map(g=><figure key={g.src}><div className="case-image"><Image src={g.src} alt={g.alt} fill unoptimized sizes="(max-width: 700px) 90vw, 900px"/></div><figcaption>{g.alt}</figcaption></figure>)}</div></section>}
    </div>
    <div className="case-end"><Link href="/#work" className="button secondary">← Back to selected work</Link></div>
  </main>;
}
