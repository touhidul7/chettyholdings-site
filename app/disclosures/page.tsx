import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Disclosures",
  description:
    "Legal disclosures — not an offer; forward-looking statements (placeholder).",
};

export default function DisclosuresPage() {
  return (
    <PageShell showBottomCta={false}>
      <div className="mx-auto max-w-3xl px-4 py-16 md:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Disclosures
        </h1>
        <div className="mt-8 max-w-none space-y-4 text-sm leading-relaxed text-neutral-700">
          <p>
            <strong>Placeholder.</strong> Not an offer or solicitation of
            securities. Forward-looking statements subject to risks.
            Jurisdictional / regulatory language TBD with counsel. Legal entity
            name for filings TBD.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
