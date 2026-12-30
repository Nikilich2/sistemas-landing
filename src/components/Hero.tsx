"use client";

import { ArrowRight, ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import styles from "./Hero.module.css";

export function Hero() {
  const { t, profile, locale } = useLanguage();

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className="container">
        <div className={styles.topMeta}>
          <p className={styles.eyebrow}>{t.hero.eyebrow}</p>
          <p className={styles.location}>{profile.location[locale]}</p>
        </div>

        <div className={styles.mainBlock}>
          <h1 id="hero-heading" className={styles.headline}>
            {t.hero.headline}
          </h1>
          <p className={styles.subheadline}>{t.hero.subheadline}</p>

          <div className={styles.actions}>
            <a href="#contact" className="btn btn-primary">
              <span>{t.hero.primaryCta}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>

            <a href="#demo" className="btn btn-secondary">
              <SlidersHorizontal size={15} aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </a>

            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.linkedinLink}
            >
              <span>{t.hero.linkedinLabel}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.metricsGrid} aria-label={profile.role[locale]}>
          {t.hero.metrics.map((metric) => (
            <div key={metric.label} className={styles.metricCell}>
              <div className={`${styles.metricValue} tabular`}>{metric.value}</div>
              <div className={styles.metricLabel}>{metric.label}</div>
              <p className={styles.metricDetail}>{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
