import { IntroductionRequestLink } from "@/components/layout/introduction-request-link";

export function BottomCta() {
  return (
    <section className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto flex max-w-5xl flex-col items-start gap-3 px-4 py-12 md:flex-row md:items-center md:justify-between">
        <p className="text-sm font-medium text-neutral-900">
          Explore a strategic partnership with Chetty Holdings.
        </p>
        <IntroductionRequestLink className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800">
          Request an introduction
        </IntroductionRequestLink>
      </div>
    </section>
  );
}
