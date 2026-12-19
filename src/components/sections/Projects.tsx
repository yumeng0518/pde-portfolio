"use client";

import { useContext, useRef, useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ProjectView } from "@/components/ui/project-view";
import { featuredProjects } from "@/content/projects";
import { FadeIn } from "@/components/ui/motion";

export function ProjectsSection() {
  const { compact, setCompact } = useContext(ProjectView);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  }, []);

  useEffect(() => {
    const rail = scrollRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(checkScroll);
    observer.observe(rail);
    return () => observer.disconnect();
  }, [checkScroll]);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.7;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section id="work" className="px-4 pt-1 pb-6 sm:px-6 md:scroll-mt-28 md:py-28">
      <div className="mx-auto max-w-xl md:max-w-6xl">
        {/* Header */}
        <FadeIn>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 md:gap-3">
              <span className="hidden text-lg font-bold text-[var(--accent)] md:block">•</span>
              <h2 className="text-xl font-bold tracking-tight md:text-2xl">作品案例</h2>
              <span className="text-sm tabular-nums text-slate-500">
                {String(featuredProjects.length).padStart(2, "0")}
              </span>
            </div>
            <div role="group" aria-label="作品布局" className="flex rounded-xl bg-slate-200/70 md:hidden">
              {[false, true].map((grid) => (
                <button
                  key={String(grid)}
                  type="button"
                  aria-label={grid ? "双列浏览" : "单列浏览"}
                  aria-pressed={compact === grid}
                  onClick={() => setCompact(grid)}
                  className="grid size-11 place-items-center rounded-xl text-slate-500 aria-pressed:bg-white aria-pressed:text-[var(--accent)] aria-pressed:shadow-sm"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    {grid ? (
                      <path d="M2 2h7v7H2zM11 2h7v7h-7zM2 11h7v7H2zM11 11h7v7h-7z" />
                    ) : (
                      <path d="M2 2h16v7H2zM2 11h16v7H2z" />
                    )}
                  </svg>
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Scrollable cards */}
        <div className="relative mt-4 md:mt-8">
          {/* Left arrow */}
          {canScrollLeft && (
            <button
              aria-label="向左查看作品"
              onClick={() => scroll("left")}
              className="absolute -left-3 top-1/2 z-10 hidden md:flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-black/[0.06] bg-white shadow-md transition-all hover:shadow-lg"
            >
              ‹
            </button>
          )}

          {/* Right arrow */}
          {canScrollRight && (
            <button
              aria-label="向右查看作品"
              onClick={() => scroll("right")}
              className="absolute -right-3 top-1/2 z-10 hidden md:flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-black/[0.06] bg-white shadow-md transition-all hover:shadow-lg"
            >
              ›
            </button>
          )}

          <div
            ref={scrollRef}
            onScroll={checkScroll}
            data-compact={compact}
            className="project-list grid grid-cols-1 gap-5 md:flex md:snap-x md:snap-mandatory md:overflow-x-auto md:pb-4"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1] as const,
                }}
                className="min-w-0 flex-shrink-0 snap-start md:w-[260px]"
              >
                <Link href={`/work/${project.slug}`} prefetch={false} className="group block h-full active:opacity-80">
                  <article className="max-md:h-full overflow-hidden rounded-2xl border border-black/[0.04] bg-white md:p-3 shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-300 md:hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                    {/* Cover */}
                    <div className="project-cover relative aspect-[3/2] overflow-hidden bg-gray-100 md:aspect-[4/3] md:rounded-xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.cover}
                        alt=""
                        loading={index === 0 ? "eager" : "lazy"}
                        className="absolute inset-0 h-full w-full object-cover max-md:object-[center_22%] transition-transform duration-500 md:group-hover:scale-105"
                      />
                    </div>

                    {/* Info */}
                    <div className="project-info relative p-4 md:mt-3 md:px-1 md:pt-0 md:pb-1">
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="absolute top-4 right-4 size-6 text-[var(--accent)] md:hidden">
                        <path d="M5 19 19 5M6 5h13v13" />
                      </svg>
                      <h3 className="pr-8 text-lg font-bold tracking-tight md:pr-0 md:text-sm">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed max-md:text-balance md:line-clamp-1 md:text-xs text-[var(--muted)]">
                        {project.subtitle}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-gray-100 px-2 py-0.5 text-xs md:text-[10px] font-medium text-[var(--muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
