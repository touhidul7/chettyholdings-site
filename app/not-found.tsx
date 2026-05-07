import Link from "next/link";

import { PageShell } from "@/components/layout/page-shell";

export default function NotFound() {
  return (
    <PageShell showBottomCta={false}>
      <div className="mx-auto max-w-2xl px-4 py-24">
        <h1 className="text-2xl font-semibold text-neutral-900">Page not found</h1>
        <p className="mt-4 text-neutral-600">
          The page you requested does not exist.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block text-sm font-medium text-neutral-900 underline"
        >
          Back to home
        </Link>
      </div>
    </PageShell>
  );
}
