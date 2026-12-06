import { getSiteUrl } from "@/lib/config/site";
export async function GET() {
  const base = getSiteUrl().origin;
  return new Response(
    `# Chetty Holdings\n\nChetty Holdings is a private investment and operating platform focused on acquiring, building and backing businesses.\n\nInvestment Approach: ${base}/platform\nSectors: ${base}/#sectors\nLeadership: ${base}/people\nCapital Partnerships: ${base}/#capital-partnerships\nRequest a Private Briefing: ${base}/#private-briefing\n`,
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    },
  );
}
