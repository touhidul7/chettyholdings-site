import { ParsedRequestSubmission } from "@/lib/request/schema";

type SendEmailResult = { ok: boolean; reason?: string };

export async function sendIntroductionEmail(input: {
  submission: ParsedRequestSubmission;
  requestId: string;
}): Promise<SendEmailResult> {
  const preview =
    process.env.NODE_ENV !== "production" ||
    process.env.NO_INDEX === "1" ||
    process.env.VERCEL_ENV === "preview" ||
    Boolean(
      process.env.CF_PAGES_BRANCH &&
      !["main", "production"].includes(
        process.env.CF_PAGES_BRANCH.toLowerCase(),
      ),
    );
  const recipient = (
    preview ? process.env.STAGING_IR_EMAIL : process.env.IR_INBOX_EMAIL
  )?.trim();
  const from = process.env.EMAIL_FROM?.trim();
  const apiKey =
    process.env.RESEND_API_KEY?.trim() || process.env.EMAIL_API_KEY?.trim();
  if (!recipient) return { ok: false, reason: "missing_recipient" };
  if (!from || !apiKey)
    return { ok: false, reason: "missing_email_credentials" };
  const value = input.submission;
  const name = value.name.replace(/[\r\n]+/g, " ").slice(0, 72);
  const text = [
    "Chetty Holdings - Private briefing request",
    `Request ID: ${input.requestId}`,
    "",
    `Name: ${value.name}`,
    `Organization: ${value.organization}`,
    `Email: ${value.email}`,
    `Partner type: ${value.partnerType}`,
    `Preferred role: ${value.preferredRole}`,
    `Time horizon: ${value.timeHorizon}`,
    `Sectors of interest: ${value.sectors.join("; ")}`,
    `Message: ${value.message || "(not provided)"}`,
  ].join("\n");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `briefing-${input.requestId}`,
      },
      body: JSON.stringify({
        from,
        to: [recipient],
        reply_to: value.email,
        subject: `[Chetty Holdings] Private briefing request - ${name}`,
        text,
      }),
      signal: AbortSignal.timeout(15000),
    });
    return response.ok
      ? { ok: true }
      : { ok: false, reason: "relay_inquiry_http" };
  } catch {
    return { ok: false, reason: "relay_exception" };
  }
}
