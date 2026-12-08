"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { dictionary } from "@/i18n";
import { content } from "@/resources/content";
import { useActiveSection } from "@/hooks/useActiveSection";
import { ArrowUpRightIcon, LogoMark } from "@/components/icons";

const navItems = [
  { href: "#about", id: "about", label: dictionary.nav.about },
  { href: "#amuse-app", id: "amuse-app", label: dictionary.nav.amuseApp },
  { href: "#projects", id: "projects", label: dictionary.nav.projects },
  { href: "#experience", id: "experience", label: dictionary.nav.experience },
  { href: "#education", id: "education", label: dictionary.nav.education },
  { href: "#contact", id: "contact", label: dictionary.nav.contact },
];

const sectionIds = ["top", ...navItems.map((item) => item.id)];
const noSections: string[] = [];

const initials = content.personal.fullName
  .split(" ")
  .map((part) => part[0])
  .join("");

// Stesso breakpoint di .menu-toggle/.site-nav in globals.css: sopra questa
// soglia il bottone hamburger è nascosto via CSS, quindi è l'unico punto in
// cui un redimensionamento della finestra può lasciare il menu mobile aperto
// senza più alcun controllo visibile per richiuderlo.
const DESKTOP_QUERY = "(min-width: 900px)";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(isHome ? sectionIds : noSections);
  const headerRef = useRef<HTMLElement>(null);

  // Header trasparente sul foglio d'apertura, pieno dopo. Sulla home la
  // sentinella è la riga in fondo alla hero (e da lì compare anche il "See CV"
  // dell'header); sulle altre pagine basta aver iniziato a scorrere.
  useEffect(() => {
    if (!isHome) {
      const onScroll = () => setPastHero(window.scrollY > 24);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }
    const hero = document.getElementById("top");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px", threshold: 0 },
    );
    observer.observe(hero.querySelector(".hero-bar") ?? hero);
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const desktopQuery = window.matchMedia(DESKTOP_QUERY);
    const closeIfDesktop = () => {
      if (desktopQuery.matches) setMenuOpen(false);
    };
    desktopQuery.addEventListener("change", closeIfDesktop);
    return () => desktopQuery.removeEventListener("change", closeIfDesktop);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const headerClass = `site-header${pastHero || menuOpen ? " is-solid" : ""}`;
  // Sulla /cv il bottone sarebbe un link alla pagina stessa.
  const showCv = pathname !== "/cv" && pathname !== "/cv/";
  const cvVisible = !isHome || pastHero;

  return (
    <header className={headerClass} ref={headerRef}>
      {isHome ? (
        <a href="#top" className="site-logo">
          <LogoMark />
          {initials}
        </a>
      ) : (
        <Link href="/" className="site-logo">
          <LogoMark />
          {initials}
        </Link>
      )}

      {isHome && (
        <nav className="site-nav" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.id ? "active" : undefined}
              aria-current={active === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}

      <div className="site-header-actions">
        {showCv && (
          <Link
            href="/cv"
            className={`header-cv${cvVisible ? " is-visible" : ""}`}
            tabIndex={cvVisible ? undefined : -1}
            aria-hidden={cvVisible ? undefined : true}
          >
            {dictionary.hero.ctaResume}
            <ArrowUpRightIcon />
          </Link>
        )}
        {isHome && (
          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        )}
      </div>

      {isHome && menuOpen && (
        <nav className="site-nav-mobile" aria-label="Primary mobile">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.id ? "active" : undefined}
              aria-current={active === item.id ? "true" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
