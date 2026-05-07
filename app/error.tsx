"use client";

import Link from "next/link";
import { useEffect } from "react";

import { PageShell } from "@/components/layout/page-shell";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Minimal logging hook — production should log digest only per spec.
    console.error(error);
  }, [error]);

  return (
    <PageShell showBottomCta={false}>
      <div className="mx-auto max-w-2xl px-4 py-24">
        <h1 className="text-2xl font-semibold text-neutral-900">
          Something went wrong
        </h1>
        <p className="mt-4 text-neutral-600">
          Please try again or email{" "}
          <a
            href="mailto:info@chettygroup.com"
            className="font-medium text-neutral-900 underline"
          >
            info@chettygroup.com
          </a>
          .
        </p>
        <div className="mt-8 flex gap-4">
          <button
            type="button"
            onClick={() => reset()}
            className="rounded-md border border-neutral-300 px-3 py-2 text-sm font-medium"
          >
            Retry
          </button>
          <Link
            href="/"
            className="rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white"
          >
            Home
          </Link>
        </div>
      </div>
    </PageShell>
  );
}
