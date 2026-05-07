import type { Metadata } from "next";
import Link from "next/link";

import { PageShell } from "@/components/layout/page-shell";
import { RequestForm } from "@/app/request/request-form";

export const metadata: Metadata = {
  title: "Request an introduction",
  robots: { index: false },
  description:
    "Introduction request — selective GP/LP and strategic partner inquiries.",
};

export default async function RequestPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const { sent } = await searchParams;
  const success = sent === "1";

  return (
    <PageShell showBottomCta={false}>
      <div className="mx-auto max-w-2xl px-4 py-16 md:py-20">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Request an introduction
        </h1>
        <p className="mt-4 text-sm text-neutral-600">
          One line on privacy / data use + implicit consent by submitting (final
          copy TBD). Link:{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            Privacy
          </Link>
          .
        </p>

        {success ? (
          <div className="mt-10 rounded-lg border border-neutral-200 bg-neutral-50 p-6">
            <p className="font-medium text-neutral-900">
              We received your inquiry…
            </p>
            <p className="mt-2 text-sm text-neutral-600">
              Placeholder — final wording after brand pass. You can also reach
              us at{" "}
              <a
                href="mailto:info@chettygroup.com"
                className="font-medium text-neutral-900 underline"
              >
                info@chettygroup.com
              </a>
              .
            </p>
            <Link
              href="/"
              className="mt-6 inline-block text-sm font-medium text-neutral-900 underline"
            >
              Back to home
            </Link>
          </div>
        ) : (
          <RequestForm turnstileSiteKey={process.env.TURNSTILE_SITE_KEY} />
        )}
      </div>
    </PageShell>
  );
}
