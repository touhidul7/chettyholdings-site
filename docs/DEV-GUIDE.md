# Developer guide — Chetty Holdings site

Companion to [`DECISION-TREES/website-v1-spec.md`](DECISION-TREES/website-v1-spec.md) and [`ARCHITECTURE.md`](ARCHITECTURE.md).

## Environment variables

Copy `.env.example` to `.env.local`. Never commit secrets.

| Variable | Purpose |
| -------- | ------- |
| `SITE_URL` | Canonical origin, **no trailing slash** (e.g. `https://example.com`). Drives `metadataBase`, `sitemap.xml`, `robots.txt`, OG URLs. |
| `IR_INBOX_EMAIL` | Production inbox for introduction emails (default narrative: `info@chettygroup.com`). |
| `STAGING_IR_EMAIL` | Non-production inbox so QA does not hit real IR. |
| `RESEND_API_KEY` | Resend API key (preferred). |
| `EMAIL_API_KEY` | Optional alias for `RESEND_API_KEY` if you keep a generic name in CI. |
| `EMAIL_FROM` | Verified sender, e.g. `Chetty Holdings <noreply@verified.domain>`. |
| `TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile; use **separate** widgets for prod vs preview. Both are required for submissions unless bypass or localhost stub (below). |
| `TURNSTILE_BYPASS_DEV` | Set to `1` in **local / non-production** only to skip Turnstile verification (never in production). |
| `NO_INDEX` | Set to `1` to force `robots` noindex (optional override). |

**Preview noindex:** layout metadata also treats common preview envs as noindex (see `lib/config/site.ts`). Extend as your host requires.

## Local development

```bash
npm install
npm run dev
```

- Default: [http://localhost:3000](http://localhost:3000). Set `SITE_URL=http://localhost:3000` in `.env.local` so sitemap/OG stay consistent.

### Turnstile locally

When the request **`Host`** (or `x-forwarded-host`) is **`localhost`**, **`127.0.0.1`**, or **`::1`**, the server **skips `siteverify`** and treats Turnstile as passed so you can submit without a working widget (e.g. production keys not allowlisted for localhost). On any other hostname, the server calls Cloudflare **`siteverify`** unless **`TURNSTILE_BYPASS_DEV=1`** in non-production. Use real keys on preview/production hosts; use Cloudflare [dummy keys](https://developers.cloudflare.com/turnstile/troubleshooting/testing/) if you want the widget to succeed in the browser on localhost too. **Never** set `TURNSTILE_BYPASS_DEV` in production builds.

## Cloudflare Pages (Workers)

Production target is **Cloudflare Pages** with the **supported Next.js on Workers** path (e.g. **OpenNext** / `@opennextjs/cloudflare` — follow current Cloudflare docs; filenames change over time).

1. Connect the Git repo to Cloudflare Pages.  
2. Set **environment variables** per branch (production vs preview): `SITE_URL`, inbox vars, Turnstile, email.  
3. Ensure **Node** version in project settings matches what the adapter requires.  
4. Run `npm run build` in CI before merge; align the Cloudflare build command with the adapter’s docs.

## Implementation checklist (v1 spec)

Use [`DECISION-TREES/website-v1-spec.md`](DECISION-TREES/website-v1-spec.md) as the source of truth. High-priority build tasks:

1. **`/request`** — full form (all fields, validation limits), honeypot `company_website`, Turnstile, rate limits (10/hr IP, 3/hr email), server action or route handler, **PRG** → `/request?sent=1`.  
2. **Email** — Resend: plain-text **inquiry** to `IR_INBOX_EMAIL` / `STAGING_IR_EMAIL` with subject including submitter **name** (distinct threads in IR); `Reply-To` submitter; plain-text **confirmation** to submitter with `Reply-To` the routed inbox.  
3. **Copy** — replace placeholders on Platform, Partnership, People; finalize hero/disclosures/privacy with counsel.  
4. **OG image** — static asset under `public/` or `opengraph-image` once design guidelines exist.  
5. **CI** — GitHub Actions (or org standard): `npm run lint`, `npm run format:check`, `npm run build`.  
6. **Legal footer** — copyright / entity string when counsel provides it.

## Formatting and linting

- **ESLint:** `npm run lint` (Next core-web-vitals + TypeScript).  
- **Prettier:** `npm run format` / `npm run format:check`.  
- **TypeScript:** `strict` is enabled in `tsconfig.json`.

## Reference material (internal)

Confidential investor decks are **not** public copy sources for figures or catalyst language — see spec.
