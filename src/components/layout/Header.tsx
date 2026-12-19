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
            <svg aria-hidden="true" width="44" height="32" viewBox="0 0 42 32" fill="currentColor">
              <path fillRule="evenodd" d="M0 2H14V5H18V9H21V23H18V27H14V30H0V22H5V17H0V12H7V8H0ZM9 9V23H13V20H15V12H13V9Z"/>
              <path d="M19 2H33V5H37V8H40V15H37V18H33V21H36V24H39V27H42V30H32V27H29V24H26V21H23V15H31V12H33V9H23V6H19Z"/>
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
