import type { Project, MediaItem } from "@/content/projects";
import type { CaseStudy } from "@/content/portfolio";

function Demo({ item, poster }: { item: MediaItem; poster?: string }) {
  const src = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + item.url;
  return (
    <figure>
      {item.type === "video" ? (
        <video src={src} poster={poster} controls playsInline preload="metadata" aria-label={item.caption || "项目演示"}
          className={item.portrait ? "portrait" : undefined} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={item.caption || "项目图片"} loading="lazy"/>
      )}
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}

export function WorkDetailContent({ project, study }: { project: Project; study: CaseStudy }) {
  const [first, ...rest] = project.media ?? [];
  return (
    <article className="study">
      <header>
        <p className="eyebrow">{study.category}　 /　 {study.period}</p>
        <h1>{study.name}</h1>
        <p className="question">{study.title}</p>
        <dl>
          <div><dt>我的角色</dt><dd>{study.role}</dd></div>
          <div><dt>交付结果</dt><dd>{study.output}</dd></div>
        </dl>
      </header>
      <div id="demo">
        {first && <Demo item={first} poster={first.portrait ? undefined : (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + project.cover}/>}
        {rest.length > 0 && (
          <details>
            <summary>{study.slug === "meiling-ai-tools" ? "查看供应商端演示" : "对照新旧版本"}</summary>
            {rest.map(item => <Demo key={item.url} item={item}/>)}
          </details>
        )}
      </div>
      <section id="design">
        <p className="eyebrow">01　用户遇到的问题</p>
        <p>{study.problem}</p>
        <p className="eyebrow">02　关键决策</p>
        <h2>{study.decision}</h2>
        <p>{study.why}</p>
        <h3>我负责的部分</h3>
        <p>{study.contribution}</p>
      </section>
      <section id="review">
        <p className="eyebrow">03　项目复盘</p>
        <p>{study.review}</p>
        <details><summary>{study.deepTitle}</summary><p>{study.deep}</p></details>
        <details><summary>如何理解项目成果？</summary><p>{study.scope}</p></details>
      </section>
    </article>
  );
}
