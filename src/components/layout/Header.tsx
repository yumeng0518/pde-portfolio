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
          <Link href="/" aria-label="Darkreef 首页" className="brand">
            <svg aria-hidden="true" width="30" height="28" viewBox="0 0 32 32" fill="currentColor">
              <path d="M0 27 9 5h6L6 27Z" opacity=".42" />
              <path d="M9 27 18 5h6l-9 22Z" opacity=".72" />
              <path d="M18 27 27 5h5l-9 22Z" />
            </svg>
            <span>Darkreef</span>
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
          <HashLink className="contact-link" href="/#contact">联系我</HashLink>
        </nav>
      </div>
    </header>
  );
}
