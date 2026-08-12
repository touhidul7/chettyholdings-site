import type { Metadata } from "next";

import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";
import { PageShell } from "@/components/layout/page-shell";
import { PlatformSiloAccordion } from "@/components/layout/platform-silo-accordion";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "Platform thesis — owned IP, owned rails, cross-silo leverage (qualitative public copy).",
};

export default function PlatformPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-36 md:pb-20 md:pt-44">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Platform
        </h1>
        <div className="mt-8 max-w-2xl space-y-6 text-neutral-700">
          <p>
            Chetty Holdings invests in disruptive, innovative companies —
            operators reshaping categories through new chemistry, new
            infrastructure, new technology, and new audiences. We back ventures
            with the conviction to challenge incumbents and the discipline to
            build durable market positions.
          </p>
          <p>
            The platform is architected as a multi-silo holding company:
            proprietary assets, owned distribution and manufacturing where
            possible, and operating companies that reinforce one another
            through shared audiences and execution layers.
          </p>
        </div>

        <section
          className="mt-10 border-t border-neutral-200 pt-10 md:mt-12 md:pt-12"
          aria-labelledby="silos-heading"
        >
          <h2
            id="silos-heading"
            className="text-sm font-semibold uppercase tracking-wide text-neutral-500"
          >
            Notable Operating Silos
          </h2>
          <p className="mt-4 max-w-2xl text-neutral-700">
            Eight reinforcing businesses across biotech, sports, consumer,
            manufacturing, advisory, AI, defence, and real assets — each holding
            its own market position while compounding leverage across the
            platform.
          </p>
          <div className="mt-10">
            <PlatformSiloAccordion />
          </div>
        </section>
      </div>

      <section
        className="border-t border-neutral-200 bg-white"
        aria-labelledby="platform-cta-heading"
      >
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Introductions
            </p>
            <h2
              id="platform-cta-heading"
              className="mt-5 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl"
            >
              Explore where the platform fits your mandate
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-lg">
              Tell us how you partner and which silos resonate. We read every
              submission and reply when there&apos;s a genuine fit.
            </p>
            <IntroductionRequestLink className="mt-10 inline-flex rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
              Request an introduction
            </IntroductionRequestLink>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
