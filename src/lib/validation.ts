import { z } from "zod";
import type {
  LeadSubmissionPayload,
  Locale,
  SystemCategory,
} from "@/types/portfolio";

export const SYSTEM_CATEGORIES = [
  "erp",
  "stock",
  "crm",
  "billing",
  "custom",
] as const satisfies readonly SystemCategory[];

export const LOCALES = ["es", "en"] as const satisfies readonly Locale[];

/**
 * Strips ASCII control characters (except common whitespace) and trims.
 */
function sanitizeSingleLine(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Preserves deliberate line breaks in multiline messages while removing
 * unsafe control characters and collapsing excessive blank lines.
 */
function sanitizeMultiline(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\n{4,}/g, "\n\n\n")
    .trim();
}

export const leadSchema = z.object({
  name: z
    .string({ error: "nameMin" })
    .transform(sanitizeSingleLine)
    .pipe(
      z
        .string()
        .min(2, "nameMin")
        .max(100, "nameMax")
    ),
  email: z
    .string({ error: "emailInvalid" })
    .transform((val) => sanitizeSingleLine(val).toLowerCase())
    .pipe(
      z
        .string()
        .max(160, "emailMax")
        .email("emailInvalid")
    ),
  company: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeSingleLine)
    .pipe(z.string().max(120, "companyMax")),
  systemType: z.enum(SYSTEM_CATEGORIES, {
    error: "systemTypeInvalid",
  }),
  budget: z
    .string()
    .optional()
    .default("")
    .transform(sanitizeSingleLine)
    .pipe(z.string().max(80, "budgetMax")),
  message: z
    .string({ error: "messageMin" })
    .transform(sanitizeMultiline)
    .pipe(
      z
        .string()
        .min(15, "messageMin")
        .max(2000, "messageMax")
    ),
  locale: z.enum(LOCALES).optional().default("es"),
  website: z.string().max(256).optional().default(""),
});

export type LeadSchemaInput = z.input<typeof leadSchema>;
export type ValidatedLead = z.output<typeof leadSchema>;
export type LeadFieldErrors = Partial<
  Record<keyof LeadSubmissionPayload, string>
>;

const VALIDATION_MESSAGES: Record<Locale, Record<string, string>> = {
  es: {
    nameMin: "Ingresá tu nombre completo (mínimo 2 caracteres).",
    nameMax: "El nombre no puede superar los 100 caracteres.",
    emailInvalid: "Ingresá un correo electrónico válido.",
    emailMax: "El correo no puede superar los 160 caracteres.",
    companyMax: "El nombre de la empresa no puede superar los 120 caracteres.",
    systemTypeInvalid: "Seleccioná un tipo de sistema válido.",
    budgetMax: "El alcance seleccionado no es válido.",
    messageMin: "Contame brevemente tu necesidad (mínimo 15 caracteres).",
    messageMax: "El mensaje no puede superar los 2000 caracteres.",
    fallback: "Revisá este campo e intentá nuevamente.",
  },
  en: {
    nameMin: "Please enter your full name (at least 2 characters).",
    nameMax: "Name cannot exceed 100 characters.",
    emailInvalid: "Please enter a valid email address.",
    emailMax: "Email cannot exceed 160 characters.",
    companyMax: "Company name cannot exceed 120 characters.",
    systemTypeInvalid: "Please select a valid system type.",
    budgetMax: "Selected project scope is invalid.",
    messageMin: "Please describe your project briefly (at least 15 characters).",
    messageMax: "Message cannot exceed 2000 characters.",
    fallback: "Please check this field and try again.",
  },
};

const ALLOWED_FIELDS = new Set<keyof LeadSubmissionPayload>([
  "name",
  "email",
  "company",
  "systemType",
  "budget",
  "message",
  "locale",
  "website",
]);

/**
 * Converts a ZodError into a clean, localized field-error map compatible with
 * ContactApiResponse["fieldErrors"].
 */
export function formatZodFieldErrors(
  error: z.ZodError,
  locale: Locale = "es"
): LeadFieldErrors {
  const dictionary = VALIDATION_MESSAGES[locale] ?? VALIDATION_MESSAGES.es;
  const fieldErrors: LeadFieldErrors = {};

  for (const issue of error.issues) {
    const rawKey = issue.path[0];
    if (typeof rawKey !== "string") continue;

    const field = rawKey as keyof LeadSubmissionPayload;
    if (!ALLOWED_FIELDS.has(field) || fieldErrors[field]) continue;

    fieldErrors[field] = dictionary[issue.message] ?? dictionary.fallback;
  }

  return fieldErrors;
}
