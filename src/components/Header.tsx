"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe, Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { trackConversion } from "@/lib/tracking";
import styles from "./Header.module.css";

const SECTION_IDS = ["hero", "cases", "stack", "contact"] as const;

export function Header() {
  const { locale, setLocale, t, profile } = useLanguage();
  const { theme, setTheme, mounted } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const burgerButtonRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { id: "hero", href: "#hero", label: t.nav.home },
    { id: "cases", href: "#cases", label: t.nav.cases },
    { id: "stack", href: "#stack", label: t.nav.stack },
    { id: "contact", href: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0
      );
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        burgerButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    setActiveSection(id);
    if (id === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "#hero");
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = window.innerWidth <= 780 ? 56 : 64;
      const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>

      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}>
        <div className={`container ${styles.inner}`}>
          {/* Izquierda: Logo Khipu */}
          <a
            href="#hero"
            className={styles.brand}
            onClick={(e) => handleNavClick(e, "hero")}
            aria-label={profile.name}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/khipu-mark.webp"
              alt=""
              width={34}
              height={34}
              className={styles.logoMark}
              aria-hidden="true"
            />
            <span className={styles.brandName}>{profile.name}</span>
          </a>

          {/* Centro: Secciones navegables con scroll suave */}
          <nav className={styles.centerNav} aria-label={t.nav.primaryNavLabel}>
            <ul className={styles.navList}>
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
                      aria-current={isActive ? "location" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Derecha: Menú burger circular (Desktop + Mobile) */}
          <div className={styles.rightControls}>
            <button
              ref={burgerButtonRef}
              type="button"
              id="menu-burger-toggle"
              className={`${styles.burgerButton} ${menuOpen ? styles.burgerButtonOpen : ""}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="site-menu-panel"
              aria-label={menuOpen ? t.nav.menuClose : t.nav.menuOpen}
            >
              {menuOpen ? (
                <X size={18} strokeWidth={1.85} aria-hidden="true" />
              ) : (
                <Menu size={18} strokeWidth={1.85} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <div
          className={styles.scrollProgress}
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
      </header>

      {/* Panel flotante frosted-glass del menú burger */}
      {menuOpen && (
        <>
          <div
            className={styles.backdrop}
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <aside
            id="site-menu-panel"
            className={styles.menuPanel}
            aria-label={t.nav.mobileNavLabel}
          >
            <nav aria-label={t.nav.mobileNavLabel}>
              <ul className={styles.panelNavList}>
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`${styles.panelNavLink} ${
                        activeSection === item.id ? styles.panelNavLinkActive : ""
                      }`}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className={styles.panelDivider} />

            {/* Controles de Apariencia e Idioma */}
            <div className={styles.panelPrefs}>
              <div className={styles.prefRow}>
                <span className={styles.prefLabel}>{t.nav.themeLabel}</span>
                <div className={styles.segmented} role="group" aria-label={t.nav.themeLabel}>
                  <button
                    type="button"
                    id="theme-light-btn"
                    className={`${styles.segBtn} ${
                      mounted && theme === "light" ? styles.segBtnActive : ""
                    }`}
                    onClick={() => setTheme("light")}
                  >
                    <Sun size={13} strokeWidth={2} aria-hidden="true" />
                    <span>{t.nav.lightMode}</span>
                  </button>
                  <button
                    type="button"
                    id="theme-dark-btn"
                    className={`${styles.segBtn} ${
                      mounted && theme === "dark" ? styles.segBtnActive : ""
                    }`}
                    onClick={() => setTheme("dark")}
                  >
                    <Moon size={13} strokeWidth={2} aria-hidden="true" />
                    <span>{t.nav.darkMode}</span>
                  </button>
                </div>
              </div>

              <div className={styles.prefRow}>
                <span className={styles.prefLabel}>
                  <Globe size={13} strokeWidth={1.9} aria-hidden="true" />
                  <span>{t.nav.languageLabel}</span>
                </span>
                <div className={styles.segmented} role="group" aria-label={t.nav.languageLabel}>
                  <button
                    type="button"
                    id="locale-es-btn"
                    className={`${styles.segBtn} ${
                      locale === "es" ? styles.segBtnActive : ""
                    }`}
                    onClick={() => setLocale("es")}
                  >
                    ES
                  </button>
                  <button
                    type="button"
                    id="locale-en-btn"
                    className={`${styles.segBtn} ${
                      locale === "en" ? styles.segBtnActive : ""
                    }`}
                    onClick={() => setLocale("en")}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>

            <div className={styles.panelDivider} />

            <div className={styles.panelActions}>
              <a
                href={profile.links.whatsapp[locale]}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-primary ${styles.panelCta}`}
                onClick={() => {
                  trackConversion({ event: "whatsapp_click", source: "hero", locale });
                  setMenuOpen(false);
                }}
              >
                <MessageCircle size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <div className={styles.panelSocials}>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  onClick={() => setMenuOpen(false)}
                >
                  LinkedIn
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  onClick={() => setMenuOpen(false)}
                >
                  GitHub
                </a>
              </div>
            </div>
          </aside>
        </>
      )}
    </>
  );
}

export default Header;
