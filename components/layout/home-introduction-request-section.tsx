import Link from "next/link";
import { RequestForm } from "@/app/request/request-form";
export function HomeIntroductionRequestSection({
  success,
  reference,
  turnstileSiteKey,
}: {
  success: boolean;
  reference?: string;
  turnstileSiteKey?: string;
}) {
  const validReference = reference && /^[0-9a-f-]{36}$/i.test(reference);
  return (
    <>
      <span id="introduction-request" />
      <section
        id="private-briefing"
        className="scroll-mt-24 border-t border-neutral-200 bg-white"
      >
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-900">
            Request a Private Briefing
          </h2>
          <p className="mt-4 text-sm text-neutral-700">
            We use what you submit to respond to your private briefing request
            and as described in our{" "}
            <Link href="/privacy" className="underline underline-offset-2">
              Privacy
            </Link>{" "}
            notice.
          </p>
          {success && validReference ? (
            <div
              className="mt-10 rounded-lg border border-neutral-200 bg-neutral-50 p-6"
              role="status"
            >
              <p className="font-medium text-neutral-900">
                Thank you for your request.
              </p>
              <p className="mt-2 text-sm text-neutral-700">
                Your private briefing request has been submitted to Chetty
                Holdings.
              </p>
              <p className="mt-2 text-sm text-neutral-700">
                Reference: {reference}
              </p>
              <Link
                href="/#private-briefing"
                className="mt-4 inline-block underline"
              >
                Submit another request
              </Link>
            </div>
          ) : (
            <RequestForm turnstileSiteKey={turnstileSiteKey} />
          )}
        </div>
      </section>
    </>
  );
}
