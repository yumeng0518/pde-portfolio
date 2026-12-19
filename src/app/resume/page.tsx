import Link from "next/link";
import { PrintResume } from "@/components/ui/print-resume";
import { cases } from "@/content/portfolio";
import { siteConfig } from "@/content/site";

export const metadata = { title: "张鹏飞 · AI 产品经理 | 项目简历" };

export default function Resume() {
  return (
    <main className="resume">
      <nav><Link href="/">← 返回作品集</Link>
        <PrintResume/>
      </nav>
      <article>
        <header>
          <div><h1>张鹏飞</h1><p>求职方向　AI 产品经理</p></div>
          <a href={`mailto:${siteConfig.email}`}>上海　/　{siteConfig.email}</a>
        </header>
        <p>我参与了美团 AI 搜索运营和创作工具的产品设计，能从用户需求出发，在交互原型中验证关键流程。以下五个项目涵盖 AI 平台、移动端互动与品牌官网。</p>
        <h2>代表项目</h2>
        {cases.map(item => (
          <section key={item.slug}>
            <h3>{item.name}<small>{item.role}</small></h3>
            <p>{item.contribution}</p>
            <p><b>项目交付　</b>{item.output}。</p>
          </section>
        ))}
        <h2>专业技能</h2>
        <p>用户研究、需求拆解、交互原型、AI 辅助开发、RPA 流程验证、三维设计与移动端适配。</p>
      </article>
    </main>
  );
}
