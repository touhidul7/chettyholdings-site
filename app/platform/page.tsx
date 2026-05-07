import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "Platform thesis — owned IP, owned rails, cross-silo leverage (qualitative public copy).",
};

export default function PlatformPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Platform
        </h1>
        <div className="mt-8 max-w-2xl space-y-6 text-neutral-700">
          <p>
            {/* Inline TSX copy — replace with final narrative after design guidelines. */}
            Chetty Holdings is architected as a multi-silo platform: proprietary
            assets, owned distribution and manufacturing where possible, and
            operating companies that reinforce one another through shared
            audiences and execution layers.
          </p>
          <p>
            Public pages stay qualitative — no dollar amounts, percentages, or
            forward-looking issuer-style claims. Diligence materials are shared
            in process with aligned partners.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
