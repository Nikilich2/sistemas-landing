"use client";

import {
  ArrowRight,
  MessageCircle,
  SlidersHorizontal,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { trackConversion } from "@/lib/tracking";
import { AuroraText } from "./AuroraText";
import { Reveal } from "./Reveal";
import styles from "./Hero.module.css";

const HIGHLIGHT_ICONS = [Zap, TrendingUp, SlidersHorizontal] as const;

export function Hero() {
  const { locale, t, profile } = useLanguage();

  const handleWhatsAppClick = () => {
    trackConversion({ event: "whatsapp_click", source: "hero", locale });
  };

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.heroContainer}`}>
        <Reveal>
          <div className={styles.top}>
            <p className={styles.eyebrow}>
              <AuroraText>{t.hero.eyebrow}</AuroraText>
            </p>

            <h1 id="hero-heading" className={styles.headline}>
              {t.hero.headline}
            </h1>

            <p className={styles.subheadline}>{t.hero.subheadline}</p>

            <div className={styles.actions}>
              <a
                href={profile.links.whatsapp[locale]}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="btn btn-primary"
                id="hero-whatsapp-cta"
              >
                <MessageCircle size={17} strokeWidth={1.9} aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <a href="#cases" className="btn btn-secondary">
                <span>{t.hero.secondaryCta}</span>
                <ArrowRight size={16} strokeWidth={1.9} aria-hidden="true" />
              </a>
            </div>

            {t.hero.contactNote.trim() && (
              <p className={styles.calendarNote}>{t.hero.contactNote}</p>
            )}
          </div>
        </Reveal>

        <div className={styles.highlights}>
          {t.hero.highlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx] ?? Zap;
            return (
              <Reveal key={item.title} delay={idx * 90} className={styles.revealFull}>
                <div className={styles.highlightCard}>
                  <div className={styles.highlightIcon} aria-hidden="true">
                    <Icon size={17} strokeWidth={1.8} />
                  </div>
                  <div className={styles.highlightBody}>
                    <h2 className={styles.highlightTitle}>{item.title}</h2>
                    <p className={styles.highlightDesc}>{item.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
