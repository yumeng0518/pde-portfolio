import Link from "next/link";
import { notFound } from "next/navigation";
import { works, asset } from "@/components/folio/info";
import { Icon } from "@/components/folio/Shell";
import type { MediaItem } from "@/content/projects";

type Props = { params: Promise<{slug:string}> };
export const generateStaticParams = () => works.map(({project:p})=>({slug:p.slug}));

export async function generateMetadata({params}: Props){
  const {slug}=await params;
  const item=works.find(w=>w.project.slug===slug);
  return { title:item?.title, description:item?.line };
}

function Media({item,poster}:{item:MediaItem;poster?:string}){
  return <figure className="media">
    {item.type==="video"
      ? <video controls playsInline preload="none" poster={poster} src={asset(item.url)} aria-label={item.caption ?? "项目演示"}/>
      : <img loading="lazy" alt={item.caption ?? "产品界面"} src={asset(item.url)}/>}
    <figcaption>{item.caption}<a href={asset(item.url)} target="_blank" rel="noreferrer">单独打开 <Icon name="upRight" size={14}/></a></figcaption>
  </figure>;
}

export default async function Study({params}:Props){
  const {slug}=await params;
  const index=works.findIndex(w=>w.project.slug===slug);
  if(index<0) notFound();
  const {project:p,title,line}=works[index];
  const next=works[(index+1)%works.length];
  const {background:b,requirements:r,designSolution:d,deliveryResults:o,retrospective:s}=p;
  const sections: [string,string,[string,string|string[]][]][] = [
    ["background","项目背景",[["业务目标",b.businessGoal],["用户痛点",b.userPain],["市场现状",b.marketStatus],["竞品分析",b.competitorAnalysis]]],
    ["requirements","需求分析",[["用户画像",r.userPersona],["用户旅程",r.userJourney],["核心需求",r.coreNeeds],["延伸需求",r.secondaryNeeds]]],
    ["design","方案设计",[["信息架构",d.informationArchitecture],["功能流程",d.functionalFlow],["交互原型",d.prototype],["交互规则",d.interactionRules],["界面设计",d.pageNotes],["优化记录",d.optimizationOverview ?? []]]],
    ["delivery","落地成果",[["版本迭代",o.iterationLog],["数据表现",o.dataPerformance.map(v=>v.label+" · "+v.value)],["用户反馈",o.userFeedback]]],
    ["retrospective","复盘总结",[["亮点",s.strengths],["不足",s.weaknesses],["下一步",s.optimizationIdeas]]],
    ["thinking","设计思考",[["产品洞察",p.productInsight],["设计巧思",p.designCraft],["关键决策",p.highlights],["项目指标",(p.metrics??[]).map(v=>v.label+" · "+v.value)]]],
  ];
  const media=p.media??[];
  return <main className="wrap study" id="main">
    <div className="subnav"><Link href="/#work"><Icon name="back" size={16}/>全部作品</Link>
      <span>{String(index+1).padStart(2,"0")} / {String(works.length).padStart(2,"0")}</span>
    </div>
    <header className="study-head">
      <div className="eyebrow">{p.category} · {p.year}</div>
      <h1>{title}</h1><p>{line}</p>
    </header>
    {media.filter(m=>!m.section||m.section==="hero").map((m,i)=>
      <Media key={m.url} item={m} poster={!i?asset(p.cover):undefined}/>)}
    {media.length===0&&<img src={asset(p.cover)} alt={title}/>}
    <div className="reading">
      <aside><nav aria-label="项目目录">
        <a href="#brief">项目概览</a>
        {sections.map(([id,name])=><a href={"#"+id} key={id}>{name}</a>)}
      </nav></aside>
      <article>
        <section id="brief"><h2>项目概览</h2><p>{p.summary}</p><small>{p.tags.join("  ·  ")}</small></section>
        {sections.map(([id,name,blocks])=><section id={id} key={id}>
          <h2>{name}</h2>
          {media.filter(m=>m.section===id).map(m=><Media item={m} key={m.url}/>)}
          {blocks.filter(([,value])=>value?.length).map(([heading,value])=>
            <div className="part" key={heading}><h3>{heading}</h3>
              {Array.isArray(value)?<ul>{value.map((row,i)=><li key={i}>{row}</li>)}</ul>:<p>{value}</p>}
            </div>)}
        </section>)}
      </article>
    </div>
    <Link className="next-case" href={next.href}><small>下一个项目</small>{next.title}<Icon name="forward" size={28}/></Link>
  </main>;
}
