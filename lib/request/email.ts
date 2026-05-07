import { ParsedRequestSubmission } from "@/lib/request/schema";

type SendEmailResult = {
  ok: boolean;
  stubbed?: boolean;
  reason?: string;
};

const RESEND_API_URL = "https://api.resend.com/emails";

export async function sendIntroductionEmail(input: {
  submission: ParsedRequestSubmission;
  requestId: string;
}): Promise<SendEmailResult> {
  const to = resolveRecipientAddress();
  const from = process.env.EMAIL_FROM;
  const apiKey = process.env.EMAIL_API_KEY;

  if (!to) {
    return { ok: false, reason: "missing_recipient" };
  }

  if (!from || !apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        JSON.stringify({
          event: "introduction_email_stubbed",
          requestId: input.requestId,
          to,
          reason: "missing_email_credentials",
        }),
      );
      return { ok: true, stubbed: true };
    }
    return { ok: false, reason: "missing_email_credentials" };
  }

  const subject = buildSubject(input.submission);
  const text = buildTextBody(input.submission, input.requestId);

  try {
    const response = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.submission.email,
        subject,
        text,
      }),
    });

    if (!response.ok) {
      return { ok: false, reason: `relay_http_${response.status}` };
    }

    return { ok: true };
  } catch {
    return { ok: false, reason: "relay_exception" };
  }
}

function resolveRecipientAddress(): string {
  const productionInbox = process.env.IR_INBOX_EMAIL?.trim() ?? "";
  const stagingInbox = process.env.STAGING_IR_EMAIL?.trim() ?? "";
  const fallback = "info@chettygroup.com";

  const nonProduction =
    process.env.NODE_ENV !== "production" ||
    process.env.VERCEL_ENV === "preview" ||
    (process.env.CF_PAGES === "1" &&
      !!process.env.CF_PAGES_BRANCH &&
      !["main", "production"].includes(process.env.CF_PAGES_BRANCH.toLowerCase()));

  if (nonProduction) return stagingInbox || productionInbox || fallback;
  return productionInbox || fallback;
}

function buildSubject(submission: ParsedRequestSubmission): string {
  const firm =
    submission.firmName.length > 90
      ? `${submission.firmName.slice(0, 89)}...`
      : submission.firmName;
  return `[Chetty Holdings] Introduction request - ${firm} (${submission.primaryRegion})`;
}

function buildTextBody(submission: ParsedRequestSubmission, requestId: string): string {
  return [
    "Chetty Holdings - Introduction request",
    `Request ID: ${requestId}`,
    "",
    `Name: ${submission.name}`,
    `Email: ${submission.email}`,
    `Firm / organization: ${submission.firmName}`,
    `Firm type: ${submission.firmType}`,
    `Primary region: ${submission.primaryRegion}`,
    `Country / city: ${submission.location || "(not provided)"}`,
    `Mandate / focus: ${submission.mandates.join(", ")}`,
    `Mandate notes: ${submission.mandateNotes || "(not provided)"}`,
    `Check-size band: ${submission.checkSizeBand}`,
    `Phone: ${submission.phoneNormalized || "(not provided)"}`,
    `Message: ${submission.message || "(not provided)"}`,
  ].join("\n");
}
