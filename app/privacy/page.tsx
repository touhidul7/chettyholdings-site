import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy policy — Chetty Holdings (draft placeholder).",
};

export default function PrivacyPage() {
  return (
    <PageShell showBottomCta={false}>
      <div className="mx-auto max-w-3xl px-4 py-16 md:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Privacy
        </h1>
        <div className="mt-8 max-w-none space-y-4 text-sm leading-relaxed text-neutral-700">
          <p>
            <strong>Placeholder.</strong> Replace with counsel-approved policy.
            Describe what the introduction form collects, purpose, retention,
            contact for privacy requests, and subprocessors when CRM is added.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
