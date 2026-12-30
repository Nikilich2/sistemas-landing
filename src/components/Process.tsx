"use client";

import { useLanguage } from "@/context/LanguageContext";
import styles from "./Process.module.css";

export function Process() {
  const { t } = useLanguage();

  return (
    <section
      id="process"
      className={`section ${styles.section}`}
      aria-labelledby="process-heading"
    >
      <div className="container">
        <header className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>{t.process.sectionLabel}</p>
          <h2 id="process-heading" className={styles.sectionTitle}>
            {t.process.title}
          </h2>
          <p className={styles.sectionSubtitle}>{t.process.subtitle}</p>
        </header>

        <ol className={styles.stepsGrid}>
          {t.process.steps.map((step) => (
            <li key={step.number} className={styles.stepCard}>
              <div className={styles.stepTop}>
                <span className={`${styles.stepNumber} tabular`}>
                  {step.number}
                </span>
                <span className={styles.duration}>{step.duration}</span>
              </div>

              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>

              <div className={styles.deliverableBox}>
                <span className={styles.deliverableLabel}>
                  {t.process.deliverablePrefix}
                </span>
                <span className={styles.deliverableValue}>
                  {step.deliverable}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
