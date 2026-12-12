"use client";
import { Turnstile } from "@marsidev/react-turnstile";
import { useActionState, useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  submitRequestAction,
  type RequestFormState,
} from "@/app/request/actions";
import {
  getInitialRequestFormValues,
  PARTNER_TYPE_OPTIONS,
  SECTOR_OPTIONS,
} from "@/lib/request/schema";

const fields = [
  {
    name: "name",
    label: "Name",
    max: 100,
    autoComplete: "name",
    required: true,
  },
  {
    name: "organization",
    label: "Organization",
    max: 200,
    autoComplete: "organization",
    required: false,
  },
  {
    name: "email",
    label: "Email",
    max: 254,
    autoComplete: "email",
    required: true,
  },
  {
    name: "partnerType",
    label: "Partner Type",
    max: 150,
    autoComplete: "off",
    required: true,
  },
  {
    name: "preferredRole",
    label: "Preferred Role",
    max: 150,
    autoComplete: "off",
    required: false,
  },
  {
    name: "timeHorizon",
    label: "Time Horizon",
    max: 150,
    autoComplete: "off",
    required: false,
  },
] as const;

export function RequestForm({
  turnstileSiteKey,
}: {
  turnstileSiteKey?: string;
}) {
  const initialState: RequestFormState = {
    values: getInitialRequestFormValues(),
    fieldErrors: {},
  };
  const [state, formAction] = useActionState(submitRequestAction, initialState);
  const [turnstileKey, setTurnstileKey] = useState(0);
  const firstRender = useRef(true);
  const summary = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setTurnstileKey((key) => key + 1);
    summary.current?.focus();
  }, [state]);
  const hasErrors =
    state.formError || Object.keys(state.fieldErrors).length > 0;
  return (
    <form action={formAction} className={"mt-10 space-y-8"} noValidate>
      <p className={"text-sm text-neutral-700"}>
        Fields marked optional can be left blank.
      </p>
      {hasErrors && (
        <div
          ref={summary}
          tabIndex={-1}
          role="alert"
          className={
            "rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          }
        >
          <p>{state.formError || "Please check the highlighted fields."}</p>
          {Object.entries(state.fieldErrors).map(([key, error]) => (
            <p key={key}>
              <a href={`#briefing-${key}`}>
                {key === "sectors"
                  ? "Sectors of interest"
                  : fields.find((field) => field.name === key)?.label ||
                    "Message"}
                : {error}
              </a>
            </p>
          ))}
        </div>
      )}
      <div className={"grid gap-6 md:grid-cols-2"}>
        {fields.map(({ name, label, max, autoComplete, required }) => (
          <div key={name}>
            <label htmlFor={`briefing-${name}`} className="block font-medium">
              {label}{" "}
              <span className="font-normal text-neutral-600">
                ({required ? "required" : "optional"})
              </span>
            </label>
            {name === "partnerType" ? (
              <select
                className="mt-2 w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-500"
                id={`briefing-${name}`}
                name={name}
                autoComplete={autoComplete}
                defaultValue={state.values[name]}
                required={required}
                aria-invalid={Boolean(state.fieldErrors[name])}
                aria-describedby={
                  state.fieldErrors[name] ? `error-${name}` : undefined
                }
              >
                <option value="">Select a partner type</option>
                {PARTNER_TYPE_OPTIONS.map((partnerType) => (
                  <option key={partnerType} value={partnerType}>
                    {partnerType}
                  </option>
                ))}
              </select>
            ) : (
              <input
                className="mt-2 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-500"
                id={`briefing-${name}`}
                name={name}
                type={name === "email" ? "email" : "text"}
                autoComplete={autoComplete}
                maxLength={max}
                defaultValue={state.values[name]}
                required={required}
                aria-invalid={Boolean(state.fieldErrors[name])}
                aria-describedby={
                  state.fieldErrors[name] ? `error-${name}` : undefined
                }
              />
            )}
            {state.fieldErrors[name] && (
              <p id={`error-${name}`} className={"mt-2 text-sm text-red-700"}>
                {state.fieldErrors[name]}
              </p>
            )}
          </div>
        ))}
      </div>
      <fieldset
        id="briefing-sectors"
        tabIndex={-1}
        className={"space-y-3 text-sm text-neutral-900"}
        aria-describedby={
          state.fieldErrors.sectors ? "error-sectors" : undefined
        }
        aria-invalid={Boolean(state.fieldErrors.sectors)}
      >
        <legend>
          Sectors of Interest{" "}
          <span className="font-normal text-neutral-600">(optional)</span>
        </legend>
        {SECTOR_OPTIONS.map((title) => (
          <label key={title} className="flex items-start gap-3 py-1">
            <input
              className="mt-1 h-4 w-4 shrink-0 accent-neutral-900"
              type="checkbox"
              name="sectors"
              value={title}
              defaultChecked={state.values.sectors.includes(title)}
            />
            <span>{title}</span>
          </label>
        ))}
        {state.fieldErrors.sectors && (
          <p id="error-sectors" className={"mt-2 text-sm text-red-700"}>
            {state.fieldErrors.sectors}
          </p>
        )}
      </fieldset>
      <div>
        <label htmlFor="briefing-message" className="block">
          Message <span className={"text-neutral-700"}>(optional)</span>
        </label>
        <textarea
          className="mt-2 w-full rounded-md border border-neutral-300 px-3 py-2 text-sm text-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-500"
          id="briefing-message"
          name="message"
          rows={4}
          maxLength={3000}
          defaultValue={state.values.message}
          aria-invalid={Boolean(state.fieldErrors.message)}
          aria-describedby={
            state.fieldErrors.message ? "error-message" : undefined
          }
        />
        {state.fieldErrors.message && (
          <p id="error-message" className={"mt-2 text-sm text-red-700"}>
            {state.fieldErrors.message}
          </p>
        )}
      </div>
      <div hidden aria-hidden="true">
        <label htmlFor="company_website">Company website</label>
        <input
          id="company_website"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      {turnstileSiteKey ? (
        <div className={"space-y-3"}>
          <Turnstile
            key={turnstileKey}
            siteKey={turnstileSiteKey}
            options={{ theme: "light", size: "flexible" }}
          />
        </div>
      ) : (
        <p className={"text-sm text-neutral-700"}>
          Online requests are temporarily unavailable. Please{" "}
          <a
            className={"underline underline-offset-2"}
            href="mailto:info@chettygroup.com"
          >
            email us
          </a>
          .
        </p>
      )}
      <SubmitButton unavailable={!turnstileSiteKey} />
    </form>
  );
}
function SubmitButton({ unavailable }: { unavailable: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      className={
        "inline-flex min-w-48 items-center justify-center rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
      }
      type="submit"
      disabled={pending || unavailable}
    >
      {pending ? "Submitting..." : "Request a Private Briefing"}
    </button>
  );
}
