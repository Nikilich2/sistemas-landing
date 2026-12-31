"use client";

import type { Locale } from "@/types/portfolio";

export type ConversionEventName =
  | "whatsapp_click"
  | "calendar_click"
  | "linkedin_click"
  | "github_click"
  | "email_click";

export interface ConversionPayload {
  event: ConversionEventName;
  source: "hero" | "contact" | "footer" | "floating";
  locale: Locale;
}

/**
 * Envía un evento liviano de conversión a /api/track (guardado en Firebase Firestore
 * en la colección `conversions`) sin bloquear la navegación ni usar cookies de terceros.
 */
export function trackConversion(payload: ConversionPayload): void {
  if (typeof window === "undefined") return;

  const body = JSON.stringify(payload);
  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([body], { type: "application/json" });
      navigator.sendBeacon("/api/track", blob);
      return;
    }

    void fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
      keepalive: true,
    });
  } catch {
    // Non-blocking telemetry
  }
}
