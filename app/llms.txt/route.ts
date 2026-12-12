import { getSiteUrl } from "@/lib/config/site";
export async function GET() {
  const base = getSiteUrl().origin;
  return new Response(
    `# Chetty Holdings\n\nChetty Holdings is a privately held investment and operating company focused on acquiring, building and scaling businesses across North America. We combine long-term capital, entrepreneurial leadership and hands-on operational expertise to create enduring enterprise value.\n\nInvestment Philosophy: ${base}/platform\nInvestment Sectors: ${base}/#sectors\nThe Chetty Holdings Advantage: ${base}/#chetty-advantage\nLeadership: ${base}/people\nCapital Partnerships: ${base}/#capital-partnerships\nRequest a Private Briefing: ${base}/#private-briefing\n`,
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    },
  );
}
