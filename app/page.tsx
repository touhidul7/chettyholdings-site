import { Suspense, type CSSProperties } from "react";

import brief from "@/lib/content/website.json";
import {
  InvestmentApproachSection,
  SectorGrid,
} from "@/components/layout/investment-sections";
import { HomeIntroductionRequestSection } from "@/components/layout/home-introduction-request-section";
import { HomePeopleSection } from "@/components/layout/home-people-section";
import { HomePartnershipSection } from "@/components/layout/home-partnership-section";
import { IntroductionScrollEffects } from "@/components/layout/introduction-scroll-effects";
import { HeroRadarBackdrop } from "@/components/layout/hero-radar-backdrop";
import { SiteFooter } from "@/components/layout/site-footer";
import { HomeGlanceSection } from "@/components/layout/home-glance-section";
import { PortfolioAdvantageSection } from "@/components/layout/portfolio-advantage-section";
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
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-neutral-300 [text-shadow:0_0_14px_rgb(18_18_20),0_0_30px_rgb(18_18_20),0_0_44px_rgb(18_18_20/0.85)] md:text-lg">
              {brief.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <a
              href="/platform"
              className="mt-8 inline-block text-sm text-neutral-100 underline underline-offset-4"
            >
              Explore Our Investment Philosophy
            </a>
          </div>
        </section>

        <HomeGlanceSection />

        <InvestmentApproachSection />

        <SectorGrid overview />

        <PortfolioAdvantageSection />

        <HomePeopleSection />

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
