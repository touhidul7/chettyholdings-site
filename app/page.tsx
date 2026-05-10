import { Suspense } from "react";

import { BottomCta } from "@/components/layout/bottom-cta";
import { HomeHeroCarousel } from "@/components/layout/home-hero-carousel";
import { HomeIntroductionRequestSection } from "@/components/layout/home-introduction-request-section";
import { HomePartnershipSection } from "@/components/layout/home-partnership-section";
import { HomePeopleSection } from "@/components/layout/home-people-section";
import { IntroductionScrollEffects } from "@/components/layout/introduction-scroll-effects";
import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";
import { PortfolioSpotlightCarousel } from "@/components/layout/portfolio-spotlight-carousel";
import { HeroRadarBackdrop } from "@/components/layout/hero-radar-backdrop";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const { sent } = await searchParams;
  const success = sent === "1";

  return (
    <div className="flex min-h-screen flex-col">
      <Suspense fallback={null}>
        <IntroductionScrollEffects />
      </Suspense>
      <SiteHeader />
      <main className="flex-1">
        <section className="relative min-h-[28rem] overflow-hidden border-b border-neutral-200 md:min-h-[32rem]">
          <HeroRadarBackdrop />
          <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 md:py-28">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 [text-shadow:0_0_12px_var(--background),0_0_24px_var(--background),0_0_36px_color-mix(in_srgb,var(--background)_88%,transparent)]">
              Chetty Holdings
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-neutral-900 [text-shadow:0_0_14px_var(--background),0_0_28px_var(--background),0_0_44px_color-mix(in_srgb,var(--background)_90%,transparent)] md:text-5xl">
              The Force-Multiplier in Partnerships & Investments.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-neutral-600 [text-shadow:0_0_12px_var(--background),0_0_26px_var(--background),0_0_40px_color-mix(in_srgb,var(--background)_88%,transparent)]">
              A selective platform for LP/GP alignment, disciplined capital
              allocation, and durable long-horizon outcomes.
            </p>
            <IntroductionRequestLink className="mt-10 inline-flex rounded-md bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
              Request an introduction
            </IntroductionRequestLink>
          </div>
        </section>

        <HomeHeroCarousel />

        <PortfolioSpotlightCarousel />

        <HomePartnershipSection />

        <section className="border-t border-neutral-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
                Introductions
              </h2>
              <p className="mt-5 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
                Share what you&apos;re working toward
              </p>
              <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-lg">
                Tell us about your mandate, timeline, and how you like to partner.
                We read every submission and reply when there&apos;s a genuine fit—no
                noise, no boilerplate.
              </p>
              <IntroductionRequestLink className="mt-10 inline-flex rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
                Speak with us
              </IntroductionRequestLink>
            </div>
          </div>
        </section>

        <HomePeopleSection />

        <HomeIntroductionRequestSection
          success={success}
          turnstileSiteKey={process.env.TURNSTILE_SITE_KEY}
        />

        <BottomCta />
      </main>
      <SiteFooter />
    </div>
  );
}
