"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import { useActionState, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

import { submitRequestAction } from "@/app/request/actions";
import type { RequestFormState } from "@/app/request/actions";
import {
  CHECK_SIZE_BAND_OPTIONS,
  getInitialRequestFormValues,
} from "@/lib/request/schema";

export function RequestForm({ turnstileSiteKey }: { turnstileSiteKey?: string }) {
  const initialState: RequestFormState = {
    values: getInitialRequestFormValues(),
    fieldErrors: {},
  };
  const [state, formAction] = useActionState(
    submitRequestAction,
    initialState,
  );

  const [turnstileKey, setTurnstileKey] = useState(0);
  const skipTurnstileResetRef = useRef(true);

  useEffect(() => {
    if (skipTurnstileResetRef.current) {
      skipTurnstileResetRef.current = false;
      return;
    }
    if (state.formError) {
      setTurnstileKey((k) => k + 1);
    }
  }, [state]);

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
      </div>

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
          <p className="text-xs text-neutral-500">
            Complete the check below before submitting.
          </p>
          <Turnstile
            key={turnstileKey}
            siteKey={turnstileSiteKey}
            options={{ theme: "light" }}
          />
        </div>
      ) : (
        <p className="text-xs text-neutral-500">
          Turnstile is not configured (<code className="text-[0.7rem]">TURNSTILE_SITE_KEY</code>
          ). Submissions are rejected unless{" "}
          <code className="text-[0.7rem]">TURNSTILE_BYPASS_DEV=1</code> is set in non-production.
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
