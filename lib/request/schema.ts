import brief from "@/lib/content/website.json";
export const SECTOR_OPTIONS = brief.sectors.map(({ title }) => title);
export type RequestFormValues = {
  name: string;
  organization: string;
  email: string;
  partnerType: string;
  preferredRole: string;
  timeHorizon: string;
  sectors: string[];
  message: string;
  companyWebsite: string;
  turnstileToken: string;
};
export type ParsedRequestSubmission = RequestFormValues;
export type RequestFieldErrors = Partial<
  Record<keyof RequestFormValues, string>
>;
export type RequestValidationResult =
  | { ok: true; values: RequestFormValues; data: ParsedRequestSubmission }
  | {
      ok: false;
      values: RequestFormValues;
      fieldErrors: RequestFieldErrors;
      formError?: string;
    };
export function getInitialRequestFormValues(): RequestFormValues {
  return {
    name: "",
    organization: "",
    email: "",
    partnerType: "",
    preferredRole: "",
    timeHorizon: "",
    sectors: [],
    message: "",
    companyWebsite: "",
    turnstileToken: "",
  };
}
export function parseAndValidateRequest(
  formData: FormData,
): RequestValidationResult {
  const get = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  const sectors = formData.getAll("sectors");
  const values: RequestFormValues = {
    name: get("name"),
    organization: get("organization"),
    email: get("email").toLowerCase(),
    partnerType: get("partnerType"),
    preferredRole: get("preferredRole"),
    timeHorizon: get("timeHorizon"),
    sectors: [
      ...new Set(sectors.filter((v): v is string => typeof v === "string")),
    ],
    message: get("message"),
    companyWebsite: get("company_website"),
    turnstileToken: get("cf-turnstile-response"),
  };
  const fieldErrors: RequestFieldErrors = {};
  const textFields = {
    name: 100,
    organization: 200,
    partnerType: 150,
    preferredRole: 150,
    timeHorizon: 150,
  } as const;
  for (const [key, max] of Object.entries(textFields) as [
    keyof typeof textFields,
    number,
  ][]) {
    if (!values[key] || values[key].length > max)
      fieldErrors[key] = `Enter a value between 1 and ${max} characters.`;
  }
  if (
    values.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)
  )
    fieldErrors.email = "Enter a valid email address.";
  if (
    !sectors.length ||
    sectors.length > SECTOR_OPTIONS.length ||
    sectors.some((v) => typeof v !== "string" || !SECTOR_OPTIONS.includes(v))
  )
    fieldErrors.sectors = "Choose at least one of the listed sectors.";
  if (values.message.length > 3000)
    fieldErrors.message = "Keep your message to 3,000 characters or fewer.";
  return Object.keys(fieldErrors).length
    ? { ok: false, values, fieldErrors }
    : { ok: true, values, data: values };
}
