type TurnstileVerification = {
  ok: boolean;
  reason?: string;
};

type TurnstileResponse = {
  success: boolean;
  "error-codes"?: string[];
};

export async function verifyTurnstileToken(input: {
  token: string;
  ip?: string;
}): Promise<TurnstileVerification> {
  const isProd = process.env.NODE_ENV === "production";
  const bypassDev = process.env.TURNSTILE_BYPASS_DEV === "1" && !isProd;

  if (bypassDev) {
    return { ok: true, reason: "dev_bypass" };
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Allow local/staging implementation work without secrets. Production must provide a secret.
    return isProd ? { ok: false, reason: "missing_secret" } : { ok: true, reason: "stub_mode" };
  }

  if (!input.token) {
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
