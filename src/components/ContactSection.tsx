"use client";

import React, { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MessageCircle,
  RotateCcw,
  Send,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { trackConversion } from "@/lib/tracking";
import { AuroraText } from "./AuroraText";
import { Reveal } from "./Reveal";
import type {
  ContactApiResponse,
  LeadSubmissionPayload,
  SystemCategory,
} from "@/types/portfolio";
import styles from "./ContactSection.module.css";

interface FormValues {
  name: string;
  email: string;
  systemType: SystemCategory;
  message: string;
  website: string;
}

type ValidationKey = "nameMin" | "emailInvalid" | "messageMin";

type FieldErrorState = Partial<
  Record<keyof LeadSubmissionPayload, { key?: ValidationKey; message?: string }>
>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  systemType: "cafe",
  message: "",
  website: "",
};

const TOPIC_ORDER: SystemCategory[] = [
  "cafe",
  "beauty",
  "investments",
  "custom",
];

function validateClient(values: FormValues): FieldErrorState {
  const errors: FieldErrorState = {};
  if (values.name.trim().length < 2) {
    errors.name = { key: "nameMin" };
  }
  const email = values.email.trim();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = { key: "emailInvalid" };
  }
  if (values.message.trim().length < 15) {
    errors.message = { key: "messageMin" };
  }
  return errors;
}

export default function ContactSection() {
  const { locale, t, profile } = useLanguage();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<FieldErrorState>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formError, setFormError] = useState<{
    key?: "generic" | "rateLimit";
    message?: string;
  } | null>(null);
  const [receipt, setReceipt] = useState<{
    id: string;
    storage: "firestore" | "preview";
  } | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const resolvedFormError = formError
    ? formError.key === "rateLimit"
      ? t.contact.form.rateLimitError
      : formError.key === "generic"
        ? t.contact.form.genericError
        : formError.message ?? t.contact.form.genericError
    : null;

  const resolveFieldError = (field: keyof LeadSubmissionPayload) => {
    const entry = fieldErrors[field];
    if (!entry) return undefined;
    if (entry.key) return t.contact.form.validation[entry.key];
    return entry.message;
  };

  const handleFieldChange = (
    field: "name" | "email" | "message" | "website",
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    if (status === "error") {
      setStatus("idle");
      setFormError(null);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setFieldErrors({});
    setFormError(null);
    setReceipt(null);
    setStatus("idle");
    window.requestAnimationFrame(() => nameInputRef.current?.focus());
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const clientErrors = validateClient(values);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus("error");
      setFormError(null);
      const firstField = (["name", "email", "message"] as const).find(
        (key) => clientErrors[key]
      );
      if (firstField) {
        document.getElementById(`contact-${firstField}`)?.focus();
      }
      return;
    }

    setStatus("submitting");
    setFormError(null);
    setFieldErrors({});

    const payload: LeadSubmissionPayload = {
      name: values.name.trim(),
      email: values.email.trim(),
      systemType: values.systemType,
      message: values.message.trim(),
      locale,
      website: values.website,
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept-Language": locale,
        },
        body: JSON.stringify(payload),
      });

      let data: ContactApiResponse | null = null;
      try {
        data = (await response.json()) as ContactApiResponse;
      } catch {
        data = null;
      }

      if (response.status === 429) {
        setStatus("error");
        setFormError({ key: "rateLimit" });
        return;
      }

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) {
          const mapped: FieldErrorState = {};
          for (const [k, msg] of Object.entries(data.fieldErrors)) {
            if (typeof msg === "string" && msg.length > 0) {
              mapped[k as keyof LeadSubmissionPayload] = { message: msg };
            }
          }
          setFieldErrors(mapped);
        }
        setStatus("error");
        setFormError(data?.error ? { message: data.error } : { key: "generic" });
        return;
      }

      setReceipt({
        id: data.id ?? "confirmed",
        storage: data.storage === "firestore" ? "firestore" : "preview",
      });
      setStatus("success");
    } catch {
      setStatus("error");
      setFormError({ key: "generic" });
    }
  };

  const nameError = resolveFieldError("name");
  const emailError = resolveFieldError("email");
  const messageError = resolveFieldError("message");
  const isSubmitting = status === "submitting";

  return (
    <section
      id="contact"
      className={`section ${styles.section}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <Reveal>
          <div className={styles.sectionHeader}>
            <p className={styles.sectionLabel}>
              <AuroraText>{t.contact.sectionLabel}</AuroraText>
            </p>
            <h2 id="contact-heading" className={styles.sectionTitle}>
              {t.contact.title}
            </h2>
            <p className={styles.sectionSubtitle}>{t.contact.subtitle}</p>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className={styles.layout}>
          {/* Columna izquierda: WhatsApp directo (con medición de conversión) + perfiles */}
          <div className={styles.leftColumn}>
            <div className={styles.calendarCard}>
              <span className={styles.calendarEyebrow}>
                {t.contact.whatsappCard.eyebrow}
              </span>
              <h3 className={styles.calendarTitle}>
                {t.contact.whatsappCard.title}
              </h3>
              <p className={styles.calendarDesc}>
                {t.contact.whatsappCard.description}
              </p>

              <div className={styles.calendarDuration}>
                <Clock size={15} strokeWidth={1.9} aria-hidden="true" />
                <span>
                  {`${profile.links.whatsappDisplay} · ${t.contact.whatsappCard.availabilityLine}`}
                </span>
              </div>

              <a
                href={profile.links.whatsapp[locale]}
                target="_blank"
                rel="noopener noreferrer"
                id="contact-whatsapp-cta"
                className={`btn btn-primary ${styles.calendarButton}`}
                onClick={() =>
                  trackConversion({
                    event: "whatsapp_click",
                    source: "contact",
                    locale,
                  })
                }
              >
                <MessageCircle size={17} strokeWidth={1.9} aria-hidden="true" />
                <span>{t.contact.whatsappCard.button}</span>
                <ArrowUpRight size={16} strokeWidth={1.9} aria-hidden="true" />
              </a>

              <p className={styles.trackedHint}>
                {t.contact.whatsappCard.trackedHint}
              </p>
            </div>

            <div className={styles.linksBox}>
              <p className={styles.linksTitle}>{t.contact.directLinksTitle}</p>
              <div className={styles.linksList}>
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.directLink}
                  onClick={() =>
                    trackConversion({
                      event: "linkedin_click",
                      source: "contact",
                      locale,
                    })
                  }
                >
                  <span>{t.contact.linkedinCta}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>

                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.directLink}
                  onClick={() =>
                    trackConversion({
                      event: "github_click",
                      source: "contact",
                      locale,
                    })
                  }
                >
                  <span>{t.contact.githubCta}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>

                {profile.links.email?.trim() ? (
                  <a
                    href={`mailto:${profile.links.email.trim()}`}
                    className={styles.directLink}
                    onClick={() =>
                      trackConversion({
                        event: "email_click",
                        source: "contact",
                        locale,
                      })
                    }
                  >
                    <span className={styles.emailInline}>
                      <Mail size={15} aria-hidden="true" />
                      {profile.links.email.trim()}
                    </span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          {/* Columna derecha: Formulario simple de contacto conectado a Firebase */}
          <div className={styles.formCard}>
            {status === "success" && receipt ? (
              <div
                className={styles.successState}
                role="status"
                aria-live="polite"
              >
                <div className={styles.successIcon} aria-hidden="true">
                  <CheckCircle2 size={28} strokeWidth={1.85} />
                </div>
                <h3 className={styles.successTitle}>
                  {t.contact.form.successTitle}
                </h3>
                <p className={styles.successBody}>
                  {receipt.storage === "firestore"
                    ? t.contact.form.successBodyFirestore
                    : t.contact.form.successBodyPreview}
                </p>

                <div className={styles.receiptMeta}>
                  <span className={styles.receiptTag}>
                    {receipt.storage === "firestore"
                      ? t.contact.form.storageFirestoreBadge
                      : t.contact.form.storagePreviewBadge}
                  </span>
                  <span className={`${styles.receiptId} tabular`}>
                    {t.contact.form.referencePrefix}: {receipt.id}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="btn btn-secondary"
                >
                  <RotateCcw size={15} strokeWidth={1.9} aria-hidden="true" />
                  <span>{t.contact.form.newMessageButton}</span>
                </button>
              </div>
            ) : (
              <form
                className={styles.form}
                onSubmit={handleSubmit}
                noValidate
                aria-busy={isSubmitting}
              >
                <h3 className={styles.formTitle}>{t.contact.form.title}</h3>

                {/* Honeypot anti-spam */}
                <div className={styles.honeypot} aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    value={values.website}
                    onChange={(e) => handleFieldChange("website", e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label htmlFor="contact-name" className={styles.label}>
                      {t.contact.form.nameLabel}
                    </label>
                    <input
                      ref={nameInputRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder={t.contact.form.namePlaceholder}
                      value={values.name}
                      onChange={(e) => handleFieldChange("name", e.target.value)}
                      className={`${styles.input} ${nameError ? styles.inputError : ""}`}
                      aria-invalid={Boolean(nameError)}
                      aria-describedby={nameError ? "contact-name-error" : undefined}
                      disabled={isSubmitting}
                    />
                    {nameError && (
                      <p id="contact-name-error" className={styles.fieldError} role="alert">
                        {nameError}
                      </p>
                    )}
                  </div>

                  <div className={styles.field}>
                    <label htmlFor="contact-email" className={styles.label}>
                      {t.contact.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder={t.contact.form.emailPlaceholder}
                      value={values.email}
                      onChange={(e) => handleFieldChange("email", e.target.value)}
                      className={`${styles.input} ${emailError ? styles.inputError : ""}`}
                      aria-invalid={Boolean(emailError)}
                      aria-describedby={emailError ? "contact-email-error" : undefined}
                      disabled={isSubmitting}
                    />
                    {emailError && (
                      <p id="contact-email-error" className={styles.fieldError} role="alert">
                        {emailError}
                      </p>
                    )}
                  </div>
                </div>

                <fieldset className={styles.topicFieldset}>
                  <legend className={styles.label}>
                    {t.contact.form.topicLabel}
                  </legend>
                  <div className={styles.topicGrid}>
                    {TOPIC_ORDER.map((topic) => {
                      const active = values.systemType === topic;
                      return (
                        <label
                          key={topic}
                          htmlFor={`contact-topic-${topic}`}
                          className={`${styles.topicOption} ${active ? styles.topicOptionActive : ""}`}
                        >
                          <input
                            id={`contact-topic-${topic}`}
                            type="radio"
                            name="systemType"
                            value={topic}
                            checked={active}
                            onChange={() =>
                              setValues((prev) => ({ ...prev, systemType: topic }))
                            }
                            className="sr-only"
                            disabled={isSubmitting}
                          />
                          <span>{t.contact.form.topics[topic]}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div className={styles.field}>
                  <label htmlFor="contact-message" className={styles.label}>
                    {t.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder={t.contact.form.messagePlaceholder}
                    value={values.message}
                    onChange={(e) => handleFieldChange("message", e.target.value)}
                    className={`${styles.textarea} ${messageError ? styles.inputError : ""}`}
                    aria-invalid={Boolean(messageError)}
                    aria-describedby={messageError ? "contact-message-error" : undefined}
                    disabled={isSubmitting}
                  />
                  {messageError && (
                    <p id="contact-message-error" className={styles.fieldError} role="alert">
                      {messageError}
                    </p>
                  )}
                </div>

                {resolvedFormError && (
                  <div className={styles.errorBanner} role="alert">
                    <AlertCircle size={16} strokeWidth={2} aria-hidden="true" />
                    <span>{resolvedFormError}</span>
                  </div>
                )}

                <div className={styles.submitRow}>
                  <button
                    type="submit"
                    className={`btn btn-primary ${styles.submitButton}`}
                    disabled={isSubmitting}
                  >
                    <Send size={16} strokeWidth={1.9} aria-hidden="true" />
                    <span>
                      {isSubmitting
                        ? t.contact.form.submittingButton
                        : t.contact.form.submitButton}
                    </span>
                  </button>
                  <p className={styles.privacyNote}>{t.contact.form.privacyNote}</p>
                </div>
              </form>
            )}
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
