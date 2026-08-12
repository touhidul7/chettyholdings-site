"use client";

import Image from "next/image";
import { useState } from "react";

type Silo = {
  number: string;
  name: string;
  category: string;
  description: string;
  /** Tailwind gradient classes used as a fallback when no image is supplied. */
  placeholderGradient: string;
  /** Public path to the silo image; when absent the gradient is shown instead. */
  imageSrc?: string;
};

const SILOS: ReadonlyArray<Silo> = [
  {
    number: "01",
    name: "Cubed Biotech",
    category: "Biotech · Strategic Exposure",
    description:
      "Strategic equity position with NASDAQ IPO anticipated in 2026. Neurological research and alternative therapeutic development for long-term wellness innovation exposure.",
    placeholderGradient: "from-violet-700 via-purple-800 to-fuchsia-900",
    imageSrc: "/platform-imgs/cubedbiotech.jpg",
  },
  {
    number: "02",
    name: "Arena Football League",
    category: "Sports IP · Entertainment",
    description:
      "Professional indoor football relaunch under single-entity ownership. Six founding East Coast markets, a Year 1 operating framework, and a five-year development roadmap with SportsVerse fully integrated.",
    placeholderGradient: "from-neutral-800 via-neutral-700 to-neutral-950",
    imageSrc: "/platform-imgs/afl.png",
  },
  {
    number: "03",
    name: "Crafted by Chetty's",
    category: "CPG · Consumer Brands",
    description:
      "Twenty-year recipe legacy across hot sauces, Himalayan salt, sea moss, coconut sugar, olive oil, and spice blends. Bahamas SKU launch April 18, 2026. Canadian grocery, US specialty retail, and direct-to-consumer scaling.",
    placeholderGradient: "from-amber-700 via-red-700 to-amber-900",
    imageSrc: "/platform-imgs/craftedbychettys.png",
  },
  {
    number: "04",
    name: "Bahamian Heat",
    category: "Manufacturing · Caribbean",
    description:
      "Government-aligned Caribbean manufacturing hub. BAIC partnership with Andros Island farmers. Initial capacity of 1,000–1,500 bottles per month, scaling toward a long-term Caribbean export hub serving North America.",
    placeholderGradient: "from-emerald-700 via-teal-700 to-cyan-800",
    imageSrc: "/platform-imgs/bahamianheat.png",
  },
  {
    number: "05",
    name: "Archos Suite",
    category: "Advisory · Agency",
    description:
      "AI-enabled boutique consulting studio. Internal execution engine for every Chetty Group silo and an external revenue-generating advisory service for founders and scaling companies.",
    placeholderGradient: "from-stone-700 via-stone-800 to-stone-950",
    imageSrc: "/platform-imgs/archos.png",
  },
  {
    number: "06",
    name: "Real Estate Arm",
    category: "Hard Assets · HoldCo Anchor",
    description:
      "Canadian and US hard asset acquisition. Opportunistic entry in the current economic climate, anchoring balance-sheet exposure across the broader platform.",
    placeholderGradient: "from-zinc-700 via-zinc-800 to-zinc-950",
    imageSrc: "/platform-imgs/realestate.jpg",
  },
  {
    number: "07",
    name: "The Native AI Group",
    category: "AI-Native Holding · Service Platforms",
    description:
      "AI-native holding company that acquires and builds specialized service businesses, then scales them with shared AI, automation, and operating capabilities. Permanent ownership, exceptional operators, and compounding intelligence across the portfolio.",
    placeholderGradient: "from-slate-700 via-slate-800 to-neutral-950",
    imageSrc: "/platform-imgs/tnag.jpg",
  },
  {
    number: "08",
    name: "FeralX",
    category: "Defence · Autonomy & ISR",
    description:
      "Canadian defence manufacturer connecting operators, sensors, and precision effects into one mission ecosystem. Proven weapons production today, expanding into uncrewed ground systems, airborne ISR, and autonomous platforms built in Ontario.",
    placeholderGradient: "from-sky-950 via-slate-800 to-neutral-950",
    imageSrc: "/platform-imgs/feralx.jpg",
  },
];

export function PlatformSiloAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full">
      {/* Desktop / tablet: horizontal accordion. Closed slides show only a slim
          strip of the placeholder image; the open slide reveals the large image
          and the descriptive copy beneath it. */}
      <div
        className="hidden h-[34rem] w-full gap-1 lg:h-[36rem] md:flex"
        role="tablist"
        aria-label="Operating silos"
      >
        {SILOS.map((silo, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={silo.number}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-expanded={isActive}
              aria-controls={`silo-panel-${silo.number}`}
              onClick={() => setActiveIndex(idx)}
              className={`group relative flex min-w-0 flex-col overflow-hidden border border-neutral-200 bg-neutral-100 text-left transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 ${
                isActive ? "flex-[6]" : "flex-[1] hover:brightness-110"
              }`}
            >
              <div
                id={`silo-panel-${silo.number}`}
                className="relative min-h-0 flex-1 overflow-hidden"
              >
                {silo.imageSrc ? (
                  <Image
                    src={silo.imageSrc}
                    alt={silo.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 70vw"
                    className="object-cover object-center"
                    priority={idx === 0}
                  />
                ) : (
                  <>
                    <div
                      aria-hidden
                      className={`absolute inset-0 bg-gradient-to-br ${silo.placeholderGradient}`}
                    />
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.18),transparent_60%)]"
                    />
                  </>
                )}
                <div
                  aria-hidden
                  className={`absolute inset-0 bg-black/0 transition-colors duration-500 ${
                    isActive ? "" : "bg-black/30 group-hover:bg-black/15"
                  }`}
                />

                <p className="absolute left-3 top-3 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white/80">
                  {silo.number}
                </p>

                <p
                  className={`pointer-events-none absolute bottom-4 left-1/2 max-h-[80%] -translate-x-1/2 rotate-180 whitespace-nowrap text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-white [writing-mode:vertical-rl] transition-opacity duration-300 ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {silo.name}
                </p>
              </div>

              <div
                className={`overflow-hidden bg-white transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-5 py-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    {silo.number} · {silo.category}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-neutral-900 md:text-lg">
                    {silo.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                    {silo.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Mobile: stack as a vertical accordion since horizontal panels would be
          too narrow to read on small screens. */}
      <ul className="space-y-1 md:hidden">
        {SILOS.map((silo, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li key={silo.number}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-expanded={isActive}
                className="block w-full overflow-hidden border border-neutral-200 bg-neutral-100 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
              >
                <div className="relative h-28 w-full overflow-hidden">
                  {silo.imageSrc ? (
                    <Image
                      src={silo.imageSrc}
                      alt={silo.name}
                      fill
                      sizes="100vw"
                      className="object-cover object-center"
                    />
                  ) : (
                    <>
                      <div
                        aria-hidden
                        className={`absolute inset-0 bg-gradient-to-br ${silo.placeholderGradient}`}
                      />
                      <div
                        aria-hidden
                        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.2),transparent_60%)]"
                      />
                    </>
                  )}
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-black/30"
                  />
                  <div className="absolute inset-0 flex items-center justify-between px-4">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white/80">
                      {silo.number}
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {silo.name}
                    </p>
                  </div>
                </div>
                <div
                  className={`overflow-hidden bg-white transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-4 py-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                      {silo.category}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                      {silo.description}
                    </p>
                  </div>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
