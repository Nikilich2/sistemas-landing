"use client";

import { useLanguage } from "@/context/LanguageContext";
import styles from "./Capabilities.module.css";

export function Capabilities() {
  const { t } = useLanguage();

  return (
    <section
      id="capabilities"
      className={`section ${styles.section}`}
      aria-labelledby="capabilities-heading"
    >
      <div className="container">
        <header className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>{t.capabilities.sectionLabel}</p>
          <h2 id="capabilities-heading" className={styles.sectionTitle}>
            {t.capabilities.title}
          </h2>
          <p className={styles.sectionSubtitle}>{t.capabilities.subtitle}</p>
        </header>

        <div className={styles.grid}>
          {t.capabilities.items.map((item) => (
            <article key={item.id} className={styles.cell}>
              <div className={styles.cellHeader}>
                <span className={`${styles.index} tabular`}>{item.index}</span>
                <h3 className={styles.cellTitle}>{item.title}</h3>
              </div>

              <p className={styles.cellDescription}>{item.description}</p>

              <ul className={styles.highlights}>
                {item.highlights.map((highlight) => (
                  <li key={highlight} className={styles.highlightItem}>
                    <span className={styles.marker} aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
