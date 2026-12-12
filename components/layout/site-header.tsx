"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useState } from "react";

import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";

/** Native dimensions of wordmark assets under `public/logos/`. */
const LOGO_WORDMARK = { width: 1163, height: 358 } as const;

/** Matches fixed header height + safe offset for main content (see `py-4` in header). */
export const SITE_HEADER_TOP_OFFSET_CLASS = "pt-20 md:pt-24";

/**
 * Home hero only: clears the fixed nav plus extra vertical offset for the headline.
 * Keep `min-h` on `#home-hero` bumped by the same `theme(spacing.*)` at each breakpoint
 * so padding does not shrink the hero (border-box `min-height`).
 */
export const SITE_HEADER_HERO_TOP_CLASS = "pt-32 md:pt-36";

const nav = [
  { href: "/platform", label: "Investment Philosophy" },
  { href: "/#sectors", label: "Sectors" },
  { href: "/people", label: "Leadership" },
  { href: "/#capital-partnerships", label: "Capital Partnerships" },
] as const;

const HOME_HERO_ID = "home-hero";

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolledBeyondHero, setScrolledBeyondHero] = useState(
    () => pathname !== "/",
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useLayoutEffect(() => {
    if (!isHome) {
      setScrolledBeyondHero(true);
      return;
    }

    const hero = document.getElementById(HOME_HERO_ID);
    if (!hero) {
      setScrolledBeyondHero(false);
      return;
    }

    const sync = () => {
      const rect = hero.getBoundingClientRect();
      setScrolledBeyondHero(rect.bottom <= 0);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [isHome]);

  const overlayOnHero = isHome && !scrolledBeyondHero;
  /** Smooth crossfade only when theme may change via scroll on home—not on route changes elsewhere. */
  const homeHeroTransition =
    isHome &&
    "transition-[background-color,border-color,color,box-shadow] duration-300 ease-out";

  const headerSurface = overlayOnHero
    ? `border-b border-neutral-800/70 bg-neutral-950/72 text-neutral-50 shadow-[0_8px_32px_-12px_rgb(0_0_0/0.45)] backdrop-blur-md${homeHeroTransition ? ` ${homeHeroTransition}` : ""}`
    : `border-b border-neutral-200 bg-white/80 text-neutral-900 shadow-none backdrop-blur${homeHeroTransition ? ` ${homeHeroTransition}` : ""}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-50 ${headerSurface}`}>
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link
          href="/"
          className={
            overlayOnHero
              ? "flex shrink-0 items-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              : "flex shrink-0 items-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
          }
          aria-label="Chetty Holdings home"
        >
          <Image
            src={
              overlayOnHero
                ? "/logos/chetty-holdings-dark.png"
                : "/logos/chetty-holdings-light.png"
            }
            alt="Chetty Holdings"
            width={LOGO_WORDMARK.width}
            height={LOGO_WORDMARK.height}
            className="h-11 w-auto md:h-14"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-4 lg:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                overlayOnHero
                  ? "text-sm text-neutral-300 hover:text-white"
                  : "text-sm text-neutral-700 hover:text-neutral-900"
              }
            >
              {item.label}
            </Link>
          ))}
          <IntroductionRequestLink
            className={
              overlayOnHero
                ? "rounded-md bg-white px-3 py-2 text-sm font-medium text-neutral-900 hover:bg-neutral-100"
                : "rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"
            }
          >
            Request a Private Briefing
          </IntroductionRequestLink>
        </nav>
        <details
          className="relative lg:hidden"
          onToggle={(event) => setMobileMenuOpen(event.currentTarget.open)}
        >
          <summary
            className={
              overlayOnHero
                ? "flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md border border-neutral-600 text-neutral-100 hover:bg-neutral-900/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                : "flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md border border-neutral-200 text-neutral-800 hover:bg-neutral-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
            }
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </summary>
          <div
            onClick={(event) => {
              if (
                event.target instanceof Element &&
                event.target.closest("a")
              ) {
                event.currentTarget.closest("details")?.removeAttribute("open");
              }
            }}
            className={
              overlayOnHero
                ? "absolute right-0 z-10 mt-2 w-56 rounded-md border border-neutral-700 bg-neutral-950 p-3 shadow-lg"
                : "absolute right-0 z-10 mt-2 w-56 rounded-md border border-neutral-200 bg-white p-3 shadow-lg"
            }
          >
            <ul className="flex flex-col gap-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={
                      overlayOnHero
                        ? "block rounded px-2 py-1 text-sm text-neutral-200 hover:bg-neutral-900"
                        : "block rounded px-2 py-1 text-sm text-neutral-700 hover:bg-neutral-50"
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <IntroductionRequestLink
              className={
                overlayOnHero
                  ? "mt-3 block rounded-md bg-white px-3 py-2 text-center text-sm font-medium text-neutral-900"
                  : "mt-3 block rounded-md bg-neutral-900 px-3 py-2 text-center text-sm font-medium text-white"
              }
            >
              Request a Private Briefing
            </IntroductionRequestLink>
          </div>
        </details>
      </div>
    </header>
  );
}
