import { z } from "zod";
import type { LeadSubmissionPayload, Locale, SystemCategory } from "@/types/portfolio";

export const SYSTEM_CATEGORIES = [
  "cafe",
  "beauty",
  "investments",
  "custom",
] as const satisfies readonly SystemCategory[];

export const LOCALES = ["es", "en"] as const satisfies readonly Locale[];

function stripControlChars(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

const cleanSingleLine = (value: string) =>
  stripControlChars(value).replace(/\s+/g, " ").trim();

const cleanMultiLine = (value: string) =>
  stripControlChars(value).replace(/\r\n/g, "\n").trim();

export const leadSchema = z.object({
  name: z
    .string({ error: "name_required" })
    .transform(cleanSingleLine)
    .pipe(
      z
        .string()
        .min(2, { error: "name_min" })
        .max(100, { error: "name_max" })
    ),
  email: z
    .string({ error: "email_required" })
    .transform((val) => cleanSingleLine(val).toLowerCase())
    .pipe(
      z
        .string()
        .max(160, { error: "email_max" })
        .email({ error: "email_invalid" })
    ),
  systemType: z.enum(SYSTEM_CATEGORIES, { error: "system_type_invalid" }),
  message: z
    .string({ error: "message_required" })
    .transform(cleanMultiLine)
    .pipe(
      z
        .string()
        .min(15, { error: "message_min" })
        .max(2000, { error: "message_max" })
    ),
  locale: z.enum(LOCALES).default("es"),
  website: z
    .string()
    .max(200)
    .optional()
    .transform((val) => (val ? val.trim() : "")),
});

export type ValidatedLead = z.infer<typeof leadSchema>;
export type LeadFieldErrors = Partial<Record<keyof LeadSubmissionPayload, string>>;

const ERROR_MESSAGES: Record<Locale, Record<string, string>> = {
  es: {
    name_required: "Ingresá tu nombre.",
    name_min: "Ingresá tu nombre (al menos 2 letras).",
    name_max: "El nombre es demasiado largo.",
    email_required: "Ingresá tu correo electrónico.",
    email_invalid: "Ingresá un correo electrónico válido.",
    email_max: "El correo es demasiado largo.",
    system_type_invalid: "Elegí una opción válida.",
    message_required: "Contame brevemente qué necesitás.",
    message_min: "Contame un poco más (al menos 15 caracteres).",
    message_max: "El mensaje es demasiado largo (máximo 2000 caracteres).",
    generic_invalid: "Revisá este campo.",
  },
  en: {
    name_required: "Please enter your name.",
    name_min: "Please enter your name (at least 2 letters).",
    name_max: "Name is too long.",
    email_required: "Please enter your email address.",
    email_invalid: "Please enter a valid email address.",
    email_max: "Email address is too long.",
    system_type_invalid: "Please choose a valid option.",
    message_required: "Please tell me briefly what you need.",
    message_min: "Please share a bit more detail (at least 15 characters).",
    message_max: "Message is too long (max 2000 characters).",
    generic_invalid: "Please check this field.",
  },
};

export function formatZodFieldErrors(
  error: z.ZodError,
  locale: Locale = "es"
): LeadFieldErrors {
  const dict = ERROR_MESSAGES[locale] ?? ERROR_MESSAGES.es;
  const fieldErrors: LeadFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0] as keyof LeadSubmissionPayload | undefined;
    if (!field || fieldErrors[field]) continue;
    fieldErrors[field] = dict[issue.message] ?? dict.generic_invalid;
  }

  return fieldErrors;
}
