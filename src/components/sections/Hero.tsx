import Link from "next/link";
import { HashLink } from "@/components/ui/hash-link";
import { Layers } from "@/components/ui/layers";
import { siteConfig } from "@/content/site";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="wrap intro">
        <div className="kicker"><i/> SHANGHAI, CN <b/> PORTFOLIO 2026</div>
        <h1>{siteConfig.name}<span aria-hidden="true"/></h1>
        <p className="byline">AI 产品经理</p>
        <HashLink className="sculpture" href="#lab" aria-label="前往实验室，调整层叠模型">
          <Layers/>
        </HashLink>
        <p className="lead">在美团参与 AI 搜索与创作工具设计，<br/>也用代码和 3D 打印做潮玩定制原型。</p>
        <div className="actions">
          <HashLink href="#work" className="button primary">精选项目
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M9 2v14m-6-6 6 6 6-6"/></svg>
          </HashLink>
          <Link href="/resume" className="button">项目简历
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 15 15 3M4 3h11v11"/></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
