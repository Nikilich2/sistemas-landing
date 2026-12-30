import type { Locale, SystemCategory } from "@/types/portfolio";

export interface LeadNotificationPayload {
  id: string;
  name: string;
  email: string;
  company?: string;
  systemType: SystemCategory;
  budget?: string;
  message: string;
  locale: Locale;
  storage: "firestore" | "preview";
  createdAt: string;
}

const NOTIFICATION_TIMEOUT_MS = 5000;

const SYSTEM_TYPE_LABELS: Record<SystemCategory, string> = {
  erp: "ERP / Gestión integral",
  stock: "Control de stock e inventario",
  crm: "CRM / Pipeline comercial",
  billing: "Facturación / Finanzas",
  custom: "Sistema a medida / Integración",
};

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildEmailHtml(lead: LeadNotificationPayload): string {
  const safeName = escapeHtml(lead.name);
  const safeEmail = escapeHtml(lead.email);
  const safeCompany = escapeHtml(lead.company || "No especificada");
  const safeSystem = escapeHtml(
    SYSTEM_TYPE_LABELS[lead.systemType] ?? lead.systemType
  );
  const safeBudget = escapeHtml(lead.budget || "Sin definir");
  const safeMessage = escapeHtml(lead.message).replace(/\n/g, "<br />");
  const safeId = escapeHtml(lead.id);
  const safeStorage = escapeHtml(lead.storage);
  const safeLocale = escapeHtml(lead.locale.toUpperCase());
  const safeDate = escapeHtml(lead.createdAt);

  return `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:24px;background-color:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#111827;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;">
      <tr>
        <td style="padding:20px 24px;background:#0f172a;color:#ffffff;">
          <p style="margin:0;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#93c5fd;">Nueva consulta · Portfolio de Sistemas</p>
          <h1 style="margin:6px 0 0;font-size:20px;font-weight:600;">${safeName}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;font-size:14px;">
            <tr>
              <td style="padding:8px 0;color:#6b7280;width:150px;">Email</td>
              <td style="padding:8px 0;font-weight:500;"><a href="mailto:${safeEmail}" style="color:#1d4ed8;text-decoration:none;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#6b7280;border-top:1px solid #f3f4f6;">Empresa</td>
              <td style="padding:8px 0;border-top:1px solid #f3f4f6;">${safeCompany}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#6b7280;border-top:1px solid #f3f4f6;">Sistema</td>
              <td style="padding:8px 0;border-top:1px solid #f3f4f6;font-weight:500;">${safeSystem}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#6b7280;border-top:1px solid #f3f4f6;">Alcance</td>
              <td style="padding:8px 0;border-top:1px solid #f3f4f6;">${safeBudget}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;color:#6b7280;border-top:1px solid #f3f4f6;">Idioma / Storage</td>
              <td style="padding:8px 0;border-top:1px solid #f3f4f6;">${safeLocale} · ${safeStorage}</td>
            </tr>
          </table>

          <div style="margin-top:20px;padding:16px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;">
            <p style="margin:0 0 8px;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.06em;color:#6b7280;">Mensaje</p>
            <p style="margin:0;font-size:14px;line-height:1.6;color:#111827;">${safeMessage}</p>
          </div>

          <p style="margin:20px 0 0;font-size:12px;color:#9ca3af;">ID: ${safeId} · Fecha UTC: ${safeDate}</p>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function buildEmailText(lead: LeadNotificationPayload): string {
  return [
    "Nueva consulta desde Portfolio de Sistemas",
    `Nombre: ${lead.name}`,
    `Email: ${lead.email}`,
    `Empresa: ${lead.company || "No especificada"}`,
    `Sistema: ${SYSTEM_TYPE_LABELS[lead.systemType] ?? lead.systemType}`,
    `Alcance: ${lead.budget || "Sin definir"}`,
    `Idioma: ${lead.locale.toUpperCase()}`,
    `Storage: ${lead.storage}`,
    `ID: ${lead.id}`,
    `Fecha UTC: ${lead.createdAt}`,
    "",
    "Mensaje:",
    lead.message,
  ].join("\n");
}

async function sendResendEmail(
  lead: LeadNotificationPayload
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toRaw = process.env.NOTIFICATION_TO_EMAIL?.trim();

  if (!apiKey || !toRaw) {
    return false;
  }

  const recipients = toRaw
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);

  if (recipients.length === 0) {
    return false;
  }

  const from =
    process.env.NOTIFICATION_FROM_EMAIL?.trim() ||
    "Portfolio Sistemas <onboarding@resend.dev>";

  const subjectName = lead.name.replace(/[\r\n]+/g, " ").slice(0, 60);
  const subjectSystem =
    SYSTEM_TYPE_LABELS[lead.systemType] ?? lead.systemType;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: recipients,
        reply_to: lead.email,
        subject: `[Lead ${lead.systemType.toUpperCase()}] ${subjectName} — ${subjectSystem}`,
        html: buildEmailHtml(lead),
        text: buildEmailText(lead),
      }),
      signal: AbortSignal.timeout(NOTIFICATION_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error(
        `[notifications] Resend API responded with HTTP ${response.status}`
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error(
      "[notifications] Resend request failed:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return false;
  }
}

async function sendWebhookNotification(
  lead: LeadNotificationPayload
): Promise<boolean> {
  const webhookUrl = process.env.NOTIFICATION_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return false;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(webhookUrl);
  } catch {
    console.error("[notifications] Invalid NOTIFICATION_WEBHOOK_URL");
    return false;
  }

  const allowHttp = process.env.NODE_ENV !== "production";
  if (
    parsedUrl.protocol !== "https:" &&
    !(allowHttp && parsedUrl.protocol === "http:")
  ) {
    console.error("[notifications] Unsupported webhook protocol (HTTPS required in production)");
    return false;
  }

  try {
    const response = await fetch(parsedUrl.toString(), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "sistemas-landing-notifier/1.0",
      },
      body: JSON.stringify({
        event: "lead.created",
        lead: {
          id: lead.id,
          name: lead.name,
          email: lead.email,
          company: lead.company || null,
          systemType: lead.systemType,
          budget: lead.budget || null,
          message: lead.message,
          locale: lead.locale,
          storage: lead.storage,
          createdAt: lead.createdAt,
        },
      }),
      signal: AbortSignal.timeout(NOTIFICATION_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error(
        `[notifications] Webhook responded with HTTP ${response.status}`
      );
      return false;
    }

    return true;
  } catch (error) {
    console.error(
      "[notifications] Webhook request failed:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return false;
  }
}

/**
 * Dispatches configured lead notifications (Resend email and/or webhook)
 * without throwing uncaught exceptions. Returns true if at least one channel
 * succeeded.
 */
export async function sendLeadNotification(
  lead: LeadNotificationPayload
): Promise<boolean> {
  try {
    const results = await Promise.allSettled([
      sendResendEmail(lead),
      sendWebhookNotification(lead),
    ]);

    return results.some(
      (result) => result.status === "fulfilled" && result.value === true
    );
  } catch (error) {
    console.error(
      "[notifications] Unexpected notification error:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return false;
  }
}
