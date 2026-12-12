import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "How Chetty Holdings approaches capital allocation and operating accountability.",
};

export default function PeoplePage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-36 md:pb-20 md:pt-44">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Leadership
        </h1>
        <div className="mt-8 max-w-3xl space-y-6 text-base leading-relaxed text-neutral-700">
          <p>
            Our leadership brings together entrepreneurs, operators and
            investment professionals with experience across acquisitions,
            corporate finance, technology and business development.
          </p>
          <h2 className="text-xl font-semibold text-neutral-900">
            Capital allocation
          </h2>
          <p>
            At the holding company level, the focus is on ownership rights,
            financing needs and reserves. Each opportunity is assessed on its
            own economics and on the evidence needed for a further commitment.
          </p>
          <h2 className="text-xl font-semibold text-neutral-900">
            Operating accountability
          </h2>
          <p>
            At the business level, we look for an accountable operator, a budget
            and measurable milestones. In private diligence, capital partners
            can review the proposed responsibilities, approval limits and
            reporting arrangements for the opportunity under discussion.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
