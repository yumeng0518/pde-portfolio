import type { Metadata } from "next";
import "./globals.css";
import { siteConfig } from "@/content/site";
import { Navigation, Contact } from "@/components/folio/Shell";

export const metadata: Metadata = {
  title: { default: siteConfig.name + " · " + siteConfig.role, template: "%s · 张鹏飞" },
  description: "张鹏飞的产品设计作品集。美团 GEO 门户、美灵 AI 创作平台，以及从原型到上线的交互设计实践。",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="zh-CN"><body id="top">
    <a className="skip" href="#main">跳到正文</a>
    <Navigation />
    {children}
    <Contact />
  </body></html>;
}
