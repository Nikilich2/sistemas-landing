"use client";

import React from "react";
import type { Locale } from "@/types/portfolio";
import styles from "./CasePreview.module.css";

interface CasePreviewProps {
  id: string;
  locale: Locale;
}

const PREVIEW_COPY = {
  es: {
    cafe: {
      barTitle: "Caja · Turno Mañana",
      liveTag: "En vivo",
      ordersLabel: "Pedidos hoy",
      ordersValue: "142",
      salesLabel: "Caja del día",
      salesValue: "$486.500",
      stockA: "Café en grano",
      stockAVal: "82%",
      stockB: "Leche entera",
      stockBVal: "Bajo · 18%",
    },
    beauty: {
      barTitle: "Agenda · Hoy",
      liveTag: "3 profesionales",
      rows: [
        { time: "10:00", service: "Coloración · Camila", status: "Confirmado", tone: "ok" },
        { time: "11:30", service: "Manicuría · Lucía", status: "Avisado", tone: "accent" },
        { time: "14:00", service: "Facial · Valentina", status: "Confirmado", tone: "ok" },
      ],
    },
    investments: {
      barTitle: "Cartera total",
      delta: "+14,8%",
      balance: "US$ 48.250",
      period: "Últimos 6 meses",
      mix: [
        { label: "Renta fija", pct: "45%" },
        { label: "Acciones", pct: "35%" },
        { label: "Liquidez", pct: "20%" },
      ],
    },
  },
  en: {
    cafe: {
      barTitle: "Register · Morning",
      liveTag: "Live",
      ordersLabel: "Orders today",
      ordersValue: "142",
      salesLabel: "Daily sales",
      salesValue: "$2,480",
      stockA: "Espresso beans",
      stockAVal: "82%",
      stockB: "Whole milk",
      stockBVal: "Low · 18%",
    },
    beauty: {
      barTitle: "Schedule · Today",
      liveTag: "3 specialists",
      rows: [
        { time: "10:00", service: "Hair color · Emma", status: "Confirmed", tone: "ok" },
        { time: "11:30", service: "Manicure · Chloe", status: "Reminded", tone: "accent" },
        { time: "14:00", service: "Facial · Sofia", status: "Confirmed", tone: "ok" },
      ],
    },
    investments: {
      barTitle: "Total portfolio",
      delta: "+14.8%",
      balance: "$48,250",
      period: "Past 6 months",
      mix: [
        { label: "Fixed income", pct: "45%" },
        { label: "Equities", pct: "35%" },
        { label: "Cash", pct: "20%" },
      ],
    },
  },
} as const;

export function CasePreview({ id, locale }: CasePreviewProps) {
  const copy = PREVIEW_COPY[locale];

  if (id === "cafe") {
    const c = copy.cafe;
    return (
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.topBar}>
          <span className={styles.barTitle}>{c.barTitle}</span>
          <span className={styles.livePill}>
            <span className={styles.dotSuccess} />
            {c.liveTag}
          </span>
        </div>

        <div className={styles.statPair}>
          <div>
            <span className={styles.miniLabel}>{c.ordersLabel}</span>
            <span className={`${styles.miniValue} tabular`}>{c.ordersValue}</span>
          </div>
          <div className={styles.statRight}>
            <span className={styles.miniLabel}>{c.salesLabel}</span>
            <span className={`${styles.miniValue} tabular`}>{c.salesValue}</span>
          </div>
        </div>

        <div className={styles.barsGroup}>
          <div className={styles.barRow}>
            <div className={styles.barMeta}>
              <span>{c.stockA}</span>
              <span className="tabular">{c.stockAVal}</span>
            </div>
            <div className={styles.track}>
              <div className={`${styles.fill} ${styles.fillAccent}`} style={{ width: "82%" }} />
            </div>
          </div>

          <div className={styles.barRow}>
            <div className={styles.barMeta}>
              <span>{c.stockB}</span>
              <span className={`${styles.warnText} tabular`}>{c.stockBVal}</span>
            </div>
            <div className={styles.track}>
              <div className={`${styles.fill} ${styles.fillDanger}`} style={{ width: "18%" }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "beauty") {
    const b = copy.beauty;
    return (
      <div className={styles.stage} aria-hidden="true">
        <div className={styles.topBar}>
          <span className={styles.barTitle}>{b.barTitle}</span>
          <span className={styles.neutralPill}>{b.liveTag}</span>
        </div>

        <div className={styles.scheduleList}>
          {b.rows.map((row) => (
            <div key={row.time} className={styles.scheduleRow}>
              <span className={`${styles.timeStamp} tabular`}>{row.time}</span>
              <span className={styles.serviceName}>{row.service}</span>
              <span
                className={`${styles.statusPill} ${
                  row.tone === "ok" ? styles.statusOk : styles.statusAccent
                }`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const inv = copy.investments;
  return (
    <div className={styles.stage} aria-hidden="true">
      <div className={styles.topBar}>
        <div>
          <span className={styles.miniLabel}>{inv.barTitle}</span>
          <div className={styles.balanceRow}>
            <span className={`${styles.balanceValue} tabular`}>{inv.balance}</span>
            <span className={`${styles.deltaPill} tabular`}>{inv.delta}</span>
          </div>
        </div>
        <span className={styles.neutralPill}>{inv.period}</span>
      </div>

      <svg
        viewBox="0 0 260 66"
        className={styles.sparkline}
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient id={`inv-grad-${locale}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 4 54 C 36 50, 56 42, 86 44 C 118 46, 144 26, 176 24 C 206 22, 228 12, 256 8 L 256 64 L 4 64 Z"
          fill={`url(#inv-grad-${locale})`}
        />
        <path
          d="M 4 54 C 36 50, 56 42, 86 44 C 118 46, 144 26, 176 24 C 206 22, 228 12, 256 8"
          fill="none"
          stroke="var(--accent-text)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="256" cy="8" r="3.5" fill="var(--accent-text)" />
      </svg>

      <div className={styles.mixRow}>
        {inv.mix.map((item) => (
          <div key={item.label} className={styles.mixItem}>
            <span className={styles.mixLabel}>{item.label}</span>
            <span className={`${styles.mixPct} tabular`}>{item.pct}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
