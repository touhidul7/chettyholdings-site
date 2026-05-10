"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";
import { useEffect, useState } from "react";

const SLIDES = [
  {
    key: "pharmovate",
    title: "Revolutionizing Oncology.",
    description: (
      <>
        <span className="underline decoration-neutral-300 decoration-1 underline-offset-2">
          PharmoVate
        </span>{" "}
        is developing next-generation targeted therapies to improve patient
        outcomes in rare blood cancers. Their lead compound is currently in
        Phase II clinical trials.
      </>
    ),
    investmentLine: "Chetty Holdings invested at Series A in 2019.",
    placeholderTone: "from-neutral-200 to-neutral-300",
    placeholderCaption: "Placeholder — PharmoVate",
  },
  {
    key: "afl-ip",
    title: "The Future of Arena Sports.",
    description: (
      <>
        Managing the global intellectual property rights for the{" "}
        <span className="underline decoration-neutral-300 decoration-1 underline-offset-2">
          Arena Football League
        </span>
        , we are expanding the league&apos;s reach through digital media
        partnerships and international exhibition tours.
      </>
    ),
    investmentLine: "Chetty Holdings invested at Growth Stage in 2021.",
    placeholderTone: "from-neutral-300 to-neutral-400",
    placeholderCaption: "Placeholder — AFL IP",
  },
  {
    key: "crafted",
    title: "Artisanal Quality, Scaled.",
    description: (
      <>
        <span className="underline decoration-neutral-300 decoration-1 underline-offset-2">
          Crafted By Chetty&apos;s
        </span>{" "}
        is a premium condiment brand focusing on organic, locally sourced
        ingredients. It is currently stocked in over 500 boutique grocers
        nationwide.
      </>
    ),
    investmentLine: "Chetty Holdings invested at Seed in 2022.",
    placeholderTone: "from-neutral-100 to-neutral-200",
    placeholderCaption: "Placeholder — Crafted By Chetty's",
  },
] as const;

export function PortfolioSpotlightCarousel() {
  const [active, setActive] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const slide = SLIDES[active]!;

  return (
    <section
      className="border-b border-neutral-200 bg-white"
      aria-roledescription="carousel"
      aria-label="Featured portfolio companies"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-stretch md:gap-12 lg:gap-16">
          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Portfolio
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.key}
                initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reducedMotion ? 0 : -6 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.35,
                  ease: "easeOut",
                }}
                className="mt-4"
              >
                <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
                  {slide.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-neutral-700 md:text-base">
                  {slide.description}
                </p>
                <p className="mt-4 text-sm font-medium text-neutral-900 md:text-base">
                  {slide.investmentLine}
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <IntroductionRequestLink className="inline-flex rounded-md bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
                    Request an introduction
                  </IntroductionRequestLink>
                  <Link
                    href="/platform"
                    className="text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
                  >
                    View thesis
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="w-full shrink-0 md:w-[min(42%,24rem)] lg:w-[min(40%,26rem)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.key}
                role="img"
                aria-label={slide.placeholderCaption}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.35,
                  ease: "easeOut",
                }}
                className={`relative aspect-[4/5] w-full bg-gradient-to-br ${slide.placeholderTone} rounded-none border border-neutral-300/80`}
              >
                <div className="flex h-full flex-col justify-end p-4 md:p-5">
                  <p className="text-xs font-medium uppercase tracking-wide text-neutral-600">
                    {slide.placeholderCaption}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div
          className="mt-12 flex justify-center gap-2"
          role="tablist"
          aria-label="Slide"
        >
          {SLIDES.map((s, index) => {
            const isActive = index === active;
            return (
              <button
                key={s.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show slide ${index + 1}: ${s.title}`}
                onClick={() => setActive(index)}
                className={`h-2.5 w-2.5 rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 ${
                  isActive
                    ? "bg-neutral-900"
                    : "bg-neutral-300 hover:bg-neutral-400"
                }`}
              />
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Slide {active + 1} of {SLIDES.length}: {slide.title}
        </p>
      </div>
    </section>
  );
}

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const listener = () => setReduced(mq.matches);
    mq.addEventListener("change", listener);
    return () => mq.removeEventListener("change", listener);
  }, []);

  return reduced;
}
