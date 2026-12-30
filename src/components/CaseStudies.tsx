"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Check, Layers, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./CaseStudies.module.css";

export function CaseStudies() {
  const { t } = useLanguage();
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const activeCase = useMemo(
    () => t.cases.items.find((item) => item.id === activeCaseId) ?? null,
    [t.cases.items, activeCaseId]
  );

  const openModal = (caseId: string, triggerEl: HTMLElement | null) => {
    triggerRef.current = triggerEl;
    setActiveCaseId(caseId);
  };

  const closeModal = useCallback(() => {
    setActiveCaseId(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    if (!activeCase) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCase, closeModal]);

  return (
    <section
      id="cases"
      className={`section ${styles.section}`}
      aria-labelledby="cases-heading"
    >
      <div className="container">
        <header className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>{t.cases.sectionLabel}</p>
          <h2 id="cases-heading" className={styles.sectionTitle}>
            {t.cases.title}
          </h2>
          <p className={styles.sectionSubtitle}>{t.cases.subtitle}</p>
        </header>

        <div className={styles.grid}>
          {t.cases.items.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.cardMeta}>
                <span className={styles.code}>{item.code}</span>
                <span className={styles.sector}>{item.sector}</span>
                <span className={`${styles.year} tabular`}>{item.year}</span>
              </div>

              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardSummary}>{item.summary}</p>

              <div className={styles.impactStrip}>
                {item.impact.map((entry) => (
                  <div key={entry.label} className={styles.impactItem}>
                    <span className={`${styles.impactMetric} tabular`}>
                      {entry.metric}
                    </span>
                    <span className={styles.impactLabel}>{entry.label}</span>
                  </div>
                ))}
              </div>

              <div className={styles.cardFooter}>
                <ul className={styles.stackList} aria-label={t.cases.stackLabel}>
                  {item.stack.slice(0, 4).map((tech) => (
                    <li key={tech} className={styles.stackTag}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={styles.inspectBtn}
                  onClick={(e) => openModal(item.id, e.currentTarget)}
                >
                  <span>{t.cases.inspectButton}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeCase && (
        <div
          className={styles.backdrop}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeModal();
            }
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
            aria-describedby="case-modal-summary"
            className={styles.modal}
          >
            <div className={styles.modalHeader}>
              <div>
                <div className={styles.modalMeta}>
                  <span className={styles.code}>{activeCase.code}</span>
                  <span>{activeCase.sector}</span>
                  <span>·</span>
                  <span className="tabular">{activeCase.year}</span>
                  <span>·</span>
                  <span>
                    {t.cases.deliveryLabel}: {activeCase.deliveryTime}
                  </span>
                </div>
                <h3 id="case-modal-title" className={styles.modalTitle}>
                  {activeCase.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                className={styles.closeBtn}
                aria-label={t.cases.closeModalLabel}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.modalBody}>
              <p id="case-modal-summary" className={styles.modalSummary}>
                {activeCase.summary}
              </p>

              <div className={styles.modalImpactSection}>
                <h4 className={styles.blockLabel}>{t.cases.impactLabel}</h4>
                <div className={styles.modalImpactGrid}>
                  {activeCase.impact.map((entry) => (
                    <div key={entry.label} className={styles.modalImpactCard}>
                      <span className={`${styles.modalImpactMetric} tabular`}>
                        {entry.metric}
                      </span>
                      <span className={styles.modalImpactLabel}>
                        {entry.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.twoColNarrative}>
                <div className={styles.narrativeBlock}>
                  <h4 className={styles.blockLabel}>
                    {t.cases.challengeLabel}
                  </h4>
                  <p className={styles.narrativeText}>{activeCase.challenge}</p>
                </div>

                <div className={styles.narrativeBlock}>
                  <h4 className={styles.blockLabel}>{t.cases.solutionLabel}</h4>
                  <p className={styles.narrativeText}>{activeCase.solution}</p>
                </div>
              </div>

              <div className={styles.twoColNarrative}>
                <div className={styles.narrativeBlock}>
                  <h4 className={styles.blockLabel}>{t.cases.modulesLabel}</h4>
                  <ul className={styles.detailList}>
                    {activeCase.modules.map((mod) => (
                      <li key={mod} className={styles.detailListItem}>
                        <Layers size={14} aria-hidden="true" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.narrativeBlock}>
                  <h4 className={styles.blockLabel}>
                    {t.cases.architectureLabel}
                  </h4>
                  <ul className={styles.detailList}>
                    {activeCase.architectureNotes.map((note) => (
                      <li key={note} className={styles.detailListItem}>
                        <Check size={14} aria-hidden="true" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={styles.modalStackBlock}>
                <h4 className={styles.blockLabel}>{t.cases.stackLabel}</h4>
                <ul className={styles.stackList}>
                  {activeCase.stack.map((tech) => (
                    <li key={tech} className={styles.stackTag}>
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
