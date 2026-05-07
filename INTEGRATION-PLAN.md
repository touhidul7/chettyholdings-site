# Integration plan — next phase (v1)

This plan bridges the **current scaffold** to a **shippable v1** aligned with [`docs/DECISION-TREES/website-v1-spec.md`](docs/DECISION-TREES/website-v1-spec.md). Treat that file as the authoritative decision record; this document sequences work and calls out dependencies.

**Supporting docs:** [`docs/DEV-GUIDE.md`](docs/DEV-GUIDE.md), [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) (update their internal links if they still point at an old spec path).

---

## 1. Current state (already delivered)

| Area | Status |
| ---- | ------ |
| Next.js App Router, TS strict, Tailwind, npm | Done |
| Routes: `/`, `/platform`, `/partnership`, `/ecosystem`, `/people`, `/request` (shell), `/privacy`, `/disclosures` | Done |
| Global chrome: header (desktop + mobile menu), footer, bottom CTA rules, `PageShell` | Done |
| Home section order + CTAs per spec | Done |
| `robots.ts`, `sitemap.xml` (excludes `/request`), `/llms.txt` route (high-level) | Done |
| Taxonomy module: five ecosystem buckets + form-only “Other” (`lib/taxonomy/ecosystem.ts`) | Done |
| Placeholder icons (`app/icon.tsx`, `app/apple-icon.tsx`) | Done |
| `404` / `error` / `global-error` with nav + mailto patterns | Done |
| `SITE_URL`, preview `noindex` helper (`lib/config/site.ts`) | Done |
| `.env.example` | Done |

---

## 2. Gaps vs spec (must close for v1 integration)

| Spec area | Gap |
| --------- | --- |
| **`/request`** | Full form UI: all required/optional fields, client + server validation per spec (lengths, enums, mandate multi-select + optional text, geography, check-size band, honeypot `company_website`). |
| **Turnstile** | Widget on client; server-side token verify; separate prod vs non-prod keys; local-dev strategy (non-prod keys, dummy keys, or **dev-only** bypass env — never in production). |
| **Rate limiting** | 10 submissions / hour / IP; 3 / hour / normalized email; generic user message + mailto fallback; storage suitable for **Workers** (KV / Durable Objects / edge-friendly store — decide with Cloudflare adapter constraints). |
| **Email relay** | Server-side send (e.g. Resend): `To` from `IR_INBOX_EMAIL` vs `STAGING_IR_EMAIL` by environment; `From` matches verified domain; plain-text body; subject with **truncated** firm (~90 chars); `Reply-To` = submitter; **no BCC** v1. |
| **PRG** | Successful submit → **redirect GET** ` /request?sent=1` ; refresh must not duplicate POST. |
| **Failure UX** | Relay failure: show approved error copy; **preserve** form values; optional Retry; minimal logging (request id + outcome, no full PII). |
| **Metadata** | Per-route `title` / `description` are partial; add **static `og:image`** when brand assets exist (`public/` or `opengraph-image`). |
| **CI** | Light pipeline: ESLint, Prettier `--check`, `next build` (host TBD: GitHub Actions, etc.). |
| **Cloudflare** | Wire **Next.js on Pages** (OpenNext / current adapter): build command, Node version, env vars, preview vs production. |
| **Legal / copy** | Replace placeholders: `/privacy`, `/disclosures`, footer copyright / entity line **when counsel confirms**; final microcopy for success/error strings. |
| **Domain** | Canonical hostname, redirects from legacy corporate site — **out of scope until decision**; keep `SITE_URL` per environment when known. |

---

## 3. Phased integration roadmap

Work is ordered so each phase produces a testable increment. Adjust parallelization for team size.

### Phase A — Introduction pipeline (highest priority)

**Goal:** A real submission from `/request` produces a correct IR email in staging, with abuse controls.

1. **Schema & validation** — Single module (e.g. `lib/request/schema.ts` or Zod) encoding all field rules from the spec; shared by server action and (optionally) client hints.
2. **Server action or route handler** — Validate honeypot, body, Turnstile token; apply rate limits; normalize phone for email body; compute `To` inbox from env + deployment kind.
3. **Turnstile** — Integrate `@marsidev/react-turnstile` or Cloudflare’s recommended approach; verify with secret on server.
4. **Email** — Implement `sendIntroductionEmail()` (Resend SDK or fetch); plain-text template with labeled fields; truncate firm in subject only.
5. **PRG & UI states** — On success `redirect('/request?sent=1')`; on validation error re-render form with messages; on relay failure show error band + preserved fields; loading / disabled submit while pending.
6. **Logging** — Structured minimal logs (request id, outcome, optional IP hash); no full bodies in production.

**Exit criteria:** End-to-end test on preview: valid submit → email to `STAGING_IR_EMAIL`; honeypot filled → reject; bad Turnstile → reject; rate limit → generic error; double refresh on success does not duplicate.

### Phase B — Hosting & environments

**Goal:** Preview and production deploys match how the app runs locally.

1. **Cloudflare project** — Create Pages project; connect repo; set branch-based env (production vs preview).
2. **Build** — Adopt current **OpenNext / Cloudflare Next** build output; document exact commands in `docs/DEV-GUIDE.md`.
3. **Secrets** — Configure `SITE_URL`, `IR_INBOX_EMAIL`, `STAGING_IR_EMAIL`, `EMAIL_*`, `TURNSTILE_*` per environment; confirm `STAGING_IR_EMAIL` receives preview traffic only.
4. **Rate limit backing** — If in-memory limits are insufficient on Workers, bind **KV** (or equivalent) and document key TTL / window semantics.

**Exit criteria:** Production URL (or temporary hostname) serves the app; preview deployments are **noindex** and send mail to staging inbox only.

### Phase C — CI & quality gates

**Goal:** PRs cannot merge with broken build or formatting drift.

1. Add workflow: `npm ci`, `npm run lint`, `npm run format:check`, `npm run build`.
2. Optional: document minimum Node in README/`engines` once Cloudflare adapter version is fixed.

**Exit criteria:** CI green on default branch; contributors run same commands locally.

### Phase D — Brand, content, and discovery polish

**Goal:** Public face matches guidelines and counsel without changing integration contracts.

1. Apply **design guidelines** (typography, color, spacing, components).
2. Replace placeholder copy on Platform, Partnership, People, Home; keep **qualitative-only** public stance.
3. Swap favicon / apple / **OG image**; set `metadata.openGraph.images` to static asset.
4. Finalize **Privacy** and **Disclosures** text; update footer copyright line with **legal entity** string.

**Exit criteria:** Stakeholder sign-off on copy; no placeholder “TODO” on user-facing primary pages; OG preview acceptable in Slack/email clients.

### Phase E — Launch & migration (gated on business decisions)

**Goal:** Cut over from legacy corporate site without SEO/regression surprises.

1. **Domain** — When decided: set production `SITE_URL`, DNS, TLS, and redirect plan (301 strategy per leadership).
2. **Email alignment** — If public site moves to `chettyholdings.com`, plan `info@` (or IR alias) consistency with footer mailto.
3. **Post-launch** — Smoke test `/request` on production; monitor IR inbox; tune rate limits if needed.

**Exit criteria:** Single canonical corporate URL; redirects tested; spec “replacement” story satisfied.

---

## 4. Dependencies & risks

| Dependency | Impact |
| ---------- | ------ |
| **Transactional email domain** | `EMAIL_FROM` must pass provider verification; blocks realistic production testing until DNS is correct. |
| **Turnstile keys** | Need two widgets (prod / non-prod); local dev story must be documented for all engineers. |
| **Workers + rate limits** | Edge runtime may forbid in-memory-only limits; may require KV or similar — affects Phase A design. |
| **Counsel** | Privacy, disclosures, footer entity line — blocks “legal-complete” launch but not necessarily internal staging demos. |
| **CRM** | Explicitly later; avoid coupling email payload to a CRM schema until product defines it. |

---

## 5. Definition of done (integration phase)

Integration is **complete** when:

1. [`docs/DECISION-TREES/website-v1-spec.md`](docs/DECISION-TREES/website-v1-spec.md) introduction flow, email rules, abuse controls, and PRG behavior are **implemented and verified** in staging.
2. **Cloudflare** preview + production pipelines run the app with correct env separation (`STAGING_IR_EMAIL` vs `IR_INBOX_EMAIL`).
3. **CI** enforces lint, format check, and build.
4. **Counsel-approved** privacy/disclosures/footer entity (or explicit waiver to launch with placeholders — business decision, not engineering default).
5. **Domain** decision executed or documented as follow-up **Phase E** only if launch is intentionally pre-migration.

---

## 6. Suggested ownership (optional RACI sketch)

| Workstream | Typical owner |
| ---------- | ------------- |
| Form + Turnstile + rate limits + email | Engineering |
| Resend/domain DNS + Cloudflare env | Engineering + whoever owns DNS |
| Privacy / disclosures / entity line | Legal + comms |
| Design guidelines + OG assets | Design |
| Domain / redirect strategy | Leadership + engineering |

---

*Last aligned to spec path: `docs/DECISION-TREES/website-v1-spec.md`. Update this plan if major scope changes.*
