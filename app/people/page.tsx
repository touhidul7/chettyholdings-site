import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";
export const metadata: Metadata = {
  title: "Leadership",
  description: "Chetty Holdings leadership.",
};
export default function PeoplePage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-36 md:pb-20 md:pt-44">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Leadership
        </h1>
        <div className="mt-12 max-w-3xl space-y-6 text-base leading-relaxed text-neutral-700">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Chris Chetty
          </h2>
          <p>Founder</p>
        </div>
      </div>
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
