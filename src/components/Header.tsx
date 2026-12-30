"use client";

import React, { useEffect, useState, useRef } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import styles from "./Header.module.css";

const SECTION_IDS = ["cases", "stack", "contact"] as const;

export function Header() {
  const { locale, toggleLocale, t, profile } = useLanguage();
  const { theme, toggleTheme, mounted } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { id: "cases", href: "#cases", label: t.nav.cases, index: "01" },
    { id: "stack", href: "#stack", label: t.nav.stack, index: "02" },
    { id: "contact", href: "#contact", label: t.nav.contact, index: "03" },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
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
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const handleResize = () => {
      if (window.innerWidth > 900) setMobileMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  const themeAriaLabel =
    mounted && theme === "dark"
      ? t.nav.switchThemeToLight
      : t.nav.switchThemeToDark;

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.nav.skipToContent}
      </a>
      <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}>
        <div className={`container ${styles.inner}`}>
          <a
            href="#"
            className={styles.brand}
            onClick={() => setMobileMenuOpen(false)}
            aria-label={profile.name}
          >
            <span className={styles.monogram} aria-hidden="true">
              {profile.monogram}
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>{profile.name}</span>
              <span className={styles.brandRole}>{profile.role[locale]}</span>
            </span>
          </a>

          <nav className={styles.desktopNav} aria-label={t.nav.primaryNavLabel}>
            <ul className={styles.navList}>
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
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

          <div className={styles.controls}>
            <button
              type="button"
              id="locale-toggle"
              className={styles.localeToggle}
              onClick={toggleLocale}
              aria-label={t.nav.switchLanguage}
              title={t.nav.switchLanguage}
            >
              <span
                className={`${styles.localeSegment} ${
                  locale === "es" ? styles.localeSegmentActive : ""
                }`}
                aria-hidden="true"
              >
                ES
              </span>
              <span
                className={`${styles.localeSegment} ${
                  locale === "en" ? styles.localeSegmentActive : ""
                }`}
                aria-hidden="true"
              >
                EN
              </span>
            </button>

            <button
              type="button"
              id="theme-toggle"
              className={styles.iconButton}
              onClick={toggleTheme}
              aria-label={themeAriaLabel}
              title={themeAriaLabel}
            >
              {mounted ? (
                theme === "dark" ? (
                  <Sun size={18} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Moon size={18} strokeWidth={1.75} aria-hidden="true" />
                )
              ) : (
                <span className={styles.iconPlaceholder} aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              id="mobile-menu-toggle"
              className={`${styles.iconButton} ${styles.mobileMenuButton}`}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
            >
              {mobileMenuOpen ? (
                <X size={19} strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu size={19} strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <>
          <div
            className={styles.mobileBackdrop}
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <nav
            id="mobile-nav-drawer"
            className={styles.mobileDrawer}
            aria-label={t.nav.mobileNavLabel}
          >
            <ul className={styles.mobileNavList}>
              {navItems.map((item) => (
                <li key={item.id} className={styles.mobileNavItem}>
                  <a
                    href={item.href}
                    className={styles.mobileNavLink}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span className={styles.mobileNavMeta}>
                      <span className={styles.mobileNavIndex}>{item.index}</span>
                      <span>{item.label}</span>
                    </span>
                    <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className={styles.mobileDrawerFooter}>
              <span className={styles.mobileAvailability}>{profile.availability[locale]}</span>
              <span>{profile.location[locale]}</span>
            </div>
          </nav>
        </>
      )}
    </>
  );
}

export default Header;
