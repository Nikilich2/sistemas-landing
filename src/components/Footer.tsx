"use client";

import React, { useSyncExternalStore } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Footer.module.css";

const emptySubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

function LinkedInIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export function Footer() {
  const { locale, t, profile } = useLanguage();
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    getClientYear,
    getServerYear
  );

  const navLinks = [
    { href: "#demo", label: t.nav.demo },
    { href: "#cases", label: t.nav.cases },
    { href: "#capabilities", label: t.nav.capabilities },
    { href: "#process", label: t.nav.process },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        <div className={styles.brandColumn}>
          <a href="#" className={styles.brandHeader} aria-label={profile.name}>
            <span className={styles.monogram} aria-hidden="true">
              {profile.monogram}
            </span>
            <div>
              <div className={styles.brandName}>{profile.name}</div>
              <div className={styles.brandRole}>{profile.role[locale]}</div>
            </div>
          </a>

          <p className={styles.tagline}>{t.footer.tagline}</p>

          <p className={styles.location}>
            <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{profile.location[locale]}</span>
          </p>
        </div>

        <nav className={styles.column} aria-label={t.footer.navigationTitle}>
          <h2 className={styles.columnTitle}>{t.footer.navigationTitle}</h2>
          <ul className={styles.linkList}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.navLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.column}>
          <h2 className={styles.columnTitle}>{t.footer.connectTitle}</h2>
          <ul className={styles.linkList}>
            <li>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLink}
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.75}
                  className={styles.externalArrow}
                  aria-hidden="true"
                />
              </a>
            </li>
            <li>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.externalLink}
              >
                <GitHubIcon />
                <span>GitHub</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.75}
                  className={styles.externalArrow}
                  aria-hidden="true"
                />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${profile.links.email}`}
                className={styles.externalLink}
              >
                <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                <span className={styles.emailText}>{profile.links.email}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.copyright}>
            {`© ${currentYear} ${profile.name}. ${t.footer.rights}`}
          </p>
          <p className={styles.builtWith}>{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
