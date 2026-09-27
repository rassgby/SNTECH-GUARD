"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

const LINKS = [
  { id: "services",   label: "Services",        href: "/#services"   },
  { id: "formations", label: "Formations",       href: "/formation-de-vos-equipes"     },
  { id: "audits",     label: "Audits",           href: "/audit-securite-informatique"  },
  { id: "rejoindre",  label: "Rejoignez-nous",   href: "/#rejoindre"  },
];

export default function Navigation() {
  const [active, setActive]     = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const NAV_H = 90;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: `-${NAV_H}px 0px -50% 0px`, threshold: 0 }
    );
    [...LINKS.map((l) => l.id), "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  /* Ferme le menu si l'écran est agrandi au-delà du breakpoint mobile */
  useEffect(() => {
    const onResize = () => { if (window.innerWidth > 640) setMenuOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  /* Bloque le scroll body quand le menu mobile est ouvert */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={scrolled ? "nav-scrolled" : ""}>

        {/* Logo */}
        <Link href="/" className="logo" onClick={closeMenu}>
          <Image
            src="/logo-sntech-crop.png"
            alt="SNTECH GUARD"
            className="logo-mark"
            width={340}
            height={68}
            priority
          />
        </Link>

        {/* Desktop — Liens + CTA */}
        <div className="nav-links">
          {LINKS.map(({ id, label, href }) => (
            <a
              key={id}
              href={href}
              className={active === id ? "nav-link-active" : ""}
            >
              {label}
            </a>
          ))}

          <span className="nav-sep" aria-hidden="true" />

          <a
            href="/#contact"
            className={`nav-cta${active === "contact" ? " nav-cta-active" : ""}`}
          >
            Contactez-nous
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Mobile — Bouton hamburger */}
        <button
          className={`nav-hamburger${menuOpen ? " is-open" : ""}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
          aria-controls="nav-mobile-menu"
        >
          <span />
          <span />
          <span />
        </button>

      </nav>

      {/* Menu mobile overlay */}
      <div
        id="nav-mobile-menu"
        className={`nav-mobile-menu${menuOpen ? " is-open" : ""}`}
        aria-hidden={!menuOpen}
      >
        {LINKS.map(({ id, label, href }) => (
          <a
            key={id}
            href={href}
            className={active === id ? "nav-link-active" : ""}
            onClick={closeMenu}
          >
            {label}
            <span aria-hidden="true">→</span>
          </a>
        ))}

        <a
          href="/#contact"
          className="nav-mobile-cta"
          onClick={closeMenu}
        >
          Contactez-nous →
        </a>
      </div>
    </>
  );
}
