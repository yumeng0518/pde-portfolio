import { siteConfig } from "@/content/site";

export function ContactSection() {
  return (
    <section id="contact" className="wrap connect">
      <div>
        <h2>联系我</h2>
        <p>上海 · 关注 AI 产品经理机会</p>
      </div>
      <a href={`mailto:${siteConfig.email}`}>{siteConfig.email} ↗</a>
    </section>
  );
}
