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
          <p>Founder, Chetty Holdings</p>
          <p>
            Some of the best investment opportunities begin with a problem customers
            have learned to work around. A process takes too long, a service is
            harder to access than it should be, or an industry has done things the
            same way for so long that few people question it. Chris Chetty founded
            Chetty Holdings to back businesses that see those problems clearly and
            have a practical way to solve them.
          </p>
          <p>
            Disruption can be as simple as giving customers back hours of their time
            or making a valuable service easier to access. Chris looks for founders
            and operators who understand where their customers struggle, can show
            that their solution makes a meaningful difference, and have the
            discipline to build a lasting business around it.
          </p>
          <p>
            The vision for Chetty Holdings is to build a diversified portfolio of
            businesses by pairing long-term capital with hands-on support. That
            means working alongside operators to strengthen what already works,
            solve the problems holding the business back, and grow at a pace the
            business can sustain. For Chris, the measure of a good investment is
            whether the business becomes stronger because of the partnership and
            more valuable to the people it serves.
          </p>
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
