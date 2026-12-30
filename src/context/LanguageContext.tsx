"use client";

import React, { createContext, useContext, useCallback, useEffect, useSyncExternalStore } from "react";
import type { Locale, PortfolioDictionary, ProfileConfig } from "@/types/portfolio";
import { PORTFOLIO_CONTENT, PROFILE_CONFIG } from "@/data/portfolio";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: PortfolioDictionary;
  profile: ProfileConfig;
}

const STORAGE_KEY = "sistemas-landing-locale";
const listeners = new Set<() => void>();

function emitLocaleChange() {
  listeners.forEach((listener) => listener());
}

function subscribeLocale(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function getClientLocaleSnapshot(): Locale {
  if (typeof window === "undefined") return "es";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "es" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors
  }
  const browserLang = navigator.language?.toLowerCase() ?? "es";
  return browserLang.startsWith("en") ? "en" : "es";
}

function getServerLocaleSnapshot(): Locale {
  return "es";
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
      document.title = PORTFOLIO_CONTENT[locale].meta.title;
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = next;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures
    }
    emitLocaleChange();
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "es" ? "en" : "es");
  }, [locale, setLocale]);

  return (
    <LanguageContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t: PORTFOLIO_CONTENT[locale],
        profile: PROFILE_CONFIG,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
