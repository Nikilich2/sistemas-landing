import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import type { ContactApiResponse, Locale } from "@/types/portfolio";
import { formatZodFieldErrors, leadSchema } from "@/lib/validation";
import {
  getFirebaseDiagnostics,
  getFirestoreDb,
  isFirebaseConfigured,
} from "@/lib/firebase-admin";
import { sendLeadNotification } from "@/lib/notifications";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 16 * 1024;
const MAX_RATE_LIMIT_ENTRIES = 1000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

const API_MESSAGES: Record<
  Locale,
  {
    invalidContentType: string;
    payloadTooLarge: string;
    invalidJson: string;
    validationFailed: string;
    rateLimited: string;
    serverError: string;
  }
> = {
  es: {
    invalidContentType: "El formato de la solicitud debe ser JSON.",
    payloadTooLarge: "El mensaje supera el tamaño máximo permitido.",
    invalidJson: "No pudimos leer los datos enviados.",
    validationFailed: "Revisá los campos marcados antes de volver a enviar.",
    rateLimited: "Recibimos varios envíos seguidos. Esperá unos minutos antes de reintentar.",
    serverError: "No pudimos registrar la consulta en este momento. Intentá nuevamente.",
  },
  en: {
    invalidContentType: "Request content type must be JSON.",
    payloadTooLarge: "Request exceeds the maximum allowed size.",
    invalidJson: "We could not parse the submitted data.",
    validationFailed: "Please review the highlighted fields before trying again.",
    rateLimited: "Too many recent requests. Please wait a few minutes before retrying.",
    serverError: "We could not save your inquiry right now. Please try again.",
  },
};

function detectLocaleFromHeader(request: NextRequest): Locale {
  const acceptLang = request.headers.get("accept-language")?.toLowerCase() ?? "";
  return acceptLang.startsWith("en") ? "en" : "es";
}

function resolveLocale(rawLocale: unknown, fallback: Locale): Locale {
  return rawLocale === "es" || rawLocale === "en" ? rawLocale : fallback;
}

function getClientIp(request: NextRequest): string {
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    const first = vercelForwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",").map((p) => p.trim()).filter(Boolean);
    const candidate = parts[parts.length - 1];
    if (candidate) return candidate.slice(0, 64);
  }
  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
  const now = Date.now();
  if (rateLimitStore.size >= MAX_RATE_LIMIT_ENTRIES) {
    for (const [k, v] of rateLimitStore.entries()) {
      if (v.resetAt <= now) rateLimitStore.delete(k);
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return {
      allowed: true,
      remaining: RATE_LIMIT_MAX_REQUESTS - 1,
      retryAfterSeconds: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000),
    };
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, RATE_LIMIT_MAX_REQUESTS - existing.count),
    retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
  };
}

function jsonResponse(
  body: ContactApiResponse,
  status: number,
  extraHeaders?: Record<string, string>
) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...extraHeaders },
  });
}

export async function POST(request: NextRequest) {
  const headerLocale = detectLocaleFromHeader(request);
  const clientIp = getClientIp(request);

  const rateLimit = checkRateLimit(clientIp);
  if (!rateLimit.allowed) {
    return jsonResponse(
      { ok: false, error: API_MESSAGES[headerLocale].rateLimited },
      429,
      {
        "Retry-After": String(rateLimit.retryAfterSeconds),
        "X-RateLimit-Limit": String(RATE_LIMIT_MAX_REQUESTS),
        "X-RateLimit-Remaining": "0",
      }
    );
  }

  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return jsonResponse(
      { ok: false, error: API_MESSAGES[headerLocale].invalidContentType },
      400
    );
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: API_MESSAGES[headerLocale].invalidJson }, 400);
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: API_MESSAGES[headerLocale].payloadTooLarge }, 413);
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: API_MESSAGES[headerLocale].invalidJson }, 400);
  }

  if (!parsedJson || typeof parsedJson !== "object" || Array.isArray(parsedJson)) {
    return jsonResponse({ ok: false, error: API_MESSAGES[headerLocale].invalidJson }, 400);
  }

  const rawRecord = parsedJson as Record<string, unknown>;
  const locale = resolveLocale(rawRecord.locale, headerLocale);

  // Silent honeypot
  if (typeof rawRecord.website === "string" && rawRecord.website.trim().length > 0) {
    return jsonResponse(
      { ok: true, id: "accepted", storage: "preview", notified: false },
      200
    );
  }

  const validation = leadSchema.safeParse({ ...rawRecord, locale });
  if (!validation.success) {
    return jsonResponse(
      {
        ok: false,
        error: API_MESSAGES[locale].validationFailed,
        fieldErrors: formatZodFieldErrors(validation.error, locale),
      },
      400
    );
  }

  const lead = validation.data;
  const createdAtIso = new Date().toISOString();
  const userAgent = (request.headers.get("user-agent") ?? "").slice(0, 200);

  let storage: "firestore" | "preview" = "preview";
  let leadId = `preview-${randomUUID().slice(0, 8)}`;

  if (isFirebaseConfigured()) {
    const db = getFirestoreDb();
    if (!db) {
      return jsonResponse({ ok: false, error: API_MESSAGES[locale].serverError }, 500);
    }

    try {
      const docRef = await db.collection("leads").add({
        name: lead.name,
        email: lead.email,
        systemType: lead.systemType,
        message: lead.message,
        locale: lead.locale,
        status: "new",
        source: "portfolio-landing",
        metadata: { userAgent: userAgent || null },
        createdAt: FieldValue.serverTimestamp(),
      });

      // Also record conversion event for unified reporting
      await db.collection("conversions").add({
        event: "lead_submitted",
        source: "contact",
        systemType: lead.systemType,
        locale: lead.locale,
        leadId: docRef.id,
        createdAt: FieldValue.serverTimestamp(),
      });

      leadId = docRef.id;
      storage = "firestore";
    } catch (error) {
      console.error(
        "[api/contact] Firestore write failed:",
        error instanceof Error ? error.message : "unknown",
        getFirebaseDiagnostics()
      );
      return jsonResponse({ ok: false, error: API_MESSAGES[locale].serverError }, 500);
    }
  } else {
    console.info("[api/contact] Preview lead validated", {
      id: leadId,
      systemType: lead.systemType,
      locale: lead.locale,
    });
  }

  const notified = await sendLeadNotification({
    id: leadId,
    name: lead.name,
    email: lead.email,
    systemType: lead.systemType,
    message: lead.message,
    locale: lead.locale,
    storage,
    createdAtIso,
  });

  return jsonResponse(
    { ok: true, id: leadId, storage, notified },
    200,
    {
      "X-RateLimit-Limit": String(RATE_LIMIT_MAX_REQUESTS),
      "X-RateLimit-Remaining": String(rateLimit.remaining),
    }
  );
}
