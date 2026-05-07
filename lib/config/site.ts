/**
 * Canonical site origin for metadata, sitemap, and OG URLs.
 * @see docs/DECISION-TREES/website-v1-spec.md — SITE_URL, no trailing slash.
 */
export function getSiteUrl(): URL {
  const raw = process.env.SITE_URL ?? "http://localhost:3000";
  const trimmed = raw.replace(/\/+$/, "");
  return new URL(trimmed.endsWith("/") ? trimmed.slice(0, -1) : trimmed);
}

export function isProductionDeployment(): boolean {
  return process.env.NODE_ENV === "production";
}

/** Non-production previews should be noindex per spec. */
export function shouldNoIndex(): boolean {
  if (process.env.NO_INDEX === "1") return true;
  if (process.env.VERCEL_ENV === "preview") return true;
  // Cloudflare Pages: preview deployments often set CF_PAGES = "1" and branch ≠ production
  if (process.env.CF_PAGES === "1" && process.env.CF_PAGES_BRANCH) {
    const branch = process.env.CF_PAGES_BRANCH.toLowerCase();
    if (branch !== "production" && branch !== "main") return true;
  }
  return false;
}
