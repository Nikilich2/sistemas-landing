import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { z } from "zod";
import { getFirestoreDb, isFirebaseConfigured } from "@/lib/firebase-admin";

const trackSchema = z.object({
  event: z.enum([
    "whatsapp_click",
    "calendar_click",
    "linkedin_click",
    "github_click",
    "email_click",
  ]),
  source: z.enum(["hero", "contact", "footer", "floating"]),
  locale: z.enum(["es", "en"]).default("es"),
});

const RATE_WINDOW_MS = 5 * 60 * 1000;
const RATE_MAX = 30;
const MAX_ENTRIES = 1000;
const bucket = new Map<string, { count: number; resetAt: number }>();

function getIp(request: NextRequest): string {
  const vercelIp = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercelIp) return vercelIp.slice(0, 64);
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp.slice(0, 64);
  const xff = request.headers.get("x-forwarded-for")?.split(",").pop()?.trim();
  if (xff) return xff.slice(0, 64);
  return "unknown";
}

function allowRequest(ip: string): boolean {
  const now = Date.now();
  if (bucket.size >= MAX_ENTRIES) {
    for (const [k, v] of bucket.entries()) {
      if (v.resetAt <= now) bucket.delete(k);
    }
  }
  const existing = bucket.get(ip);
  if (!existing || existing.resetAt <= now) {
    bucket.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_MAX) return false;
  existing.count += 1;
  return true;
}

export async function POST(request: NextRequest) {
  const noStore = { "Cache-Control": "no-store" };
  const ip = getIp(request);
  if (!allowRequest(ip)) {
    return NextResponse.json({ ok: false }, { status: 429, headers: noStore });
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (Buffer.byteLength(text, "utf8") > 1024) {
      return NextResponse.json({ ok: false }, { status: 413, headers: noStore });
    }
    body = JSON.parse(text);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400, headers: noStore });
  }

  const parsed = trackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400, headers: noStore });
  }

  const { event, source, locale } = parsed.data;

  if (isFirebaseConfigured()) {
    const db = getFirestoreDb();
    if (db) {
      try {
        await db.collection("conversions").add({
          event,
          source,
          locale,
          createdAt: FieldValue.serverTimestamp(),
        });
        return NextResponse.json(
          { ok: true, storage: "firestore" },
          { status: 200, headers: { "Cache-Control": "no-store" } }
        );
      } catch (err) {
        console.error(
          "[api/track] Firestore write failed:",
          err instanceof Error ? err.message : "unknown"
        );
      }
    }
  }

  return NextResponse.json(
    { ok: true, storage: "preview" },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}
