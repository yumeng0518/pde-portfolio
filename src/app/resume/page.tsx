import Link from "next/link";
import { siteConfig, skillGroups } from "@/content/site";
import { works } from "@/components/folio/info";
import { Icon } from "@/components/folio/Shell";
import { Print } from "./print";

export const metadata = { title:"个人简历" };

export default function Resume(){
  return <main id="main" className="wrap resume">
    <div className="subnav"><Link href="/"><Icon name="back" size={16}/>返回首页</Link><Print/></div>
    <div className="cvhead"><h1>{siteConfig.name}</h1>
      <strong>{siteConfig.role}</strong>
      <p>{siteConfig.location} · <a href={"tel:"+siteConfig.phone}>{siteConfig.phone}</a> · <a href={"mailto:"+siteConfig.email}>{siteConfig.email}</a></p>
    </div>
    <h2>项目经历</h2>
    {works.map(({title,href,project:p,line})=>
      <Link className="cvproject" key={href} href={href}>
        <h3>{title} <Icon name="upRight" size={16}/></h3>
        <span>{p.year}</span><p>{line} {p.highlights[0]}</p>
      </Link>)}
    <h2>专业能力</h2>
    {skillGroups.map(s=><p className="skills" key={s.category}><b>{s.category}</b>{s.skills.join(" · ")}</p>)}
  </main>;
}
