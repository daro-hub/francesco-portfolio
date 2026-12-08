"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { dictionary } from "@/i18n";
import { content } from "@/resources/content";
import { ThemeToggle } from "./ThemeToggle";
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

  // Home: header trasparente sopra la hero, pieno dopo; il bottone "See CV"
  // dell'header compare solo quando quello della hero è uscito di scena.
  useEffect(() => {
    if (!isHome) return;
    const hero = document.getElementById("top");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setPastHero(!entry.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px", threshold: 0 },
    );
    // la sentinella è la riga in fondo alla hero: finché si vede, siamo nella hero
    const sentinel = hero.querySelector(".hero-bar") ?? hero;
    observer.observe(sentinel);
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

  const headerClass = [
    "site-header",
    isHome ? "is-home" : "",
    isHome && (pastHero || menuOpen) ? "is-solid" : "",
  ]
    .filter(Boolean)
    .join(" ");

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
        {/* Sulla home le sezioni hanno colori propri (scure e chiare alternate):
            il tema non cambierebbe nulla, quindi il controllo c'è solo altrove. */}
        {!isHome && <ThemeToggle />}
        {isHome && (
          <Link
            href="/cv"
            className={`header-cv${pastHero ? " is-visible" : ""}`}
            tabIndex={pastHero ? undefined : -1}
            aria-hidden={pastHero ? undefined : true}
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
