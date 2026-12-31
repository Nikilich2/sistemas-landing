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
  const [valoraCurrency, setValoraCurrency] = useState<"ARS" | "USD">("ARS");

  if (imageSrc && imageSrc.trim().length > 0) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={imageSrc} alt={alt} className={styles.screenshotImg} />
    );
  }

  const rootClass = `${styles.screen} ${isDesktop ? styles.screenDesktop : ""}`;

  // =========================================================================
  // 1. CALU · CAFETERÍA (orders | tables | menu | cash)
  // =========================================================================
  if (caseId === "cafe") {
    if (tabId === "orders") {
      const orders = [
        {
          id: "104",
          items: isEs ? "2× Flat White · Cookies nuez" : "2× Flat White · Walnut Cookie",
          channel: isEs ? "Mesa 4" : "Table 4",
          total: "$9.800",
        },
        {
          id: "105",
          items: isEs ? "Latte + Sanguche de Chipa" : "Latte + Chipa Sandwich",
          channel: isEs ? "Mesa 2" : "Table 2",
          total: "$9.400",
        },
        {
          id: "106",
          items: isEs ? "Cold Brew · Alfajor Oreo" : "Cold Brew · Oreo Alfajor",
          channel: isEs ? "Sin mesa" : "Counter",
          total: "$6.900",
        },
        {
          id: "107",
          items: isEs ? "Capuccino + Roll Provenzal" : "Cappuccino + Savory Roll",
          channel: isEs ? "Mesa 1" : "Table 1",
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
                {isEs ? "Calu · Pedidos activos" : "Calu · Active Orders"}
              </h4>
              {isDesktop && (
                <p className={styles.appSubtitle}>
                  {isEs
                    ? "Comandas sincronizadas entre salón, barra y cocina"
                    : "Live orders synced across floor, bar, and kitchen"}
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
                      {isReady ? (isEs ? "Listo" : "Ready") : "Prep."}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    if (tabId === "tables") {
      const tables = [
        { id: "104", name: isEs ? "Mesa 1 · Salón" : "Table 1 · Main", detail: isEs ? "2 pers. · Comanda #107" : "2 guests · Order #107", total: "$7.600" },
        { id: "105", name: isEs ? "Mesa 2 · Salón" : "Table 2 · Main", detail: isEs ? "3 pers. · Comanda #105" : "3 guests · Order #105", total: "$9.400" },
        { id: "106", name: isEs ? "Mesa 4 · Central" : "Table 4 · Center", detail: isEs ? "4 pers. · Comanda #104" : "4 guests · Order #104", total: "$9.800" },
        { id: "107", name: isEs ? "Mesa 8 · Ventana" : "Table 8 · Window", detail: isEs ? "Disponible para abrir" : "Available to seat", total: "$0" },
      ];
      const occupiedCount = Object.values(readyOrders).filter(Boolean).length;
      const toggleTable = (id: string) =>
        setReadyOrders((prev) => ({ ...prev, [id]: !prev[id] }));

      return (
        <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
          <div className={styles.appHeader}>
            <div>
              <h4 className={styles.appTitle}>
                {isEs ? "Calu · Salón principal" : "Calu · Main Floor Plan"}
              </h4>
              {isDesktop && (
                <p className={styles.appSubtitle}>
                  {isEs
                    ? "Plano visual con 9 mesas y apertura de comanda en un toque"
                    : "Visual 9-table floor plan with one-tap order opening"}
                </p>
              )}
            </div>
            <span className={`${styles.pill} ${styles.pillNeutral}`}>
              {occupiedCount}/9 {isEs ? "ocupadas" : "occupied"}
            </span>
          </div>

          {isDesktop ? (
            <div className={styles.desktopGrid}>
              <div className={styles.desktopCol}>
                <div className={styles.list}>
                  {tables.map((tb) => {
                    const isOccupied = Boolean(readyOrders[tb.id]);
                    return (
                      <button
                        key={tb.id}
                        type="button"
                        onClick={() => toggleTable(tb.id)}
                        className={styles.rowButton}
                      >
                        <div className={styles.rowMain}>
                          <span className={styles.rowTitle}>{tb.name}</span>
                          <span className={styles.rowMeta}>
                            {isOccupied ? tb.detail : isEs ? "Lista para abrir comanda" : "Ready to open tab"}
                          </span>
                        </div>
                        <span
                          className={`${styles.pill} ${
                            isOccupied ? styles.pillAccent : styles.pillSuccess
                          }`}
                        >
                          {isOccupied
                            ? isEs
                              ? "Ocupada"
                              : "Seated"
                            : isEs
                              ? "Libre"
                              : "Free"}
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
                      {isEs ? "Mesas totales" : "Total tables"}
                    </span>
                    <span className={`${styles.kpiValue} tabular`}>9</span>
                  </div>
                  <div className={styles.kpiCard}>
                    <span className={styles.kpiLabel}>
                      {isEs ? "Sin mesa / Barra" : "Counter tabs"}
                    </span>
                    <span className={`${styles.kpiValue} tabular`}>3</span>
                  </div>
                </div>
                <div className={`${styles.panel} ${styles.panelGrow}`}>
                  <div className={styles.summaryRow}>
                    <span>{isEs ? "Salones activos" : "Active rooms"}</span>
                    <strong>{isEs ? "Salón + Patio" : "Main + Patio"}</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>{isEs ? "Rotación promedio" : "Avg table turn"}</span>
                    <strong className="tabular">38 min</strong>
                  </div>
                  <p className={styles.hintLine}>
                    {isEs
                      ? "Tocá una mesa para alternar entre libre y ocupada."
                      : "Click a table to toggle between free and seated."}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.list}>
              {tables.map((tb) => {
                const isOccupied = Boolean(readyOrders[tb.id]);
                return (
                  <button
                    key={tb.id}
                    type="button"
                    onClick={() => toggleTable(tb.id)}
                    className={styles.rowButton}
                  >
                    <div className={styles.rowMain}>
                      <span className={styles.rowTitle}>{tb.name}</span>
                      <span className={styles.rowMeta}>{tb.total}</span>
                    </div>
                    <span
                      className={`${styles.pill} ${
                        isOccupied ? styles.pillAccent : styles.pillSuccess
                      }`}
                    >
                      {isOccupied ? (isEs ? "Ocup." : "Busy") : isEs ? "Libre" : "Free"}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    if (tabId === "cash") {
      const methods = [
        { label: isEs ? "Transferencia" : "Bank Transfer", pct: 46, amount: "$223.790" },
        { label: isEs ? "Débito / Postnet" : "Debit / Card", pct: 36, amount: "$175.140" },
        { label: isEs ? "Efectivo" : "Cash", pct: 18, amount: "$87.570" },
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
                {isEs ? "Calu · Caja del día" : "Calu · Daily Register"}
              </h4>
              {isDesktop && (
                <p className={styles.appSubtitle}>
                  {isEs ? "Resumen por medio de pago, caja chica y exportación CSV" : "Payment split, petty cash & CSV export"}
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
                      {isEs ? "Cobrado hoy" : "Collected today"}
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
                  <strong>{isEs ? "4 min · Exporta CSV" : "4 min · CSV export"}</strong>
                </div>
              </div>
            </div>
          ) : (
            <div className={`${styles.panel} ${styles.panelGrow}`}>
              <span className={styles.kpiLabel}>
                {isEs ? "Cobrado hoy" : "Today's total"}
              </span>
              <span className={`${styles.heroFigure} tabular`}>$486.500</span>
            </div>
          )}
        </div>
      );
    }

    // cafe -> menu (Carta del día, Recetas e Insumos)
    const menuItems = [
      { name: isEs ? "Cookies chocolate y nuez" : "Chocolate Walnut Cookie", price: "$2.800", stock: "2 u.", level: 24, low: true },
      { name: isEs ? "Alfajor Oreo · Sin Gluten" : "Oreo Alfajor · GF", price: "$3.000", stock: "2 u.", level: 24, low: true },
      { name: isEs ? "Sanguche de Chipa Vegano" : "Vegan Chipa Sandwich", price: "$6.000", stock: "3 u.", level: 45, low: false },
      { name: isEs ? "Roll Provenzal y Cebolla" : "Herbed Onion Roll", price: "$3.000", stock: isEs ? "Última" : "Last 1", level: 12, low: true },
    ];

    return (
      <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
        <div className={styles.appHeader}>
          <div>
            <h4 className={styles.appTitle}>
              {isEs ? "Calu · Carta del día" : "Calu · Daily Menu & Stock"}
            </h4>
            {isDesktop && (
              <p className={styles.appSubtitle}>
                {isEs ? "35 productos hoy · 61 recetas · Stock en vivo por unidad" : "35 daily items · 61 recipes · Live unit stock"}
              </p>
            )}
          </div>
          <span className={`${styles.pill} ${styles.pillDanger}`}>
            {isEs ? "9 bajos" : "9 low"}
          </span>
        </div>

        {isDesktop ? (
          <div className={styles.desktopGrid}>
            <div className={styles.list}>
              {menuItems.map((item) => (
                <div key={item.name} className={styles.row}>
                  <div className={styles.rowMain}>
                    <span className={styles.rowTitle}>{item.name}</span>
                    <span className={styles.rowMeta}>{item.price}</span>
                  </div>
                  <span
                    className={`${styles.pill} ${
                      item.low ? styles.pillDanger : styles.pillSuccess
                    }`}
                  >
                    {item.stock}
                  </span>
                </div>
              ))}
            </div>

            <div className={styles.desktopCol}>
              <div className={styles.kpiPair}>
                <div className={styles.kpiCard}>
                  <span className={styles.kpiLabel}>
                    {isEs ? "Carta hoy" : "Today's menu"}
                  </span>
                  <span className={`${styles.kpiValue} tabular`}>35</span>
                </div>
                <div className={styles.kpiCard}>
                  <span className={styles.kpiLabel}>
                    {isEs ? "Recetas" : "Recipes"}
                  </span>
                  <span className={`${styles.kpiValue} tabular`}>61</span>
                </div>
              </div>
              <div className={`${styles.panel} ${styles.panelGrow}`}>
                <div className={styles.summaryRow}>
                  <span>{isEs ? "Descuento al vender" : "Auto deduction"}</span>
                  <strong>{isEs ? "Por unidad y receta" : "Per unit & recipe"}</strong>
                </div>
                <div className={styles.summaryRow}>
                  <span>{isEs ? "Categorías activas" : "Active categories"}</span>
                  <strong>{isEs ? "Sin Gluten · Salado · Café" : "GF · Savory · Coffee"}</strong>
                </div>
                <div className={styles.summaryRow}>
                  <span>{isEs ? "Quiebres del mes" : "Monthly stockouts"}</span>
                  <strong>0</strong>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className={styles.list}>
            {menuItems.map((item) => (
              <div key={item.name} className={styles.row}>
                <div className={styles.rowMain}>
                  <span className={styles.rowTitle}>{item.name}</span>
                  <span className={styles.rowMeta}>{item.price}</span>
                </div>
                <span
                  className={`${styles.pill} ${
                    item.low ? styles.pillDanger : styles.pillSuccess
                  }`}
                >
                  {item.stock}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 2. AURORA · ESTÉTICA (calendar | clients | treatments | supplies)
  // =========================================================================
  if (caseId === "beauty") {
    if (tabId === "calendar") {
      const appts = [
        {
          id: "a1",
          time: "10:00",
          service: isEs ? "Hidratación Ác. Hialurónico · Camila" : "Hyaluronic Hydration · Camila",
          pro: isEs ? "45 min · $27.000" : "45 min · $27,000",
        },
        {
          id: "a2",
          time: "11:30",
          service: isEs ? "Limpieza Facial Profunda · Lucía" : "Deep Facial Cleansing · Lucía",
          pro: isEs ? "1 h · $26.000" : "1 h · $26,000",
        },
        {
          id: "a3",
          time: "14:00",
          service: isEs ? "Mesoterapia Vitamina C · Valentina" : "Vitamin C Mesotherapy · Valentina",
          pro: isEs ? "1 h · $33.000" : "1 h · $33,000",
        },
        {
          id: "a4",
          time: "16:00",
          service: isEs ? "Peeling Mandélico 30% · Florencia" : "Mandelic Peel 30% · Florencia",
          pro: isEs ? "45 min · $27.000" : "45 min · $27,000",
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
                {isEs ? "Aurora · Agenda de hoy" : "Aurora · Today's Schedule"}
              </h4>
              {isDesktop && (
                <p className={styles.appSubtitle}>
                  {isEs
                    ? "Vista diaria y mensual con recordatorios automáticos"
                    : "Daily & monthly view with automatic reminders"}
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
                    <span>{isEs ? "Próximo espacio libre" : "Next open slot"}</span>
                    <strong>17:30</strong>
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
          initials: "AF",
          name: "Ana Fernández",
          last: isEs ? "Hidratación Ác. Hialurónico" : "Hyaluronic Hydration",
          visits: isEs ? "12 visitas" : "12 visits",
        },
        {
          initials: "CG",
          name: "Camila Gómez",
          last: isEs ? "Limpieza Facial Profunda" : "Deep Facial Cleansing",
          visits: isEs ? "8 visitas" : "8 visits",
        },
        {
          initials: "LM",
          name: "Lucía Martínez",
          last: isEs ? "Mesoterapia Vitamina C" : "Vitamin C Mesotherapy",
          visits: isEs ? "5 visitas" : "5 visits",
        },
      ];

      return (
        <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
          <div className={styles.appHeader}>
            <div>
              <h4 className={styles.appTitle}>
                {isEs ? "Aurora · Clientes" : "Aurora · Client Directory"}
              </h4>
              {isDesktop && (
                <p className={styles.appSubtitle}>
                  {isEs ? "Historial de sesiones, piel y contacto rápido" : "Session history, skin notes & quick contact"}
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
                  <span className={styles.avatar}>AF</span>
                  <div className={styles.rowMain}>
                    <span className={styles.rowTitle}>Ana Fernández</span>
                    <span className={styles.rowMeta}>
                      {isEs ? "Ficha clínica activa" : "Active client card"}
                    </span>
                  </div>
                </div>
                <div className={styles.summaryRow}>
                  <span>{isEs ? "Último tratamiento" : "Last treatment"}</span>
                  <strong>{isEs ? "Hidratación Ác. Hialurónico" : "Hyaluronic Hydration"}</strong>
                </div>
                <div className={styles.summaryRow}>
                  <span>{isEs ? "Próximo turno" : "Next visit"}</span>
                  <strong>{isEs ? "Hoy 10:00" : "Today 10:00"}</strong>
                </div>
                <div className={styles.summaryRow}>
                  <span>{isEs ? "Frecuencia" : "Cadence"}</span>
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

    if (tabId === "treatments") {
      const treatments = [
        {
          name: isEs ? "Hidratación Ác. Hialurónico" : "Hyaluronic Hydration",
          meta: isEs ? "45 min · Rinde 2 ses." : "45 min · 2 sessions left",
          price: "$27.000",
          margin: "+74%",
          low: true,
        },
        {
          name: isEs ? "Limpieza Facial Profunda" : "Deep Facial Cleansing",
          meta: isEs ? "1 h · Rinde 12 ses." : "1 h · 12 sessions left",
          price: "$26.000",
          margin: "+85%",
          low: false,
        },
        {
          name: isEs ? "Mesoterapia Vitamina C" : "Vitamin C Mesotherapy",
          meta: isEs ? "1 h · Rinde 13 ses." : "1 h · 13 sessions left",
          price: "$33.000",
          margin: "+86%",
          low: false,
        },
        {
          name: isEs ? "Peeling Mandélico 30%" : "Mandelic Peel 30%",
          meta: isEs ? "45 min · Rinde 11 ses." : "45 min · 11 sessions left",
          price: "$27.000",
          margin: "+74%",
          low: false,
        },
      ];

      return (
        <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
          <div className={styles.appHeader}>
            <div>
              <h4 className={styles.appTitle}>
                {isEs ? "Aurora · Tratamientos" : "Aurora · Treatments"}
              </h4>
              {isDesktop && (
                <p className={styles.appSubtitle}>
                  {isEs
                    ? "Precio, costo de insumos y margen real por sesión"
                    : "Pricing, supply cost, and real profit margin per session"}
                </p>
              )}
            </div>
            <span className={`${styles.pill} ${styles.pillSuccess}`}>
              {isEs ? "Margen prom. 80%" : "Avg margin 80%"}
            </span>
          </div>

          {isDesktop ? (
            <div className={styles.desktopGrid}>
              <div className={styles.list}>
                {treatments.map((tr) => (
                  <div key={tr.name} className={styles.row}>
                    <div className={styles.rowMain}>
                      <span className={styles.rowTitle}>{tr.name}</span>
                      <span className={styles.rowMeta}>{tr.meta}</span>
                    </div>
                    <div className={styles.rowLead}>
                      <span className={`${styles.rowCode} tabular`}>{tr.price}</span>
                      <span
                        className={`${styles.pill} ${
                          tr.low ? styles.pillDanger : styles.pillSuccess
                        }`}
                      >
                        {tr.margin}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.desktopCol}>
                <div className={styles.kpiPair}>
                  <div className={styles.kpiCard}>
                    <span className={styles.kpiLabel}>
                      {isEs ? "Rentabilidad" : "Top margin"}
                    </span>
                    <span className={`${styles.kpiValue} tabular`}>86%</span>
                  </div>
                  <div className={styles.kpiCard}>
                    <span className={styles.kpiLabel}>
                      {isEs ? "Activos" : "Active"}
                    </span>
                    <span className={`${styles.kpiValue} tabular`}>5</span>
                  </div>
                </div>
                <div className={`${styles.panel} ${styles.panelGrow}`}>
                  <div className={styles.summaryRow}>
                    <span>{isEs ? "Cálculo de rendimiento" : "Yield tracking"}</span>
                    <strong>{isEs ? "Automático" : "Automatic"}</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>{isEs ? "Alerta sin stock" : "Out-of-stock flag"}</span>
                    <strong>{isEs ? "En tiempo real" : "Real time"}</strong>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>{isEs ? "Ganancia neta prom." : "Avg net profit"}</span>
                    <strong className="tabular">+$23.155</strong>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.list}>
              {treatments.map((tr) => (
                <div key={tr.name} className={styles.row}>
                  <div className={styles.rowMain}>
                    <span className={styles.rowTitle}>{tr.name}</span>
                    <span className={styles.rowMeta}>{tr.price}</span>
                  </div>
                  <span className={`${styles.pill} ${styles.pillSuccess}`}>
                    {tr.margin}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      );
    }

    // beauty -> supplies (Insumos)
    const supplies = [
      {
        name: isEs ? "Ácido Hialurónico Reticulado 1%" : "Hyaluronic Acid 1%",
        qty: "8 ml",
        min: isEs ? "Mín. 20 ml" : "Min 20 ml",
        pct: 22,
        low: true,
      },
      {
        name: isEs ? "Agujas Mesoterapia 32G" : "Mesotherapy Needles 32G",
        qty: isEs ? "26 unid" : "26 pcs",
        min: isEs ? "Mín. 25 unid" : "Min 25 pcs",
        pct: 52,
        low: false,
      },
      {
        name: isEs ? "Ampollas Vitamina C Pura 20%" : "Pure Vitamin C 20% Vials",
        qty: isEs ? "16 usos" : "16 uses",
        min: isEs ? "Mín. 8 usos" : "Min 8 uses",
        pct: 74,
        low: false,
      },
      {
        name: isEs ? "Peeling Ácido Mandélico 30%" : "Mandelic Acid Peel 30%",
        qty: "55 ml",
        min: isEs ? "Mín. 20 ml" : "Min 20 ml",
        pct: 86,
        low: false,
      },
    ];

    return (
      <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
        <div className={styles.appHeader}>
          <div>
            <h4 className={styles.appTitle}>
              {isEs ? "Aurora · Insumos" : "Aurora · Supplies"}
            </h4>
            {isDesktop && (
              <p className={styles.appSubtitle}>
                {isEs
                  ? "Descuento automático por tratamiento y alerta de stock mínimo"
                  : "Auto-deducted per treatment with minimum stock alerts"}
              </p>
            )}
          </div>
          <span className={`${styles.pill} ${styles.pillDanger}`}>
            {isEs ? "1 stock bajo" : "1 low stock"}
          </span>
        </div>

        {isDesktop ? (
          <div className={styles.desktopGrid}>
            <div className={`${styles.panel} ${styles.panelGrow}`}>
              <div className={styles.barGroup}>
                {supplies.map((s) => (
                  <div key={s.name} className={styles.barRow}>
                    <div className={styles.barMeta}>
                      <span>{s.name}</span>
                      <span className={`${s.low ? styles.barWarn : ""} tabular`}>
                        {s.qty}
                      </span>
                    </div>
                    <div className={styles.track}>
                      <div
                        className={`${styles.fill} ${
                          s.low ? styles.fillDanger : styles.fillAccent
                        }`}
                        style={{ width: `${s.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`${styles.panel} ${styles.panelGrow}`}>
              <span className={styles.kpiLabel}>
                {isEs ? "Alerta activa" : "Active alert"}
              </span>
              <div className={styles.list}>
                <div className={`${styles.row} ${styles.rowInPanel}`}>
                  <div className={styles.rowMain}>
                    <span className={styles.rowTitle}>
                      {isEs ? "Ácido Hialurónico 1%" : "Hyaluronic Acid 1%"}
                    </span>
                    <span className={styles.rowMeta}>
                      {isEs ? "8 ml disponibles · Mín. 20 ml" : "8 ml left · Min 20 ml"}
                    </span>
                  </div>
                  <span className={`${styles.pill} ${styles.pillDanger}`}>
                    {isEs ? "Bajo" : "Low"}
                  </span>
                </div>
              </div>
              <div className={styles.summaryRow}>
                <span>{isEs ? "Insumos monitoreados" : "Tracked supplies"}</span>
                <strong className="tabular">8</strong>
              </div>
              <div className={styles.summaryRow}>
                <span>{isEs ? "Costo unitario" : "Unit costing"}</span>
                <strong>{isEs ? "Actualizado" : "Up to date"}</strong>
              </div>
            </div>
          </div>
        ) : (
          <div className={`${styles.panel} ${styles.panelGrow}`}>
            <div className={styles.barGroup}>
              {supplies.map((s) => (
                <div key={s.name} className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span>{s.name}</span>
                    <span className={`${s.low ? styles.barWarn : ""} tabular`}>
                      {s.qty}
                    </span>
                  </div>
                  <div className={styles.track}>
                    <div
                      className={`${styles.fill} ${
                        s.low ? styles.fillDanger : styles.fillAccent
                      }`}
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // 3. VALORA · INVERSIONES (dashboard | portfolio | activity | history | wealth)
  // =========================================================================
  if (tabId === "dashboard") {
    const isArs = valoraCurrency === "ARS";
    const series = PORTFOLIO_SERIES[portfolioRange];
    const ranges: { key: PortfolioRange; label: string }[] = [
      { key: "3M", label: "3M" },
      { key: "6M", label: "6M" },
      { key: "1Y", label: isEs ? "1A" : "1Y" },
    ];
    const gradId = `valora-dash-${mode}-${portfolioRange}`;

    return (
      <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
        <div className={styles.appHeader}>
          <div>
            <h4 className={styles.appTitle}>Valora · Dashboard</h4>
            {isDesktop && (
              <p className={styles.appSubtitle}>
                {isEs ? "MEP $1.667,50 · Actualizado hoy" : "MEP $1,667.50 · Updated today"}
              </p>
            )}
          </div>
          <div className={styles.rangeSwitch} role="group" aria-label="Currency">
            {(["ARS", "USD"] as const).map((curr) => (
              <button
                key={curr}
                type="button"
                onClick={() => setValoraCurrency(curr)}
                className={`${styles.rangeBtn} ${
                  valoraCurrency === curr ? styles.rangeBtnActive : ""
                }`}
              >
                {curr}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.desktopGrid}>
          <div className={styles.desktopCol}>
            <div className={styles.kpiPair}>
              <div className={styles.kpiCard}>
                <span className={styles.kpiLabel}>
                  {isEs ? "Total Invertido" : "Total Invested"}
                </span>
                <span className={`${styles.kpiValue} tabular`}>
                  {isArs ? "$3.076.333" : "US$ 1.845"}
                </span>
              </div>
              <div className={styles.kpiCard}>
                <span className={styles.kpiLabel}>
                  {isEs ? "Ganancia Tenencias" : "Holdings Gain"}
                </span>
                <span className={`${styles.kpiValue} ${styles.amountPositive} tabular`}>
                  {isArs ? "+$355.153" : "+US$ 213"}
                </span>
              </div>
            </div>

            <div className={styles.kpiPair}>
              <div className={styles.kpiCard}>
                <span className={styles.kpiLabel}>
                  {isEs ? "Fondo Emergencia" : "Emergency Fund"}
                </span>
                <span className={`${styles.kpiValue} tabular`}>
                  {isArs ? "$1.172.859" : "US$ 703"}
                </span>
              </div>
              <div className={styles.kpiCard}>
                <span className={styles.kpiLabel}>
                  {isEs ? "Patrimonio Neto" : "Net Worth"}
                </span>
                <span className={`${styles.kpiValue} tabular`}>
                  {isArs ? "$7.752.978" : "US$ 4.650"}
                </span>
              </div>
            </div>

            <p className={styles.hintLine}>
              {isEs
                ? "Alterná entre ARS y USD en un clic."
                : "Switch between ARS and USD in one click."}
            </p>
          </div>

          <div className={`${styles.panel} ${styles.panelGrow}`}>
            <div className={styles.appHeader}>
              <div>
                <span className={styles.kpiLabel}>
                  {isEs ? "Evolución · Total Cartera" : "Evolution · Portfolio"}
                </span>
                <div className={`${styles.kpiValue} tabular`}>
                  {isArs ? "$4.249.192" : "US$ 2.548"}
                </div>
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
            <div className={styles.summaryRow}>
              <span>{isEs ? "Rendimiento período" : "Period return"}</span>
              <strong className={`${styles.amountPositive} tabular`}>
                {series.delta}
              </strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tabId === "portfolio" || tabId === "assets") {
    const holdings = [
      { code: "SPY", name: "CEDEAR S&P 500", share: "38%", value: "$1.168.900", ret: "+14,2%" },
      { code: "AL30", name: isEs ? "Bonos Soberanos" : "Sovereign Bonds", share: "24%", value: "$738.320", ret: "+9,8%" },
      { code: "ON", name: isEs ? "ON Corporativas USD" : "USD Corp. Bonds", share: "20%", value: "$615.266", ret: "+7,6%" },
      { code: "FCI", name: isEs ? "Fondo Money Market" : "Money Market Fund", share: "18%", value: "$553.847", ret: "+4,1%" },
    ];

    return (
      <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
        <div className={styles.appHeader}>
          <div>
            <h4 className={styles.appTitle}>
              {isEs ? "Valora · Cartera" : "Valora · Portfolio"}
            </h4>
            {isDesktop && (
              <p className={styles.appSubtitle}>
                {isEs ? "Tenencias activas valuadas en ARS y USD MEP" : "Active holdings valued in ARS & USD MEP"}
              </p>
            )}
          </div>
          <span className={`${styles.pill} ${styles.pillSuccess} tabular`}>
            +9,12%
          </span>
        </div>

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
                  <span>USD / CEDEAR</span>
                  <span className="tabular">68%</span>
                </div>
                <div className={styles.track}>
                  <div className={`${styles.fill} ${styles.fillAccent}`} style={{ width: "68%" }} />
                </div>
              </div>
              <div className={styles.barRow}>
                <div className={styles.barMeta}>
                  <span>ARS / FCI</span>
                  <span className="tabular">32%</span>
                </div>
                <div className={styles.track}>
                  <div className={`${styles.fill} ${styles.fillSuccess}`} style={{ width: "32%" }} />
                </div>
              </div>
            </div>
            <div className={styles.summaryRow}>
              <span>{isEs ? "Total invertido" : "Total invested"}</span>
              <strong className="tabular">$3.076.333</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tabId === "history") {
    const months = [
      {
        month: isEs ? "Octubre '26" : "October '26",
        meta: isEs ? "IPC +2,7%" : "CPI +2.7%",
        perf: "+4,8%",
        real: "+2,1% real",
      },
      {
        month: isEs ? "Septiembre '26" : "September '26",
        meta: isEs ? "IPC +3,1%" : "CPI +3.1%",
        perf: "+5,2%",
        real: "+2,0% real",
      },
      {
        month: isEs ? "Agosto '26" : "August '26",
        meta: isEs ? "IPC +3,4%" : "CPI +3.4%",
        perf: "+3,9%",
        real: "+0,5% real",
      },
      {
        month: isEs ? "Julio '26" : "July '26",
        meta: isEs ? "IPC +3,8%" : "CPI +3.8%",
        perf: "+6,1%",
        real: "+2,2% real",
      },
    ];

    return (
      <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
        <div className={styles.appHeader}>
          <div>
            <h4 className={styles.appTitle}>
              {isEs ? "Historial · Rendimiento vs. IPC" : "History · Returns vs. CPI"}
            </h4>
            {isDesktop && (
              <p className={styles.appSubtitle}>
                {isEs ? "Comparativa mensual contra inflación oficial" : "Monthly benchmark against official inflation"}
              </p>
            )}
          </div>
          <span className={`${styles.pill} ${styles.pillSuccess}`}>
            {isEs ? "Sobre IPC" : "Beats CPI"}
          </span>
        </div>

        <div className={styles.desktopGrid}>
          <div className={styles.list}>
            {months.map((m) => (
              <div key={m.month} className={styles.row}>
                <div className={styles.rowMain}>
                  <span className={styles.rowTitle}>{m.month}</span>
                  <span className={styles.rowMeta}>
                    {m.meta} · {m.real}
                  </span>
                </div>
                <span className={`${styles.pill} ${styles.pillSuccess} tabular`}>
                  {m.perf}
                </span>
              </div>
            ))}
          </div>

          <div className={`${styles.panel} ${styles.panelGrow}`}>
            <span className={styles.kpiLabel}>
              {isEs ? "Rendimiento real acumulado" : "Cumulative real return"}
            </span>
            <div className={`${styles.heroFigure} ${styles.amountPositive} tabular`}>
              +11,4%
            </div>
            <div className={styles.summaryRow}>
              <span>{isEs ? "Cartera nominal 6M" : "6M nominal return"}</span>
              <strong className="tabular">+32,6%</strong>
            </div>
            <div className={styles.summaryRow}>
              <span>{isEs ? "Inflación IPC 6M" : "6M CPI inflation"}</span>
              <strong className="tabular">+19,0%</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tabId === "wealth") {
    const blocks = [
      { label: isEs ? "Inversiones financieras" : "Financial investments", pct: 40, val: "$3.076.333" },
      { label: isEs ? "Fondo de emergencia" : "Emergency fund", pct: 15, val: "$1.172.859" },
      { label: isEs ? "Otros activos y liquidez" : "Other assets & cash", pct: 45, val: "$3.503.786" },
    ];

    return (
      <div key={`${caseId}-${tabId}-${mode}`} className={rootClass}>
        <div className={styles.appHeader}>
          <div>
            <h4 className={styles.appTitle}>
              {isEs ? "Patrimonio Neto" : "Net Worth"}
            </h4>
            {isDesktop && (
              <p className={styles.appSubtitle}>
                {isEs ? "Consolidado de activos, liquidez y pasivos" : "Consolidated assets, liquidity & liabilities"}
              </p>
            )}
          </div>
          <span className={`${styles.pill} ${styles.pillSuccess}`}>
            {isEs ? "Sin pasivos" : "Zero debt"}
          </span>
        </div>

        <div className={styles.desktopGrid}>
          <div className={`${styles.panel} ${styles.panelGrow}`}>
            <span className={styles.kpiLabel}>
              {isEs ? "Composición del patrimonio" : "Net worth breakdown"}
            </span>
            <div className={styles.barGroup}>
              {blocks.map((b) => (
                <div key={b.label} className={styles.barRow}>
                  <div className={styles.barMeta}>
                    <span>{b.label}</span>
                    <span className="tabular">{b.val}</span>
                  </div>
                  <div className={styles.track}>
                    <div
                      className={`${styles.fill} ${styles.fillAccent}`}
                      style={{ width: `${b.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={`${styles.panel} ${styles.panelGrow}`}>
            <div>
              <span className={styles.kpiLabel}>
                {isEs ? "Patrimonio neto total" : "Total net worth"}
              </span>
              <div className={`${styles.heroFigure} tabular`}>$7.752.978</div>
            </div>
            <div className={styles.summaryRow}>
              <span>{isEs ? "Equivalente USD MEP" : "USD MEP equivalent"}</span>
              <strong className="tabular">US$ 4.650</strong>
            </div>
            <div className={styles.summaryRow}>
              <span>{isEs ? "Pasivos registrados" : "Total liabilities"}</span>
              <strong className="tabular">$0</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // investments -> activity
  const moves = [
    {
      title: isEs ? "Aporte mensual" : "Monthly deposit",
      date: isEs ? "14 Oct · Cuenta MEP" : "Oct 14 · MEP Account",
      amount: "+$450.000",
      positive: true,
    },
    {
      title: isEs ? "Compra CEDEAR SPY" : "CEDEAR SPY Buy",
      date: isEs ? "10 Oct · Cartera" : "Oct 10 · Portfolio",
      amount: "$320.000",
      positive: false,
    },
    {
      title: isEs ? "Cupón ON Corporativa" : "Corp. Bond Coupon",
      date: isEs ? "04 Oct · Rendimiento" : "Oct 04 · Yield",
      amount: "+US$ 42,50",
      positive: true,
    },
    {
      title: isEs ? "Rescate Fondo FCI" : "MMF Redemption",
      date: isEs ? "28 Sep · Liquidez" : "Sep 28 · Liquidity",
      amount: "-$120.000",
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
              {isEs ? "Aportes, compras, cupones y rescates" : "Deposits, buys, coupons & withdrawals"}
            </p>
          )}
        </div>
        <span className={`${styles.pill} ${styles.pillNeutral}`}>
          {isEs ? "1 clic PDF" : "1-click PDF"}
        </span>
      </div>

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
            {isEs ? "Flujo neto del mes" : "Monthly net flow"}
          </span>
          <div className={`${styles.heroFigure} tabular`}>+$400.860</div>
          <div className={styles.summaryRow}>
            <span>{isEs ? "Aportes" : "Deposits"}</span>
            <strong className="tabular">+$450.000</strong>
          </div>
          <div className={styles.summaryRow}>
            <span>{isEs ? "Cupones / Renta" : "Coupons / Yield"}</span>
            <strong className="tabular">+$70.860</strong>
          </div>
          <div className={styles.summaryRow}>
            <span>{isEs ? "Rescates" : "Withdrawals"}</span>
            <strong className="tabular">-$120.000</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CaseAppScreen;
