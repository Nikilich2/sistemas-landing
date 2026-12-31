"use client";

import React, { useRef, useState } from "react";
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
  const { locale, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const scrollToIndex = (index: number) => {
    setActiveIndex(index);
    const track = trackRef.current;
    const card = cardRefs.current[index];
    if (!track || !card) return;
    const targetLeft =
      card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth",
    });
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const viewportCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(cardCenter - viewportCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeIndex) {
      setActiveIndex(closestIdx);
    }
  };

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

        <Reveal delay={80}>
          {/* Mobile-only Apple segmented switcher (React | Firebase | Vercel) */}
          <div className={styles.mobileControls}>
            <div
              className={styles.mobileSelector}
              role="tablist"
              aria-label={t.stack.sectionLabel}
            >
              {t.stack.items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`${styles.mobilePill} ${
                      isSelected ? styles.mobilePillActive : ""
                    }`}
                    onClick={() => scrollToIndex(idx)}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            ref={trackRef}
            className={styles.grid}
            onScroll={handleTrackScroll}
          >
            {t.stack.items.map((item, idx) => (
              <div
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={styles.slide}
              >
                <article
                  className={`${styles.card} ${
                    idx === activeIndex ? styles.cardActiveMobile : ""
                  }`}
                >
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
              </div>
            ))}
          </div>

          <div
            className={styles.carouselDots}
            role="group"
            aria-label={
              locale === "es"
                ? "Elegir herramienta del stack"
                : "Select stack tool"
            }
          >
            {t.stack.items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={item.name}
                aria-pressed={idx === activeIndex}
                className={`${styles.carouselDot} ${
                  idx === activeIndex ? styles.carouselDotActive : ""
                }`}
                onClick={() => scrollToIndex(idx)}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
