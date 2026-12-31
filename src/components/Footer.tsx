"use client";

import React, { useSyncExternalStore } from "react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Footer.module.css";

const emptySubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export function Footer() {
  const { locale, t, profile } = useLanguage();
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    getClientYear,
    getServerYear
  );

  return (
    <footer className={styles.footer}>
      <div className={styles.bottom}>
        <div className={`container ${styles.bottomInner}`}>
          <p className={styles.copyright}>
            {`© ${currentYear} ${profile.name} · ${
              locale === "es" ? "Por" : "By"
            } Nicolás Vincenzetti. ${t.footer.rights}`}
          </p>
          <p className={styles.builtWith}>
            {`${t.footer.tagline} · ${profile.location[locale]}`}
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
