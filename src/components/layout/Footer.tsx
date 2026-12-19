import Link from "next/link";
export function Footer() {
  return (
    <footer className="wrap site-end">
      <span>© 2026 张鹏飞 · Darkreef</span>
      <Link href="/resume">个人简历 ↗</Link>
    </footer>
  );
}
