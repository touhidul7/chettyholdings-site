import type { Metadata } from "next";
import brief from "@/lib/content/website.json";
import { PageShell } from "@/components/layout/page-shell";
import { SectorGrid } from "@/components/layout/investment-sections";
import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";
export const metadata: Metadata = {
  title: "Investment Approach",
  description:
    "How Chetty Holdings evaluates investments and contributes operationally.",
};
export default function PlatformPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-36 md:pb-20 md:pt-44">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Investment Approach
        </h1>
        <p className="mt-8 max-w-2xl leading-relaxed text-neutral-700">
          {brief.approach}
        </p>
      </div>
      <SectorGrid />
      <section className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center md:py-20">
          <IntroductionRequestLink className="inline-flex rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
            Request a Private Briefing
          </IntroductionRequestLink>
        </div>
      </section>
    </PageShell>
  );
}
