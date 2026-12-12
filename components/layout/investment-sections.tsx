import Image from "next/image";
import Link from "next/link";
import brief from "@/lib/content/website.json";

export function InvestmentApproachSection() {
  return (
    <section
      id="investment-approach"
      className="scroll-mt-28 border-b border-neutral-200 bg-white"
    >
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-[min(44%,26rem)_minmax(0,1fr)] md:gap-12 md:py-20 lg:gap-16">
        <div className="relative min-h-56 overflow-hidden bg-neutral-100">
          <Image
            src="/home-imgs/who-partners.webp"
            alt=""
            fill
            sizes="(min-width: 768px) 26rem, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-900">
            Investment Philosophy
          </h2>
          <dl className="mt-8 divide-y divide-neutral-200">
            <div className="pb-5">
              <dt className="font-semibold text-neutral-900">
                Acquire with conviction
              </dt>
              <dd className="mt-2 leading-relaxed text-neutral-700">
                We identify businesses with the potential to grow through
                focused ownership, strong leadership and operational
                improvement.
              </dd>
            </div>
            <div className="py-5">
              <dt className="font-semibold text-neutral-900">
                Allocate capital with discipline
              </dt>
              <dd className="mt-2 leading-relaxed text-neutral-700">
                We assess each opportunity on its merits and direct resources
                toward the initiatives that support sustainable growth.
              </dd>
            </div>
            <div className="pt-5">
              <dt className="font-semibold text-neutral-900">
                Build for long-term value
              </dt>
              <dd className="mt-2 leading-relaxed text-neutral-700">
                Accountable leaders and thoughtful technology integration help
                strengthen businesses and create enduring enterprise value.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

export function SectorGrid({ overview = false }: { overview?: boolean }) {
  return (
    <section
      id="sectors"
      className="scroll-mt-28 border-b border-neutral-200 bg-white"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
          Investment Sectors
        </h2>
        <div className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {brief.sectors.map(
            ({ title, copy, thesis, slug, image, imageAlt }) => (
              <article
                id={slug}
                key={slug}
                className="scroll-mt-28 border-t border-neutral-200 pt-6"
              >
                <div
                  className={`grid items-start gap-4 ${
                    overview
                      ? "grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(6rem,34%)]"
                      : "grid-cols-1"
                  }`}
                >
                  <div className={overview ? "order-2 md:order-1" : "order-2"}>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      {overview ? (
                        <Link
                          className="underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900"
                          href={`/platform#${slug}`}
                        >
                          {title}
                        </Link>
                      ) : (
                        title
                      )}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-neutral-700">
                      {overview ? thesis : copy}
                    </p>
                  </div>
                  <div
                    className={`relative overflow-hidden bg-neutral-100 ${
                      overview
                        ? "order-1 aspect-[16/7] md:order-2 md:aspect-square"
                        : "order-1 aspect-[16/7]"
                    }`}
                  >
                    <Image
                      src={image}
                      alt={imageAlt}
                      fill
                      sizes={
                        overview
                          ? "(min-width: 768px) 10rem, 100vw"
                          : "(min-width: 768px) 24rem, 100vw"
                      }
                      className="object-cover"
                    />
                  </div>
                </div>
              </article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
