import type { Metadata } from "next";
import Link from "next/link";
import { email, github } from "@/lib/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Masoomeh Mokhtari — AI Software Engineer", template: "%s | Masoomeh Mokhtari" },
  description: "Selected work in applied AI, backend engineering, workflow automation and ML infrastructure.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>
    <a className="skip" href="#main">Skip to content</a>
    <header className="site-header"><div className="shell nav">
      <Link href="/" className="wordmark"><span className="monogram" aria-hidden="true">M<span>.</span></span><span>Masoomeh<br/>Mokhtari</span></Link>
      <nav aria-label="Main navigation"><Link href="/#work">Work</Link><Link href="/#experience">Experience</Link><Link href="/#skills">Stack</Link><Link href="/resume">Résumé</Link><a className="nav-contact" href={"mailto:"+email}>Contact ↗</a></nav>
    </div></header>
    {children}
    <footer className="shell footer"><span>© {new Date().getFullYear()} Masoomeh Mokhtari</span><div><a href={github}>GitHub ↗</a><a href={"mailto:"+email}>Email ↗</a><Link href="/">Back to home ↑</Link></div></footer>
  </body></html>;
}
