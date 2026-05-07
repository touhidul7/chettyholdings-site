import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "People",
  description: "Leadership and core functions — text-first profiles for v1.",
};

const PLACEHOLDER_TEAM: { name: string; title: string; bio: string }[] = [
  {
    name: "Name TBD",
    title: "Founder & CEO",
    bio: "Short bio — replace with approved public copy (no headshots at v1).",
  },
  {
    name: "Name TBD",
    title: "Investor relations",
    bio: "IR coverage for introduction flow and partner conversations.",
  },
];

export default function PeoplePage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          People
        </h1>
        <p className="mt-4 max-w-2xl text-neutral-700">
          Core team aligned with who responds to inbound inquiries. Expand this
          list per counsel and comms approval.
        </p>
        <ul className="mt-12 space-y-10">
          {PLACEHOLDER_TEAM.map((person, index) => (
            <li key={`${person.title}-${index}`}>
              <h2 className="text-lg font-semibold text-neutral-900">
                {person.name}
              </h2>
              <p className="text-sm text-neutral-500">{person.title}</p>
              <p className="mt-2 max-w-2xl text-neutral-700">{person.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
