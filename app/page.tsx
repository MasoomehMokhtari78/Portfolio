import Link from "next/link";
import Image from "next/image";
import { RetroSky } from "@/components/RetroSky";
import { ScrollReveal } from "@/components/ScrollReveal";
import { projects, experience, skills, github, email, type Project } from "@/lib/portfolio";

function ProjectCard({ project, index }: {project: Project; index: number}) {
  return <article className="project-card">
    <div className="project-meta"><span className="mono">0{index+1} / {project.category}</span><span className="file-mark" aria-hidden="true">↗</span></div>
    {project.image && <Link href={"/work/"+project.slug} className="project-image" aria-label={"Read "+project.title+" case study"}><Image src={project.image} alt={project.imageAlt || project.title} fill sizes="(max-width: 700px) 90vw, 46vw" unoptimized /></Link>}
    <h3><Link href={"/work/"+project.slug}>{project.title}</Link></h3>
    <p>{project.summary}</p>
    <div className="tags">{project.stack.slice(0,4).map(s=><span key={s}>{s}</span>)}</div>
    <Link className="text-link" href={"/work/"+project.slug}>Read case study <span aria-hidden="true">↗</span></Link>
  </article>;
}
export default function Home() {
  const selected = [...projects.filter(p=>p.slug!=="react-snippet-ui"), ...projects.filter(p=>p.slug==="react-snippet-ui")];
  return <main className="shell" id="main">
    <ScrollReveal />
    <section className="hero retro-section">
      <RetroSky />
      <div>
        <p className="eyebrow"><span className="status-dot"/> AI SOFTWARE ENGINEER <span className="muted">/</span> PORTFOLIO</p>
        <h1>Software engineering<br/>meets <em>applied AI.</em></h1>
        <p className="hero-copy">I’m Masoomeh Mokhtari, a software engineer with 3+ years of experience across frontend, backend and deployment. I build LLM-powered applications, internal tools and systems that make everyday work easier.</p>
        <div className="actions"><a className="button primary" href="#work">Explore selected work ↓</a><Link className="button secondary" href="/resume">View résumé ↗</Link></div>
      </div>
      <aside className="terminal" aria-label="Engineering focus">
        <div className="terminal-bar"><span>~/masoomeh</span><span>□ ×</span></div>
        <div className="terminal-body"><p><span className="prompt">$</span> focus --list</p><p className="terminal-output">Applied AI<br/>Backend systems<br/>Workflow automation<br/>ML infrastructure</p><p className="terminal-muted"># From business problem<br/># to working software.</p><p><span className="prompt">$</span> <span className="cursor" aria-hidden="true"/></p></div>
      </aside>
    </section>
    <section id="work" className="section">
      <div className="section-heading"><span className="eyebrow">01 / PROJECTS</span><h2>Selected work</h2><p>Real implementations, engineering choices and evidence. Each project has its own technical case study.</p></div>
      <div className="projects">{selected.map((project,index)=><ProjectCard key={project.slug} project={project} index={index}/>)}</div>
    </section>
    <section id="experience" className="section">
      <div className="section-heading"><span className="eyebrow">02 / EXPERIENCE</span><h2>From product interfaces<br/>to AI systems.</h2><p>My work combines software engineering with understanding how teams actually operate.</p></div>
      <div className="experience-layout">
        <div className="timeline">{experience.map(e=><article key={e.period}><p className="mono muted">{e.period}</p><h3>{e.role}</h3><p className="accent">{e.domain}</p><p>{e.description}</p></article>)}</div>
        <aside className="professional"><p className="eyebrow">PROFESSIONAL CASE STUDY</p><h3>Business workflow automation</h3><p>How I approach cross-department process discovery, requirements, integration and delivery. No confidential employer data.</p><Link className="text-link" href="/work/business-automation">Read case study ↗</Link></aside>
      </div>
    </section>
    <section id="skills" className="section">
      <div className="section-heading"><span className="eyebrow">03 / TOOLKIT</span><h2>What I work with</h2></div>
      <div className="skill-list">{skills.map(group=><div key={group.label}><h3>{group.label}</h3><div className="tags">{group.items.map(s=><span key={s}>{s}</span>)}</div></div>)}</div>
    </section>
    <section id="contact" className="section contact retro-section"><RetroSky compact /><p className="eyebrow">04 / CONTACT</p><h2>Get in touch.</h2><p>For software engineering, applied AI and backend opportunities, or a conversation about engineering a useful product.</p><div className="actions"><a className="button primary" href={"mailto:"+email}>Email me ↗</a><a className="button secondary" href={github}>GitHub ↗</a></div></section>
  </main>;
}
