"use server";

import { createHash, randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { sendIntroductionEmail } from "@/lib/request/email";
import { checkRequestRateLimit } from "@/lib/request/rate-limit";
import {
  parseAndValidateRequest,
  RequestFieldErrors,
  RequestFormValues,
} from "@/lib/request/schema";
import { verifyTurnstileToken } from "@/lib/request/turnstile";

const RATE_LIMIT_MESSAGE =
  "We couldn't complete your submission right now. Please email info@chettygroup.com.";
const TURNSTILE_VERIFICATION_MESSAGE =
  "Please complete the security verification above and try again.";
const RELAY_FAILURE_MESSAGE =
  "We couldn't send your inquiry - please email info@chettygroup.com.";

export type RequestFormState = {
  values: RequestFormValues;
  fieldErrors: RequestFieldErrors;
  formError?: string;
};

export async function submitRequestAction(
  _prevState: RequestFormState,
  formData: FormData,
): Promise<RequestFormState> {
  const requestId = randomUUID();
  const ip = await getRequestIp();

  const result = parseAndValidateRequest(formData);
  if (!result.ok) {
    logOutcome({
      requestId,
      outcome: "validation_error",
      ip,
    });
    return {
      values: result.values,
      fieldErrors: result.fieldErrors,
      formError: result.formError,
    };
  }

  if (result.data.companyWebsite) {
    logOutcome({ requestId, outcome: "honeypot_rejected", ip });
    return {
      values: result.values,
      fieldErrors: {},
      formError: RATE_LIMIT_MESSAGE,
    };
  }

  const turnstile = await verifyTurnstileToken({
    token: result.data.turnstileToken,
    ip,
  });
  if (!turnstile.ok) {
    logOutcome({
      requestId,
      outcome: "turnstile_failed",
      ip,
      detail: turnstile.reason,
    });
    return {
      values: result.values,
      fieldErrors: {},
      formError: TURNSTILE_VERIFICATION_MESSAGE,
    };
  }

  const rateLimit = checkRequestRateLimit({
    ip: ip ?? "unknown",
    normalizedEmail: result.data.email,
  });
  if (!rateLimit.allowed) {
    logOutcome({
      requestId,
      outcome: "rate_limited",
      ip,
      detail: rateLimit.reason,
    });
    return {
      values: result.values,
      fieldErrors: {},
      formError: RATE_LIMIT_MESSAGE,
    };
  }

  const relay = await sendIntroductionEmail({
    submission: result.data,
    requestId,
  });

  if (!relay.ok) {
    logOutcome({
      requestId,
      outcome: "relay_error",
      ip,
      detail: relay.reason,
    });
    return {
      values: result.values,
      fieldErrors: {},
      formError: RELAY_FAILURE_MESSAGE,
    };
  }

  logOutcome({
    requestId,
    outcome: "success",
    ip,
  });

  redirect(`/?sent=1&reference=${requestId}#private-briefing`);
}

async function getRequestIp(): Promise<string | undefined> {
  const requestHeaders = await headers();
  const forwardedFor = requestHeaders.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim();
  }
  return requestHeaders.get("cf-connecting-ip") ?? undefined;
}

function logOutcome(input: {
  requestId: string;
  outcome: string;
  ip?: string;
  detail?: string;
}) {
  const payload = {
    event: "private_briefing_request",
    requestId: input.requestId,
    outcome: input.outcome,
    detail: input.detail,
    ipHash: input.ip
      ? createHash("sha256").update(input.ip).digest("hex").slice(0, 16)
      : null,
  };
  console.info(JSON.stringify(payload));
}
