import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";
import { ECOSYSTEM_TILES } from "@/lib/taxonomy/ecosystem";

export const metadata: Metadata = {
  title: "Ecosystem",
  description:
    "Operating categories across the Chetty Holdings platform (category-level public copy).",
};

export default function EcosystemPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Ecosystem
        </h1>
        <p className="mt-4 max-w-2xl text-neutral-700">
          Five tiles map to the same taxonomy as the introduction form (the form
          also includes an &quot;Other&quot; option). Headings may be more
          descriptive than form labels; IDs stay stable for IR triage.
        </p>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {ECOSYSTEM_TILES.map((tile) => (
            <li
              key={tile.id}
              className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-neutral-900">
                {tile.title}
              </h2>
              <p className="mt-2 text-sm text-neutral-600">{tile.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </PageShell>
  );
}
