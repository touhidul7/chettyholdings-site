import type { Metadata } from "next";
import Image from "next/image";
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
      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:gap-16 md:py-20">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
              How we support growth
            </h2>
            <p className="mt-5 leading-relaxed text-neutral-700">
              A business may need a new distribution partner, help integrating
              an acquisition or a clearer view of its working capital. We look
              for work the holding company can take on alongside the operator,
              with a budget and a way to measure the result.
            </p>
            <p className="mt-4 leading-relaxed text-neutral-700">
              Our strategy is to deploy capital in stages and retain reserves.
              Early commitments can establish rights, test demand or prepare an
              acquisition. Expansion depends on what that work demonstrates and
              whether the business can sustain the next investment.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
            <Image
              src="/platform-imgs/realestate.jpg"
              alt=""
              fill
              sizes="(min-width: 768px) 30rem, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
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
