import Link from "next/link";
import { HashLink } from "@/components/ui/hash-link";
import { notFound } from "next/navigation";
import { featuredProjects, getProject } from "@/content/projects";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AmbientBackground } from "@/components/ui/ambient";
import { WorkDetailContent } from "@/components/sections/WorkDetail";

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const next = featuredProjects[
    (featuredProjects.findIndex((item) => item.slug === slug) + 1) % featuredProjects.length
  ];

  return (
    <>
      <AmbientBackground />
      <Header detail />
      <main className="px-4 pb-10 pt-[calc(5.75rem+env(safe-area-inset-top))] sm:px-6 md:pb-24 md:pt-28">
        <div className="mx-auto max-w-xl md:max-w-3xl">
          <HashLink
            href="/#work"
            className="hidden md:inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            ← 返回作品列表
          </HashLink>

          <header className="md:mt-10 md:rounded-2xl md:bg-white md:px-8 md:py-9 md:shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
              {project.category} · {project.year}
            </p>
            <h1 className="mt-2 text-balance md:mt-4 text-[clamp(1.75rem,4.5vw,2.75rem)] font-bold leading-[1.15] tracking-[-0.03em]">
              {project.title}
            </h1>
            <p className="mt-3 md:mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--muted)] sm:text-lg">
              {project.subtitle}
            </p>
          </header>

          <WorkDetailContent project={project} />
          <Link href={`/work/${next.slug}`} prefetch={false} className="mt-6 flex items-center justify-between gap-3 rounded-2xl bg-slate-900 p-5 text-white md:hidden">
            <span>
              <span className="mb-1 block text-xs text-slate-300">下一个作品</span>
              <strong>{next.title}</strong>
            </span>
            <span aria-hidden="true" className="text-xl">→</span>
          </Link>
        </div>
      </main>
      <div className="relative overflow-hidden border-t border-[var(--glass-border-sm)] bg-[var(--glass-bg-sm)] shadow-[0_-12px_48px_rgba(0,0,0,0.05)] backdrop-blur-[24px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/80 to-transparent"
        />
        <Footer />
      </div>
    </>
  );
}
