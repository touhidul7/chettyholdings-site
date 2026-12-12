# Chetty Holdings — marketing site

Next.js (App Router) site for **Chetty Holdings**, scoped to v1 in [`docs/DECISION-TREES/website-v1-spec.md`](docs/DECISION-TREES/website-v1-spec.md).

## Prerequisites

- **Node.js** — use a current LTS; see the minimum your Cloudflare + Next adapter requires when you wire deploy ([`docs/DEV-GUIDE.md`](docs/DEV-GUIDE.md)).
- **npm**

## Setup

```bash
npm install
cp .env.example .env.local
# Edit .env.local — at minimum set SITE_URL for correct metadata and sitemap URLs.
```

## Commands

| Command                | Purpose               |
| ---------------------- | --------------------- |
| `npm run dev`          | Local dev (Turbopack) |
| `npm run build`        | Production build      |
| `npm run start`        | Run production server |
| `npm run lint`         | ESLint                |
| `npm run format`       | Prettier write        |
| `npm run format:check` | Prettier check        |

## Docs

- **[`INTEGRATION-PLAN.md`](INTEGRATION-PLAN.md)** — next-phase integration roadmap (form, email, Cloudflare, CI, launch)
- **[`docs/DECISION-TREES/website-v1-spec.md`](docs/DECISION-TREES/website-v1-spec.md)** — product / IA / form / compliance decisions
- **[`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)** — repo layout and boundaries
- **[`docs/DEV-GUIDE.md`](docs/DEV-GUIDE.md)** — env vars, deploy, and implementation checklist

## Status

The marketing routes and private briefing form (Turnstile, email relay, and redirect-after-submit) are implemented. Configure and verify the production inbox, sender, and Turnstile credentials before enabling submissions at launch; see **INTEGRATION-PLAN**, the spec, and **DEV-GUIDE**.
