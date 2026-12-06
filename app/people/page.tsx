import type { Metadata } from "next";
import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Leadership",
  description: "How Chetty Holdings approaches capital allocation and operating accountability.",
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
            Before committing capital, Chetty Holdings looks for clarity on two
            questions: who makes the investment decision, and who is responsible
            for the business plan once capital is deployed?
          </p>
          <h2 className="text-xl font-semibold text-neutral-900">Capital allocation</h2>
          <p>
            At the holding company level, the focus is on ownership rights,
            financing needs and reserves. Each opportunity is assessed on its
            own economics and on the evidence needed for a further commitment.
          </p>
          <h2 className="text-xl font-semibold text-neutral-900">Operating accountability</h2>
          <p>
            At the business level, we look for an accountable operator, a budget
            and measurable milestones. In private diligence, capital partners can
            review the proposed responsibilities, approval limits and reporting
            arrangements for the opportunity under discussion.
          </p>
        </div>
      </div>

      <section
        className="border-t border-neutral-200 bg-white"
        aria-labelledby="people-cta-heading"
      >
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-neutral-700">
              Introductions
            </p>
            <h2
              id="people-cta-heading"
              className="mt-5 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl"
            >
              Discuss your investment mandate
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-700 md:text-lg">
              Share your mandate, preferred role and time horizon in a private briefing request.
            </p>
            <IntroductionRequestLink className="mt-10 inline-flex rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
              Request a Private Briefing
            </IntroductionRequestLink>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
