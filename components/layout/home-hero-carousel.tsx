"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { HiArrowRight } from "react-icons/hi2";

const ROTATE_MS = 6_000;

const SLIDES = [
  {
    key: "who-we-are",
    title: "Who we are",
    description:
      "Selective LP/GP platform: disciplined allocation across owned IP, rails, and silos that reinforce one another.",
    placeholderTone: "from-neutral-200 to-neutral-300",
    placeholderCaption: "Placeholder — platform",
  },
  {
    key: "who-partners",
    title: "Who partners with us",
    description:
      "Strategic GPs and LPs with networks and operating insight — not passive capital. Details stay in process.",
    placeholderTone: "from-neutral-300 to-neutral-400",
    placeholderCaption: "Placeholder — partnership",
  },
  {
    key: "why-chetty",
    title: "Why choose Chetty Holdings",
    description:
      "Cross-silo leverage and long-horizon outcomes — introductions when mandate and thesis align.",
    placeholderTone: "from-neutral-100 to-neutral-200",
    placeholderCaption: "Placeholder — outcomes",
  },
] as const;

export function HomeHeroCarousel() {
  const [active, setActive] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % SLIDES.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  return (
    <section
      className="border-b border-neutral-200 bg-white"
      aria-roledescription="carousel"
      aria-label="Overview of Chetty Holdings"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-[min(44%,26rem)_minmax(0,1fr)] md:items-stretch md:gap-12 lg:gap-16">
          <div className="relative min-h-[14rem] w-full overflow-hidden md:h-full md:min-h-0">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={SLIDES[active].key}
                role="img"
                aria-label={SLIDES[active].placeholderCaption}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.45,
                  ease: "easeInOut",
                }}
                className={`absolute inset-0 h-full min-h-full bg-gradient-to-br ${SLIDES[active].placeholderTone}`}
              >
                <div className="flex h-full flex-col justify-end border border-neutral-300/80 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-neutral-600">
                    {SLIDES[active].placeholderCaption}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="min-w-0 space-y-10">
            {SLIDES.map((slide, index) => {
              const isActive = index === active;
              return (
                <button
                  key={slide.key}
                  type="button"
                  onClick={() => setActive(index)}
                  className="group block w-full text-left transition-colors"
                >
                  <div className="flex gap-3 md:gap-4">
                    <span
                      className="inline-flex w-6 shrink-0 justify-center pt-0.5 md:pt-1"
                      aria-hidden
                    >
                      <HiArrowRight
                        className={`h-5 w-5 shrink-0 transition-opacity duration-300 ${
                          isActive
                            ? "text-neutral-900 opacity-100"
                            : "opacity-0"
                        }`}
                      />
                    </span>
                    <div className="min-w-0">
                      <h2
                        className={`text-lg font-semibold tracking-tight transition-colors md:text-xl ${
                          isActive
                            ? "text-neutral-900"
                            : "text-neutral-500 group-hover:text-neutral-700"
                        }`}
                      >
                        {slide.title}
                      </h2>
                      <p
                        className={`mt-2 text-sm leading-relaxed transition-colors md:text-base ${
                          isActive
                            ? "text-neutral-700"
                            : "text-neutral-500 group-hover:text-neutral-600"
                        }`}
                      >
                        {slide.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Slide {active + 1} of {SLIDES.length}: {SLIDES[active].title}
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
