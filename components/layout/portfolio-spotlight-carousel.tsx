"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";
import { useEffect, useState } from "react";

const SLIDES = [
  {
    key: "cubed-biotech",
    title: "Precision psychedelics: natural APIs, novel chemistry, therapeutic access.",
    description: (
      <>
        <span className="underline decoration-neutral-300 decoration-1 underline-offset-2">
          Cubed Biotech
        </span>{" "}
        is a licensed Canadian psychedelic biotech with an ~18,700 sq ft GMP-grade
        facility in Montreal. It manufactures natural entheogen APIs under cGMP (including
        psilocybin, mescaline, and DMT), advances a pipeline of non-hallucinogenic
        hybrid molecules such as lead candidate CB-002 &ldquo;Ocelot,&rdquo; and is
        developing Voyage Therapeutics for medically supervised care in regulated
        environments.
      </>
    ),
    investmentLine:
      "Life sciences: vertically integrated supply chain, R&D, and clinical deployment.",
    imageSrc: "/spotlight-imgs/biotechcubed.png",
    placeholderCaption: "Cubed Biotech",
  },
  {
    key: "afl-ip",
    title: "The Arena Football League revival: one complete 2024 season.",
    description: (
      <>
        The 2024{" "}
        <span className="underline decoration-neutral-300 decoration-1 underline-offset-2">
          Arena Football League
        </span>{" "}
        was a professional indoor league that revived the AFL brand after G6 Sports
        Group acquired the trademarks out of the previous league&apos;s bankruptcy.
        It opened with sixteen teams (including clubs merged in from Champions Indoor
        Football), navigated a midseason leadership change, and finished with
        ArenaBowl XXXIII in East Rutherford, New Jersey, where the Billings
        Outlaws beat the Albany Firebirds 46-41 before franchises reorganized as{" "}
        <span className="underline decoration-neutral-300 decoration-1 underline-offset-2">
          Arena Football One
        </span>
        .
      </>
    ),
    investmentLine:
      "Chris Chetty chaired G6 Sports Group, trademark holder for the AFL relaunch.",
    imageSrc: "/spotlight-imgs/arenafootball.png",
    placeholderCaption: "Arena Football League (2024)",
  },
  {
    key: "crafted",
    title: "Canada's original hot sauce brand: small batch, big flavour.",
    description: (
      <>
        <span className="underline decoration-neutral-300 decoration-1 underline-offset-2">
          Crafted by Chetty&apos;s
        </span>{" "}
        is a small-batch hot sauce company built on a twenty-year Canadian-Caribbean
        recipe legacy and clean, all-natural ingredients. The lineup includes
        signature sauces such as Original, Lime, and Garlic; award wins include
        first place at the 2020 Canadian Hot Sauce Awards (Original) and the 2020
        Royal Ontario Winter Fair (Garlic), with bundles, retail partners, and
        direct-to-consumer shopping online.
      </>
    ),
    investmentLine:
      "Consumer CPG: flagship sauce brand with retail, partners, and e-commerce.",
    imageSrc: "/spotlight-imgs/craftedbychettys.webp",
    placeholderCaption: "Crafted by Chetty's",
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
                    View platform thesis
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="w-full shrink-0 md:w-[min(42%,24rem)] lg:w-[min(40%,26rem)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={slide.key}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.35,
                  ease: "easeOut",
                }}
                className="relative aspect-[4/5] w-full overflow-hidden rounded-none border border-neutral-300/80 bg-neutral-200"
              >
                <Image
                  src={slide.imageSrc}
                  alt={slide.placeholderCaption}
                  fill
                  sizes="(max-width: 768px) 100vw, min(26rem, 42vw)"
                  className="object-cover object-center"
                  priority={slide.key === "cubed-biotech"}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-black/55 via-black/20 to-transparent p-4 pt-12 md:p-5 md:pt-16">
                  <p className="text-xs font-medium uppercase tracking-wide text-white">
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
