import { Suspense, type CSSProperties } from "react";

import brief from "@/lib/content/website.json";
import {
  InvestmentApproachSection,
  SectorGrid,
} from "@/components/layout/investment-sections";
import { HomeIntroductionRequestSection } from "@/components/layout/home-introduction-request-section";
import { HomePartnershipSection } from "@/components/layout/home-partnership-section";
import { IntroductionScrollEffects } from "@/components/layout/introduction-scroll-effects";
import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";
import { HeroRadarBackdrop } from "@/components/layout/hero-radar-backdrop";
import { SiteFooter } from "@/components/layout/site-footer";
import {
  SITE_HEADER_HERO_TOP_CLASS,
  SiteHeader,
} from "@/components/layout/site-header";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string; reference?: string }>;
}) {
  const { sent, reference } = await searchParams;
  const success = sent === "1";

  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={null}>
        <IntroductionScrollEffects />
      </Suspense>
      <SiteHeader />
      <main className="flex-1">
        <section
          id="home-hero"
          className={`relative min-h-[calc(28rem+theme(spacing.20))] overflow-hidden border-b border-neutral-800 md:min-h-[calc(32rem+theme(spacing.24))] ${SITE_HEADER_HERO_TOP_CLASS}`}
          style={
            {
              "--hero-surface": "#121214",
              backgroundColor: "var(--hero-surface)",
            } as CSSProperties
          }
        >
          <HeroRadarBackdrop />
          <div className="relative z-10 mx-auto max-w-5xl px-4 pb-20 pt-28 md:pb-28 md:pt-40">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-400 [text-shadow:0_0_14px_rgb(18_18_20),0_0_28px_rgb(18_18_20),0_0_40px_rgb(18_18_20/0.85)]">
              Chetty Holdings
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-neutral-50 [text-shadow:0_0_16px_rgb(18_18_20),0_0_32px_rgb(18_18_20),0_0_48px_rgb(18_18_20/0.88)] md:text-5xl">
              {brief.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-neutral-300 [text-shadow:0_0_14px_rgb(18_18_20),0_0_30px_rgb(18_18_20),0_0_44px_rgb(18_18_20/0.85)]">
              {brief.intro}
            </p>
            <IntroductionRequestLink className="mt-10 inline-flex rounded-md bg-white px-4 py-2.5 text-sm font-medium text-neutral-900 hover:bg-neutral-100">
              Request a Private Briefing
            </IntroductionRequestLink>
            <a
              href="/platform"
              className="ml-0 mt-5 block text-sm text-neutral-100 underline underline-offset-4"
            >
              Explore Our Investment Approach
            </a>
          </div>
        </section>

        <InvestmentApproachSection />

        <SectorGrid overview />

        <HomePartnershipSection />

        <HomeIntroductionRequestSection
          success={success}
          reference={reference}
          turnstileSiteKey={process.env.TURNSTILE_SITE_KEY}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
