# Transactional email — Resend

## Decision

Use **[Resend](https://resend.com)** for sending email from the **Next.js (App Router)** site, including the **home page form** flow that sends:

1. A **confirmation** email to the submitter (from a **no-reply** address).
2. An **inquiry** email to the **routed IR inbox** (`IR_INBOX_EMAIL` in production; staging uses `STAGING_IR_EMAIL` when configured).

Implementation will live in a **server-only** path (e.g. **Server Action** or **Route Handler**), calling the Resend API **twice** per successful submission (or equivalent batching if we adopt it later).

## Rationale (short)

- Fits the **Next.js** stack and official guidance without extra infrastructure.
- **Transactional API** + domain verification supports branded **from** addresses and reliable delivery compared to ad-hoc SMTP.
- Alternatives (hosted form-only backends, SES, other ESPs) were considered; none materially simplifies the **two distinct emails** requirement while keeping control of templates and addresses.

## Resend (subjects)

- **Inquiry (IR):** `[Chetty Holdings Site] New Introduction request — {name}` — submitter **name** is included (truncated if very long) so each message is distinct in the inbox.
- **Confirmation:** `[Chetty Holdings] We received your request`.

## Cloudflare Turnstile (gate before email)

- **Widget:** [`@marsidev/react-turnstile`](https://github.com/marsidev/react-turnstile) on the introduction **Request** form (home page section). **`TURNSTILE_SITE_KEY`** is passed from the server into the client form as a prop (no `NEXT_PUBLIC_` prefix required).
- **Verification:** The **`submitRequestAction`** server action calls **`verifyTurnstileToken()`** after field validation and honeypot checks, **before** rate limiting and **`sendIntroductionEmail()`**. Emails are **not** sent unless verification succeeds, except for the **localhost host stub** or **explicit dev bypass** below.
- **Secrets:** **`TURNSTILE_SECRET_KEY`** is required for **`siteverify`** on non-localhost hosts (unless **`TURNSTILE_BYPASS_DEV`** applies). There is **no** generic “missing secret = pass” stub.
- **Localhost host stub:** If the request **`Host`** / **`x-forwarded-host`** hostname is **`localhost`**, **`127.0.0.1`**, or **`::1`**, verification **returns success without calling Cloudflare** (so email flows work even when the widget cannot load for hostname-restricted keys). Deployed preview/production hostnames still require a real check or bypass.
- **Local bypass (optional):** **`TURNSTILE_BYPASS_DEV=1`** with **`NODE_ENV !== "production"`** skips the Cloudflare call on **any** host. **Never** enable this in production.

## Environment (email + Turnstile)

| Variable | Role |
| -------- | ---- |
| `RESEND_API_KEY` (or `EMAIL_API_KEY`) | Resend API key |
| `EMAIL_FROM` | Verified `From` (e.g. noreply on your domain) |
| `IR_INBOX_EMAIL` / `STAGING_IR_EMAIL` | Inquiry recipient routing (see `lib/request/email.ts`) |
| `TURNSTILE_SITE_KEY` | Turnstile widget (client) |
| `TURNSTILE_SECRET_KEY` | `siteverify` on the server |
| `TURNSTILE_BYPASS_DEV` | Optional `1` in local/non-prod only |

## Status

- **Chosen provider:** Resend.
- **Turnstile:** Integrated; order is **validate → honeypot → Turnstile → rate limit → email**.
