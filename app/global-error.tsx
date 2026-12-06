"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-50 px-4 py-24 font-sans text-neutral-900">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>
        <p className="mt-4 text-neutral-700">
          Please email{" "}
          <a href="mailto:info@chettygroup.com" className="underline">
            info@chettygroup.com
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="mt-8 rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm"
        >
          Retry
        </button>
      </body>
    </html>
  );
}
