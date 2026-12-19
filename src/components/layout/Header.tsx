"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { navItems, siteConfig } from "@/content/site";
import { HashLink } from "@/components/ui/hash-link";

export function Header({ detail = false }: { detail?: boolean }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[#f8fafd]/90 px-4 pt-[env(safe-area-inset-top)] backdrop-blur-lg md:hidden">
        <div className="mx-auto flex h-16 max-w-xl items-center justify-between whitespace-nowrap">
          {detail ? (
            <HashLink href="/#work" className="flex min-h-11 items-center gap-2 text-sm font-semibold">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 12H4m7-7-7 7 7 7" />
              </svg>
              作品列表
            </HashLink>
          ) : (
            <Link href="/" className="flex min-h-11 items-center gap-2 font-bold">
              <svg aria-hidden="true" className="max-[350px]:hidden" width="28" height="28" viewBox="0 0 32 32" fill="var(--accent)">
                <path d="M0 27 9 5h6L6 27Z" opacity=".4" />
                <path d="M9 27 18 5h6l-9 22Z" opacity=".7" />
                <path d="M18 27 27 5h5l-9 22Z" />
              </svg>
              {siteConfig.name}
            </Link>
          )}
          <nav aria-label="手机导航" className="flex items-center text-sm font-medium">
            {detail ? (
              <label className="relative flex min-h-11 items-center gap-1 px-3 focus-within:outline-2 focus-within:outline-blue-600">
                章节
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16">
                  <path fill="none" stroke="currentColor" strokeWidth="1.6" d="m3 6 5 5 5-5" />
                </svg>
                <select
                  aria-label="跳转到章节"
                  className="absolute inset-0 h-full w-full text-base opacity-0"
                  value=""
                  onChange={(event) => {
                    const id = event.target.value;
                    if (id) document.getElementById(id)?.scrollIntoView();
                  }}
                >
                  <option value="" disabled>跳转到章节</option>
                  <option value="demo">项目演示</option>
                  <option value="overview">项目概述</option>
                  <option value="background">项目背景</option>
                  <option value="requirements">需求拆解</option>
                  <option value="design">方案设计</option>
                  <option value="delivery">落地成果</option>
                  <option value="retrospective">复盘总结</option>
                  <option value="insight">设计思考</option>
                </select>
              </label>
            ) : navItems.map((item) => (
              <HashLink key={item.href} href={item.href} className="grid size-11 place-items-center active:text-[var(--accent)]">
                {item.label}
              </HashLink>
            ))}
            <HashLink href="/#contact" className="ml-1 flex min-h-11 items-center">
              <span className="rounded-full bg-[var(--foreground)] px-3.5 py-2 text-white">联系我</span>
            </HashLink>
          </nav>
        </div>
      </header>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 hidden px-4 pt-4 sm:px-6 md:block"
      >
        <div
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between rounded-2xl border px-5 py-3 transition-all duration-500",
            scrolled
              ? "border-black/[0.04] bg-white/80 shadow-[0_4px_20px_rgba(0,0,0,0.04)] backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          {/* Logo */}
          <Link href="/" prefetch={false} className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-xs font-bold text-white shadow-[0_4px_12px_rgba(0,120,212,0.3)] transition-transform group-hover:scale-105">
              {siteConfig.name.charAt(0)}
            </span>
            <div className="hidden sm:block">
              <p className="text-sm font-bold tracking-[-0.02em]">
                {siteConfig.name}
              </p>
              <p className="text-[10px] text-[var(--muted)]">
                产品设计工程师 · PDE
              </p>
            </div>
          </Link>

          {/* Nav links */}
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <HashLink
                key={item.href}
                href={`/${item.href}`}
                className="rounded-lg px-4 py-2 text-sm font-medium text-[var(--muted)] transition-colors hover:bg-black/[0.03] hover:text-[var(--foreground)]"
              >
                {item.label}
              </HashLink>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex items-center gap-2">
            <HashLink
              href="/#contact"
              className="hidden rounded-full bg-[var(--foreground)] px-5 py-2 text-sm font-medium text-white transition-all hover:opacity-90 sm:inline-flex"
            >
              联系我
            </HashLink>
          </div>
        </div>
      </motion.header>
    </>
  );
}
