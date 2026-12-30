"use client";

import React, { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Layers,
  Mail,
  Package,
  Receipt,
  RotateCcw,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import type {
  ContactApiResponse,
  LeadSubmissionPayload,
  SystemCategory,
} from "@/types/portfolio";
import styles from "./ContactSection.module.css";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

type ClientValidationKey =
  | "nameMin"
  | "emailInvalid"
  | "companyMax"
  | "systemTypeInvalid"
  | "messageMin";

type FieldErrorState = Partial<
  Record<
    keyof LeadSubmissionPayload,
    { key?: ClientValidationKey; message?: string }
  >
>;

interface FormValues {
  name: string;
  email: string;
  company: string;
  systemType: SystemCategory;
  budget: string;
  message: string;
  website: string; // Honeypot field
}

interface SuccessReceipt {
  id: string;
  storage: "firestore" | "preview";
}

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  company: "",
  systemType: "erp",
  budget: "",
  message: "",
  website: "",
};

const SYSTEM_OPTIONS: {
  id: SystemCategory;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; "aria-hidden"?: boolean }>;
}[] = [
  { id: "erp", Icon: Layers },
  { id: "stock", Icon: Package },
  { id: "crm", Icon: Users },
  { id: "billing", Icon: Receipt },
  { id: "custom", Icon: SlidersHorizontal },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MESSAGE_MAX_LENGTH = 2000;

function formatDisplayUrl(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    const cleanPath = parsed.pathname.replace(/\/+$/, "");
    return `${parsed.host.replace(/^www\./, "")}${cleanPath}`;
  } catch {
    return rawUrl;
  }
}

function LinkedInIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function validateClientValues(values: FormValues): FieldErrorState {
  const errors: FieldErrorState = {};

  if (values.name.trim().length < 2) {
    errors.name = { key: "nameMin" };
  }

  const trimmedEmail = values.email.trim();
  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail) || trimmedEmail.length > 160) {
    errors.email = { key: "emailInvalid" };
  }

  if (values.company.trim().length > 120) {
    errors.company = { key: "companyMax" };
  }

  if (!SYSTEM_OPTIONS.some((opt) => opt.id === values.systemType)) {
    errors.systemType = { key: "systemTypeInvalid" };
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
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [formError, setFormError] = useState<{
    key?: "generic" | "rateLimit";
    message?: string;
  } | null>(null);
  const [receipt, setReceipt] = useState<SuccessReceipt | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  const resolvedFormError = formError
    ? formError.key === "rateLimit"
      ? t.contact.form.rateLimitError
      : formError.key === "generic"
        ? t.contact.form.genericError
        : formError.message ?? t.contact.form.genericError
    : null;

  const resolveFieldError = (
    field: keyof LeadSubmissionPayload
  ): string | undefined => {
    const entry = fieldErrors[field];
    if (!entry) return undefined;
    if (entry.key) {
      return t.contact.form.validation[entry.key];
    }
    return entry.message;
  };

  const clearFieldError = (field: keyof LeadSubmissionPayload) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleTextChange = (
    field: "name" | "email" | "company" | "budget" | "message" | "website",
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    clearFieldError(field);
    if (status === "error") {
      setStatus("idle");
      setFormError(null);
    }
  };

  const handleSystemChange = (systemType: SystemCategory) => {
    setValues((prev) => ({ ...prev, systemType }));
    clearFieldError("systemType");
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
    window.requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const clientErrors = validateClientValues(values);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus("error");
      setFormError(null);

      // Move focus to the first invalid field for keyboard/screen-reader users
      const focusOrder: {
        field: keyof LeadSubmissionPayload;
        elementId: string;
      }[] = [
        { field: "name", elementId: "contact-name" },
        { field: "email", elementId: "contact-email" },
        { field: "company", elementId: "contact-company" },
        { field: "message", elementId: "contact-message" },
      ];

      for (const item of focusOrder) {
        if (clientErrors[item.field]) {
          document.getElementById(item.elementId)?.focus();
          break;
        }
      }
      return;
    }

    setStatus("submitting");
    setFormError(null);
    setFieldErrors({});

    const payload: LeadSubmissionPayload = {
      name: values.name.trim(),
      email: values.email.trim(),
      company: values.company.trim() || undefined,
      systemType: values.systemType,
      budget: values.budget || undefined,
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
        if (data?.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
          const mapped: FieldErrorState = {};
          for (const [key, msg] of Object.entries(data.fieldErrors)) {
            if (typeof msg === "string" && msg.length > 0) {
              mapped[key as keyof LeadSubmissionPayload] = { message: msg };
            }
          }
          setFieldErrors(mapped);
        }

        setStatus("error");
        setFormError(
          data?.error ? { message: data.error } : { key: "generic" }
        );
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
  const companyError = resolveFieldError("company");
  const systemTypeError = resolveFieldError("systemType");
  const messageError = resolveFieldError("message");
  const isSubmitting = status === "submitting";

  return (
    <section
      id="contact"
      className={`section ${styles.section}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className={styles.layout}>
          {/* Left Column: Editorial intro, availability & direct channels */}
          <div className={styles.infoColumn}>
            <div className={styles.headerBlock}>
              <p className={styles.eyebrow}>{t.contact.sectionLabel}</p>
              <h2 id="contact-heading" className={styles.title}>
                {t.contact.title}
              </h2>
              <p className={styles.subtitle}>{t.contact.subtitle}</p>
            </div>

            <div className={styles.statusCard}>
              <div className={styles.statusRow}>
                <span className={styles.statusIconWrap} aria-hidden="true">
                  <Clock size={16} strokeWidth={1.9} />
                </span>
                <div>
                  <p className={styles.statusLabel}>
                    {t.contact.responseTimeLabel}
                  </p>
                  <p className={styles.statusValue}>
                    {t.contact.responseTimeValue}
                  </p>
                </div>
              </div>

              <div className={styles.statusDivider} />

              <div className={styles.availabilityRow}>
                <span className={styles.liveDot} aria-hidden="true" />
                <div className={styles.availabilityMeta}>
                  <span className={styles.availabilityText}>
                    {profile.availability[locale]}
                  </span>
                  <span className={styles.locationText}>
                    {profile.location[locale]}
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.channelsBlock}>
              <h3 className={styles.channelsHeading}>
                {t.contact.directChannelsTitle}
              </h3>
              <ul className={styles.channelList}>
                <li>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelCard}
                  >
                    <span className={styles.channelIcon}>
                      <LinkedInIcon />
                    </span>
                    <span className={styles.channelBody}>
                      <span className={styles.channelLabel}>
                        {t.contact.linkedinCta}
                      </span>
                      <span className={styles.channelDetail}>
                        {formatDisplayUrl(profile.links.linkedin)}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.8}
                      className={styles.channelArrow}
                      aria-hidden="true"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelCard}
                  >
                    <span className={styles.channelIcon}>
                      <GitHubIcon />
                    </span>
                    <span className={styles.channelBody}>
                      <span className={styles.channelLabel}>
                        {t.contact.githubCta}
                      </span>
                      <span className={styles.channelDetail}>
                        {formatDisplayUrl(profile.links.github)}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.8}
                      className={styles.channelArrow}
                      aria-hidden="true"
                    />
                  </a>
                </li>

                <li>
                  <a
                    href={`mailto:${profile.links.email}`}
                    className={styles.channelCard}
                  >
                    <span className={styles.channelIcon}>
                      <Mail size={18} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className={styles.channelBody}>
                      <span className={styles.channelLabel}>
                        {t.contact.emailCta}
                      </span>
                      <span className={styles.channelDetail}>
                        {profile.links.email}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      strokeWidth={1.8}
                      className={styles.channelArrow}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Guided inquiry form or confirmation state */}
          <div className={styles.formColumn}>
            <div className={styles.formCard}>
              {status === "success" && receipt ? (
                <div
                  className={styles.successState}
                  role="status"
                  aria-live="polite"
                >
                  <div className={styles.successIconBadge} aria-hidden="true">
                    <CheckCircle2 size={28} strokeWidth={1.8} />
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
                    className={`btn btn-secondary ${styles.resetButton}`}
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
                  {/* Visually hidden honeypot field to catch automated bots */}
                  <div className={styles.honeypot} aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      value={values.website}
                      onChange={(e) =>
                        handleTextChange("website", e.target.value)
                      }
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className={styles.fieldRow}>
                    <div className={styles.field}>
                      <label htmlFor="contact-name" className={styles.label}>
                        {t.contact.form.nameLabel}
                        <span className={styles.requiredMark} aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        maxLength={100}
                        placeholder={t.contact.form.namePlaceholder}
                        value={values.name}
                        onChange={(e) =>
                          handleTextChange("name", e.target.value)
                        }
                        aria-invalid={Boolean(nameError)}
                        aria-describedby={
                          nameError ? "contact-name-error" : undefined
                        }
                        className={`${styles.input} ${
                          nameError ? styles.inputError : ""
                        }`}
                        disabled={isSubmitting}
                      />
                      {nameError && (
                        <p
                          id="contact-name-error"
                          className={styles.fieldError}
                          role="alert"
                        >
                          {nameError}
                        </p>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="contact-email" className={styles.label}>
                        {t.contact.form.emailLabel}
                        <span className={styles.requiredMark} aria-hidden="true">
                          *
                        </span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        maxLength={160}
                        placeholder={t.contact.form.emailPlaceholder}
                        value={values.email}
                        onChange={(e) =>
                          handleTextChange("email", e.target.value)
                        }
                        aria-invalid={Boolean(emailError)}
                        aria-describedby={
                          emailError ? "contact-email-error" : undefined
                        }
                        className={`${styles.input} ${
                          emailError ? styles.inputError : ""
                        }`}
                        disabled={isSubmitting}
                      />
                      {emailError && (
                        <p
                          id="contact-email-error"
                          className={styles.fieldError}
                          role="alert"
                        >
                          {emailError}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className={styles.fieldRow}>
                    <div className={styles.field}>
                      <label htmlFor="contact-company" className={styles.label}>
                        {t.contact.form.companyLabel}
                      </label>
                      <input
                        id="contact-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        maxLength={120}
                        placeholder={t.contact.form.companyPlaceholder}
                        value={values.company}
                        onChange={(e) =>
                          handleTextChange("company", e.target.value)
                        }
                        aria-invalid={Boolean(companyError)}
                        aria-describedby={
                          companyError ? "contact-company-error" : undefined
                        }
                        className={`${styles.input} ${
                          companyError ? styles.inputError : ""
                        }`}
                        disabled={isSubmitting}
                      />
                      {companyError && (
                        <p
                          id="contact-company-error"
                          className={styles.fieldError}
                          role="alert"
                        >
                          {companyError}
                        </p>
                      )}
                    </div>

                    <div className={styles.field}>
                      <label htmlFor="contact-budget" className={styles.label}>
                        {t.contact.form.budgetLabel}
                      </label>
                      <div className={styles.selectWrap}>
                        <select
                          id="contact-budget"
                          name="budget"
                          value={values.budget}
                          onChange={(e) =>
                            handleTextChange("budget", e.target.value)
                          }
                          className={styles.select}
                          disabled={isSubmitting}
                        >
                          {t.contact.form.budgetOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Interactive system type selector */}
                  <fieldset
                    className={styles.fieldset}
                    aria-invalid={Boolean(systemTypeError)}
                    aria-describedby={
                      systemTypeError ? "contact-system-error" : undefined
                    }
                    disabled={isSubmitting}
                  >
                    <legend className={styles.label}>
                      {t.contact.form.systemTypeLabel}
                      <span className={styles.requiredMark} aria-hidden="true">
                        *
                      </span>
                    </legend>

                    <div className={styles.systemGrid}>
                      {SYSTEM_OPTIONS.map(({ id, Icon }) => {
                        const isSelected = values.systemType === id;
                        return (
                          <label
                            key={id}
                            className={`${styles.systemOption} ${
                              isSelected ? styles.systemOptionActive : ""
                            }`}
                          >
                            <input
                              type="radio"
                              name="systemType"
                              value={id}
                              checked={isSelected}
                              onChange={() => handleSystemChange(id)}
                              className={styles.srOnly}
                            />
                            <span
                              className={styles.systemIcon}
                              aria-hidden="true"
                            >
                              <Icon size={16} strokeWidth={1.85} />
                            </span>
                            <span className={styles.systemLabel}>
                              {t.contact.form.systemTypes[id]}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    {systemTypeError && (
                      <p
                        id="contact-system-error"
                        className={styles.fieldError}
                        role="alert"
                      >
                        {systemTypeError}
                      </p>
                    )}
                  </fieldset>

                  <div className={styles.field}>
                    <div className={styles.labelRow}>
                      <label htmlFor="contact-message" className={styles.label}>
                        {t.contact.form.messageLabel}
                        <span className={styles.requiredMark} aria-hidden="true">
                          *
                        </span>
                      </label>
                      <span
                        className={`${styles.charCounter} tabular`}
                        aria-hidden="true"
                      >
                        {values.message.length}/{MESSAGE_MAX_LENGTH}
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={5}
                      maxLength={MESSAGE_MAX_LENGTH}
                      placeholder={t.contact.form.messagePlaceholder}
                      value={values.message}
                      onChange={(e) =>
                        handleTextChange("message", e.target.value)
                      }
                      aria-invalid={Boolean(messageError)}
                      aria-describedby={
                        messageError ? "contact-message-error" : undefined
                      }
                      className={`${styles.textarea} ${
                        messageError ? styles.inputError : ""
                      }`}
                      disabled={isSubmitting}
                    />
                    {messageError && (
                      <p
                        id="contact-message-error"
                        className={styles.fieldError}
                        role="alert"
                      >
                        {messageError}
                      </p>
                    )}
                  </div>

                  {resolvedFormError && (
                    <div className={styles.errorBanner} role="alert">
                      <AlertCircle
                        size={16}
                        strokeWidth={2}
                        className={styles.errorBannerIcon}
                        aria-hidden="true"
                      />
                      <span>{resolvedFormError}</span>
                    </div>
                  )}

                  <div className={styles.submitBlock}>
                    <button
                      type="submit"
                      className={`btn btn-primary ${styles.submitButton}`}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <span className={styles.spinner} aria-hidden="true" />
                          <span>{t.contact.form.submittingButton}</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} strokeWidth={1.9} aria-hidden="true" />
                          <span>{t.contact.form.submitButton}</span>
                        </>
                      )}
                    </button>

                    <p className={styles.privacyNote}>
                      <ShieldCheck
                        size={14}
                        strokeWidth={1.9}
                        className={styles.privacyIcon}
                        aria-hidden="true"
                      />
                      <span>{t.contact.form.privacyNote}</span>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
