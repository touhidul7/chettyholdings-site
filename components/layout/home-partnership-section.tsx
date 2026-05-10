"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { HiCheck } from "react-icons/hi2";

import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";

type ComparisonItem = {
  title: string;
  description: string;
};

const FUNDS_ITEMS: ComparisonItem[] = [
  {
    title: "Pooled portfolio construction",
    description:
      "Capital is deployed across a curated basket of opportunities within each vintage—efficient exposure without assembling positions deal by deal.",
  },
  {
    title: "Breadth across thesis and stage",
    description:
      "Gain diversification across sectors, company maturity, and geography through one disciplined mandate rather than one-off bets.",
  },
  {
    title: "Manager-led deployment rhythm",
    description:
      "Our team sizes commitments over the investment period and holds reserve capacity for follow-ons where conviction and portfolio fit align.",
  },
];

const SYNDICATE_ITEMS: ComparisonItem[] = [
  {
    title: "Invitation-only deal flow",
    description:
      "See opportunities as we evaluate them—pace varies with market cycles, and attractive rounds can fill quickly.",
  },
  {
    title: "Shared diligence workspace",
    description:
      "Access materials, memos, and founder narrative in one place so you can evaluate on your timeline.",
  },
  {
    title: "You choose each ticket",
    description:
      "Participate only when the fit is right; allocate per deal based on liquidity, concentration limits, and conviction.",
  },
];

const STAGGER_S = 0.085;
const DURATION_S = 0.42;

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

function ComparisonColumn({
  heading,
  items,
  iconClassName,
  headingDelay,
  itemBaseDelay,
  active,
  reducedMotion,
}: {
  heading: string;
  items: ComparisonItem[];
  iconClassName: string;
  headingDelay: number;
  itemBaseDelay: number;
  active: boolean;
  reducedMotion: boolean;
}) {
  const hidden = { opacity: 0, y: reducedMotion ? 0 : 14 };
  const shown = { opacity: 1, y: 0 };

  return (
    <div className="flex flex-col">
      <motion.h3
        className="text-center text-lg font-semibold tracking-tight text-neutral-900"
        initial={hidden}
        animate={active ? shown : hidden}
        transition={{
          duration: reducedMotion ? 0 : DURATION_S,
          delay: reducedMotion ? 0 : headingDelay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {heading}
      </motion.h3>
      <ul className="mt-8 flex flex-col gap-9">
        {items.map((item, index) => (
          <motion.li
            key={item.title}
            className="flex gap-4"
            initial={hidden}
            animate={active ? shown : hidden}
            transition={{
              duration: reducedMotion ? 0 : DURATION_S,
              delay: reducedMotion ? 0 : itemBaseDelay + index * STAGGER_S,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span
              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-sm ring-1 ring-black/5 ${iconClassName}`}
              aria-hidden
            >
              <HiCheck className="h-5 w-5" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-neutral-900">{item.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                {item.description}
              </p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export function HomePartnershipSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const active = useInView(sectionRef, { once: true, amount: 0.2 });
  const reducedMotion = usePrefersReducedMotion();

  const hidden = { opacity: 0, y: reducedMotion ? 0 : 14 };
  const shown = { opacity: 1, y: 0 };

  const introH2Delay = 0;
  const introPDelay = STAGGER_S;
  const afterIntro = introPDelay + STAGGER_S * 1.25;
  const fundsHeadingDelay = afterIntro;
  const syndicateHeadingDelay = afterIntro;
  const fundsItemBase = fundsHeadingDelay + STAGGER_S * 1.35;
  const syndicateItemBase = syndicateHeadingDelay + STAGGER_S * 1.35;
  const lastRowIndex = Math.max(FUNDS_ITEMS.length, SYNDICATE_ITEMS.length) - 1;
  const ctaDelay =
    Math.max(
      fundsItemBase + lastRowIndex * STAGGER_S,
      syndicateItemBase + lastRowIndex * STAGGER_S,
    ) + STAGGER_S * 1.2;

  return (
    <section
      ref={sectionRef}
      className="border-t border-neutral-200 bg-neutral-100"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <motion.h2
          className="text-sm font-semibold uppercase tracking-wide text-neutral-500"
          initial={hidden}
          animate={active ? shown : hidden}
          transition={{
            duration: reducedMotion ? 0 : DURATION_S,
            delay: reducedMotion ? 0 : introH2Delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          Partnership
        </motion.h2>
        <motion.p
          className="mt-4 max-w-2xl text-neutral-700"
          initial={hidden}
          animate={active ? shown : hidden}
          transition={{
            duration: reducedMotion ? 0 : DURATION_S,
            delay: reducedMotion ? 0 : introPDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          Two ways to align capital with our mandate—pick the vehicle that matches
          how hands-on you want to be and how you prefer to deploy.
        </motion.p>

        <div className="mt-12 flex flex-col gap-14 md:flex-row md:gap-12 lg:gap-20">
          <div className="flex-1">
            <ComparisonColumn
              heading="Our funds"
              items={FUNDS_ITEMS}
              iconClassName="bg-gradient-to-br from-[#B5EDF6] from-[5%] via-brand-blue via-[48%] to-[#0090aa] shadow-[inset_2px_2px_4px_rgba(255,255,255,0.45)]"
              headingDelay={fundsHeadingDelay}
              itemBaseDelay={fundsItemBase}
              active={active}
              reducedMotion={reducedMotion}
            />
          </div>
          <div className="hidden shrink-0 md:block md:w-px md:self-stretch md:bg-neutral-200/90" />
          <div className="flex-1">
            <ComparisonColumn
              heading="Our syndicate"
              items={SYNDICATE_ITEMS}
              iconClassName="bg-gradient-to-tl from-[#9AE6F3] from-[8%] via-brand-blue via-[52%] to-[#008fa9] shadow-[inset_-2px_2px_5px_rgba(255,255,255,0.4)]"
              headingDelay={syndicateHeadingDelay}
              itemBaseDelay={syndicateItemBase}
              active={active}
              reducedMotion={reducedMotion}
            />
          </div>
        </div>

        <motion.div
          className="mt-14 flex justify-start border-t border-neutral-200/80 pt-12"
          initial={hidden}
          animate={active ? shown : hidden}
          transition={{
            duration: reducedMotion ? 0 : DURATION_S,
            delay: reducedMotion ? 0 : ctaDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <IntroductionRequestLink className="rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
            Request an introduction
          </IntroductionRequestLink>
        </motion.div>
      </div>
    </section>
  );
}
