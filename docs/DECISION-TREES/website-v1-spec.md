# Chetty Holdings — Website v1 specification (grill-me)

This document captures decisions from the product / positioning interview for the public **Chetty Holdings** marketing site. It is a working spec until design guidelines and legal review land.

---

## Goals and audience

| Decision | Detail |
|----------|--------|
| Primary audience | **GP/LP-centric**; vocabulary may partly signal **founders, operating partners, intermediaries**. |
| Near-term objective | **More GP/LP relationships**. |
| Longer-term objective | **New deals** / deal flow. |

---

## Positioning and messaging

| Decision | Detail |
|----------|--------|
| Public name | **Chetty Holdings** (name revision; same people and goals as prior corporate narrative). |
| Hero / lead line | **“Selective platform capital for Chetty Holdings”** (and close variants). |
| Vehicle framing | **HoldCo / platform scaling** story with **selective strategic GP/LP** capital—not necessarily “flagship fund” unless counsel confirms that label matches documents. |
| Public vs gated | **Public:** structure, philosophy, partnership fit, long horizon, what you value in a partner. **Default gated:** exact **dollars, percentages, timelines**, and **issuer-level catalyst** language. |

---

## Design direction (pre-guidelines)

| Decision | Detail |
|----------|--------|
| References | Bias **Sequoia-like** typography and pacing; **Carta-like** scannable hierarchy without numbers; **Stripe-level** craft only in micro-interactions, spacing, and polish—not Stripe “docs” aesthetic. |
| Brand assets | **Design guidelines will be provided before development**; site may establish the first public visual system. |
| Stack | **Next.js** with **App Router** (`app/`). **TypeScript `strict`** enabled from day one. **npm** as package manager. Favicon / touch icons via **`app/icon`**, **`app/apple-icon`**, and/or **`public/favicon.ico`**—swap when brand assets land. |
| Hosting | **Cloudflare Pages** (Workers) for **production** and **preview** deployments. Use the **supported Next.js-on-Pages** integration path Cloudflare documents (e.g. **OpenNext** / adapter) so **App Router**, **Route Handlers** (`/request` POST), and env config work on Workers. |
| Page copy | **Inline in TSX** for **`/platform`**, **`/partnership`**, **`/ecosystem`**, **`/people`** (v1); no MDX/content pipeline required. Refactor to shared modules later if copy grows. |

### CI and code quality (v1)

- **Light CI on PRs:** **ESLint**, **Prettier** (check formatting, e.g. `prettier --check`), plus **`tsc`** / **`next build`** so Cloudflare Pages deploys don’t surprise you.
- **Git host / runner** (GitHub Actions vs other): **TBD** when the remote is connected—pattern is the same.
- **Node.js:** **No strict pin** for v1—use whatever you run locally. When the app is scaffolded, note the **minimum** version required by **Next + Cloudflare’s adapter** in **README** (and add optional **`engines`** in `package.json` only if it prevents drift).

### Repository (v1)

- **Private** repository under a **private organization**; **internal** use only.
- **No** open-source **`LICENSE`** file for v1 unless leadership asks later.
- **`README`:** **minimal**, **setup instructions only** for v1 (no proprietary banner line).
- **`.env.example`:** include at scaffold time—**no secrets**; list placeholders for **`SITE_URL`**, **`IR_INBOX_EMAIL`**, **`STAGING_IR_EMAIL`**, Turnstile **site/secret** keys, transactional email **API key**, and any other Route Handler config.

---

## Information architecture

| Decision | Detail |
|----------|--------|
| Primary nav | **Platform** (thesis: owned IP, rails, cross-silo leverage—no dollar/catalyst claims), **Partnership** (ideal partner, what you offer, flexible participation—qualitative), **Ecosystem** (**category-level** silo copy only for v1), **People** (**core team**; see **People (v1)**). |
| Primary CTA | **Request an introduction** on a **dedicated page** at **`/request`** (not a modal). |
| Global header | **Logo** + nav links to **`/platform`**, **`/partnership`**, **`/ecosystem`**, **`/people`** + **one primary CTA** to **`/request`** (no extra header CTAs). **Mobile:** **hamburger** drawer with the **four links** + **`/request`** as the **primary** action at the **bottom** of the drawer. |
| Bottom CTA (content pages) | **Slim band** above the footer on **`/`** (home), **`/platform`**, **`/partnership`**, **`/ecosystem`**, **`/people`** — **Request an introduction** → **`/request`**. **Omit** on **`/request`**, **`/privacy`**, **`/disclosures`**, **404**, **500**. |
| Footer | Text links in order: **`Privacy`** · **`Disclosures`** · **`Email us`** (`mailto:info@chettygroup.com`; **Contact** acceptable as label). **Neutral SLA** line (e.g. “We read every inquiry.”). **Copyright / legal entity** line below — **TBD until counsel** (exact registered name). |
| News / content | **No** news, insights, or newsletter for v1. |
| Language | **English only** for now. |
| Social | **No** social links in v1. |
| Errors | **404:** minimal branded “not found” page with **primary nav** and **link home** (no silent redirect to `/`). **500 / runtime:** minimal generic error page with **primary nav**, short copy, and **`info@chettygroup.com`** (no stack traces in production). |

### Home page (v1)

Section order (linear **GP/LP** narrative, no duplicate long-form narrative):

1. **Hero** — selective platform capital + **primary CTA** (`/request`).
2. **Platform** — short thesis strip (link to **`/platform`**).
3. **Partnership** — who you’re looking for; **primary button → `/request`**; **text link → `/partnership`** (e.g. “How we partner”) for readers who want criteria before committing.
4. **Ecosystem** — five-category teaser or link-through to **`/ecosystem`**.
5. **People** — core team teaser (link to **`/people`**).
6. **Bottom CTA** — slim **Request an introduction** band → **`/request`** (last chance before footer; many users skip mid-page).
7. **Footer**.

### Canonical routes (v1)

| Route | Purpose |
|-------|---------|
| `/` | Home |
| `/platform` | Platform thesis |
| `/partnership` | Partnership criteria and offer |
| `/ecosystem` | Category-level silos |
| `/people` | Core team (text-first) |
| `/request` | Introduction form |
| `/privacy` | Privacy policy |
| `/disclosures` | Legal / not an offer / jurisdictional |

### Ecosystem & mandate vocabulary (v1)

- **Five** substantive categories are **shared** between **`/ecosystem`** and the **`/request` mandate multi-select** (one underlying taxonomy), plus **Other** on the form only.
- **`/request`:** **Short, clear** labels only: **Consumer brands**; **Sports / media IP**; **Technology infrastructure**; **Manufacturing**; **Advisory**; **Other**. **Other** is **form-only** (no ecosystem tile).
- **`/ecosystem`:** **Five tiles** (no **Other**). Each tile may use **more descriptive** headings and body copy than the form, but must **map 1:1** to one of the five (implementation: stable **category id** + separate **page copy** vs **form labels**).
- Keeps IR alignment: site narrative and submissions reference the **same** buckets.

### People (v1)

- **Text-first** profiles: name, title, short bio; **no headshots** until photography and guidelines align.

---

## Legal, privacy, and indexing

| Decision | Detail |
|----------|--------|
| Disclosures | Dedicated route **`/disclosures`** for “not an offer,” forward-looking, jurisdictional language; footer links to it. |
| Privacy | Dedicated route **`/privacy`** (simple policy). On **`/request`:** **one line** of copy + **implicit consent by submitting** (no required privacy checkbox for v1). |
| Search | **Normal indexing** on production for brand queries and backlink continuity. **Non-production** (preview/staging): **`noindex`** via environment flag / host detection—**no** separate access gate required for v1 (add later if needed). |
| Discovery files (production) | Ship **`robots.txt`**, **`sitemap.xml`**, and **`/llms.txt`** (see **Discovery files** below). |
| Social / link previews | **No** on-site social links in v1, but ship **minimal Open Graph + Twitter card** metadata on all public routes: per-page **title** + **description**; one **static `og:image`** (logo on neutral or guideline asset) — **image final when design guidelines land**. |
| Favicon / PWA-ish | **Simple placeholders** at launch (neutral monogram or solid mark) so tabs aren’t empty; **replace** with guideline assets later. |
| Accessibility | **Formal accessibility compliance deferred** for now (basic usable forms still expected in implementation). |

### Discovery files (production)

- **`robots.txt`:** Allow indexing on production; reference **`sitemap.xml`** location (absolute URL once domain is known).
- **`sitemap.xml`:** List canonical marketing URLs: **`/`**, **`/platform`**, **`/partnership`**, **`/ecosystem`**, **`/people`**, **`/privacy`**, **`/disclosures`**. **Do not** include **`/request`** so crawlers prioritize content pages; `/request` remains linked from the UI.
- **`/llms.txt`:** Short, **public-safe**, **high-level** summary for AI systems: **thesis**, **partnership** positioning, link to **`/ecosystem`** — **do not** duplicate long per-category copy (single source of truth is the site). No gated figures. Follow the common **`llms.txt`** convention at site root; if leadership prefers **`llm.txt`**, use a **redirect** or single canonical file to avoid duplicates.
- **`/.well-known/security.txt`:** **omit** for v1 (add later with a real **security contact** process if needed).

---

## Introduction flow and operations

| Decision | Detail |
|----------|--------|
| CTA pattern | **Request an introduction** on **`/request`**; route submissions to **IR** via server-side email relay. |
| Secondary path | **mailto:** `info@chettygroup.com` |
| CRM | **Later**; no CRM on day one. |
| SLA | **Neutral** (e.g. “We read every inquiry”). |
| Accreditation / eligibility | **Not** on the public form for v1 unless **counsel** requires jurisdiction-specific language. |

### Introduction form fields (v1)

| Field | Required |
|-------|----------|
| Name | Yes |
| Email | Yes |
| Firm / organization name | Yes |
| Firm type | Yes |
| Geography | Yes |
| Mandate / focus (multi-select + optional short text) | Yes |
| Check-size band (ranges, not exact amounts) | Yes |
| Phone | Optional |
| Message | Optional (max **1,000** characters) |

### Field validation (v1)

| Field | Rules |
|-------|--------|
| Name | Required; **max 100** characters; trim whitespace; **1–100** chars after trim (no “two words” rule). |
| Firm / organization | Required; **max 200** characters; trim. |
| Email | Required; pragmatic format validation; normalize to **lowercase**; **max 254**. |
| Phone | Optional; **max 40**; free-form international; **normalize** for the IR email body (and server logs): strip spaces, parentheses, dashes; **preserve leading `+`**; keep output consistent for scanning. |

### Mandate / focus (v1)

- **Multi-select** (require **at least one**): **Consumer brands**; **Sports / media IP**; **Technology infrastructure**; **Manufacturing**; **Advisory**; **Other** (see **Ecosystem & mandate vocabulary**).
- **Short text** (optional): nuance / context; **max 300** characters.

### Check-size band (v1)

- **Currency-agnostic** band labels (no CAD/USD in the option text).
- **Helper text (single line):** “Indicative commitment band (not binding).”
- **Options:** Under 1M · 1M–5M · 5M–15M · 15M+ · Prefer not to say.

### Firm type (v1)

- **Single-select dropdown** (required).
- **Options:** Family office · Institutional allocator · Pension / endowment / foundation · Asset manager / fund · Strategic corporation · High-net-worth individual · Intermediary / advisor · Operator / founder · Other · Prefer not to say.

### Geography (v1)

- **Primary region:** **single-select** (required): North America · Europe / UK · Middle East · Asia-Pacific · Latin America · Africa · Global / multi-region · Other.
- **Country / city (optional):** short free text (e.g. “Toronto / NYC”); **max 120** characters.

---

## Form submission and abuse controls

| Decision | Detail |
|----------|--------|
| Delivery | **Server-side submission** with **email relay** to the IR inbox. |
| Controls | **Honeypot**, **server-side rate limiting** (per IP and/or email hash), **Cloudflare Turnstile** (or similar CAPTCHA) before submit. |

### Turnstile (v1)

- **Simple approach:** Create **two Turnstile widgets** in Cloudflare: **production** and **non-production** (staging/preview). Use **separate** site keys / secrets via env (`TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` per environment in the host’s config). This avoids mixing analytics and keeps key rotation clean.
- **Local development:** use **non-prod** keys on the dev host, or Cloudflare’s **test / dummy** keys (document in README) if you want to work offline; optional env flag to **bypass** Turnstile only in local dev (never in production).

### Rate limiting (v1)

- **Per IP:** **10** submissions / hour (rolling or fixed window—implementation choice).
- **Per normalized email:** **3** submissions / hour.
- **Client message on limit:** **Generic** (do not expose thresholds), e.g. inability to complete submission; direct users to **`info@chettygroup.com`** as fallback.

### Honeypot (v1)

- Hidden field **`company_website`** (non-obvious name; bots often fill “extra” URL fields). **Reject** server-side if the value is non-empty after trim. Implement as visually hidden + not focusable (implementation detail).

### Server logging (v1)

- **Minimize PII:** log **request id**, **outcome** (success, rate_limited, validation_error, relay_error, etc.), and optionally **truncated IP** or **IP hash**—**do not** log full form bodies, emails, or free-text messages in production. Use **temporary verbose logging in staging only** if needed for debugging.

### Email notification (v1)

- **Delivery:** Use a **third-party transactional provider** (e.g. **Resend**, SendGrid, Postmark)—**exact vendor TBD**; pattern is the same: API from server, verified domain.
- **To:** **`info@chettygroup.com`** in **production** (or env **`IR_INBOX_EMAIL`**). In **non-production**, route to **`STAGING_IR_EMAIL`** (test alias) so QA does not flood the real IR inbox. **No BCC** for v1.
- **From:** **`Chetty Holdings <noreply@[verified-sending-domain]>`** (or env-configured)—must match provider **SPF/DKIM**; do **not** spoof `info@` unless that mailbox is authorized as the sender identity.
- **Subject:** `[Chetty Holdings] Introduction request — {Firm/organization} ({Primary region})`. **Truncate** the firm segment for the subject line only (**max ~90** characters + ellipsis if longer); the **body** includes the **full** firm name.
- **Body:** **Plain text only** for v1—**full structured** dump of all submitted fields (readable labels + values). No HTML multipart unless you revisit later (still sanitize/escape if HTML is ever added).
- **Reply-To:** Submitter’s **email** so IR can respond in-thread.

### Post-submit UX (v1)

- **Inline success** on **`/request`**: replace the form with a short confirmation; **placeholder** copy: **“We received your inquiry…”** — **final wording TBD** after brand / content pass.
- Include **mailto** fallback (`info@chettygroup.com`) and a **link home**.
- **Implementation:** use **POST → redirect → GET** to **`/request?sent=1`** so a refresh does not re-post the form.

### Email relay failure (v1)

- Do **not** show success if the relay does not confirm send.
- Show a **clear failure state** on **`/request`**; **approved placeholder:** **“We couldn’t send your inquiry—please email info@chettygroup.com.”** — **final wording TBD** after brand / content pass.
- **Implementation (recommended):** optional **Retry**; **server-side error logging** with a **request id** (minimal PII); **preserve all entered form values** on failure so the user is not forced to retype.

---

## Analytics

| Decision | Detail |
|----------|--------|
| Day one | **No analytics**. |

---

## Domain and migration (open)

| Decision | Detail |
|----------|--------|
| Replacement | New **Chetty Holdings** site **replaces** the current corporate site. |
| Hostname / redirects | **Boss / decision-maker** will decide; **kept out of scope** for spec until direction is set. Implementation should stay **domain-agnostic** where practical. |
| Canonical origin in code | **`SITE_URL`**: full origin **with scheme**, **no trailing slash**, set **per environment** (preview uses preview host; production updated when live domain is chosen). Use for **`og:url`**, absolute **`og:image`**, **`sitemap.xml`** URLs, **`robots.txt`** sitemap reference, etc. |

---

## Reference materials (internal)

- Investor overview PDF (confidential): *Chetty Group Overview April 2026* — informs internal thesis and roster; **not** a public copy source for gated figures.

---

## Open implementation details (non-blocking)

- Transactional email provider account (**Resend** or equivalent), **API key**, and **verified sending domain** (DNS when production hostname exists).
- Env values: **`IR_INBOX_EMAIL`** (production), **`STAGING_IR_EMAIL`** (preview/staging), plus **`NODE_ENV` / host** detection for routing.
- Footer and **`/disclosures`:** **legal entity / copyright** string **TBD until counsel** (placeholder in build until confirmed).
