import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "@/content/projects";
import { cases } from "@/content/portfolio";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WorkDetailContent } from "@/components/sections/WorkDetail";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return cases.map(({slug}) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const study = cases.find(c => c.slug === slug);
  return { title: study && study.name + " · 张鹏飞", description: study?.title };
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  const index = cases.findIndex(item => item.slug === slug);
  if (!project || index < 0) notFound();
  const next = cases[(index + 1) % cases.length];

  return (
    <>
      <Header detail />
      <main className="case-page">
        <WorkDetailContent project={project} study={cases[index]} />
        <Link href={`/work/${next.slug}`} prefetch={false} className="next-case">
          <span><small>下一个作品</small><strong>{next.name}</strong></span>
          <span aria-hidden="true">→</span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
