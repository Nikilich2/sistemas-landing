"use client";

import { Check, Cloud, Database, Layers } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { StackItem } from "@/types/portfolio";
import { AuroraText } from "./AuroraText";
import { Reveal } from "./Reveal";
import styles from "./TechStack.module.css";

function StackIcon({ id }: { id: StackItem["id"] }) {
  if (id === "react") {
    return <Layers size={20} strokeWidth={1.85} aria-hidden="true" />;
  }
  if (id === "firebase") {
    return <Database size={20} strokeWidth={1.85} aria-hidden="true" />;
  }
  return <Cloud size={20} strokeWidth={1.85} aria-hidden="true" />;
}

export function TechStack() {
  const { t } = useLanguage();

  return (
    <section
      id="stack"
      className={`section ${styles.section}`}
      aria-labelledby="stack-heading"
    >
      <div className="container">
        <Reveal>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>
              <AuroraText>{t.stack.sectionLabel}</AuroraText>
            </p>
            <h2 id="stack-heading" className={styles.sectionTitle}>
              {t.stack.title}
            </h2>
            <p className={styles.sectionSubtitle}>{t.stack.subtitle}</p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {t.stack.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 90} className={styles.revealFull}>
              <article className={styles.card}>
                <div className={styles.cardHeader}>
                  <span className={styles.iconBox}>
                    <StackIcon id={item.id} />
                  </span>
                  <div>
                    <h3 className={styles.name}>{item.name}</h3>
                    <p className={styles.role}>{item.role}</p>
                  </div>
                </div>

                <p className={styles.benefit}>{item.plainBenefit}</p>

                <ul className={styles.detailsList}>
                  {item.details.map((detail) => (
                    <li key={detail} className={styles.detailItem}>
                      <Check
                        size={15}
                        strokeWidth={2.2}
                        className={styles.checkIcon}
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
