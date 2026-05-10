export const CHECK_SIZE_BAND_OPTIONS = [
  "Under 1M",
  "1M-5M",
  "5M-15M",
  "15M+",
  "Prefer not to say",
] as const;

export type CheckSizeBand = (typeof CHECK_SIZE_BAND_OPTIONS)[number];

export type RequestFormValues = {
  name: string;
  email: string;
  mandateNotes: string;
  checkSizeBand: string;
  phone: string;
  companyWebsite: string;
  turnstileToken: string;
};

export type ParsedRequestSubmission = {
  name: string;
  email: string;
  mandateNotes: string;
  checkSizeBand: CheckSizeBand;
  phoneNormalized: string;
  companyWebsite: string;
  turnstileToken: string;
};

export type RequestFieldErrors = Partial<Record<keyof RequestFormValues, string>>;

export type RequestValidationResult =
  | { ok: true; values: RequestFormValues; data: ParsedRequestSubmission }
  | {
      ok: false;
      values: RequestFormValues;
      fieldErrors: RequestFieldErrors;
      formError?: string;
    };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CHECK_SIZE_BAND_SET = new Set<string>(CHECK_SIZE_BAND_OPTIONS);

const EMPTY_VALUES: RequestFormValues = {
  name: "",
  email: "",
  mandateNotes: "",
  checkSizeBand: "",
  phone: "",
  companyWebsite: "",
  turnstileToken: "",
};

export function getInitialRequestFormValues(): RequestFormValues {
  return { ...EMPTY_VALUES };
}

export function parseAndValidateRequest(formData: FormData): RequestValidationResult {
  const rawValues: RequestFormValues = {
    name: getTrimmedString(formData, "name"),
    email: getTrimmedString(formData, "email").toLowerCase(),
    mandateNotes: getTrimmedString(formData, "mandateNotes"),
    checkSizeBand: getTrimmedString(formData, "checkSizeBand"),
    phone: getTrimmedString(formData, "phone"),
    companyWebsite: getTrimmedString(formData, "company_website"),
    turnstileToken: getTrimmedString(formData, "cf-turnstile-response"),
  };

  const fieldErrors: RequestFieldErrors = {};

  if (rawValues.name.length < 1 || rawValues.name.length > 100) {
    fieldErrors.name = "Enter your name (1-100 characters).";
  }
  if (
    rawValues.email.length < 1 ||
    rawValues.email.length > 254 ||
    !EMAIL_REGEX.test(rawValues.email)
  ) {
    fieldErrors.email = "Enter a valid email address.";
  }

  if (rawValues.mandateNotes.length > 300) {
    fieldErrors.mandateNotes = "Mandate notes must be 300 characters or fewer.";
  }
  if (!CHECK_SIZE_BAND_SET.has(rawValues.checkSizeBand)) {
    fieldErrors.checkSizeBand = "Select a check-size band.";
  }
  if (rawValues.phone.length > 40) {
    fieldErrors.phone = "Phone must be 40 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, values: rawValues, fieldErrors };
  }

  return {
    ok: true,
    values: rawValues,
    data: {
      name: rawValues.name,
      email: rawValues.email,
      mandateNotes: rawValues.mandateNotes,
      checkSizeBand: rawValues.checkSizeBand as CheckSizeBand,
      phoneNormalized: normalizePhone(rawValues.phone),
      companyWebsite: rawValues.companyWebsite,
      turnstileToken: rawValues.turnstileToken,
    },
  };
}

export function normalizePhone(rawPhone: string): string {
  const compact = rawPhone.replace(/[()\-\s]/g, "");
  if (!compact) return "";
  if (compact.startsWith("+")) {
    return `+${compact.slice(1).replace(/\+/g, "")}`;
  }
  return compact.replace(/\+/g, "");
}

function getTrimmedString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}
