import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HashScroll } from "@/components/ui/hash-scroll";
import { HeroSection } from "@/components/sections/Hero";
import { ProjectsSection } from "@/components/sections/Projects";
import { Lab } from "@/components/sections/Lab";
import { ContactSection } from "@/components/sections/Contact";
import { cases, notes, career } from "@/content/portfolio";
import { getProject } from "@/content/projects";

export default function Home() {
  const projects = cases.map(({ slug, name, category, title }) => ({
    slug, name, category, title, cover: (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + getProject(slug)!.cover
  }));
  return (
    <>
      <HashScroll />
      <Header />
      <main>
        <HeroSection />
        <ProjectsSection projects={projects} />
        <Lab />
        <section className="wrap block-section notes">
          <div className="section-heading"><h2>产品思考</h2></div>
          {notes.map(([title, body]) => (
            <details key={title}><summary>{title}</summary><p>{body}</p></details>
          ))}
        </section>
        <section id="about" className="wrap block-section">
          <div className="section-heading">
            <h2>关于我</h2>
            <Link className="text-link" href="/resume">查看简历 ↗</Link>
          </div>
          <div className="history">
            {career.map(([date, title, text]) => (
              <div key={date}><small>{date}</small><h3>{title}</h3><p>{text}</p></div>
            ))}
          </div>
        </section>
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
