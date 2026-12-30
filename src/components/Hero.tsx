"use client";

import { ArrowRight, Calendar } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { trackConversion } from "@/lib/tracking";
import styles from "./Hero.module.css";

export function Hero() {
  const { locale, t, profile } = useLanguage();

  const handleBookClick = () => {
    trackConversion({ event: "calendar_click", source: "hero", locale });
  };

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <div className="container">
        <div className={styles.top}>
          <p className={styles.eyebrow}>{t.hero.eyebrow}</p>

          <h1 id="hero-heading" className={styles.headline}>
            {t.hero.headline}
          </h1>

          <p className={styles.subheadline}>{t.hero.subheadline}</p>

          <div className={styles.actions}>
            <a
              href={profile.links.calendar}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleBookClick}
              className="btn btn-primary"
              id="hero-book-call"
            >
              <Calendar size={17} strokeWidth={1.9} aria-hidden="true" />
              <span>{t.hero.primaryCta}</span>
            </a>

            <a href="#cases" className="btn btn-secondary">
              <span>{t.hero.secondaryCta}</span>
              <ArrowRight size={16} strokeWidth={1.9} aria-hidden="true" />
            </a>
          </div>

          <p className={styles.calendarNote}>{t.hero.calendarNote}</p>
        </div>

        <div className={styles.highlights}>
          {t.hero.highlights.map((item) => (
            <div key={item.title} className={styles.highlightCard}>
              <h2 className={styles.highlightTitle}>{item.title}</h2>
              <p className={styles.highlightDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
