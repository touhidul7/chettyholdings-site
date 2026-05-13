import { headers } from "next/headers";

type TurnstileVerification = {
  ok: boolean;
  reason?: string;
};

type TurnstileResponse = {
  success: boolean;
  "error-codes"?: string[];
};

/** Hostnames where we skip Cloudflare (widget often cannot load for real keys). */
const LOCALHOST_TURNSTILE_STUB_HOSTNAMES = new Set([
  "localhost",
  "127.0.0.1",
  "::1",
]);

async function isRequestHostLocalForTurnstile(): Promise<boolean> {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-host");
  const raw =
    forwarded?.split(",")[0]?.trim() ||
    requestHeaders.get("host") ||
    "";
  const hostname = raw.split(":")[0]?.trim().toLowerCase() ?? "";
  return LOCALHOST_TURNSTILE_STUB_HOSTNAMES.has(hostname);
}

export async function verifyTurnstileToken(input: {
  token: string;
  ip?: string;
}): Promise<TurnstileVerification> {
  const isProd = process.env.NODE_ENV === "production";
  const bypassDev = process.env.TURNSTILE_BYPASS_DEV === "1" && !isProd;

  if (bypassDev) {
    return { ok: true, reason: "dev_bypass" };
  }

  if (await isRequestHostLocalForTurnstile()) {
    return { ok: true, reason: "localhost_stub" };
  }

  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) {
    return { ok: false, reason: "missing_secret" };
  }

  if (!input.token.trim()) {
    return { ok: false, reason: "missing_token" };
  }

  try {
    const body = new URLSearchParams({
      secret,
      response: input.token,
    });
    if (input.ip) body.set("remoteip", input.ip);

    const response = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return { ok: false, reason: `verify_http_${response.status}` };
    }

    const payload = (await response.json()) as TurnstileResponse;
    if (!payload.success) {
      return { ok: false, reason: payload["error-codes"]?.join(",") ?? "verification_failed" };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: "verify_exception" };
  }
}
