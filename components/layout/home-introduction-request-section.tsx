import Link from "next/link";

import { RequestForm } from "@/app/request/request-form";
import { INTRODUCTION_REQUEST_SECTION_ID } from "@/lib/navigation/introduction-request";

type HomeIntroductionRequestSectionProps = {
  success: boolean;
  turnstileSiteKey?: string;
};

export function HomeIntroductionRequestSection({
  success,
  turnstileSiteKey,
}: HomeIntroductionRequestSectionProps) {
  return (
    <section
      id={INTRODUCTION_REQUEST_SECTION_ID}
      className="scroll-mt-24 border-t border-neutral-200 bg-white"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <h2 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Request an introduction
        </h2>
        <p className="mt-4 text-sm text-neutral-600">
          We use what you submit to respond to your introduction request and as
          described in our{" "}
          <Link href="/privacy" className="underline underline-offset-2">
            Privacy
          </Link>{" "}
          notice.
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
          </div>
        ) : (
          <RequestForm turnstileSiteKey={turnstileSiteKey} />
        )}
      </div>
    </section>
  );
}
