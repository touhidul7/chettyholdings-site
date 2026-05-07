# Architecture — Chetty Holdings site

This document describes the **repository layout** and **technical boundaries** for the v1 marketing site. Product and compliance decisions live in [`DECISION-TREES/website-v1-spec.md`](DECISION-TREES/website-v1-spec.md).

## Stack

| Layer | Choice |
| ----- | ------ |
| Framework | **Next.js** (App Router, `app/`) |
| Language | **TypeScript** (`strict`) |
| Styling | **Tailwind CSS** |
| Package manager | **npm** |
| Hosting (target) | **Cloudflare Pages** + Workers via documented Next adapter |
| Page copy (v1) | **Inline TSX** on route files; refactor to shared modules if copy grows |

## Directory map

```text
.
├── app/                      # Next.js App Router
│   ├── layout.tsx            # Root layout, fonts, default metadata
│   ├── globals.css           # Tailwind entry
│   ├── page.tsx              # Home (section order per spec)
│   ├── icon.tsx              # Placeholder favicon (OG ImageResponse)
│   ├── apple-icon.tsx        # Placeholder touch icon
│   ├── robots.ts             # robots.txt
│   ├── sitemap.ts            # sitemap.xml (excludes /request)
│   ├── llms.txt/
│   │   └── route.ts          # GET /llms.txt (high-level text only)
│   ├── platform/             # /platform
│   ├── partnership/          # /partnership
│   ├── ecosystem/            # /ecosystem
│   ├── people/               # /people
│   ├── request/              # /request (form TODO)
│   ├── privacy/              # /privacy
│   ├── disclosures/          # /disclosures
│   ├── not-found.tsx         # 404
│   ├── error.tsx             # route error boundary
│   └── global-error.tsx      # root error UI
├── components/
│   └── layout/               # SiteHeader, SiteFooter, PageShell, BottomCta
├── lib/
│   ├── config/
│   │   └── site.ts           # SITE_URL, noindex helpers
│   └── taxonomy/
│       └── ecosystem.ts      # Shared mandate / ecosystem category IDs + copy
├── docs/                     # Specs and guides (this folder)
├── public/                   # Static assets (OG image, etc., when added)
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Routing and UX rules (implementation)

- **Canonical routes** — see spec table (`/platform` … `/disclosures`).  
- **`PageShell`** — wraps main marketing pages with header, optional **bottom CTA**, footer. Omit bottom CTA for `/request`, `/privacy`, `/disclosures`, and error pages.  
- **Home** — implements section order and CTAs per spec (hero → platform strip → partnership → ecosystem teaser → people → bottom CTA → footer).  
- **Taxonomy** — `lib/taxonomy/ecosystem.ts` is the single source for **five** ecosystem tiles and mandate labels (**Other** is form-only, not in this array).

## Metadata and discovery

- **`SITE_URL`** — required for correct absolute URLs in production; defaults to `http://localhost:3000` when unset.  
- **`robots.ts` / `sitemap.ts`** — use `getSiteUrl()`; sitemap **excludes** `/request`.  
- **Preview** — `shouldNoIndex()` drives `metadata.robots` for non-production environments.

## Security and data (introduction flow)

Not yet wired in code; spec requires:

- Server-side validation and rate limiting  
- Honeypot `company_website`  
- Turnstile verification  
- Minimal PII logging  
- Email relay (no BCC v1)

## Design system

Brand tokens, typography, and components will follow **external design guidelines** when delivered. Until then, layout uses neutral Tailwind primitives and placeholder icons.

## Open decisions (non-code)

- Production **hostname** and redirects (boss decision).  
- **Legal entity** string in footer and disclosures.  
- Final **microcopy** and **privacy/disclosures** text (counsel).
