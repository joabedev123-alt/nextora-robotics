"use client";

import { FormEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import { isEmail, isOfficialUrl, siteConfig, whatsappHref } from "@/config/site";
import { getCopy } from "@/content";
import { industries, requestTypes, serviceOptions, type RequestType } from "@/content/en";
import { validatePayload, type ContactPayload, type FieldErrors } from "@/lib/contact";
import { ContactCta } from "./ContactCta";
import { useContactIntent } from "./ContactIntent";

const copy = getCopy();

const emptyForm = {
  fullName: "",
  workEmail: "",
  company: "",
  requestType: "" as RequestType | "",
  projectDescription: "",
  phone: "",
  industry: "",
  serviceOfInterest: "",
  projectLocation: "",
  targetTimeline: "",
  website: "",
};

const fieldOrder: (keyof FieldErrors)[] = [
  "fullName",
  "workEmail",
  "company",
  "requestType",
  "projectDescription",
  "phone",
  "industry",
  "serviceOfInterest",
  "projectLocation",
  "targetTimeline",
];

const labels: Record<string, string> = {
  fullName: copy.contact.labels.fullName,
  workEmail: copy.contact.labels.workEmail,
  company: copy.contact.labels.company,
  requestType: copy.contact.labels.requestType,
  projectDescription: copy.contact.labels.projectDescription,
  phone: copy.contact.labels.phone,
  industry: copy.contact.labels.industry,
  serviceOfInterest: copy.contact.labels.service,
  projectLocation: copy.contact.labels.location,
  targetTimeline: copy.contact.labels.timeline,
};

function hasOfficialChannel() {
  return (
    isEmail(siteConfig.commercialEmail) ||
    isEmail(siteConfig.engineeringEmail) ||
    isEmail(siteConfig.technicalEmail) ||
    Boolean(whatsappHref(siteConfig.whatsappE164)) ||
    isOfficialUrl(siteConfig.scheduleUrl)
  );
}

export function ContactForm() {
  const { prefill } = useContactIntent();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [available, setAvailable] = useState<boolean | null>(null);
  const startedAt = useRef(0);
  const summaryRef = useRef<HTMLDivElement>(null);
  const formId = useId();
  const appliedToken = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
    let cancelled = false;
    fetch("/api/contact")
      .then((response) => response.json())
      .then((data: { available?: boolean }) => {
        if (!cancelled) setAvailable(Boolean(data.available));
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!prefill.token || prefill.token === appliedToken.current) return;
    appliedToken.current = prefill.token;
    setForm((current) => ({
      ...current,
      requestType: prefill.intent ?? current.requestType,
      serviceOfInterest: prefill.service ?? current.serviceOfInterest,
    }));
  }, [prefill]);

  const errorList = useMemo(
    () => fieldOrder.filter((key) => errors[key]).map((key) => ({ key, message: errors[key] as string })),
    [errors],
  );

  function update<K extends keyof typeof emptyForm>(key: K, value: (typeof emptyForm)[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const payload: ContactPayload = {
      ...form,
      startedAt: startedAt.current,
    };
    const nextErrors = validatePayload(payload);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    if (available === false) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        errors?: FieldErrors;
      };

      if (response.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }

      if (response.ok && data.ok) {
        setStatus("success");
        setForm(emptyForm);
        startedAt.current = Date.now();
        return;
      }

      if (data.code === "unavailable") setAvailable(false);
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const unavailableMessage = hasOfficialChannel()
    ? copy.contact.unavailableWithChannels
    : copy.contact.unavailable;

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <p className="form-note">{copy.contact.requiredNote}</p>

      {available === false ? (
        <p className="form-banner" role="status">
          {unavailableMessage}
        </p>
      ) : null}

      {errorList.length > 0 ? (
        <div className="form-summary" ref={summaryRef} tabIndex={-1} role="alert">
          <p>{copy.contact.errorSummary}</p>
          <ul>
            {errorList.map((item) => (
              <li key={item.key}>
                <a href={`#${formId}-${item.key}`}>
                  {labels[item.key]}: {item.message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="form-grid">
        <Field
          id={`${formId}-fullName`}
          label={copy.contact.labels.fullName}
          error={errors.fullName}
          required
        >
          <input
            id={`${formId}-fullName`}
            name="fullName"
            autoComplete="name"
            value={form.fullName}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${formId}-fullName-error` : undefined}
            onChange={(event) => update("fullName", event.target.value)}
          />
        </Field>

        <Field
          id={`${formId}-workEmail`}
          label={copy.contact.labels.workEmail}
          error={errors.workEmail}
          required
        >
          <input
            id={`${formId}-workEmail`}
            name="workEmail"
            type="email"
            autoComplete="email"
            value={form.workEmail}
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={errors.workEmail ? `${formId}-workEmail-error` : undefined}
            onChange={(event) => update("workEmail", event.target.value)}
          />
        </Field>

        <Field
          id={`${formId}-company`}
          label={copy.contact.labels.company}
          error={errors.company}
          required
        >
          <input
            id={`${formId}-company`}
            name="company"
            autoComplete="organization"
            value={form.company}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? `${formId}-company-error` : undefined}
            onChange={(event) => update("company", event.target.value)}
          />
        </Field>

        <Field id={`${formId}-phone`} label={copy.contact.labels.phone} error={errors.phone} optional>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
            onChange={(event) => update("phone", event.target.value)}
          />
        </Field>

        <Field
          id={`${formId}-requestType`}
          label={copy.contact.labels.requestType}
          error={errors.requestType}
          required
        >
          <select
            id={`${formId}-requestType`}
            name="requestType"
            value={form.requestType}
            aria-invalid={Boolean(errors.requestType)}
            aria-describedby={errors.requestType ? `${formId}-requestType-error` : undefined}
            onChange={(event) => update("requestType", event.target.value as RequestType | "")}
          >
            <option value="">{copy.contact.labels.select}</option>
            {requestTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field id={`${formId}-industry`} label={copy.contact.labels.industry} error={errors.industry} optional>
          <select
            id={`${formId}-industry`}
            name="industry"
            value={form.industry}
            onChange={(event) => update("industry", event.target.value)}
          >
            <option value="">{copy.contact.labels.select}</option>
            {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id={`${formId}-serviceOfInterest`}
          label={copy.contact.labels.service}
          error={errors.serviceOfInterest}
          optional
        >
          <select
            id={`${formId}-serviceOfInterest`}
            name="serviceOfInterest"
            value={form.serviceOfInterest}
            onChange={(event) => update("serviceOfInterest", event.target.value)}
          >
            <option value="">{copy.contact.labels.select}</option>
            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </Field>

        <Field
          id={`${formId}-projectLocation`}
          label={copy.contact.labels.location}
          error={errors.projectLocation}
          optional
        >
          <input
            id={`${formId}-projectLocation`}
            name="projectLocation"
            autoComplete="country-name"
            value={form.projectLocation}
            onChange={(event) => update("projectLocation", event.target.value)}
          />
        </Field>

        <Field
          id={`${formId}-targetTimeline`}
          label={copy.contact.labels.timeline}
          error={errors.targetTimeline}
          optional
        >
          <input
            id={`${formId}-targetTimeline`}
            name="targetTimeline"
            autoComplete="off"
            value={form.targetTimeline}
            onChange={(event) => update("targetTimeline", event.target.value)}
          />
        </Field>
      </div>

      <Field
        id={`${formId}-projectDescription`}
        label={copy.contact.labels.projectDescription}
        error={errors.projectDescription}
        required
      >
        <textarea
          id={`${formId}-projectDescription`}
          name="projectDescription"
          rows={6}
          value={form.projectDescription}
          aria-invalid={Boolean(errors.projectDescription)}
          aria-describedby={errors.projectDescription ? `${formId}-projectDescription-error` : undefined}
          onChange={(event) => update("projectDescription", event.target.value)}
        />
      </Field>

      <div className="honeypot" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Company website</label>
        <input
          id={`${formId}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <p className="form-note">{siteConfig.legal.dataUseNotice}</p>

      <div className="form-actions">
        <button className="btn btn-primary" type="submit" disabled={status === "submitting" || available === false}>
          {status === "submitting" ? copy.contact.submitting : copy.contact.submit}
        </button>
        {isOfficialUrl(siteConfig.scheduleUrl) ? (
          <a className="btn btn-secondary" href={siteConfig.scheduleUrl} rel="noreferrer">
            {copy.contact.schedule}
          </a>
        ) : (
          <ContactCta className="btn btn-secondary" intent="Technical Consultation">
            {copy.contact.requestConsult}
          </ContactCta>
        )}
      </div>

      {status === "success" ? (
        <p className="form-success" role="status">
          {copy.contact.success}
        </p>
      ) : null}
      {status === "error" ? (
        <p className="form-error" role="alert">
          {available === false ? unavailableMessage : copy.contact.failure}
        </p>
      ) : null}
    </form>
  );
}

function Field({
  id,
  label,
  error,
  required,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        {required ? <span aria-hidden="true"> *</span> : null}
        {optional ? <span className="optional"> ({copy.contact.labels.optional})</span> : null}
      </label>
      {children}
      {error ? (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
