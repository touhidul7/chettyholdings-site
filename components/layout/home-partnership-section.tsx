import Image from "next/image";
import brief from "@/lib/content/website.json";
import { IntroductionRequestLink } from "./introduction-request-link";

export function HomePartnershipSection() {
  return (
    <section
      id="capital-partnerships"
      className="scroll-mt-28 border-t border-neutral-200 bg-neutral-50"
    >
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:gap-16 md:py-20">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
            Capital Partnerships
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-neutral-700">
            {brief.partnerships}
          </p>
          <IntroductionRequestLink className="mt-10 inline-flex rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800">
            Request a Private Briefing
          </IntroductionRequestLink>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
          <Image
            src="/home-imgs/why-choose.png"
            alt=""
            fill
            sizes="(min-width: 768px) 30rem, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
