import Link from "next/link";

import { BottomCta } from "@/components/layout/bottom-cta";
import { HeroRadarBackdrop } from "@/components/layout/hero-radar-backdrop";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ECOSYSTEM_TILES } from "@/lib/taxonomy/ecosystem";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="relative min-h-[28rem] overflow-hidden border-b border-neutral-200 md:min-h-[32rem]">
          <HeroRadarBackdrop />
          <div className="relative z-10 mx-auto max-w-5xl px-4 py-20 md:py-28">
            <p className="text-xs font-medium uppercase tracking-widest text-neutral-500 [text-shadow:0_0_12px_var(--background),0_0_24px_var(--background),0_0_36px_color-mix(in_srgb,var(--background)_88%,transparent)]">
              Chetty Holdings
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-neutral-900 [text-shadow:0_0_14px_var(--background),0_0_28px_var(--background),0_0_44px_color-mix(in_srgb,var(--background)_90%,transparent)] md:text-5xl">
              The Force-Multiplier for Partners and Investments.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-neutral-600 [text-shadow:0_0_12px_var(--background),0_0_26px_var(--background),0_0_40px_color-mix(in_srgb,var(--background)_88%,transparent)]">
              A selective platform for LP/GP alignment, disciplined capital
              allocation, and durable long-horizon outcomes.
            </p>
            <Link
              href="/request"
              className="mt-10 inline-flex rounded-md bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
            >
              Request an introduction
            </Link>
          </div>
        </section>

        <section className="border-t border-neutral-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Platform
            </h2>
            <p className="mt-4 max-w-2xl text-neutral-700">
              Owned IP, owned rails, and cross-silo leverage — thesis copy is
              inline in TSX per v1 spec; refine with design guidelines.
            </p>
            <Link
              href="/platform"
              className="mt-6 inline-block text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
            >
              Read the platform thesis
            </Link>
          </div>
        </section>

        <section className="border-t border-neutral-200 bg-neutral-50">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Partnership
            </h2>
            <p className="mt-4 max-w-2xl text-neutral-700">
              We prioritize selective GP/LP relationships and strategic
              partners who add credibility, networks, and operational insight —
              not passive capital alone.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/request"
                className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
              >
                Request an introduction
              </Link>
              <Link
                href="/partnership"
                className="text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
              >
                How we partner
              </Link>
            </div>
          </div>
        </section>

        <section className="border-t border-neutral-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Ecosystem
            </h2>
            <p className="mt-4 max-w-2xl text-neutral-700">
              Six operating categories — descriptive tiles on the ecosystem
              page; mandate form uses the same taxonomy (+ Other on the form).
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {ECOSYSTEM_TILES.map((tile) => (
                <li
                  key={tile.id}
                  className="rounded-lg border border-neutral-200 bg-neutral-50/50 p-4"
                >
                  <p className="font-medium text-neutral-900">{tile.title}</p>
                  <p className="mt-1 text-sm text-neutral-600">
                    {tile.description}
                  </p>
                </li>
              ))}
            </ul>
            <Link
              href="/ecosystem"
              className="mt-8 inline-block text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
            >
              View ecosystem
            </Link>
          </div>
        </section>

        <section className="border-t border-neutral-200 bg-neutral-50">
          <div className="mx-auto max-w-5xl px-4 py-16">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              People
            </h2>
            <p className="mt-4 max-w-2xl text-neutral-700">
              Core team (text-first, no headshots at v1). Bios and roster live
              on the People page.
            </p>
            <Link
              href="/people"
              className="mt-6 inline-block text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
            >
              Meet the team
            </Link>
          </div>
        </section>

        <BottomCta />
      </main>
      <SiteFooter />
    </div>
  );
}
