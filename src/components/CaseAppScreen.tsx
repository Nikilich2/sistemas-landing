"use client";

import React, { useState } from "react";
import type { Locale } from "@/types/portfolio";
import styles from "./CaseAppScreen.module.css";

export interface CaseAppScreenProps {
  caseId: string;
  tabId: string;
  mode: "mobile" | "desktop";
  locale: Locale;
  imageSrc?: string;
  alt: string;
}

type PortfolioRange = "3M" | "6M" | "1Y";

const PORTFOLIO_SERIES: Record<
  PortfolioRange,
  {
    delta: string;
    gainEs: string;
    gainEn: string;
    line: string;
    area: string;
    endY: number;
  }
> = {
  "3M": {
    delta: "+7,4%",
    gainEs: "+US$ 3.320 en 3 meses",
    gainEn: "+US$ 3,320 in 3 months",
    line: "M 4 56 C 46 52, 84 44, 126 38 C 166 32, 200 28, 236 22",
    area: "M 4 56 C 46 52, 84 44, 126 38 C 166 32, 200 28, 236 22 L 236 68 L 4 68 Z",
    endY: 22,
  },
  "6M": {
    delta: "+14,8%",
    gainEs: "+US$ 6.220 en 6 meses",
    gainEn: "+US$ 6,220 in 6 months",
    line: "M 4 58 C 44 50, 82 52, 124 34 C 162 22, 198 20, 236 12",
    area: "M 4 58 C 44 50, 82 52, 124 34 C 162 22, 198 20, 236 12 L 236 68 L 4 68 Z",
    endY: 12,
  },
  "1Y": {
    delta: "+28,6%",
    gainEs: "+US$ 10.730 en 1 año",
    gainEn: "+US$ 10,730 in 1 year",
    line: "M 4 62 C 48 54, 90 36, 132 30 C 172 24, 206 14, 236 7",
    area: "M 4 62 C 48 54, 90 36, 132 30 C 172 24, 206 14, 236 7 L 236 68 L 4 68 Z",
    endY: 7,
  },
};

export function CaseAppScreen({
  caseId,
  tabId,
  mode,
  locale,
  imageSrc,
  alt,
}: CaseAppScreenProps) {
  const isEs = locale === "es";
  const isDesktop = mode === "desktop";

  // Interactive micro-states (persist smoothly while exploring each app)
  const [readyOrders, setReadyOrders] = useState<Record<string, boolean>>({
    "104": true,
    "105": false,
    "106": false,
    "107": true,
  });

  const [confirmedAppts, setConfirmedAppts] = useState<Record<string, boolean>>({
    a1: true,
    a2: false,
    a3: true,
    a4: true,
  });

  const [portfolioRange, setPortfolioRange] = useState<PortfolioRange>("6M");

  if (imageSrc && imageSrc.trim().length > 0) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={imageSrc} alt={alt} className={styles.screenshotImg} />
    );
  }

  const rootClass = `${styles.screen} ${isDesktop ? styles.screenDesktop : ""}`;

  // =========================================================================
  // 1. CAFETERÍA (orders | cash | stock)
  // =========================================================================
  if (caseId === "cafe") {
    if (tabId === "orders") {
      const orders = [
        {
          id: "104",
          items: isEs ? "2× Flat White · Medialuna" : "2× Flat White · Croissant",
          channel: isEs ? "Mesa 4" : "Table 4",
          total: "$9.800",
        },
        {
          id: "105",
          items: isEs ? "Latte + Tostado" : "Latte + Grilled Toast",
          channel: isEs ? "Barra" : "Counter",
          total: "$8.400",
        },
        {
          id: "106",
          items: isEs ? "Cold Brew · Cookie" : "Cold Brew · Cookie",
          channel: isEs ? "Llevar" : "Takeaway",
          total: "$6.900",
        },
        {
          id: "107",
          items: isEs ? "Capuccino + Jugo" : "Cappuccino + Juice",
          channel: isEs ? "Mesa 2" : "Table 2",
          total: "$7.600",
        },
      ];
      const readyCount = Object.values(readyOrders).filter(Boolean).length;

      const toggleOrder = (id: string) =>
        setReadyOrders((prev) => ({ ...prev, [id]: !prev[id] }));

      return (
        <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
          <div className={styles.appHeader}>
            <div>
              <h4 className={styles.appTitle}>
                {isEs ? "Pedidos · Turno Mañana" : "Orders · Morning Shift"}
              </h4>
              {isDesktop && (
                <p className={styles.appSubtitle}>
                  {isEs
                    ? "Cola en vivo sincronizada entre barra y cocina"
                    : "Live queue synced between counter and kitchen"}
                </p>
              )}
            </div>
            <span className={`${styles.pill} ${styles.pillSuccess}`}>
              <span className={styles.dotLive} />
              {isEs ? "En vivo" : "Live"}
            </span>
          </div>

          {isDesktop ? (
            <div className={styles.desktopGrid}>
              <div className={styles.desktopCol}>
                <div className={styles.list}>
                  {orders.map((order) => {
                    const isReady = Boolean(readyOrders[order.id]);
                    return (
                      <button
                        key={order.id}
                        type="button"
                        onClick={() => toggleOrder(order.id)}
                        className={styles.rowButton}
                      >
                        <div className={styles.rowLead}>
                          <span className={`${styles.rowCode} tabular`}>
                            #{order.id}
                          </span>
                          <div className={styles.rowMain}>
                            <span className={styles.rowTitle}>{order.items}</span>
                            <span className={styles.rowMeta}>
                              {order.channel} · {order.total}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`${styles.pill} ${
                            isReady ? styles.pillSuccess : styles.pillAccent
                          }`}
                        >
                          {isReady
                            ? isEs
                              ? "Listo"
                              : "Ready"
                            : isEs
                              ? "Preparando"
                              : "Preparing"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.desktopCol}>
                <div className={styles.kpiPair}>
                  <div className={styles.kpiCard}>
                    <span className={styles.kpiLabel}>
                      {isEs ? "Pedidos hoy" : "Orders today"}
                    </span>
                    <span className={`${styles.kpiValue} tabular`}>142</span>
                  </div>
                  <div className={styles.kpiCard}>
                    <span className={styles.kpiLabel}>
                      {isEs ? "Listos ahora" : "Ready now"}
                    </span>
                    <span className={`${styles.kpiValue} tabular`}>
                      {readyCount}/{orders.length}
                    </span>
                  </div>
                </div>
                <div className={`${styles.panel} ${styles.panelGrow}`}>
                  <div className={styles.summaryRow}>
                    <span>{isEs ? "Tiempo promedio" : "Avg prep time"}</span>
                    <strong className="tabular">2m 40s</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>{isEs ? "Ticket promedio" : "Average ticket"}</span>
                    <strong className="tabular">$7.850</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>{isEs ? "Ritmo hora pico" : "Rush-hour speed"}</span>
                    <strong>2×</strong>
                  </div>
                  <p className={styles.hintLine}>
                    {isEs
                      ? "Tocá cualquier pedido para cambiar su estado."
                      : "Click any order to toggle its status."}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.kpiPair}>
                <div className={styles.kpiCard}>
                  <span className={styles.kpiLabel}>
                    {isEs ? "Activos" : "Active"}
                  </span>
                  <span className={`${styles.kpiValue} tabular`}>142</span>
                </div>
                <div className={styles.kpiCard}>
                  <span className={styles.kpiLabel}>
                    {isEs ? "Listos" : "Ready"}
                  </span>
                  <span className={`${styles.kpiValue} tabular`}>
                    {readyCount}/{orders.length}
                  </span>
                </div>
              </div>

              <div className={styles.list}>
                {orders.map((order) => {
                  const isReady = Boolean(readyOrders[order.id]);
                  return (
                    <button
                      key={order.id}
                      type="button"
                      onClick={() => toggleOrder(order.id)}
                      className={styles.rowButton}
                    >
                      <div className={styles.rowLead}>
                        <span className={`${styles.rowCode} tabular`}>
                          #{order.id}
                        </span>
                        <div className={styles.rowMain}>
                          <span className={styles.rowTitle}>{order.items}</span>
                          <span className={styles.rowMeta}>{order.channel}</span>
                        </div>
                      </div>
                      <span
                        className={`${styles.pill} ${
                          isReady ? styles.pillSuccess : styles.pillAccent
                        }`}
                      >
                        {isReady
                          ? isEs
                            ? "Listo"
                            : "Ready"
                          : isEs
                            ? "Prep."
                            : "Prep."}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className={styles.hintLine}>
                {isEs ? "Tocá un pedido para marcar listo" : "Tap an order to mark ready"}
              </p>
            </>
          )}
        </div>
      );
    }

    if (tabId === "cash") {
      const methods = [
        { label: isEs ? "Mercado Pago / QR" : "Digital Wallet", pct: 54, amount: "$262.710" },
        { label: isEs ? "Tarjeta débito/crédito" : "Debit / Credit", pct: 31, amount: "$150.815" },
        { label: isEs ? "Efectivo" : "Cash", pct: 15, amount: "$72.975" },
      ];
      const hourly = [
        { h: "08h", v: 46, peak: false },
        { h: "10h", v: 94, peak: true },
        { h: "12h", v: 78, peak: false },
        { h: "14h", v: 58, peak: false },
        { h: "16h", v: 88, peak: true },
        { h: "18h", v: 64, peak: false },
      ];

      return (
        <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
          <div className={styles.appHeader}>
            <div>
              <h4 className={styles.appTitle}>
                {isEs ? "Caja diaria" : "Daily Register"}
              </h4>
              {isDesktop && (
                <p className={styles.appSubtitle}>
                  {isEs ? "Arqueo automático por medio de pago" : "Automatic payout split & closing"}
                </p>
              )}
            </div>
            <span className={`${styles.pill} ${styles.pillSuccess}`}>
              {isEs ? "$0 diferencia" : "$0 variance"}
            </span>
          </div>

          {isDesktop ? (
            <div className={styles.desktopGrid}>
              <div className={`${styles.panel} ${styles.panelGrow}`}>
                <div className={styles.appHeader}>
                  <div>
                    <span className={styles.kpiLabel}>
                      {isEs ? "Facturación de hoy" : "Today's revenue"}
                    </span>
                    <div className={`${styles.heroFigure} tabular`}>$486.500</div>
                  </div>
                  <span className={`${styles.pill} ${styles.pillSuccess}`}>
                    +18% {isEs ? "vs ayer" : "vs yesterday"}
                  </span>
                </div>
                <div className={styles.chartBars} aria-hidden="true">
                  {hourly.map((slot) => (
                    <div key={slot.h} className={styles.chartCol}>
                      <div
                        className={`${styles.chartStick} ${
                          slot.peak ? styles.chartStickPeak : ""
                        }`}
                        style={{ height: `${slot.v}%` }}
                      />
                      <span className={`${styles.chartLabel} tabular`}>{slot.h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${styles.panel} ${styles.panelGrow}`}>
                <span className={styles.kpiLabel}>
                  {isEs ? "Medios de pago" : "Payment methods"}
                </span>
                <div className={styles.barGroup}>
                  {methods.map((m) => (
                    <div key={m.label} className={styles.barRow}>
                      <div className={styles.barMeta}>
                        <span>{m.label}</span>
                        <span className="tabular">{m.amount}</span>
                      </div>
                      <div className={styles.track}>
                        <div
                          className={`${styles.fill} ${styles.fillAccent}`}
                          style={{ width: `${m.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className={styles.summaryRow}>
                  <span>{isEs ? "Cierre de caja" : "Shift closing"}</span>
                  <strong>{isEs ? "4 min · Automático" : "4 min · Automatic"}</strong>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.panel}>
                <span className={styles.kpiLabel}>
                  {isEs ? "Caja del día" : "Today's total"}
                </span>
                <div className={styles.appHeader}>
                  <span className={`${styles.heroFigure} tabular`}>$486.500</span>
                  <span className={`${styles.pill} ${styles.pillSuccess}`}>+18%</span>
                </div>
              </div>

              <div className={`${styles.panel} ${styles.panelGrow}`}>
                <div className={styles.barGroup}>
                  {methods.map((m) => (
                    <div key={m.label} className={styles.barRow}>
                      <div className={styles.barMeta}>
                        <span>{m.label}</span>
                        <span className="tabular">{m.pct}%</span>
                      </div>
                      <div className={styles.track}>
                        <div
                          className={`${styles.fill} ${styles.fillAccent}`}
                          style={{ width: `${m.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className={styles.summaryRow}>
                  <span>{isEs ? "Cierre estimado" : "Closing time"}</span>
                  <strong>4 min</strong>
                </div>
              </div>
            </>
          )}
        </div>
      );
    }

    // cafe -> stock
    const items = [
      { name: isEs ? "Café en grano" : "Coffee beans", level: 82, qty: "16,4 kg", low: false },
      { name: isEs ? "Leche entera" : "Whole milk", level: 18, qty: "9 L", low: true },
      { name: isEs ? "Leche almendras" : "Almond milk", level: 64, qty: "14 L", low: false },
      { name: isEs ? "Vasos 12 oz" : "12oz cups", level: 14, qty: "70 u.", low: true },
    ];

    return (
      <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
        <div className={styles.appHeader}>
          <div>
            <h4 className={styles.appTitle}>
              {isEs ? "Control de insumos" : "Ingredient Stock"}
            </h4>
            {isDesktop && (
              <p className={styles.appSubtitle}>
                {isEs ? "Descuento automático con cada venta" : "Auto-deducted with every order"}
              </p>
            )}
          </div>
          <span className={`${styles.pill} ${styles.pillDanger}`}>
            {isEs ? "2 alertas" : "2 alerts"}
          </span>
        </div>

        {isDesktop ? (
          <div className={styles.desktopGrid}>
            <div className={`${styles.panel} ${styles.panelGrow}`}>
              <div className={styles.barGroup}>
                {items.map((item) => (
                  <div key={item.name} className={styles.barRow}>
                    <div className={styles.barMeta}>
                      <span>{item.name}</span>
                      <span className={`${item.low ? styles.barWarn : ""} tabular`}>
                        {item.qty} · {item.level}%
                      </span>
                    </div>
                    <div className={styles.track}>
                      <div
                        className={`${styles.fill} ${
                          item.low ? styles.fillDanger : styles.fillAccent
                        }`}
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${styles.panel} ${styles.panelGrow}`}>
              <span className={styles.kpiLabel}>
                {isEs ? "Reposición sugerida" : "Suggested restock"}
              </span>
              <div className={styles.list}>
                <div className={`${styles.row} ${styles.rowInPanel}`}>
                  <div className={styles.rowMain}>
                    <span className={styles.rowTitle}>
                      {isEs ? "Leche entera" : "Whole milk"}
                    </span>
                    <span className={styles.rowMeta}>
                      {isEs ? "Pedir 36 L hoy" : "Order 36 L today"}
                    </span>
                  </div>
                  <span className={`${styles.pill} ${styles.pillDanger}`}>
                    {isEs ? "Bajo" : "Low"}
                  </span>
                </div>
                <div className={`${styles.row} ${styles.rowInPanel}`}>
                  <div className={styles.rowMain}>
                    <span className={styles.rowTitle}>
                      {isEs ? "Vasos 12 oz" : "12oz cups"}
                    </span>
                    <span className={styles.rowMeta}>
                      {isEs ? "Pedir 500 u." : "Order 500 pcs"}
                    </span>
                  </div>
                  <span className={`${styles.pill} ${styles.pillDanger}`}>
                    {isEs ? "Reponer" : "Restock"}
                  </span>
                </div>
              </div>
              <div className={styles.summaryRow}>
                <span>{isEs ? "Quiebres del mes" : "Monthly stockouts"}</span>
                <strong>0</strong>
              </div>
            </div>
          </div>
        ) : (
          <div className={`${styles.panel} ${styles.panelGrow}`}>
            <div className={styles.barGroup}>
              {items.map((item) => (
                <div key={item.name} className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span>{item.name}</span>
                    <span className={`${item.low ? styles.barWarn : ""} tabular`}>
                      {item.low ? (isEs ? `Bajo · ${item.level}%` : `Low · ${item.level}%`) : `${item.level}%`}
                    </span>
                  </div>
                  <div className={styles.track}>
                    <div
                      className={`${styles.fill} ${
                        item.low ? styles.fillDanger : styles.fillAccent
                      }`}
                      style={{ width: `${item.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.summaryRow}>
              <span>{isEs ? "Aviso a proveedor" : "Supplier alert"}</span>
              <strong>{isEs ? "Automático" : "Automatic"}</strong>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 2. BELLEZA Y ESTÉTICA (calendar | clients | payouts)
  // =========================================================================
  if (caseId === "beauty") {
    if (tabId === "calendar") {
      const appts = [
        {
          id: "a1",
          time: "10:00",
          service: isEs ? "Coloración · Camila" : "Hair Color · Camila",
          pro: "Sofía M.",
        },
        {
          id: "a2",
          time: "11:30",
          service: isEs ? "Manicuría · Lucía" : "Manicure · Lucía",
          pro: "Camila R.",
        },
        {
          id: "a3",
          time: "14:00",
          service: isEs ? "Facial · Valentina" : "Facial · Valentina",
          pro: "Micaela L.",
        },
        {
          id: "a4",
          time: "16:00",
          service: isEs ? "Corte · Florencia" : "Haircut · Florencia",
          pro: "Sofía M.",
        },
      ];
      const confirmedCount = Object.values(confirmedAppts).filter(Boolean).length;
      const toggleAppt = (id: string) =>
        setConfirmedAppts((prev) => ({ ...prev, [id]: !prev[id] }));

      return (
        <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
          <div className={styles.appHeader}>
            <div>
              <h4 className={styles.appTitle}>
                {isEs ? "Agenda · Hoy" : "Schedule · Today"}
              </h4>
              {isDesktop && (
                <p className={styles.appSubtitle}>
                  {isEs ? "3 profesionales · Recordatorio WhatsApp activo" : "3 specialists · Auto WhatsApp reminders"}
                </p>
              )}
            </div>
            <span className={`${styles.pill} ${styles.pillNeutral}`}>
              {confirmedCount}/{appts.length} {isEs ? "conf." : "conf."}
            </span>
          </div>

          {isDesktop ? (
            <div className={styles.desktopGrid}>
              <div className={styles.desktopCol}>
                <div className={styles.list}>
                  {appts.map((a) => {
                    const isConf = Boolean(confirmedAppts[a.id]);
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => toggleAppt(a.id)}
                        className={styles.rowButton}
                      >
                        <div className={styles.rowLead}>
                          <span className={`${styles.rowCode} tabular`}>{a.time}</span>
                          <div className={styles.rowMain}>
                            <span className={styles.rowTitle}>{a.service}</span>
                            <span className={styles.rowMeta}>{a.pro}</span>
                          </div>
                        </div>
                        <span
                          className={`${styles.pill} ${
                            isConf ? styles.pillSuccess : styles.pillAccent
                          }`}
                        >
                          {isConf
                            ? isEs
                              ? "Confirmado"
                              : "Confirmed"
                            : isEs
                              ? "Avisado"
                              : "Reminded"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={styles.desktopCol}>
                <div className={styles.kpiPair}>
                  <div className={styles.kpiCard}>
                    <span className={styles.kpiLabel}>
                      {isEs ? "Ocupación hoy" : "Today's fill"}
                    </span>
                    <span className={`${styles.kpiValue} tabular`}>92%</span>
                  </div>
                  <div className={styles.kpiCard}>
                    <span className={styles.kpiLabel}>
                      {isEs ? "Ausencias" : "No-shows"}
                    </span>
                    <span className={`${styles.kpiValue} tabular`}>-45%</span>
                  </div>
                </div>
                <div className={`${styles.panel} ${styles.panelGrow}`}>
                  <div className={styles.summaryRow}>
                    <span>{isEs ? "Recordatorio automático" : "Auto reminder"}</span>
                    <strong>{isEs ? "24 hs antes" : "24h prior"}</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>{isEs ? "Turnos libres" : "Open slots"}</span>
                    <strong>18:00</strong>
                  </div>
                  <p className={styles.hintLine}>
                    {isEs
                      ? "Tocá un turno para alternar confirmación."
                      : "Click a slot to toggle confirmation."}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className={styles.list}>
                {appts.map((a) => {
                  const isConf = Boolean(confirmedAppts[a.id]);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => toggleAppt(a.id)}
                      className={styles.rowButton}
                    >
                      <div className={styles.rowLead}>
                        <span className={`${styles.rowCode} tabular`}>{a.time}</span>
                        <div className={styles.rowMain}>
                          <span className={styles.rowTitle}>{a.service}</span>
                          <span className={styles.rowMeta}>{a.pro}</span>
                        </div>
                      </div>
                      <span
                        className={`${styles.pill} ${
                          isConf ? styles.pillSuccess : styles.pillAccent
                        }`}
                      >
                        {isConf
                          ? isEs
                            ? "Conf."
                            : "Conf."
                          : isEs
                            ? "Avisado"
                            : "Sent"}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className={styles.hintLine}>
                {isEs ? "Tocá un turno para confirmar" : "Tap a booking to confirm"}
              </p>
            </>
          )}
        </div>
      );
    }

    if (tabId === "clients") {
      const clients = [
        {
          initials: "CM",
          name: "Camila Morales",
          last: isEs ? "Coloración sin amoníaco" : "Ammonia-free color",
          visits: isEs ? "12 visitas" : "12 visits",
          pro: "Sofía M.",
        },
        {
          initials: "LP",
          name: "Lucía Paredes",
          last: isEs ? "Manicuría semipermanente" : "Gel manicure",
          visits: isEs ? "8 visitas" : "8 visits",
          pro: "Camila R.",
        },
        {
          initials: "VR",
          name: "Valentina Ruiz",
          last: isEs ? "Limpieza facial profunda" : "Deep facial",
          visits: isEs ? "5 visitas" : "5 visits",
          pro: "Micaela L.",
        },
      ];

      return (
        <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
          <div className={styles.appHeader}>
            <div>
              <h4 className={styles.appTitle}>
                {isEs ? "Fichas de clientes" : "Client Directory"}
              </h4>
              {isDesktop && (
                <p className={styles.appSubtitle}>
                  {isEs ? "Historial de servicios y preferencias" : "Service history & preferences"}
                </p>
              )}
            </div>
            <span className={`${styles.pill} ${styles.pillAccent}`}>248</span>
          </div>

          {isDesktop ? (
            <div className={styles.desktopGrid}>
              <div className={styles.list}>
                {clients.map((c) => (
                  <div key={c.name} className={styles.row}>
                    <div className={styles.rowLead}>
                      <span className={styles.avatar}>{c.initials}</span>
                      <div className={styles.rowMain}>
                        <span className={styles.rowTitle}>{c.name}</span>
                        <span className={styles.rowMeta}>{c.last}</span>
                      </div>
                    </div>
                    <span className={`${styles.pill} ${styles.pillNeutral}`}>
                      {c.visits}
                    </span>
                  </div>
                ))}
              </div>

              <div className={`${styles.panel} ${styles.panelGrow}`}>
                <div className={styles.rowLead}>
                  <span className={styles.avatar}>CM</span>
                  <div className={styles.rowMain}>
                    <span className={styles.rowTitle}>Camila Morales</span>
                    <span className={styles.rowMeta}>
                      {isEs ? "Cliente frecuente · Sofía M." : "Regular · Sofía M."}
                    </span>
                  </div>
                </div>
                <div className={styles.summaryRow}>
                  <span>{isEs ? "Fórmula guardada" : "Saved formula"}</span>
                  <strong>7.1 + 20 vol</strong>
                </div>
                <div className={styles.summaryRow}>
                  <span>{isEs ? "Próximo turno" : "Next visit"}</span>
                  <strong>{isEs ? "Hoy 10:00" : "Today 10:00"}</strong>
                </div>
                <div className={styles.summaryRow}>
                  <span>{isEs ? "Retención" : "Retention"}</span>
                  <strong>{isEs ? "Cada 30 días" : "Every 30 days"}</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.list}>
              {clients.map((c) => (
                <div key={c.name} className={styles.row}>
                  <div className={styles.rowLead}>
                    <span className={styles.avatar}>{c.initials}</span>
                    <div className={styles.rowMain}>
                      <span className={styles.rowTitle}>{c.name}</span>
                      <span className={styles.rowMeta}>{c.last}</span>
                    </div>
                  </div>
                  <span className={`${styles.pill} ${styles.pillNeutral}`}>
                    {c.visits}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    // beauty -> payouts
    const staff = [
      { name: "Sofía M.", rate: "40%", services: 24, amount: "$184.000", pct: 86 },
      { name: "Camila R.", rate: "35%", services: 19, amount: "$142.500", pct: 68 },
      { name: "Micaela L.", rate: "35%", services: 16, amount: "$118.200", pct: 56 },
    ];

    return (
      <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
        <div className={styles.appHeader}>
          <div>
            <h4 className={styles.appTitle}>
              {isEs ? "Comisiones semanales" : "Weekly Payouts"}
            </h4>
            {isDesktop && (
              <p className={styles.appSubtitle}>
                {isEs ? "Calculadas automáticamente por servicio" : "Calculated automatically per service"}
              </p>
            )}
          </div>
          <span className={`${styles.pill} ${styles.pillSuccess}`}>
            {isEs ? "Al día" : "Synced"}
          </span>
        </div>

        {isDesktop ? (
          <div className={styles.desktopGrid}>
            <div className={`${styles.panel} ${styles.panelGrow}`}>
              <div className={styles.barGroup}>
                {staff.map((s) => (
                  <div key={s.name} className={styles.barRow}>
                    <div className={styles.barMeta}>
                      <span>
                        {s.name} · {s.services} {isEs ? "serv." : "appts"} ({s.rate})
                      </span>
                      <span className="tabular">{s.amount}</span>
                    </div>
                    <div className={styles.track}>
                      <div
                        className={`${styles.fill} ${styles.fillAccent}`}
                        style={{ width: `${s.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${styles.panel} ${styles.panelGrow}`}>
              <div>
                <span className={styles.kpiLabel}>
                  {isEs ? "Total a liquidar" : "Total payroll"}
                </span>
                <div className={`${styles.heroFigure} tabular`}>$444.700</div>
              </div>
              <div className={styles.summaryRow}>
                <span>{isEs ? "Servicios semana" : "Weekly services"}</span>
                <strong className="tabular">59</strong>
              </div>
              <div className={styles.summaryRow}>
                <span>{isEs ? "Tiempo ahorrado" : "Time saved"}</span>
                <strong>{isEs ? "5 hs/sem" : "5 hrs/wk"}</strong>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className={styles.panel}>
              <span className={styles.kpiLabel}>
                {isEs ? "Liquidación semana" : "Weekly total"}
              </span>
              <span className={`${styles.heroFigure} tabular`}>$444.700</span>
            </div>
            <div className={`${styles.panel} ${styles.panelGrow}`}>
              <div className={styles.barGroup}>
                {staff.map((s) => (
                  <div key={s.name} className={styles.barRow}>
                    <div className={styles.barMeta}>
                      <span>
                        {s.name} ({s.rate})
                      </span>
                      <span className="tabular">{s.amount}</span>
                    </div>
                    <div className={styles.track}>
                      <div
                        className={`${styles.fill} ${styles.fillAccent}`}
                        style={{ width: `${s.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    );
  }

  // =========================================================================
  // 3. INVERSIONES (portfolio | assets | activity)
  // =========================================================================
  if (tabId === "portfolio") {
    const series = PORTFOLIO_SERIES[portfolioRange];
    const ranges: { key: PortfolioRange; label: string }[] = [
      { key: "3M", label: "3M" },
      { key: "6M", label: "6M" },
      { key: "1Y", label: isEs ? "1A" : "1Y" },
    ];
    const gradId = `inv-grad-${mode}-${portfolioRange}`;

    return (
      <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
        <div className={styles.appHeader}>
          <div>
            <h4 className={styles.appTitle}>
              {isEs ? "Cartera total" : "Total Portfolio"}
            </h4>
            {isDesktop && (
              <p className={styles.appSubtitle}>
                {isEs ? series.gainEs : series.gainEn}
              </p>
            )}
          </div>
          <div className={styles.rangeSwitch} role="group" aria-label="Timeframe">
            {ranges.map((r) => (
              <button
                key={r.key}
                type="button"
                onClick={() => setPortfolioRange(r.key)}
                className={`${styles.rangeBtn} ${
                  portfolioRange === r.key ? styles.rangeBtnActive : ""
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {isDesktop ? (
          <div className={styles.desktopGrid}>
            <div className={`${styles.panel} ${styles.panelGrow}`}>
              <div className={styles.appHeader}>
                <span className={`${styles.heroFigure} tabular`}>US$ 48.250</span>
                <span className={`${styles.pill} ${styles.pillSuccess} tabular`}>
                  {series.delta}
                </span>
              </div>
              <svg
                viewBox="0 0 240 68"
                preserveAspectRatio="none"
                className={styles.sparkline}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={series.area} fill={`url(#${gradId})`} />
                <path
                  d={series.line}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="236" cy={series.endY} r="3.6" fill="var(--accent)" />
              </svg>
            </div>

            <div className={`${styles.panel} ${styles.panelGrow}`}>
              <span className={styles.kpiLabel}>
                {isEs ? "Distribución actual" : "Current allocation"}
              </span>
              <div className={styles.barGroup}>
                <div className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span>{isEs ? "Renta fija" : "Fixed income"}</span>
                    <span className="tabular">45%</span>
                  </div>
                  <div className={styles.track}>
                    <div className={`${styles.fill} ${styles.fillAccent}`} style={{ width: "45%" }} />
                  </div>
                </div>
                <div className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span>{isEs ? "Acciones / ETF" : "Equities / ETF"}</span>
                    <span className="tabular">35%</span>
                  </div>
                  <div className={styles.track}>
                    <div className={`${styles.fill} ${styles.fillSuccess}`} style={{ width: "35%" }} />
                  </div>
                </div>
                <div className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span>{isEs ? "Liquidez USD" : "USD Cash"}</span>
                    <span className="tabular">20%</span>
                  </div>
                  <div className={styles.track}>
                    <div className={`${styles.fill} ${styles.fillAccent}`} style={{ width: "20%" }} />
                  </div>
                </div>
              </div>
              <p className={styles.hintLine}>
                {isEs ? "Cambiá el período (3M / 6M / 1A)." : "Switch timeframe (3M / 6M / 1Y)."}
              </p>
            </div>
          </div>
        ) : (
          <div className={`${styles.panel} ${styles.panelGrow}`}>
            <div className={styles.appHeader}>
              <span className={`${styles.heroFigure} tabular`}>US$ 48.250</span>
              <span className={`${styles.pill} ${styles.pillSuccess} tabular`}>
                {series.delta}
              </span>
            </div>
            <svg
              viewBox="0 0 240 68"
              preserveAspectRatio="none"
              className={styles.sparkline}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={series.area} fill={`url(#${gradId})`} />
              <path
                d={series.line}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <circle cx="236" cy={series.endY} r="3.4" fill="var(--accent)" />
            </svg>
            <div className={styles.mixGrid}>
              <div className={styles.mixItem}>
                <span className={styles.mixLabel}>
                  {isEs ? "Renta fija" : "Fixed inc."}
                </span>
                <span className={`${styles.mixValue} tabular`}>45%</span>
              </div>
              <div className={styles.mixItem}>
                <span className={styles.mixLabel}>
                  {isEs ? "Acciones" : "Equities"}
                </span>
                <span className={`${styles.mixValue} tabular`}>35%</span>
              </div>
              <div className={styles.mixItem}>
                <span className={styles.mixLabel}>
                  {isEs ? "Liquidez" : "Cash"}
                </span>
                <span className={`${styles.mixValue} tabular`}>20%</span>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (tabId === "assets") {
    const holdings = [
      { code: "SPY", name: "S&P 500 ETF", share: "35%", value: "US$ 16.888", ret: "+18,2%" },
      { code: "UST", name: isEs ? "Bonos del Tesoro" : "US Treasuries", share: "30%", value: "US$ 14.475", ret: "+5,4%" },
      { code: "CORP", name: isEs ? "ON Corporativas" : "Corp. Bonds", share: "15%", value: "US$ 7.237", ret: "+8,1%" },
      { code: "USD", name: isEs ? "Liquidez USD" : "USD Liquidity", share: "20%", value: "US$ 9.650", ret: "+4,2%" },
    ];

    return (
      <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
        <div className={styles.appHeader}>
          <div>
            <h4 className={styles.appTitle}>
              {isEs ? "Activos en cartera" : "Portfolio Holdings"}
            </h4>
            {isDesktop && (
              <p className={styles.appSubtitle}>
                {isEs ? "Valuación consolidada en dólares" : "Consolidated USD valuation"}
              </p>
            )}
          </div>
          <span className={`${styles.pill} ${styles.pillNeutral}`}>
            {isEs ? "4 instrumentos" : "4 holdings"}
          </span>
        </div>

        {isDesktop ? (
          <div className={styles.desktopGrid}>
            <div className={styles.list}>
              {holdings.map((h) => (
                <div key={h.code} className={styles.row}>
                  <div className={styles.rowLead}>
                    <span className={styles.rowCode}>{h.code}</span>
                    <div className={styles.rowMain}>
                      <span className={styles.rowTitle}>{h.name}</span>
                      <span className={styles.rowMeta}>
                        {h.share} · {h.value}
                      </span>
                    </div>
                  </div>
                  <span className={`${styles.pill} ${styles.pillSuccess} tabular`}>
                    {h.ret}
                  </span>
                </div>
              ))}
            </div>

            <div className={`${styles.panel} ${styles.panelGrow}`}>
              <span className={styles.kpiLabel}>
                {isEs ? "Exposición por moneda" : "Currency exposure"}
              </span>
              <div className={styles.barGroup}>
                <div className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span>USD</span>
                    <span className="tabular">88%</span>
                  </div>
                  <div className={styles.track}>
                    <div className={`${styles.fill} ${styles.fillAccent}`} style={{ width: "88%" }} />
                  </div>
                </div>
                <div className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span>ARS</span>
                    <span className="tabular">12%</span>
                  </div>
                  <div className={styles.track}>
                    <div className={`${styles.fill} ${styles.fillSuccess}`} style={{ width: "12%" }} />
                  </div>
                </div>
              </div>
              <div className={styles.summaryRow}>
                <span>{isEs ? "Cuentas unificadas" : "Unified accounts"}</span>
                <strong>3 brokers</strong>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.list}>
            {holdings.map((h) => (
              <div key={h.code} className={styles.row}>
                <div className={styles.rowLead}>
                  <span className={styles.rowCode}>{h.code}</span>
                  <div className={styles.rowMain}>
                    <span className={styles.rowTitle}>{h.name}</span>
                    <span className={styles.rowMeta}>{h.share}</span>
                  </div>
                </div>
                <span className={`${styles.pill} ${styles.pillSuccess} tabular`}>
                  {h.ret}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // investments -> activity
  const moves = [
    {
      title: isEs ? "Aporte mensual" : "Monthly deposit",
      date: isEs ? "14 Mar · Cuenta USD" : "Mar 14 · USD Account",
      amount: "+US$ 1.500",
      positive: true,
    },
    {
      title: isEs ? "Dividendo S&P 500" : "S&P 500 Dividend",
      date: isEs ? "10 Mar · Rendimiento" : "Mar 10 · Yield",
      amount: "+US$ 185",
      positive: true,
    },
    {
      title: isEs ? "Compra Bonos UST" : "UST Bond Purchase",
      date: isEs ? "04 Mar · Rebalanceo" : "Mar 04 · Rebalance",
      amount: "US$ 2.000",
      positive: false,
    },
    {
      title: isEs ? "Retiro parcial" : "Partial withdrawal",
      date: isEs ? "28 Feb · Banco" : "Feb 28 · Bank",
      amount: "-US$ 600",
      positive: false,
    },
  ];

  return (
    <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
      <div className={styles.appHeader}>
        <div>
          <h4 className={styles.appTitle}>
            {isEs ? "Movimientos" : "Recent Activity"}
          </h4>
          {isDesktop && (
            <p className={styles.appSubtitle}>
              {isEs ? "Aportes, dividendos y retiros registrados" : "Deposits, dividends & withdrawals log"}
            </p>
          )}
        </div>
        <span className={`${styles.pill} ${styles.pillNeutral}`}>
          {isEs ? "1 clic PDF" : "1-click PDF"}
        </span>
      </div>

      {isDesktop ? (
        <div className={styles.desktopGrid}>
          <div className={styles.list}>
            {moves.map((m) => (
              <div key={m.title} className={styles.row}>
                <div className={styles.rowMain}>
                  <span className={styles.rowTitle}>{m.title}</span>
                  <span className={styles.rowMeta}>{m.date}</span>
                </div>
                <span
                  className={`${styles.rowAmount} tabular ${
                    m.positive ? styles.amountPositive : styles.amountNegative
                  }`}
                >
                  {m.amount}
                </span>
              </div>
            ))}
          </div>

          <div className={`${styles.panel} ${styles.panelGrow}`}>
            <span className={styles.kpiLabel}>
              {isEs ? "Flujo neto del trimestre" : "Quarterly net flow"}
            </span>
            <div className={`${styles.heroFigure} tabular`}>+US$ 4.790</div>
            <div className={styles.summaryRow}>
              <span>{isEs ? "Aportes" : "Deposits"}</span>
              <strong className="tabular">+US$ 4.500</strong>
            </div>
            <div className={styles.summaryRow}>
              <span>{isEs ? "Rendimientos" : "Dividends"}</span>
              <strong className="tabular">+US$ 890</strong>
            </div>
            <div className={styles.summaryRow}>
              <span>{isEs ? "Retiros" : "Withdrawals"}</span>
              <strong className="tabular">-US$ 600</strong>
            </div>
          </div>
        </div>
      ) : (
        <div className={styles.list}>
          {moves.map((m) => (
            <div key={m.title} className={styles.row}>
              <div className={styles.rowMain}>
                <span className={styles.rowTitle}>{m.title}</span>
                <span className={styles.rowMeta}>{m.date}</span>
              </div>
              <span
                className={`${styles.rowAmount} tabular ${
                  m.positive ? styles.amountPositive : styles.amountNegative
                }`}
              >
                {m.amount}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CaseAppScreen;
