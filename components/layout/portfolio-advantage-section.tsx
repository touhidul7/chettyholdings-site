import {
  FiClock,
  FiCpu,
  FiGitMerge,
  FiLayers,
  FiSliders,
  FiUsers,
} from "react-icons/fi";
import type { IconType } from "react-icons";

const advantages: {
  title: string;
  description: string;
  Icon: IconType;
}[] = [
  {
    title: "Centralized Capital Allocation",
    description:
      "Disciplined allocation of capital across the portfolio based on opportunity, risk and long-term value creation.",
    Icon: FiSliders,
  },
  {
    title: "Decentralized Leadership",
    description:
      "Dedicated management teams responsible for the performance and growth of their respective businesses.",
    Icon: FiUsers,
  },
  {
    title: "Shared Operating Resources",
    description:
      "Access to centralized financial, technology, marketing and acquisition capabilities.",
    Icon: FiLayers,
  },
  {
    title: "Technology Integration",
    description:
      "Artificial intelligence and automation to improve productivity, efficiency and profitability across industries.",
    Icon: FiCpu,
  },
  {
    title: "Strategic Acquisitions",
    description:
      "Complementary acquisitions that expand capabilities, distribution and market share.",
    Icon: FiGitMerge,
  },
  {
    title: "Long-Term Ownership",
    description:
      "Investment decisions guided by the enduring potential of each business.",
    Icon: FiClock,
  },
];

export function PortfolioAdvantageSection() {
  return (
    <section
      id="chetty-advantage"
      aria-labelledby="advantage-heading"
      className="border-t border-neutral-200 bg-neutral-50"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <h2
          id="advantage-heading"
          className="text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl"
        >
          The Chetty Holdings Advantage
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="border border-neutral-200 bg-white p-5"
            >
              <Icon
                aria-hidden="true"
                focusable="false"
                className="h-5 w-5 text-neutral-600"
              />
              <h3 className="mt-4 font-semibold text-neutral-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
