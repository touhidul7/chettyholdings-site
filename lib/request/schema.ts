export const FIRM_TYPE_OPTIONS = [
  "Family office",
  "Institutional allocator",
  "Pension / endowment / foundation",
  "Asset manager / fund",
  "Strategic corporation",
  "High-net-worth individual",
  "Intermediary / advisor",
  "Operator / founder",
  "Other",
  "Prefer not to say",
] as const;

export const PRIMARY_REGION_OPTIONS = [
  "North America",
  "Europe / UK",
  "Middle East",
  "Asia-Pacific",
  "Latin America",
  "Africa",
  "Global / multi-region",
  "Other",
] as const;

export const CHECK_SIZE_BAND_OPTIONS = [
  "Under 1M",
  "1M-5M",
  "5M-15M",
  "15M+",
  "Prefer not to say",
] as const;

export const MANDATE_OPTIONS = [
  "consumer-brands",
  "consumer-expansion",
  "sports-media-ip",
  "technology-infrastructure",
  "manufacturing",
  "supply-integration",
  "advisory",
  "real-estate",
  "other",
] as const;

export type FirmType = (typeof FIRM_TYPE_OPTIONS)[number];
export type PrimaryRegion = (typeof PRIMARY_REGION_OPTIONS)[number];
export type CheckSizeBand = (typeof CHECK_SIZE_BAND_OPTIONS)[number];
export type MandateOption = (typeof MANDATE_OPTIONS)[number];

export type RequestFormValues = {
  name: string;
  email: string;
  firmName: string;
  firmType: string;
  primaryRegion: string;
  location: string;
  mandates: string[];
  mandateNotes: string;
  checkSizeBand: string;
  phone: string;
  message: string;
  companyWebsite: string;
  turnstileToken: string;
};

export type ParsedRequestSubmission = {
  name: string;
  email: string;
  firmName: string;
  firmType: FirmType;
  primaryRegion: PrimaryRegion;
  location: string;
  mandates: MandateOption[];
  mandateNotes: string;
  checkSizeBand: CheckSizeBand;
  phoneNormalized: string;
  message: string;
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

const MANDATE_SET = new Set<string>(MANDATE_OPTIONS);
const FIRM_TYPE_SET = new Set<string>(FIRM_TYPE_OPTIONS);
const PRIMARY_REGION_SET = new Set<string>(PRIMARY_REGION_OPTIONS);
const CHECK_SIZE_BAND_SET = new Set<string>(CHECK_SIZE_BAND_OPTIONS);

const EMPTY_VALUES: RequestFormValues = {
  name: "",
  email: "",
  firmName: "",
  firmType: "",
  primaryRegion: "",
  location: "",
  mandates: [],
  mandateNotes: "",
  checkSizeBand: "",
  phone: "",
  message: "",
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
    firmName: getTrimmedString(formData, "firmName"),
    firmType: getTrimmedString(formData, "firmType"),
    primaryRegion: getTrimmedString(formData, "primaryRegion"),
    location: getTrimmedString(formData, "location"),
    mandates: getStringArray(formData, "mandates"),
    mandateNotes: getTrimmedString(formData, "mandateNotes"),
    checkSizeBand: getTrimmedString(formData, "checkSizeBand"),
    phone: getTrimmedString(formData, "phone"),
    message: getTrimmedString(formData, "message"),
    companyWebsite: getTrimmedString(formData, "company_website"),
    turnstileToken: getTrimmedString(formData, "cf-turnstile-response"),
  };

  const fieldErrors: RequestFieldErrors = {};

  if (rawValues.name.length < 1 || rawValues.name.length > 100) {
    fieldErrors.name = "Enter your name (1-100 characters).";
  }
  if (
    rawValues.firmName.length < 1 ||
    rawValues.firmName.length > 200
  ) {
    fieldErrors.firmName = "Enter your firm/organization (1-200 characters).";
  }
  if (
    rawValues.email.length < 1 ||
    rawValues.email.length > 254 ||
    !EMAIL_REGEX.test(rawValues.email)
  ) {
    fieldErrors.email = "Enter a valid email address.";
  }
  if (!FIRM_TYPE_SET.has(rawValues.firmType)) {
    fieldErrors.firmType = "Select a firm type.";
  }
  if (!PRIMARY_REGION_SET.has(rawValues.primaryRegion)) {
    fieldErrors.primaryRegion = "Select a primary region.";
  }
  if (rawValues.location.length > 120) {
    fieldErrors.location = "Location must be 120 characters or fewer.";
  }

  const uniqueMandates = [...new Set(rawValues.mandates)].filter((item) =>
    MANDATE_SET.has(item),
  );
  if (uniqueMandates.length < 1) {
    fieldErrors.mandates = "Select at least one mandate/focus area.";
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
  if (rawValues.message.length > 1000) {
    fieldErrors.message = "Message must be 1,000 characters or fewer.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, values: { ...rawValues, mandates: uniqueMandates }, fieldErrors };
  }

  return {
    ok: true,
    values: { ...rawValues, mandates: uniqueMandates },
    data: {
      name: rawValues.name,
      email: rawValues.email,
      firmName: rawValues.firmName,
      firmType: rawValues.firmType as FirmType,
      primaryRegion: rawValues.primaryRegion as PrimaryRegion,
      location: rawValues.location,
      mandates: uniqueMandates as MandateOption[],
      mandateNotes: rawValues.mandateNotes,
      checkSizeBand: rawValues.checkSizeBand as CheckSizeBand,
      phoneNormalized: normalizePhone(rawValues.phone),
      message: rawValues.message,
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

function getStringArray(formData: FormData, key: string): string[] {
  return formData
    .getAll(key)
    .map((entry) => (typeof entry === "string" ? entry.trim() : ""))
    .filter(Boolean);
}
