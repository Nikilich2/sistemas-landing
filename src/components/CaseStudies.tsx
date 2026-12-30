"use client";

import { Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CasePreview } from "./CasePreview";
import { Reveal } from "./Reveal";
import styles from "./CaseStudies.module.css";

export function CaseStudies() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="cases"
      className={`section ${styles.section}`}
      aria-labelledby="cases-heading"
    >
      <div className="container">
        <Reveal>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>{t.cases.sectionLabel}</p>
            <h2 id="cases-heading" className={styles.sectionTitle}>
              {t.cases.title}
            </h2>
            <p className={styles.sectionSubtitle}>{t.cases.subtitle}</p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {t.cases.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 100} className={styles.revealFull}>
              <article className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.categoryBadge}>{item.category}</span>
                  <span className={`${styles.indexNum} tabular`}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <CasePreview id={item.id} locale={locale} />

                <h3 className={styles.cardTitle}>{item.title}</h3>

                <div className={styles.impactStrip}>
                  {item.metrics.map((metric) => (
                    <div key={metric.label} className={styles.impactItem}>
                      <span className={`${styles.impactValue} tabular`}>
                        {metric.value}
                      </span>
                      <span className={styles.impactLabel}>{metric.label}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.storyBlock}>
                  <div className={styles.storyRow}>
                    <span className={styles.storyTag}>{t.cases.beforeLabel}</span>
                    <p className={styles.storyText}>{item.problem}</p>
                  </div>

                  <div className={styles.storyRow}>
                    <span className={`${styles.storyTag} ${styles.storyTagAfter}`}>
                      {t.cases.afterLabel}
                    </span>
                    <p className={styles.storyText}>{item.solution}</p>
                  </div>
                </div>

                <div className={styles.includesBlock}>
                  <span className={styles.includesLabel}>
                    {t.cases.includesLabel}
                  </span>
                  <ul className={styles.includesList}>
                    {item.includes.map((point) => (
                      <li key={point} className={styles.includesItem}>
                        <Check
                          size={15}
                          strokeWidth={2.2}
                          className={styles.checkIcon}
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
