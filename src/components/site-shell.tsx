import Link from "next/link";

export function Logo() {
  return <Link href="/" className="brand"><span className="brand-mark">M</span><span>Análisis y Seguimiento Moodle</span></Link>;
}

export function SiteHeader() {
  return <header className="site-header"><nav className="container nav"><Logo/><div className="nav-links"><Link href="/">Inicio</Link><Link href="/quienes-somos">Quiénes somos</Link><Link href="/precios">Precios</Link><Link href="/contacto">Contacto</Link><Link className="button button-ghost" href="/ingresar">Ingresar</Link></div></nav></header>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="container footer-inner"><Logo/><span>© 2026 · Procesamiento seguro y seguimiento pedagógico</span></div></footer>;
}

export function PublicShell({children}:{children:React.ReactNode}) { return <><SiteHeader/>{children}<SiteFooter/></>; }
