import { useEffect, useState } from "react";
import { LANGS } from "@/content/site";
import { useLang } from "./i18n";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const ids = ["about", "experience", "projects", "achievements", "contact"] as const;

export function Nav() {
  const { t, lang, setLang } = useLang();
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setActive("");
    setOpen(false);
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, [pathname]);

  const LangSwitch = ({ className }: { className?: string }) => (
    <div className={cn("flex items-center gap-1 font-mono text-xs", className)} role="group" aria-label={t.nav.language}>
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span className="text-muted-foreground">/</span>}
          <Button variant="ghost" onClick={() => setLang(l)} aria-pressed={lang === l} className={cn("h-auto rounded-sm px-1 py-0.5 font-mono text-xs uppercase", lang === l ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:text-foreground")}>{l}</Button>
        </span>
      ))}
    </div>
  );

  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled ? "border-b border-border bg-background/80 backdrop-blur-md" : "bg-transparent")}>
      <nav className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-5 px-5 md:px-10" aria-label={t.nav.main}>
        <Link to="/" hash="top" className="shrink-0 text-lg font-extrabold tracking-tight">ERNAR<span className="text-muted-foreground">.</span></Link>
        <div className="hidden items-center gap-5 xl:flex">
          <ul className="flex items-center gap-5 text-sm">
            {ids.map((id) => (
              <li key={id}>
                <Link to="/" hash={id} className={cn("group relative py-1 transition-colors", pathname === "/" && active === id ? "text-foreground" : "text-muted-foreground hover:text-foreground")}>
                  {t.nav[id]}
                  <span className={cn("absolute -bottom-0.5 left-0 h-[2px] bg-foreground transition-all duration-500", active === id ? "w-full" : "w-0 group-hover:w-full")} />
                </Link>
              </li>
            ))}
            <li><Link to="/sport-achievements" className="whitespace-nowrap py-1 transition-colors" activeProps={{ className: "border-b-2 border-accent text-foreground" }} inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}>{t.nav.sport}</Link></li>
          </ul>
          <LangSwitch />
        </div>
        <Button variant="ghost" className="font-mono text-xs uppercase tracking-widest xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu">
          {open ? t.nav.close : t.nav.menu}
        </Button>
      </nav>
      <div id="mobile-menu" inert={!open} className={cn("overflow-y-auto border-border bg-background transition-[max-height] duration-500 xl:hidden", open ? "max-h-[calc(100dvh-4rem)] border-b" : "max-h-0")}>
        <ul className="px-5 pb-6 pt-2">
          {ids.map((id, i) => (
            <li key={id} className="border-t border-border">
              <Link to="/" hash={id} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-4 text-2xl font-semibold tracking-tight">
                {t.nav[id]} <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              </Link>
            </li>
          ))}
          <li className="border-t border-border"><Link to="/sport-achievements" onClick={() => setOpen(false)} className="flex items-baseline justify-between gap-4 py-4 text-2xl font-semibold">{t.nav.sport}<span className="font-mono text-xs text-muted-foreground">06</span></Link></li>
          <li className="border-t border-border pt-5"><LangSwitch /></li>
        </ul>
      </div>
    </header>
  );
}
