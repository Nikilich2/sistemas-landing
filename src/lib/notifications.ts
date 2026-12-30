import type { Locale, SystemCategory } from "@/types/portfolio";

export interface LeadNotificationPayload {
  id: string;
  name: string;
  email: string;
  systemType: SystemCategory;
  message: string;
  locale: Locale;
  storage: "firestore" | "preview";
  createdAtIso: string;
}

const SYSTEM_LABELS: Record<SystemCategory, string> = {
  cafe: "Cafetería / Gastronomía",
  beauty: "Belleza / Turnos",
  investments: "Inversiones / Finanzas",
  custom: "Otro sistema a medida",
};

const NOTIFICATION_TIMEOUT_MS = 5000;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildHtmlEmail(lead: LeadNotificationPayload): string {
  const systemLabel = SYSTEM_LABELS[lead.systemType] ?? lead.systemType;
  const messageHtml = escapeHtml(lead.message).replace(/\n/g, "<br />");

  return `<!DOCTYPE html>
<html lang="es">
  <body style="margin:0;padding:24px;background:#f6f6f2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#14171a;">
    <div style="max-width:580px;margin:0 auto;background:#ffffff;border:1px solid #e2e4e0;border-radius:12px;overflow:hidden;">
      <div style="background:#0c0f12;padding:20px 24px;color:#edf1f5;">
        <p style="margin:0 0 6px;font-size:11px;letter-spacing:0.08em;text-transform:uppercase;color:#2dc096;font-weight:600;">
          Nueva consulta · Portfolio
        </p>
        <h1 style="margin:0;font-size:19px;font-weight:600;">${escapeHtml(lead.name)}</h1>
      </div>
      <div style="padding:24px;">
        <p style="margin:0 0 8px;font-size:14px;"><strong>Email:</strong> ${escapeHtml(lead.email)}</p>
        <p style="margin:0 0 8px;font-size:14px;"><strong>Interés:</strong> ${escapeHtml(systemLabel)}</p>
        <p style="margin:0 0 16px;font-size:13px;color:#56606c;"><strong>ID:</strong> ${escapeHtml(lead.id)} · ${escapeHtml(lead.storage.toUpperCase())}</p>
        <div style="padding:14px 16px;background:#f6f6f2;border-radius:8px;font-size:14px;line-height:1.6;">
          ${messageHtml}
        </div>
      </div>
    </div>
  </body>
</html>`;
}

async function sendResendEmail(lead: LeadNotificationPayload): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const rawRecipients = process.env.NOTIFICATION_TO_EMAIL?.trim() ?? "";
  const recipients = rawRecipients
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);
  if (!apiKey || recipients.length === 0) return false;

  const fromEmail =
    process.env.NOTIFICATION_FROM_EMAIL?.trim() || "Portfolio <onboarding@resend.dev>";

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: recipients,
        reply_to: lead.email,
        subject: `[Consulta] ${lead.name} — ${SYSTEM_LABELS[lead.systemType]}`,
        html: buildHtmlEmail(lead),
      }),
      signal: AbortSignal.timeout(NOTIFICATION_TIMEOUT_MS),
    });
    return response.ok;
  } catch (err) {
    console.error("[notifications] Resend error:", err instanceof Error ? err.message : "unknown");
    return false;
  }
}

async function sendWebhookNotification(lead: LeadNotificationPayload): Promise<boolean> {
  const webhookUrl = process.env.NOTIFICATION_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(webhookUrl);
  } catch {
    return false;
  }

  const allowHttp = process.env.NODE_ENV !== "production";
  if (parsedUrl.protocol !== "https:" && !(allowHttp && parsedUrl.protocol === "http:")) {
    console.error("[notifications] HTTPS required for webhook in production");
    return false;
  }

  try {
    const response = await fetch(parsedUrl.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "lead.created", lead }),
      signal: AbortSignal.timeout(NOTIFICATION_TIMEOUT_MS),
    });
    return response.ok;
  } catch (err) {
    console.error("[notifications] Webhook error:", err instanceof Error ? err.message : "unknown");
    return false;
  }
}

export async function sendLeadNotification(lead: LeadNotificationPayload): Promise<boolean> {
  try {
    const results = await Promise.all([
      sendResendEmail(lead),
      sendWebhookNotification(lead),
    ]);
    return results.some(Boolean);
  } catch {
    return false;
  }
}
