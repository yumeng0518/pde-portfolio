import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ProjectViewProvider } from "@/components/ui/project-view";
import { siteConfig } from "@/content/site";

const segoeFallback = Inter({
  variable: "--font-segoe",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `Darkreef ｜ ${siteConfig.name} · ${siteConfig.role}`,
  description: "张鹏飞的 AI 产品作品集，记录美灵 AI、GEO 运营平台与三维定制原型中的产品决策和实践。",
  keywords: ["张鹏飞", "AI 产品经理", "产品设计", "三维定制", "作品集"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${segoeFallback.variable} ${geistMono.variable} h-full motion-safe:scroll-smooth antialiased`}
    >
      <body className="min-h-full">
        <ProjectViewProvider>{children}</ProjectViewProvider>
      </body>
    </html>
  );
}
