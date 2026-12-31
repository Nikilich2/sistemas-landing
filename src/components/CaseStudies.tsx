"use client";

import React, { useState } from "react";
import {
  ArrowLeftRight,
  BadgeDollarSign,
  BookOpen,
  CalendarClock,
  CalendarDays,
  Landmark,
  LayoutGrid,
  LineChart,
  Monitor,
  Package,
  PieChart,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type { CaseTabIcon } from "@/types/portfolio";
import { AuroraText } from "./AuroraText";
import { CaseAppScreen } from "./CaseAppScreen";
import { Reveal } from "./Reveal";
import styles from "./CaseStudies.module.css";

type ShowcaseMode = "mobile" | "desktop";

function TabIcon({ icon, size = 15 }: { icon: CaseTabIcon; size?: number }) {
  switch (icon) {
    case "orders":
      return <ShoppingBag size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "tables":
      return <LayoutGrid size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "menu":
      return <BookOpen size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "cash":
      return <Wallet size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "stock":
      return <Package size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "calendar":
      return <CalendarDays size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "clients":
      return <Users size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "treatments":
      return <Sparkles size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "payouts":
      return <BadgeDollarSign size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "dashboard":
      return <LayoutGrid size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "portfolio":
      return <LineChart size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "assets":
      return <PieChart size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "activity":
      return <ArrowLeftRight size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "history":
      return <CalendarClock size={size} strokeWidth={1.85} aria-hidden="true" />;
    case "wealth":
      return <Landmark size={size} strokeWidth={1.85} aria-hidden="true" />;
  }
}

export function CaseStudies() {
  const { locale, t } = useLanguage();
  const [mode, setMode] = useState<ShowcaseMode>("mobile");
  const [selectedCaseId, setSelectedCaseId] = useState<string>("cafe");
  const [activeTabsByCase, setActiveTabsByCase] = useState<Record<string, string>>({
    cafe: "tables",
    beauty: "calendar",
    investments: "dashboard",
  });

  const handleSelectTab = (caseId: string, tabId: string) => {
    setActiveTabsByCase((prev) => ({ ...prev, [caseId]: tabId }));
  };

  const selectedCase =
    t.cases.items.find((item) => item.id === selectedCaseId) ?? t.cases.items[0];
  const selectedDesktopTabId =
    activeTabsByCase[selectedCase.id] ?? selectedCase.tabs[0].id;
  const selectedDesktopTab =
    selectedCase.tabs.find((tab) => tab.id === selectedDesktopTabId) ??
    selectedCase.tabs[0];

  return (
    <section
      id="cases"
      className={`section ${styles.section}`}
      aria-labelledby="cases-heading"
    >
      <div className="container">
        <Reveal>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>
              <AuroraText>{t.cases.sectionLabel}</AuroraText>
            </p>
            <h2 id="cases-heading" className={styles.sectionTitle}>
              {t.cases.title}
            </h2>

            <div
              className={styles.modeToggle}
              role="group"
              aria-label={t.cases.viewToggleAria}
            >
              <button
                type="button"
                id="cases-mode-mobile"
                className={`${styles.modeBtn} ${
                  mode === "mobile" ? styles.modeBtnActive : ""
                }`}
                aria-pressed={mode === "mobile"}
                onClick={() => setMode("mobile")}
              >
                <Smartphone size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>{t.cases.mobileModeLabel}</span>
              </button>

              <button
                type="button"
                id="cases-mode-desktop"
                className={`${styles.modeBtn} ${
                  mode === "desktop" ? styles.modeBtnActive : ""
                }`}
                aria-pressed={mode === "desktop"}
                onClick={() => setMode("desktop")}
              >
                <Monitor size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>{t.cases.desktopModeLabel}</span>
              </button>
            </div>
          </div>
        </Reveal>

        {mode === "mobile" ? (
          <div className={styles.phonesGrid}>
            {t.cases.items.map((item, idx) => {
              const currentTabId = activeTabsByCase[item.id] ?? item.tabs[0].id;
              const currentTab =
                item.tabs.find((tab) => tab.id === currentTabId) ?? item.tabs[0];
              const usesNativeNav = Boolean(
                item.hasNativeMobileNav &&
                  item.tabs.every(
                    (tab) => tab.mobileImage && tab.mobileImage.trim().length > 0
                  )
              );

              return (
                <Reveal key={item.id} delay={idx * 90}>
                  <article className={styles.phoneShowcaseItem}>
                    <div className={styles.phoneFrame}>
                      <div className={styles.phoneScreen}>
                        <div
                          className={`${styles.statusBar} ${
                            usesNativeNav ? styles.statusBarNative : ""
                          }`}
                          style={
                            usesNativeNav
                              ? {
                                  backgroundColor: item.nativeStatusBarBg,
                                  color: item.nativeStatusBarInk ?? "#EDF1F5",
                                }
                              : undefined
                          }
                          aria-hidden="true"
                        >
                          <span className={`${styles.statusTime} tabular`}>9:41</span>
                          <span className={styles.dynamicIsland} />
                          {!usesNativeNav && (
                            <span className={styles.statusAppLabel}>
                              {item.category}
                            </span>
                          )}
                        </div>

                        {usesNativeNav ? (
                          <div
                            className={styles.nativeScreenStage}
                            style={
                              item.nativeStatusBarBg
                                ? { backgroundColor: item.nativeStatusBarBg }
                                : undefined
                            }
                            role="tabpanel"
                            aria-label={`${item.category} — ${currentTab.label}`}
                          >
                            {item.tabs.map((tab) => {
                              const isActive = tab.id === currentTab.id;
                              return (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                  key={tab.id}
                                  src={tab.mobileImage}
                                  alt={`${item.category} — ${tab.label}`}
                                  loading="eager"
                                  decoding="async"
                                  aria-hidden={!isActive}
                                  className={`${styles.nativeLayerImg} ${
                                    isActive ? styles.nativeLayerImgActive : ""
                                  }`}
                                />
                              );
                            })}

                            <div
                              className={`${styles.nativeHotspotBar} ${
                                item.nativeSurfaceTone === "light"
                                  ? styles.nativeHotspotBarLight
                                  : ""
                              }`}
                              role="tablist"
                              aria-label={item.category}
                              style={{
                                gridTemplateColumns: `repeat(${item.tabs.length}, minmax(0, 1fr))`,
                              }}
                            >
                              {item.tabs.map((tab) => {
                                const isActive = tab.id === currentTab.id;
                                return (
                                  <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    aria-label={tab.label}
                                    title={tab.label}
                                    className={styles.nativeHotspotBtn}
                                    onClick={() =>
                                      handleSelectTab(item.id, tab.id)
                                    }
                                  />
                                );
                              })}
                            </div>
                          </div>
                        ) : (
                          <>
                            <div
                              className={styles.phoneViewport}
                              role="tabpanel"
                              aria-label={`${item.category} — ${currentTab.label}`}
                            >
                              <CaseAppScreen
                                caseId={item.id}
                                tabId={currentTab.id}
                                mode="mobile"
                                locale={locale}
                                imageSrc={currentTab.mobileImage}
                                alt={`${item.category} — ${currentTab.label}`}
                              />
                            </div>

                            <div
                              className={styles.iosTabBar}
                              role="tablist"
                              aria-label={item.category}
                            >
                              {item.tabs.map((tab) => {
                                const isActive = tab.id === currentTab.id;
                                return (
                                  <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    className={`${styles.iosTabBtn} ${
                                      isActive ? styles.iosTabBtnActive : ""
                                    }`}
                                    onClick={() =>
                                      handleSelectTab(item.id, tab.id)
                                    }
                                  >
                                    <TabIcon icon={tab.icon} size={15} />
                                    <span className={styles.iosTabLabel}>
                                      {tab.label}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <div className={styles.phoneFooter}>
                      <h3 className={styles.phoneAppTitle}>{item.category}</h3>
                      <div className={styles.phoneMetrics}>
                        {item.metrics.map((metric) => (
                          <div key={metric.label} className={styles.metricCell}>
                            <span className={`${styles.metricVal} tabular`}>
                              {metric.value}
                            </span>
                            <span className={styles.metricLbl}>
                              {metric.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        ) : (
          <div className={styles.desktopShowcase}>
            <div
              className={styles.appSelector}
              role="tablist"
              aria-label={t.cases.appSelectorAria}
            >
              {t.cases.items.map((item) => {
                const isSelected = item.id === selectedCase.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`${styles.appSelectorBtn} ${
                      isSelected ? styles.appSelectorBtnActive : ""
                    }`}
                    onClick={() => setSelectedCaseId(item.id)}
                  >
                    {item.category}
                  </button>
                );
              })}
            </div>

            {(() => {
              const usesNativeDesktopNav = Boolean(
                selectedCase.hasNativeDesktopNav &&
                  selectedCase.tabs.every(
                    (tab) => tab.desktopImage && tab.desktopImage.trim().length > 0
                  )
              );

              return (
                <div
                  className={`${styles.macWindow} ${
                    usesNativeDesktopNav ? styles.macWindowNative : ""
                  }`}
                >
                  <div className={styles.macTitleBar}>
                    <div className={styles.trafficLights} aria-hidden="true">
                      <span className={styles.dot} />
                      <span className={styles.dot} />
                      <span className={styles.dot} />
                    </div>

                    <div className={styles.addressBar}>
                      {selectedCase.domainLabel}
                    </div>

                    <span className={styles.windowCategory}>
                      {selectedCase.category}
                    </span>
                  </div>

                  {usesNativeDesktopNav ? (
                    <div
                      className={styles.nativeDesktopStage}
                      style={
                        selectedCase.nativeDesktopBg
                          ? { backgroundColor: selectedCase.nativeDesktopBg }
                          : undefined
                      }
                      role="tabpanel"
                      aria-label={`${selectedCase.category} — ${selectedDesktopTab.label}`}
                    >
                      {selectedCase.tabs.map((tab) => {
                        const isActive = tab.id === selectedDesktopTab.id;
                        return (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            key={tab.id}
                            src={tab.desktopImage}
                            alt={`${selectedCase.category} — ${tab.label}`}
                            loading="eager"
                            decoding="async"
                            aria-hidden={!isActive}
                            className={`${styles.nativeDesktopImg} ${
                              isActive ? styles.nativeDesktopImgActive : ""
                            }`}
                          />
                        );
                      })}

                      <div
                        className={`${styles.nativeDesktopHotspots} ${
                          selectedCase.nativeSurfaceTone === "light"
                            ? styles.nativeDesktopHotspotsLight
                            : ""
                        }`}
                        role="tablist"
                        aria-label={selectedCase.category}
                      >
                        {selectedCase.tabs.map((tab) => {
                          if (!tab.desktopHotspot) return null;
                          const isActive = tab.id === selectedDesktopTab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              role="tab"
                              aria-selected={isActive}
                              aria-label={tab.label}
                              title={tab.label}
                              className={styles.nativeDesktopHotspotBtn}
                              style={{
                                left: `${tab.desktopHotspot.left}%`,
                                top: `${tab.desktopHotspot.top}%`,
                                width: `${tab.desktopHotspot.width}%`,
                                height: `${tab.desktopHotspot.height}%`,
                              }}
                              onClick={() =>
                                handleSelectTab(selectedCase.id, tab.id)
                              }
                            />
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className={styles.macBody}>
                      <aside className={styles.macSidebar}>
                        <div className={styles.sidebarBrand}>
                          <span
                            className={styles.sidebarDot}
                            aria-hidden="true"
                          />
                          <span className={styles.sidebarTitle}>
                            {selectedCase.category}
                          </span>
                        </div>

                        <nav
                          className={styles.sidebarNav}
                          role="tablist"
                          aria-label={selectedCase.category}
                        >
                          {selectedCase.tabs.map((tab) => {
                            const isActive = tab.id === selectedDesktopTab.id;
                            return (
                              <button
                                key={tab.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                className={`${styles.sidebarTabBtn} ${
                                  isActive ? styles.sidebarTabBtnActive : ""
                                }`}
                                onClick={() =>
                                  handleSelectTab(selectedCase.id, tab.id)
                                }
                              >
                                <TabIcon icon={tab.icon} size={15} />
                                <span>{tab.label}</span>
                              </button>
                            );
                          })}
                        </nav>

                        <div className={styles.sidebarFooter}>
                          {selectedCase.title}
                        </div>
                      </aside>

                      <div
                        className={styles.macStage}
                        role="tabpanel"
                        aria-label={`${selectedCase.category} — ${selectedDesktopTab.label}`}
                      >
                        <CaseAppScreen
                          caseId={selectedCase.id}
                          tabId={selectedDesktopTab.id}
                          mode="desktop"
                          locale={locale}
                          imageSrc={selectedDesktopTab.desktopImage}
                          alt={`${selectedCase.category} — ${selectedDesktopTab.label}`}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            <div className={styles.desktopMetaStrip}>
              <div className={styles.desktopMetaText}>
                <h3 className={styles.desktopMetaTitle}>
                  {selectedCase.title}
                </h3>
                <p className={styles.desktopMetaSummary}>
                  {selectedCase.summary}
                </p>
              </div>

              <div className={styles.desktopMetaMetrics}>
                {selectedCase.metrics.map((metric) => (
                  <div key={metric.label} className={styles.desktopMetric}>
                    <span className={`${styles.desktopMetricVal} tabular`}>
                      {metric.value}
                    </span>
                    <span className={styles.desktopMetricLbl}>
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
