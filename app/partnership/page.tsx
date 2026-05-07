import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Partnership",
  description:
    "Ideal partner profile and what we offer — selective GP/LP and strategic capital.",
};

export default function PartnershipPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Partnership
        </h1>
        <div className="mt-8 max-w-2xl space-y-6 text-neutral-700">
          <p>
            We seek strategic GP/LP partners who bring network, credibility, and
            operational insight alongside capital — aligned with a multi-year
            platform horizon.
          </p>
          <p>
            Structures are flexible (HoldCo-level and project-level participation
            may be discussed in process). Exact terms and figures are not
            published on this site.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
