"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Boxes,
  Check,
  CheckCircle2,
  FileText,
  Kanban,
  Minus,
  Plus,
  RotateCcw,
  Search,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { CrmStage } from "@/types/portfolio";
import styles from "./SystemsDemo.module.css";

type DemoTab = "stock" | "billing" | "crm";
type StockFilter = "all" | "critical" | "optimal";

interface BillingLineOverride {
  selected: boolean;
  quantity: number;
}

interface IssuedInvoiceMeta {
  receiptNumber: string;
  issuedAt: Date;
}

const CRM_STAGE_ORDER: CrmStage[] = [
  "discovery",
  "proposal",
  "negotiation",
  "closed",
];

const TAX_RATE = 0.21;

export function SystemsDemo() {
  const { t, locale } = useLanguage();

  const [activeTab, setActiveTab] = useState<DemoTab>("stock");

  // --- Stock simulator state (overrides keyed by SKU for seamless ES/EN switching) ---
  const [stockSearch, setStockSearch] = useState("");
  const [stockFilter, setStockFilter] = useState<StockFilter>("all");
  const [stockQtyOverrides, setStockQtyOverrides] = useState<
    Record<string, number>
  >({});

  // --- Billing simulator state (overrides keyed by ID for seamless ES/EN switching) ---
  const [selectedClientId, setSelectedClientId] = useState<string>(
    () => t.demo.billing.clients[0]?.id ?? "cli-metalurgica"
  );
  const [invoiceTypeOverride, setInvoiceTypeOverride] = useState<
    "A" | "B" | null
  >(null);
  const [billingLineOverrides, setBillingLineOverrides] = useState<
    Record<string, BillingLineOverride>
  >({});
  const [issuedCounter, setIssuedCounter] = useState<number>(18422);
  const [issuedMeta, setIssuedMeta] = useState<IssuedInvoiceMeta | null>(null);

  // --- CRM simulator state (overrides keyed by deal ID for seamless ES/EN switching) ---
  const [dealStageOverrides, setDealStageOverrides] = useState<
    Record<string, CrmStage>
  >({});

  const formatCurrency = useMemo(() => {
    const formatter = new Intl.NumberFormat(
      locale === "es" ? "es-AR" : "en-US",
      {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    );
    return (value: number) => formatter.format(value);
  }, [locale]);

  const formatCompactCurrency = useMemo(() => {
    const formatter = new Intl.NumberFormat(
      locale === "es" ? "es-AR" : "en-US",
      {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }
    );
    return (value: number) => formatter.format(value);
  }, [locale]);

  const formatDate = (date: Date) =>
    new Intl.DateTimeFormat(locale === "es" ? "es-AR" : "en-US", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(date);

  // =========================================================================
  // STOCK DERIVED DATA & HANDLERS
  // =========================================================================
  const stockItems = useMemo(
    () =>
      t.demo.stock.items.map((item) => ({
        ...item,
        quantity: stockQtyOverrides[item.sku] ?? item.quantity,
      })),
    [t.demo.stock.items, stockQtyOverrides]
  );

  const stockStats = useMemo(() => {
    let valuation = 0;
    let totalUnits = 0;
    let criticalCount = 0;
    for (const item of stockItems) {
      valuation += item.quantity * item.unitCost;
      totalUnits += item.quantity;
      if (item.quantity < item.minStock) {
        criticalCount += 1;
      }
    }
    return { valuation, totalUnits, criticalCount };
  }, [stockItems]);

  const filteredStockItems = useMemo(() => {
    const query = stockSearch.trim().toLowerCase();
    return stockItems.filter((item) => {
      const isCritical = item.quantity < item.minStock;
      if (stockFilter === "critical" && !isCritical) return false;
      if (stockFilter === "optimal" && isCritical) return false;
      if (!query) return true;
      return (
        item.sku.toLowerCase().includes(query) ||
        item.name.toLowerCase().includes(query) ||
        item.warehouse.toLowerCase().includes(query)
      );
    });
  }, [stockItems, stockFilter, stockSearch]);

  const handleAdjustStock = (sku: string, currentQty: number, delta: number) => {
    const nextQty = Math.max(0, currentQty + delta);
    setStockQtyOverrides((prev) => ({ ...prev, [sku]: nextQty }));
  };

  const handleResetStock = () => {
    setStockQtyOverrides({});
    setStockSearch("");
    setStockFilter("all");
  };

  // =========================================================================
  // BILLING DERIVED DATA & HANDLERS
  // =========================================================================
  const selectedClient = useMemo(
    () =>
      t.demo.billing.clients.find((c) => c.id === selectedClientId) ??
      t.demo.billing.clients[0],
    [t.demo.billing.clients, selectedClientId]
  );

  const activeInvoiceType: "A" | "B" =
    invoiceTypeOverride ?? selectedClient.defaultInvoiceType;

  const billingLines = useMemo(
    () =>
      t.demo.billing.lines.map((line) => {
        const override = billingLineOverrides[line.id];
        return {
          ...line,
          selected: override ? override.selected : line.selected,
          quantity: override ? override.quantity : line.quantity,
        };
      }),
    [t.demo.billing.lines, billingLineOverrides]
  );

  const activeBillingLines = useMemo(
    () => billingLines.filter((line) => line.selected),
    [billingLines]
  );

  const billingTotals = useMemo(() => {
    const subtotal = activeBillingLines.reduce(
      (acc, line) => acc + line.quantity * line.unitPrice,
      0
    );
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }, [activeBillingLines]);

  const handleSelectClient = (clientId: string) => {
    setSelectedClientId(clientId);
    setInvoiceTypeOverride(null);
    setIssuedMeta(null);
  };

  const handleToggleLine = (id: string, current: BillingLineOverride) => {
    setBillingLineOverrides((prev) => ({
      ...prev,
      [id]: { selected: !current.selected, quantity: current.quantity },
    }));
    setIssuedMeta(null);
  };

  const handleAdjustLineQty = (
    id: string,
    current: BillingLineOverride,
    delta: number
  ) => {
    const nextQty = Math.max(1, current.quantity + delta);
    setBillingLineOverrides((prev) => ({
      ...prev,
      [id]: { selected: true, quantity: nextQty },
    }));
    setIssuedMeta(null);
  };

  const invoicePrefix = locale === "es" ? "FC" : "INV";

  const handleIssueInvoice = () => {
    if (activeBillingLines.length === 0 || issuedMeta) return;
    const padded = String(issuedCounter).padStart(8, "0");
    setIssuedMeta({
      receiptNumber: `${invoicePrefix} ${activeInvoiceType} 0004-${padded}`,
      issuedAt: new Date(),
    });
    setIssuedCounter((prev) => prev + 1);
  };

  const handleResetBilling = () => {
    setSelectedClientId(t.demo.billing.clients[0]?.id ?? "cli-metalurgica");
    setInvoiceTypeOverride(null);
    setBillingLineOverrides({});
    setIssuedMeta(null);
  };

  // =========================================================================
  // CRM DERIVED DATA & HANDLERS
  // =========================================================================
  const crmDeals = useMemo(
    () =>
      t.demo.crm.deals.map((deal) => ({
        ...deal,
        stage: dealStageOverrides[deal.id] ?? deal.stage,
      })),
    [t.demo.crm.deals, dealStageOverrides]
  );

  const crmMetrics = useMemo(() => {
    let totalPipeline = 0;
    let weightedForecast = 0;
    let wonRevenue = 0;

    for (const deal of crmDeals) {
      const stageMeta = t.demo.crm.stages[deal.stage];
      totalPipeline += deal.amount;
      weightedForecast += deal.amount * (stageMeta.probability / 100);
      if (deal.stage === "closed") {
        wonRevenue += deal.amount;
      }
    }

    return { totalPipeline, weightedForecast, wonRevenue };
  }, [crmDeals, t.demo.crm.stages]);

  const handleAdvanceDeal = (dealId: string, currentStage: CrmStage) => {
    const idx = CRM_STAGE_ORDER.indexOf(currentStage);
    if (idx === -1 || idx >= CRM_STAGE_ORDER.length - 1) return;
    const nextStage = CRM_STAGE_ORDER[idx + 1];
    setDealStageOverrides((prev) => ({ ...prev, [dealId]: nextStage }));
  };

  const handleResetCrm = () => {
    setDealStageOverrides({});
  };

  return (
    <section
      id="demo"
      className={`section ${styles.section}`}
      aria-labelledby="demo-heading"
    >
      <div className="container">
        <header className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>{t.demo.sectionLabel}</p>
          <h2 id="demo-heading" className={styles.sectionTitle}>
            {t.demo.title}
          </h2>
          <p className={styles.sectionSubtitle}>{t.demo.subtitle}</p>
        </header>

        <div className={styles.workbench}>
          {/* Top navigation bar with 3 interactive system tabs */}
          <div className={styles.workbenchBar}>
            <div
              className={styles.tabList}
              role="tablist"
              aria-label={t.demo.title}
            >
              <button
                id="demo-tab-stock"
                type="button"
                role="tab"
                aria-selected={activeTab === "stock"}
                aria-controls="demo-panel-stock"
                className={`${styles.tabButton} ${
                  activeTab === "stock" ? styles.tabButtonActive : ""
                }`}
                onClick={() => setActiveTab("stock")}
              >
                <Boxes size={16} aria-hidden="true" />
                <span className={styles.tabLabelFull}>
                  {t.demo.tabs.stock.label}
                </span>
                <span className={styles.tabLabelShort}>
                  {t.demo.tabs.stock.short}
                </span>
              </button>

              <button
                id="demo-tab-billing"
                type="button"
                role="tab"
                aria-selected={activeTab === "billing"}
                aria-controls="demo-panel-billing"
                className={`${styles.tabButton} ${
                  activeTab === "billing" ? styles.tabButtonActive : ""
                }`}
                onClick={() => setActiveTab("billing")}
              >
                <FileText size={16} aria-hidden="true" />
                <span className={styles.tabLabelFull}>
                  {t.demo.tabs.billing.label}
                </span>
                <span className={styles.tabLabelShort}>
                  {t.demo.tabs.billing.short}
                </span>
              </button>

              <button
                id="demo-tab-crm"
                type="button"
                role="tab"
                aria-selected={activeTab === "crm"}
                aria-controls="demo-panel-crm"
                className={`${styles.tabButton} ${
                  activeTab === "crm" ? styles.tabButtonActive : ""
                }`}
                onClick={() => setActiveTab("crm")}
              >
                <Kanban size={16} aria-hidden="true" />
                <span className={styles.tabLabelFull}>
                  {t.demo.tabs.crm.label}
                </span>
                <span className={styles.tabLabelShort}>
                  {t.demo.tabs.crm.short}
                </span>
              </button>
            </div>
          </div>

          {/* ===============================================================
              TAB 1: STOCK & WAREHOUSES
             =============================================================== */}
          {activeTab === "stock" && (
            <div
              id="demo-panel-stock"
              role="tabpanel"
              aria-labelledby="demo-tab-stock"
              className={styles.panel}
            >
              {/* Live Stock KPI Strip */}
              <div className={styles.kpiRow}>
                <div className={styles.kpiCard}>
                  <span className={styles.kpiLabel}>
                    {t.demo.stock.valuationLabel}
                  </span>
                  <span className={`${styles.kpiValue} tabular`}>
                    {formatCurrency(stockStats.valuation)}
                  </span>
                </div>
                <div className={styles.kpiCard}>
                  <span className={styles.kpiLabel}>
                    {t.demo.stock.totalUnitsLabel}
                  </span>
                  <span className={`${styles.kpiValue} tabular`}>
                    {stockStats.totalUnits}
                  </span>
                </div>
                <div className={styles.kpiCard}>
                  <span className={styles.kpiLabel}>
                    {t.demo.stock.criticalCountLabel}
                  </span>
                  <span
                    className={`${styles.kpiValue} tabular ${
                      stockStats.criticalCount > 0 ? styles.kpiValueDanger : ""
                    }`}
                  >
                    {stockStats.criticalCount}
                  </span>
                </div>
              </div>

              {/* Search, filter & reset controls */}
              <div className={styles.toolbar}>
                <div className={styles.searchWrap}>
                  <Search
                    size={15}
                    className={styles.searchIcon}
                    aria-hidden="true"
                  />
                  <input
                    id="demo-stock-search"
                    type="search"
                    value={stockSearch}
                    onChange={(e) => setStockSearch(e.target.value)}
                    placeholder={t.demo.stock.searchPlaceholder}
                    aria-label={t.demo.stock.searchPlaceholder}
                    className={styles.searchInput}
                  />
                </div>

                <div className={styles.toolbarRight}>
                  <div
                    className={styles.filterGroup}
                    role="group"
                    aria-label={t.demo.stock.statusCol}
                  >
                    {(
                      [
                        { id: "all", label: t.demo.stock.filterAll },
                        { id: "critical", label: t.demo.stock.filterCritical },
                        { id: "optimal", label: t.demo.stock.filterOptimal },
                      ] as const
                    ).map((filter) => (
                      <button
                        key={filter.id}
                        type="button"
                        aria-pressed={stockFilter === filter.id}
                        onClick={() => setStockFilter(filter.id)}
                        className={`${styles.filterBtn} ${
                          stockFilter === filter.id ? styles.filterBtnActive : ""
                        }`}
                      >
                        {filter.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={handleResetStock}
                    className={styles.resetBtn}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>{t.demo.stock.resetLabel}</span>
                  </button>
                </div>
              </div>

              {/* Reorder alert banner when critical items exist */}
              {stockStats.criticalCount > 0 && (
                <div className={styles.alertBanner} role="status">
                  <AlertTriangle size={16} aria-hidden="true" />
                  <span>{t.demo.stock.reorderBanner}</span>
                </div>
              )}

              {/* Responsive inventory table */}
              <div className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th scope="col">{t.demo.stock.skuCol}</th>
                      <th scope="col">{t.demo.stock.itemCol}</th>
                      <th scope="col">{t.demo.stock.warehouseCol}</th>
                      <th scope="col">{t.demo.stock.levelCol}</th>
                      <th scope="col">{t.demo.stock.statusCol}</th>
                      <th scope="col" className={styles.alignRight}>
                        {t.demo.stock.actionsCol}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStockItems.length === 0 ? (
                      <tr>
                        <td colSpan={6} className={styles.emptyCell}>
                          {t.demo.stock.emptyState}
                        </td>
                      </tr>
                    ) : (
                      filteredStockItems.map((item) => {
                        const isCritical = item.quantity < item.minStock;
                        const fillPercent = Math.min(
                          100,
                          Math.round((item.quantity / (item.minStock * 2)) * 100)
                        );
                        return (
                          <tr key={item.sku}>
                            <td>
                              <span className={styles.skuCode}>{item.sku}</span>
                            </td>
                            <td>
                              <div className={styles.itemName}>{item.name}</div>
                              <div className={`${styles.itemCost} tabular`}>
                                {formatCurrency(item.unitCost)} / {item.unit}
                              </div>
                            </td>
                            <td className={styles.warehouseCell}>
                              {item.warehouse}
                            </td>
                            <td>
                              <div className={styles.levelCell}>
                                <div className={`${styles.levelNumbers} tabular`}>
                                  <strong>{item.quantity}</strong>
                                  <span>
                                    / {item.minStock} {item.unit}
                                  </span>
                                </div>
                                <div
                                  className={styles.progressTrack}
                                  aria-hidden="true"
                                >
                                  <div
                                    className={`${styles.progressFill} ${
                                      isCritical
                                        ? styles.progressDanger
                                        : styles.progressSuccess
                                    }`}
                                    style={{ width: `${fillPercent}%` }}
                                  />
                                </div>
                              </div>
                            </td>
                            <td>
                              <span
                                className={`${styles.statusBadge} ${
                                  isCritical
                                    ? styles.statusDanger
                                    : styles.statusSuccess
                                }`}
                              >
                                {isCritical
                                  ? t.demo.stock.statusCritical
                                  : t.demo.stock.statusOptimal}
                              </span>
                            </td>
                            <td className={styles.alignRight}>
                              <div className={styles.stepper}>
                                <button
                                  type="button"
                                  className={styles.stepperBtn}
                                  disabled={item.quantity === 0}
                                  onClick={() =>
                                    handleAdjustStock(
                                      item.sku,
                                      item.quantity,
                                      -1
                                    )
                                  }
                                  aria-label={`-1 ${item.sku}`}
                                >
                                  <Minus size={14} aria-hidden="true" />
                                </button>
                                <button
                                  type="button"
                                  className={styles.stepperBtn}
                                  onClick={() =>
                                    handleAdjustStock(
                                      item.sku,
                                      item.quantity,
                                      1
                                    )
                                  }
                                  aria-label={`+1 ${item.sku}`}
                                >
                                  <Plus size={14} aria-hidden="true" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ===============================================================
              TAB 2: BILLING & FISCAL DOCUMENTS
             =============================================================== */}
          {activeTab === "billing" && (
            <div
              id="demo-panel-billing"
              role="tabpanel"
              aria-labelledby="demo-tab-billing"
              className={styles.panel}
            >
              <div className={styles.billingGrid}>
                {/* Left Column: Controls & Line Selector */}
                <div className={styles.billingControls}>
                  <div className={styles.billingConfigRow}>
                    <div className={styles.fieldGroup}>
                      <label
                        htmlFor="demo-billing-client"
                        className={styles.fieldLabel}
                      >
                        {t.demo.billing.clientLabel}
                      </label>
                      <select
                        id="demo-billing-client"
                        value={selectedClient.id}
                        onChange={(e) => handleSelectClient(e.target.value)}
                        className={styles.selectInput}
                      >
                        {t.demo.billing.clients.map((client) => (
                          <option key={client.id} value={client.id}>
                            {client.name} ({client.taxId})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className={styles.fieldGroup}>
                      <span className={styles.fieldLabel}>
                        {t.demo.billing.invoiceTypeLabel}
                      </span>
                      <div
                        className={styles.typeToggle}
                        role="group"
                        aria-label={t.demo.billing.invoiceTypeLabel}
                      >
                        {(["A", "B"] as const).map((type) => (
                          <button
                            key={type}
                            type="button"
                            aria-pressed={activeInvoiceType === type}
                            onClick={() => {
                              setInvoiceTypeOverride(type);
                              setIssuedMeta(null);
                            }}
                            className={`${styles.typeBtn} ${
                              activeInvoiceType === type
                                ? styles.typeBtnActive
                                : ""
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className={styles.billingItemsHeader}>
                    <h3 className={styles.subHeading}>
                      {t.demo.billing.itemsTitle}
                    </h3>
                    <button
                      type="button"
                      onClick={handleResetBilling}
                      className={styles.resetBtn}
                    >
                      <RotateCcw size={14} aria-hidden="true" />
                      <span>{t.demo.billing.resetButton}</span>
                    </button>
                  </div>

                  <ul className={styles.lineList}>
                    {billingLines.map((line) => (
                      <li
                        key={line.id}
                        className={`${styles.lineRow} ${
                          line.selected ? styles.lineRowSelected : ""
                        }`}
                      >
                        <label className={styles.lineCheckLabel}>
                          <input
                            type="checkbox"
                            checked={line.selected}
                            onChange={() =>
                              handleToggleLine(line.id, {
                                selected: line.selected,
                                quantity: line.quantity,
                              })
                            }
                            className={styles.checkbox}
                          />
                          <span className={styles.lineInfo}>
                            <span className={styles.lineCode}>{line.code}</span>
                            <span className={styles.lineDesc}>
                              {line.description}
                            </span>
                          </span>
                        </label>

                        <div className={styles.lineRight}>
                          <div className={styles.stepper}>
                            <button
                              type="button"
                              className={styles.stepperBtn}
                              disabled={!line.selected || line.quantity <= 1}
                              onClick={() =>
                                handleAdjustLineQty(
                                  line.id,
                                  {
                                    selected: line.selected,
                                    quantity: line.quantity,
                                  },
                                  -1
                                )
                              }
                              aria-label={`-1 ${line.code}`}
                            >
                              <Minus size={13} aria-hidden="true" />
                            </button>
                            <span className={`${styles.qtyReadout} tabular`}>
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              className={styles.stepperBtn}
                              onClick={() =>
                                handleAdjustLineQty(
                                  line.id,
                                  {
                                    selected: line.selected,
                                    quantity: line.quantity,
                                  },
                                  1
                                )
                              }
                              aria-label={`+1 ${line.code}`}
                            >
                              <Plus size={13} aria-hidden="true" />
                            </button>
                          </div>
                          <span className={`${styles.linePrice} tabular`}>
                            {formatCurrency(line.unitPrice * line.quantity)}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Column: Live Fiscal Receipt Preview */}
                <div className={styles.receiptCard}>
                  <div className={styles.receiptHeader}>
                    <div>
                      <p className={styles.receiptEyebrow}>
                        {t.demo.billing.previewTitle}
                      </p>
                      <span
                        className={`${styles.statusBadge} ${
                          issuedMeta
                            ? styles.statusSuccess
                            : styles.statusNeutral
                        }`}
                      >
                        {issuedMeta ? (
                          <CheckCircle2 size={13} aria-hidden="true" />
                        ) : null}
                        <span>
                          {issuedMeta
                            ? t.demo.billing.issuedStatus
                            : t.demo.billing.draftStatus}
                        </span>
                      </span>
                    </div>
                    <div
                      className={styles.invoiceLetterBox}
                      aria-label={`${t.demo.billing.invoiceTypeLabel} ${activeInvoiceType}`}
                    >
                      {activeInvoiceType}
                    </div>
                  </div>

                  <div className={styles.receiptMeta}>
                    <div>
                      <span className={styles.metaKey}>
                        {t.demo.billing.receiptNumberLabel}
                      </span>
                      <span className={`${styles.metaVal} tabular`}>
                        {issuedMeta
                          ? issuedMeta.receiptNumber
                          : `${invoicePrefix} ${activeInvoiceType} ----`}
                      </span>
                    </div>
                    <div>
                      <span className={styles.metaKey}>
                        {t.demo.billing.dateLabel}
                      </span>
                      <span className={`${styles.metaVal} tabular`}>
                        {issuedMeta ? formatDate(issuedMeta.issuedAt) : "—"}
                      </span>
                    </div>
                  </div>

                  <div className={styles.receiptClient}>
                    <div className={styles.receiptClientName}>
                      {selectedClient.name}
                    </div>
                    <div className={styles.receiptClientSub}>
                      <span>{selectedClient.taxId}</span>
                      <span>·</span>
                      <span>{selectedClient.taxCondition}</span>
                    </div>
                  </div>

                  <div className={styles.receiptLines}>
                    {activeBillingLines.length === 0 ? (
                      <p className={styles.emptyReceipt}>
                        {t.demo.billing.emptyState}
                      </p>
                    ) : (
                      activeBillingLines.map((line) => (
                        <div key={line.id} className={styles.receiptLine}>
                          <span className={styles.receiptLineName}>
                            <span className={styles.receiptLineQty}>
                              {line.quantity}×
                            </span>
                            {line.description}
                          </span>
                          <span className={`${styles.receiptLineAmt} tabular`}>
                            {formatCurrency(line.quantity * line.unitPrice)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>

                  <div className={styles.receiptTotals}>
                    <div className={styles.totalRow}>
                      <span>{t.demo.billing.subtotalLabel}</span>
                      <span className="tabular">
                        {formatCurrency(billingTotals.subtotal)}
                      </span>
                    </div>
                    <div className={styles.totalRow}>
                      <span>{t.demo.billing.taxLabel}</span>
                      <span className="tabular">
                        {formatCurrency(billingTotals.tax)}
                      </span>
                    </div>
                    <div className={`${styles.totalRow} ${styles.totalRowGrand}`}>
                      <span>{t.demo.billing.totalLabel}</span>
                      <span className="tabular">
                        {formatCurrency(billingTotals.total)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`btn btn-primary ${styles.issueBtn} ${issuedMeta ? styles.issueBtnIssued : ""}`}
                    disabled={activeBillingLines.length === 0 || Boolean(issuedMeta)}
                    onClick={handleIssueInvoice}
                  >
                    {issuedMeta ? (
                      <>
                        <Check size={16} aria-hidden="true" />
                        <span>{t.demo.billing.issuedStatus}</span>
                      </>
                    ) : (
                      <span>{t.demo.billing.issueButton}</span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ===============================================================
              TAB 3: CRM & COMMERCIAL PIPELINE
             =============================================================== */}
          {activeTab === "crm" && (
            <div
              id="demo-panel-crm"
              role="tabpanel"
              aria-labelledby="demo-tab-crm"
              className={styles.panel}
            >
              <div className={styles.crmTopRow}>
                <div className={styles.kpiRow}>
                  <div className={styles.kpiCard}>
                    <span className={styles.kpiLabel}>
                      {t.demo.crm.totalPipelineLabel}
                    </span>
                    <span className={`${styles.kpiValue} tabular`}>
                      {formatCompactCurrency(crmMetrics.totalPipeline)}
                    </span>
                  </div>
                  <div className={styles.kpiCard}>
                    <span className={styles.kpiLabel}>
                      {t.demo.crm.weightedForecastLabel}
                    </span>
                    <span className={`${styles.kpiValue} tabular`}>
                      {formatCompactCurrency(crmMetrics.weightedForecast)}
                    </span>
                  </div>
                  <div className={styles.kpiCard}>
                    <span className={styles.kpiLabel}>
                      {t.demo.crm.wonRevenueLabel}
                    </span>
                    <span
                      className={`${styles.kpiValue} ${styles.kpiValueSuccess} tabular`}
                    >
                      {formatCompactCurrency(crmMetrics.wonRevenue)}
                    </span>
                  </div>
                </div>

                <div className={styles.crmResetWrap}>
                  <button
                    type="button"
                    onClick={handleResetCrm}
                    className={styles.resetBtn}
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                    <span>{t.demo.crm.resetLabel}</span>
                  </button>
                </div>
              </div>

              <div className={styles.crmBoard}>
                {CRM_STAGE_ORDER.map((stageKey) => {
                  const stageInfo = t.demo.crm.stages[stageKey];
                  const stageDeals = crmDeals.filter(
                    (deal) => deal.stage === stageKey
                  );
                  const stageTotal = stageDeals.reduce(
                    (sum, d) => sum + d.amount,
                    0
                  );

                  return (
                    <div key={stageKey} className={styles.crmColumn}>
                      <div className={styles.crmColHeader}>
                        <div>
                          <h3 className={styles.crmColTitle}>
                            {stageInfo.label}
                          </h3>
                          <span className={`${styles.crmColProb} tabular`}>
                            {stageInfo.probability}% ·{" "}
                            {formatCompactCurrency(stageTotal)}
                          </span>
                        </div>
                        <span className={`${styles.crmColCount} tabular`}>
                          {stageDeals.length}
                        </span>
                      </div>

                      <div className={styles.crmCards}>
                        {stageDeals.map((deal) => (
                          <article key={deal.id} className={styles.dealCard}>
                            <div className={styles.dealTop}>
                              <h4 className={styles.dealCompany}>
                                {deal.company}
                              </h4>
                              <span className={`${styles.dealAmount} tabular`}>
                                {formatCompactCurrency(deal.amount)}
                              </span>
                            </div>
                            <p className={styles.dealScope}>
                              {deal.systemScope}
                            </p>
                            <div className={styles.dealFooter}>
                              <span className={styles.dealMeta}>
                                {deal.owner} · {deal.updatedAgo}
                              </span>

                              {deal.stage === "closed" ? (
                                <span
                                  className={`${styles.statusBadge} ${styles.statusSuccess}`}
                                >
                                  <Check size={12} aria-hidden="true" />
                                  <span>{t.demo.crm.completedLabel}</span>
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAdvanceDeal(deal.id, deal.stage)
                                  }
                                  className={styles.advanceBtn}
                                >
                                  <span>{t.demo.crm.advanceAction}</span>
                                  <ArrowRight size={13} aria-hidden="true" />
                                </button>
                              )}
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
