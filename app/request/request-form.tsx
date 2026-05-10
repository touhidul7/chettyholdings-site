"use client";

import { useActionState } from "react";
import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import Script from "next/script";

import { submitRequestAction } from "@/app/request/actions";
import type { RequestFormState } from "@/app/request/actions";
import {
  CHECK_SIZE_BAND_OPTIONS,
  FIRM_TYPE_OPTIONS,
  MANDATE_OPTIONS,
  PRIMARY_REGION_OPTIONS,
  getInitialRequestFormValues,
} from "@/lib/request/schema";

const MANDATE_LABELS: Record<string, string> = {
  "consumer-brands": "Consumer brands",
  "consumer-expansion": "Consumer expansion",
  "sports-media-ip": "Sports / media IP",
  "technology-infrastructure": "Technology infrastructure",
  manufacturing: "Manufacturing",
  "supply-integration": "Supply integration",
  advisory: "Advisory",
  "real-estate": "Real estate",
  other: "Other",
};

export function RequestForm({ turnstileSiteKey }: { turnstileSiteKey?: string }) {
  const initialState: RequestFormState = {
    values: getInitialRequestFormValues(),
    fieldErrors: {},
  };
  const [state, formAction] = useActionState(
    submitRequestAction,
    initialState,
  );

  return (
    <form action={formAction} className="mt-10 space-y-8" noValidate>
      {state.formError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {state.formError}
        </div>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Name" required error={state.fieldErrors.name}>
          <input
            name="name"
            type="text"
            maxLength={100}
            defaultValue={state.values.name}
            className={inputClass}
            required
          />
        </Field>

        <Field label="Email" required error={state.fieldErrors.email}>
          <input
            name="email"
            type="email"
            maxLength={254}
            defaultValue={state.values.email}
            className={inputClass}
            autoComplete="email"
            required
          />
        </Field>

        <Field label="Firm / organization name" required error={state.fieldErrors.firmName}>
          <input
            name="firmName"
            type="text"
            maxLength={200}
            defaultValue={state.values.firmName}
            className={inputClass}
            required
          />
        </Field>

        <Field label="Firm type" required error={state.fieldErrors.firmType}>
          <select
            name="firmType"
            className={inputClass}
            defaultValue={state.values.firmType}
            required
          >
            <option value="">Select firm type</option>
            {FIRM_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Primary region" required error={state.fieldErrors.primaryRegion}>
          <select
            name="primaryRegion"
            className={inputClass}
            defaultValue={state.values.primaryRegion}
            required
          >
            <option value="">Select region</option>
            {PRIMARY_REGION_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Country / city (optional)" error={state.fieldErrors.location}>
          <input
            name="location"
            type="text"
            maxLength={120}
            defaultValue={state.values.location}
            className={inputClass}
            placeholder="Toronto / NYC"
          />
        </Field>
      </div>

      <fieldset className="space-y-3">
        <legend className="text-sm font-medium text-neutral-900">
          Mandate / focus <span className="text-red-600">*</span>
        </legend>
        <p className="text-xs text-neutral-500">
          Select at least one area. Add notes if context helps.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          {MANDATE_OPTIONS.map((option) => (
            <label key={option} className="inline-flex items-center gap-3 text-sm text-neutral-700">
              <input
                type="checkbox"
                name="mandates"
                value={option}
                defaultChecked={state.values.mandates.includes(option)}
                className="h-4 w-4 rounded border-neutral-300 text-neutral-900 focus:ring-neutral-400"
              />
              {MANDATE_LABELS[option]}
            </label>
          ))}
        </div>
        {state.fieldErrors.mandates ? (
          <p className="text-xs text-red-600">{state.fieldErrors.mandates}</p>
        ) : null}
      </fieldset>

      <Field label="Mandate notes (optional)" error={state.fieldErrors.mandateNotes}>
        <textarea
          name="mandateNotes"
          maxLength={300}
          rows={3}
          defaultValue={state.values.mandateNotes}
          className={inputClass}
          placeholder="Optional context (max 300 chars)"
        />
      </Field>

      <Field label="Check-size band" required error={state.fieldErrors.checkSizeBand}>
        <select
          name="checkSizeBand"
          className={inputClass}
          defaultValue={state.values.checkSizeBand}
          required
        >
          <option value="">Select a band</option>
          {CHECK_SIZE_BAND_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>
      <p className="-mt-5 text-xs text-neutral-500">
        Indicative commitment band (not binding).
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <Field label="Phone (optional)" error={state.fieldErrors.phone}>
          <input
            name="phone"
            type="tel"
            maxLength={40}
            defaultValue={state.values.phone}
            className={inputClass}
            autoComplete="tel"
          />
        </Field>
      </div>

      <Field label="Message (optional)" error={state.fieldErrors.message}>
        <textarea
          name="message"
          maxLength={1000}
          rows={6}
          defaultValue={state.values.message}
          className={inputClass}
          placeholder="Optional message (max 1,000 chars)"
        />
      </Field>

      <div className="hidden" aria-hidden>
        <label htmlFor="company_website">Company website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue={state.values.companyWebsite}
        />
      </div>

      {turnstileSiteKey ? (
        <div className="space-y-3">
          <Script
            id="turnstile-api"
            src="https://challenges.cloudflare.com/turnstile/v0/api.js"
            strategy="afterInteractive"
          />
          <div
            className="cf-turnstile"
            data-sitekey={turnstileSiteKey}
            data-theme="light"
          />
        </div>
      ) : (
        <p className="text-xs text-neutral-500">
          Turnstile is in local stub mode (no site key configured).
        </p>
      )}

      <SubmitButton />
    </form>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-2 text-sm">
      <span className="font-medium text-neutral-900">
        {label} {required ? <span className="text-red-600">*</span> : null}
      </span>
      {children}
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-w-48 items-center justify-center rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Submitting..." : "Submit introduction request"}
    </button>
  );
}

const inputClass =
  "w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-neutral-500 focus:outline-none focus:ring-1 focus:ring-neutral-500";
