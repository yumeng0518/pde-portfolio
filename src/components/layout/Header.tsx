import Link from "next/link";
import { HashLink } from "@/components/ui/hash-link";
import { navItems } from "@/content/site";

export function Header({ detail = false }: { detail?: boolean }) {
  return (
    <header className="mast">
      <div className="wrap mast-row">
        {detail ? (
          <HashLink href="/#work" className="back">← 作品列表</HashLink>
        ) : (
          <Link href="/" aria-label="张鹏飞作品集首页" className="brand">
            <svg aria-hidden="true" width="32" height="32" viewBox="0 0 34 34" fill="currentColor">
              <path d="M14 0h6v7h-6zM7 7h6v6H7zM21 7h6v6h-6zM0 14h7v6H0zM14 14h6v6h-6zM27 14h7v6h-7zM7 21h6v6H7zM21 21h6v6h-6zM14 27h6v7h-6z"/>
              <path d="M27 0h7v7h-7z" fill="#64b6ff"/>
            </svg>
          </Link>
        )}
        <nav aria-label="主要导航">
          {detail ? (
            <>
              <HashLink href="#demo">演示</HashLink>
              <HashLink href="#design">决策</HashLink>
              <HashLink href="#review">复盘</HashLink>
            </>
          ) : navItems.map((item) => (
            <HashLink key={item.href} href={item.href}>{item.label}</HashLink>
          ))}
          <HashLink className="contact-link" href="/#contact">联系我<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 13 13 3M4 3h9v9"/></svg></HashLink>
        </nav>
      </div>
    </header>
  );
}
