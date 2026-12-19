"use client";

import { useContext } from "react";
import Link from "next/link";
import { ProjectView } from "@/components/ui/project-view";

type Card = {slug: string; name: string; title: string; cover: string; category: string};

export function ProjectsSection({ projects }: { projects: Card[] }) {
  const { compact, setCompact } = useContext(ProjectView);
  return (
    <section id="work" className="wrap block-section">
      <div className="section-heading">
        <h2>精选项目 <span>SELECTED WORK</span></h2>
        <small className="count">[ 0{projects.length} ]</small>
        <div role="group" aria-label="作品布局" className="view-switch">
          {[false, true].map(grid => (
            <button key={String(grid)} type="button" onClick={() => setCompact(grid)}
              aria-label={grid ? "双列浏览" : "单列浏览"} aria-pressed={compact === grid}>
              <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d={grid ? "M2 2h7v7H2zM11 2h7v7h-7zM2 11h7v7H2zM11 11h7v7h-7z" : "M2 2h16v7H2zM2 11h16v7H2z"} />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <div className="project-list" data-compact={compact}>
        {projects.map((item, i) => (
          <Link key={item.slug} href={`/work/${item.slug}`} className="project-card" prefetch={false}>
            <article>
              <div className="project-cover">
                {/* Static export serves the original portfolio artwork. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.cover} alt="" loading={i === 0 ? "eager" : "lazy"}/>
              </div>
              <div className="project-info">
                <small><b>0{i+1} / </b>{item.category}</small>
                <h3>{item.name}</h3>
                <p>{item.title}</p>
                <span aria-hidden="true"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 17 17 3M5 3h12v12"/></svg></span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
}
