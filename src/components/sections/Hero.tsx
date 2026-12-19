import Link from "next/link";
import { HashLink } from "@/components/ui/hash-link";
import { Layers } from "@/components/ui/layers";
import { siteConfig } from "@/content/site";

export function HeroSection() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="intro">
          <div className="hero-copy">
            <p className="kicker"><i /> 上海 · 求职方向</p>
            <h1>{siteConfig.name}<br/><em>AI 产品经理</em></h1>
          </div>
          <HashLink className="sculpture" href="#lab" aria-label="前往实验室，调整层叠模型">
            <Layers/>
          </HashLink>
          <p className="lead">我在美团参与 AI 搜索和创作工具建设，也把三维打样经验做成能在浏览器里试用的定制原型。</p>
          <div className="actions">
            <HashLink href="#work" className="button primary">精选项目 <span aria-hidden="true">↓</span></HashLink>
            <Link href="/resume" className="button">项目简历 <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="facts" aria-label="项目交付范围">
          <Link href="/work/meiling-ai-tools"><strong>10<em>+</em></strong>接入创作工具</Link>
          <Link href="/work/geo-portal"><strong>4<em>条</em></strong>覆盖业务线</Link>
          <HashLink href="#work"><strong>5<em>个</em></strong>可看演示的项目</HashLink>
        </div>
      </div>
    </section>
  );
}
