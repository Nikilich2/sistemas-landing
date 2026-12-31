"use client";

import { useLanguage } from "@/context/LanguageContext";
import { trackConversion } from "@/lib/tracking";
import styles from "./FloatingWhatsApp.module.css";

export function FloatingWhatsApp() {
  const { locale, t, profile } = useLanguage();

  const handleClick = () => {
    trackConversion({
      event: "whatsapp_click",
      source: "floating",
      locale,
    });
  };

  return (
    <a
      href={profile.links.whatsapp[locale]}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      id="floating-whatsapp-cta"
      className={styles.fab}
      aria-label={t.hero.primaryCta}
      title={t.hero.primaryCta}
    >
      <svg
        viewBox="0 0 32 32"
        className={styles.icon}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.002 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 29.02l6.8-1.78a12.74 12.74 0 0 0 6.1 1.56h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.72 12.72 0 0 0 16.002 3.2zm0 23.44h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-4.03 1.06 1.08-3.93-.25-.4a10.6 10.6 0 0 1-1.63-5.66c0-5.86 4.77-10.63 10.64-10.63 2.84 0 5.51 1.11 7.51 3.12a10.56 10.56 0 0 1 3.11 7.52c0 5.87-4.77 10.63-10.62 10.63zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.51-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.63-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.15 3.09 1.31 3.3c.16.21 2.26 3.45 5.47 4.84.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
      </svg>
    </a>
  );
}
