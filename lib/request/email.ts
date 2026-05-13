import { ParsedRequestSubmission } from "@/lib/request/schema";

type SendEmailResult = {
  ok: boolean;
  stubbed?: boolean;
  reason?: string;
};

const RESEND_API_URL = "https://api.resend.com/emails";

function getResendApiKey(): string | undefined {
  const key =
    process.env.RESEND_API_KEY?.trim() || process.env.EMAIL_API_KEY?.trim();
  return key || undefined;
}

export async function sendIntroductionEmail(input: {
  submission: ParsedRequestSubmission;
  requestId: string;
}): Promise<SendEmailResult> {
  const inquiryTo = resolveRecipientAddress();
  const from = process.env.EMAIL_FROM?.trim();
  const apiKey = getResendApiKey();

  if (!inquiryTo) {
    return { ok: false, reason: "missing_recipient" };
  }

  if (!from || !apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        JSON.stringify({
          event: "introduction_email_stubbed",
          requestId: input.requestId,
          inquiryTo,
          confirmTo: input.submission.email,
          reason: "missing_email_credentials",
        }),
      );
      return { ok: true, stubbed: true };
    }
    return { ok: false, reason: "missing_email_credentials" };
  }

  const inquirySubject = buildInquirySubject(input.submission);
  const inquiryText = buildInquiryTextBody(input.submission, input.requestId);
  const confirmSubject = buildConfirmationSubject();
  const confirmText = buildConfirmationTextBody(
    input.submission,
    input.requestId,
  );

  try {
    const inquiryOk = await postResendEmail({
      apiKey,
      from,
      to: [inquiryTo],
      replyTo: input.submission.email,
      subject: inquirySubject,
      text: inquiryText,
    });
    if (!inquiryOk) {
      return { ok: false, reason: "relay_inquiry_http" };
    }

    const confirmOk = await postResendEmail({
      apiKey,
      from,
      to: [input.submission.email],
      replyTo: inquiryTo,
      subject: confirmSubject,
      text: confirmText,
    });
    if (!confirmOk) {
      return { ok: false, reason: "relay_confirmation_http" };
    }

    return { ok: true };
  } catch {
    return { ok: false, reason: "relay_exception" };
  }
}

type ResendPayload = {
  from: string;
  to: string[];
  reply_to: string;
  subject: string;
  text: string;
};

async function postResendEmail(input: {
  apiKey: string;
  from: string;
  to: string[];
  replyTo: string;
  subject: string;
  text: string;
}): Promise<boolean> {
  const body: ResendPayload = {
    from: input.from,
    to: input.to,
    reply_to: input.replyTo,
    subject: input.subject,
    text: input.text,
  };

  const response = await fetch(RESEND_API_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${input.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  return response.ok;
}

/**
 * Route inquiry mail to staging inbox on preview/dev deploys (see `lib/config/site.ts` patterns).
 */
function isDevOrPreviewEmailDeployment(): boolean {
  if (process.env.NODE_ENV === "development") {
    return true;
  }
  if (process.env.VERCEL_ENV === "preview") {
    return true;
  }
  if (process.env.CF_PAGES === "1" && process.env.CF_PAGES_BRANCH) {
    const branch = process.env.CF_PAGES_BRANCH.toLowerCase();
    if (branch !== "production" && branch !== "main") {
      return true;
    }
  }
  return false;
}

function resolveRecipientAddress(): string {
  const productionInbox = process.env.IR_INBOX_EMAIL?.trim() ?? "";
  const stagingInbox = process.env.STAGING_IR_EMAIL?.trim() ?? "";
  const fallback = "info@chettygroup.com";

  if (isDevOrPreviewEmailDeployment()) {
    return stagingInbox || productionInbox || fallback;
  }
  return productionInbox || fallback;
}

const INQUIRY_SUBJECT_NAME_MAX = 72;

function sanitizeNameForSubject(name: string): string {
  const cleaned = name.replace(/[\r\n]+/g, " ").trim() || "Unknown";
  if (cleaned.length <= INQUIRY_SUBJECT_NAME_MAX) return cleaned;
  return `${cleaned.slice(0, INQUIRY_SUBJECT_NAME_MAX - 1)}…`;
}

function buildInquirySubject(submission: ParsedRequestSubmission): string {
  const who = sanitizeNameForSubject(submission.name);
  return `[Chetty Holdings Site] New Introduction request — ${who}`;
}

function buildInquiryTextBody(
  submission: ParsedRequestSubmission,
  requestId: string,
): string {
  return [
    "From Chetty Holdings Site - New Introduction request",
    `Request ID: ${requestId}`,
    "",
    `Name: ${submission.name}`,
    `Email: ${submission.email}`,
    `Mandate notes: ${submission.mandateNotes || "(not provided)"}`,
    `Check-size band: ${submission.checkSizeBand}`,
    `Phone: ${submission.phoneNormalized || "(not provided)"}`,
  ].join("\n");
}

function buildConfirmationSubject(): string {
  return "[Chetty Holdings] We received your request";
}

function buildConfirmationTextBody(
  submission: ParsedRequestSubmission,
  requestId: string,
): string {
  return [
    "Thank you for contacting Chetty Holdings.",
    "",
    "We received your introduction request and will review it shortly.",
    "",
    `Request ID: ${requestId}`,
    "",
    "If you need to add context, reply to this message and your note will go to our team.",
    "",
    `Submitted as: ${submission.name} <${submission.email}>`,
  ].join("\n");
}
