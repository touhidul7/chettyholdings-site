import { getSiteUrl } from "@/lib/config/site";

/**
 * High-level only — no per-category duplication per spec.
 * @see docs/DECISION-TREES/website-v1-spec.md — Discovery files
 */
export async function GET() {
  const base = getSiteUrl().origin;
  const text = `# Chetty Holdings

Selective platform capital — GP/LP-centric holdings platform. Public site is qualitative only; no offering or securities solicitation here.

- Partnership: ${base}/partnership
- Ecosystem (category overview): ${base}/ecosystem

For introduction requests, use the site navigation to /request (not summarized here to avoid drift from the live form).
`;

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
