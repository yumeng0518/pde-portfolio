import Link from "next/link";
import { siteConfig } from "@/content/site";

export function Mark() {
  return <svg width="38" height="34" viewBox="0 0 44 38" aria-hidden="true" fill="currentColor">
    <path d="M10 3H43L36 12H3Z M16 15H36L27 24H7Z M7 27H40L33 36H0Z"/>
  </svg>;
}

export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  const paths: Record<string,string> = {
    upRight:"M5 19 19 5M5 5h14v14", down:"M12 3v17m-7-7 7 7 7-7", up:"M12 21V4M5 11l7-7 7 7",
    back:"M21 12H3m7-7-7 7 7 7", forward:"M3 12h18m-7-7 7 7-7 7",
    file:"M5 2.5h9L19 8v13.5H5zM14 3v5h5M9 12h6M9 16h5",
    list:"M4 5.5h16M4 12h16M4 18.5h16", grid:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
    mail:"M2 5h20v14H2z M3 6l9 7 9-7", print:"M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1",
    pin:"M12 22S4 14.2 4 9a8 8 0 1 1 16 0c0 5.2-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>;
}

export function Navigation(){
  return <header className="mast">
    <div className="wrap navline">
      <Link className="brand" href="/" aria-label="张鹏飞 · 首页"><Mark/><span>Pengfei Zhang</span></Link>
      <nav aria-label="主导航">
        <Link className="home-nav" href="/">首页</Link>
        <Link className="work-nav" href="/#work">作品</Link>
        <Link className="about-nav" href="/#about">关于我</Link>
      </nav>
      <a className="reach" href="#contact">联系我 <Icon name="upRight" size={15}/></a>
    </div>
  </header>;
}

export function Contact(){
  return <footer id="contact">
    <div className="wrap">
      <div className="reachline">
        <div><span className="eyebrow">CONTACT</span><h2>联系我</h2></div>
        <div className="addresses">
          <a href={"mailto:"+siteConfig.email}>{siteConfig.email} <Icon name="upRight" size={24}/></a>
          <a href={"tel:"+siteConfig.phone}>{siteConfig.phone}</a>
        </div>
      </div>
      <div className="colophon"><span>© 2026 张鹏飞</span><span><Icon name="pin" size={15}/>{siteConfig.location}，中国</span><a href="#top">返回顶部 <Icon name="up" size={15}/></a></div>
    </div>
  </footer>;
}
