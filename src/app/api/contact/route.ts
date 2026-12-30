import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { FieldValue } from "firebase-admin/firestore";
import type { ContactApiResponse, Locale } from "@/types/portfolio";
import { formatZodFieldErrors, leadSchema } from "@/lib/validation";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase-admin";
import { sendLeadNotification } from "@/lib/notifications";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 16 * 1024; // 16 KB
const MAX_RATE_LIMIT_ENTRIES = 1000;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();

const API_MESSAGES: Record<
  Locale,
  {
    rateLimit: string;
    invalidContentType: string;
    payloadTooLarge: string;
    invalidJson: string;
    validationFailed: string;
    serverError: string;
  }
> = {
  es: {
    rateLimit:
      "Alcanzaste el límite de envíos temporales. Intentá nuevamente en unos minutos.",
    invalidContentType: "El contenido debe enviarse en formato JSON.",
    payloadTooLarge: "El mensaje enviado excede el tamaño máximo permitido.",
    invalidJson: "No pudimos procesar los datos enviados. Revisá el formulario.",
    validationFailed: "Revisá los campos marcados antes de enviar.",
    serverError:
      "No pudimos registrar tu consulta en este momento. Probá nuevamente o escribime por correo directo.",
  },
  en: {
    rateLimit:
      "You have reached the temporary submission limit. Please try again in a few minutes.",
    invalidContentType: "Request payload must be JSON.",
    payloadTooLarge: "The submitted payload exceeds the maximum allowed size.",
    invalidJson: "Could not parse the submitted form data.",
    validationFailed: "Please review the highlighted fields before submitting.",
    serverError:
      "We could not save your inquiry right now. Please try again or reach out via direct email.",
  },
};

function detectLocaleFromHeader(request: NextRequest): Locale {
  const acceptLang = request.headers.get("accept-language")?.toLowerCase() ?? "";
  return acceptLang.startsWith("en") ? "en" : "es";
}

function resolveLocale(rawLocale: unknown, fallback: Locale): Locale {
  if (rawLocale === "es" || rawLocale === "en") {
    return rawLocale;
  }
  return fallback;
}

function getClientIp(request: NextRequest): string {
  const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
  if (vercelForwarded) {
    const first = vercelForwarded.split(",")[0]?.trim();
    if (first) return first.slice(0, 64);
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) {
    return realIp.slice(0, 64);
  }

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean);
    const candidate = parts[parts.length - 1];
    if (candidate) return candidate.slice(0, 64);
  }

  return "unknown";
}

function pruneExpiredRateLimits(now: number): void {
  if (rateLimitStore.size < MAX_RATE_LIMIT_ENTRIES) {
    return;
  }

  for (const [key, entry] of rateLimitStore.entries()) {
    if (entry.resetAt <= now) {
      rateLimitStore.delete(key);
    }
  }
}

function checkRateLimit(ip: string): {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
} {
  const now = Date.now();
  pruneExpiredRateLimits(now);

  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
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
): NextResponse<ContactApiResponse> {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

export async function POST(
  request: NextRequest
): Promise<NextResponse<ContactApiResponse>> {
  const headerLocale = detectLocaleFromHeader(request);
  const clientIp = getClientIp(request);

  // 1. In-memory rate limit per IP
  const limit = checkRateLimit(clientIp);
  if (!limit.allowed) {
    return jsonResponse(
      {
        ok: false,
        error: API_MESSAGES[headerLocale].rateLimit,
      },
      429,
      {
        "Retry-After": String(limit.retryAfterSeconds),
        "X-RateLimit-Limit": String(RATE_LIMIT_MAX_REQUESTS),
        "X-RateLimit-Remaining": "0",
      }
    );
  }

  // 2. Content-Type check
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return jsonResponse(
      {
        ok: false,
        error: API_MESSAGES[headerLocale].invalidContentType,
      },
      400
    );
  }

  // 3. Content-Length guard & safe JSON parsing
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
      return jsonResponse(
        {
          ok: false,
          error: API_MESSAGES[headerLocale].payloadTooLarge,
        },
        413
      );
    }
  }

  let rawBody: unknown;
  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return jsonResponse(
        {
          ok: false,
          error: API_MESSAGES[headerLocale].payloadTooLarge,
        },
        413
      );
    }

    rawBody = JSON.parse(rawText);
  } catch {
    return jsonResponse(
      {
        ok: false,
        error: API_MESSAGES[headerLocale].invalidJson,
      },
      400
    );
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return jsonResponse(
      {
        ok: false,
        error: API_MESSAGES[headerLocale].invalidJson,
      },
      400
    );
  }

  const record = rawBody as Record<string, unknown>;
  const locale = resolveLocale(record.locale, headerLocale);

  // 4. Silent honeypot trap for automated bots
  if (typeof record.website === "string" && record.website.trim().length > 0) {
    return jsonResponse(
      {
        ok: true,
        id: "accepted",
        storage: "preview",
        notified: false,
      },
      200
    );
  }

  // 5. Strict Zod validation & sanitization
  const parsed = leadSchema.safeParse(record);
  if (!parsed.success) {
    return jsonResponse(
      {
        ok: false,
        error: API_MESSAGES[locale].validationFailed,
        fieldErrors: formatZodFieldErrors(parsed.error, locale),
      },
      400
    );
  }

  const lead = parsed.data;
  const userAgent = (request.headers.get("user-agent") ?? "unknown").slice(
    0,
    240
  );
  const createdAtIso = new Date().toISOString();

  // 6. Persist to Firestore when configured, or fall back transparently to preview mode
  if (isFirebaseConfigured()) {
    const db = getFirestoreDb();
    if (!db) {
      console.error("[api/contact] Firebase configured but Firestore unavailable");
      return jsonResponse(
        {
          ok: false,
          error: API_MESSAGES[locale].serverError,
        },
        500
      );
    }

    try {
      const docRef = await db.collection("leads").add({
        name: lead.name,
        email: lead.email,
        company: lead.company || null,
        systemType: lead.systemType,
        budget: lead.budget || null,
        message: lead.message,
        locale: lead.locale,
        status: "new",
        source: "portfolio-landing",
        userAgent,
        createdAt: FieldValue.serverTimestamp(),
      });

      const notified = await sendLeadNotification({
        id: docRef.id,
        name: lead.name,
        email: lead.email,
        company: lead.company || undefined,
        systemType: lead.systemType,
        budget: lead.budget || undefined,
        message: lead.message,
        locale: lead.locale,
        storage: "firestore",
        createdAt: createdAtIso,
      });

      return jsonResponse(
        {
          ok: true,
          id: docRef.id,
          storage: "firestore",
          notified,
        },
        200,
        {
          "X-RateLimit-Limit": String(RATE_LIMIT_MAX_REQUESTS),
          "X-RateLimit-Remaining": String(limit.remaining),
        }
      );
    } catch (error) {
      console.error(
        "[api/contact] Firestore write failed:",
        error instanceof Error ? error.message : "Unknown write error"
      );
      return jsonResponse(
        {
          ok: false,
          error: API_MESSAGES[locale].serverError,
        },
        500
      );
    }
  }

  // Transparent local / preview mode when Firebase credentials are not configured yet
  const previewId = `preview-${randomUUID().slice(0, 8)}`;
  console.info("[api/contact] Preview lead validated (Firebase not configured)", {
    id: previewId,
    systemType: lead.systemType,
    locale: lead.locale,
  });

  const notified = await sendLeadNotification({
    id: previewId,
    name: lead.name,
    email: lead.email,
    company: lead.company || undefined,
    systemType: lead.systemType,
    budget: lead.budget || undefined,
    message: lead.message,
    locale: lead.locale,
    storage: "preview",
    createdAt: createdAtIso,
  });

  return jsonResponse(
    {
      ok: true,
      id: previewId,
      storage: "preview",
      notified,
    },
    200,
    {
      "X-RateLimit-Limit": String(RATE_LIMIT_MAX_REQUESTS),
      "X-RateLimit-Remaining": String(limit.remaining),
    }
  );
}
