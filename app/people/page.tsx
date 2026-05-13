import type { Metadata } from "next";
import { HiUser } from "react-icons/hi2";

import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";
import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "People",
  description: "Leadership and core functions — text-first profiles for v1.",
};

type TeamMember = {
  name: string;
  title: string;
  description: string;
};

const TEAM: ReadonlyArray<TeamMember> = [
  {
    name: "Chris Chetty",
    title: "Founder & CEO",
    description:
      "20+ years across CPG, sports IP, and venture architecture; career began at the Toronto Blue Jays.",
  },
  {
    name: "Skip Prince",
    title: "Strategic Partner",
    description:
      "Professional football league structuring and governance leadership.",
  },
  {
    name: "Dave Thomson",
    title: "Strategic Partner",
    description:
      "Media relationships, institutional credibility, and sports enterprise operating experience.",
  },
  {
    name: "Robin Kanhai",
    title: "Strategic Partner",
    description:
      "Football operations strategy and enterprise coordination.",
  },
  {
    name: "Perry Dellelce",
    title: "Strategic Legal Counsel",
    description:
      "Capital markets positioning and complex legal structuring.",
  },
  {
    name: "Ashish Manchanda",
    title: "Strategic Partner",
    description:
      "Broadcast systems architecture; leads SportsVerse infrastructure build.",
  },
  {
    name: "Arman Hosseiny",
    title: "Strategic Partner",
    description:
      "AI operating systems architecture, enterprise automation, and brand marketing.",
  },
  {
    name: "Amol Gill",
    title: "Investor Relations",
    description:
      "Investor communications, capital markets outreach, and LP relationship management.",
  },
];

export default function PeoplePage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-4 pb-16 pt-36 md:pb-20 md:pt-44">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          People
        </h1>
        <p className="mt-4 max-w-2xl text-neutral-700">
          The operating bench behind Chetty Holdings — leadership, advisors, and
          functional owners aligned with how partners engage the platform.
        </p>

        {/*
        <ul
          className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Team"
        >
          {TEAM.map((person) => (
            <li key={person.name}>
              <article className="flex h-full flex-col overflow-hidden border border-neutral-200 bg-white">
                <div className="relative aspect-square w-full overflow-hidden">
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-b from-neutral-100 to-neutral-200"
                  />
                  <div className="relative flex h-full w-full items-center justify-center">
                    <HiUser
                      aria-hidden
                      className="h-20 w-20 text-neutral-400 md:h-24 md:w-24"
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-5 py-5">
                  <h2 className="text-lg font-semibold text-neutral-900">
                    {person.name}
                  </h2>
                  <p className="mt-0.5 text-sm font-medium text-neutral-500">
                    {person.title}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                    {person.description}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        */}

        <div className="mt-12 max-w-3xl space-y-6 text-base leading-relaxed text-neutral-700">
          <p>
            The partners at Chetty Holdings bring a deliberate convergence of
            capabilities across <strong>sports enterprise development</strong>,{" "}
            <strong>capital markets structuring</strong>, and{" "}
            <strong>institutional media and technology infrastructure</strong>.
            Collectively, the bench spans professional league governance,
            complex legal and regulatory positioning, broadcast systems
            architecture, and enterprise-grade AI and automation — disciplines
            that, in isolation, address single vectors of value creation, but
            at Chetty Holdings are coordinated as an integrated operating
            thesis. This breadth enables the firm to engage mandates at
            every layer of the capital and operating stack, from early-stage
            IP formation through to scaled enterprise deployment.
          </p>
          <p>
            Underpinning each partnership is a shared orientation toward{" "}
            <strong>long-duration, high-conviction platform building</strong>{" "}
            — not transactional deal flow. The team&apos;s collective
            experience across CPG, sports IP, investor relations, and
            next-generation broadcast and AI infrastructure reflects a firm
            that is structured to{" "}
            <strong>
              own categories rather than participate in them
            </strong>
            . Relationships with institutional capital, media counterparties,
            and enterprise operators are treated as strategic assets, managed
            with the same rigor applied to the firm&apos;s portfolio
            positions.
          </p>
        </div>
      </div>

      <section
        className="border-t border-neutral-200 bg-white"
        aria-labelledby="people-cta-heading"
      >
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              Introductions
            </p>
            <h2
              id="people-cta-heading"
              className="mt-5 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl"
            >
              Connect with the right person on the team
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600 md:text-lg">
              Tell us about your mandate and timing. We&apos;ll route your note
              to whichever member of the team is the closest fit.
            </p>
            <IntroductionRequestLink className="mt-10 inline-flex rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
              Request an introduction
            </IntroductionRequestLink>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
