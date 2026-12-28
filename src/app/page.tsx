import Link from "next/link";
import { siteConfig, skillGroups, processSteps } from "@/content/site";
import { asset, groups, works, practice } from "@/components/folio/info";
import { Icon } from "@/components/folio/Shell";

function Art({ slug, cover }: {slug:string; cover:string}) {
  const geo = slug === "geo-portal";
  const ai = slug === "meiling-ai-tools";
  return <div className={"art "+slug} aria-hidden="true">
    {geo || ai ? <>
      <img className="cover-art" src={asset(geo ? "/orbit.svg" : "/silk.svg")} alt="" />
      <div className="logotype">
        <strong>{geo ? "GEO" : "美灵 AI"}</strong>
        <span>{geo ? "AI 搜索增长平台" : "美团创意生产平台"}</span>
      </div>
    </> : <img className="screen" src={asset(cover)} alt="" loading="lazy"/>}
  </div>;
}

function Gallery(){
  return <section id="work" className="wrap works" aria-labelledby="work-title">
    <div className="toolbar">
      <h2 id="work-title">精选作品 <sup>{String(works.length).padStart(2,"0")}</sup></h2>
      <fieldset className="categories" aria-label="作品分类">
        {groups.map((text,i)=><label key={text}><input name="type" id={"filter"+i} type="radio" defaultChecked={i===0}/><span>{text}</span></label>)}
      </fieldset>
      <fieldset className="layout-pick" aria-label="浏览方式">
        {["grid","list"].map((type,i)=><label key={type} title={i?"列表视图":"网格视图"}>
          <input name="view" type="radio" id={type} aria-label={i?"列表视图":"网格视图"} defaultChecked={!i}/>
          <span><Icon name={type} size={18}/></span>
        </label>)}
      </fieldset>
    </div>
    <div className="gallery">
      {works.map(({project:p, href, group, line, title})=>
        <Link href={href} prefetch={false} key={p.slug} className={"entry group-"+group} aria-label={"查看"+title}>
          <Art slug={p.slug} cover={p.cover}/>
          <div className="legend">
            <div className="meta">{groups[group]}<i/>{p.year}</div>
            <h3>{title}</h3><p>{line}</p>
          </div>
          <span className="entry-link"><Icon name="upRight" size={21}/></span>
        </Link>)}
    </div>
  </section>;
}

export default function Home(){
  return <main id="main" className="front">
    <section className="hero">
      <div className="wrap stage">
        <div className="intro">
          <span className="eyebrow">PRODUCT DESIGN ENGINEER</span>
          <h1>你好，我是<span>{siteConfig.name}</span></h1>
          <p>产品设计工程师，现居上海。<br/>我在美团参与了 GEO 门户和美灵 AI 的设计与开发，专注于 AI 搜索和创作工具。</p>
          <div className="actions">
            <a href="#work" className="btn primary">浏览作品 <Icon name="down"/></a>
            <Link href="/resume/" className="btn secondary"><Icon name="file" size={17}/>个人简历</Link>
          </div>
        </div>
        <div className="object" aria-hidden="true">
          <img src={asset("/blue-layers.jpg")} alt="" width="1536" height="1024" fetchPriority="high"/>
        </div>
      </div>
    </section>
    <Gallery/>
    <section id="about" className="wrap about">
      <div className="about-head"><span className="eyebrow">ABOUT ME</span><h2>关于我</h2>
        <p>我叫张鹏飞，在上海做产品设计和开发。喜欢把复杂的业务流程，变成用户能轻松完成的操作。</p>
        <Link className="textlink" href="/resume/">查看个人简历 <Icon name="upRight" size={16}/></Link>
      </div>
      <div id="services" className="methods">
        {practice.map(([title,desc],i)=><details key={title} open={i===0}>
          <summary><b>0{i+1}</b>{title}</summary><p>{desc}</p>
        </details>)}
        <details id="process"><summary><b>04</b>工作流程</summary>
          {processSteps.map(step=><p key={step.step}><strong>{step.title}</strong> · {step.deliverables.join("、")}</p>)}
          <p><strong>上线与优化</strong> · 结合真实使用反馈修正交互细节。</p>
        </details>
        <details><summary><b>05</b>技能与工具</summary>
          {skillGroups.map(s=><p key={s.category}><strong>{s.category}</strong> · {s.skills.join("、")}</p>)}
        </details>
      </div>
    </section>
  </main>;
}
