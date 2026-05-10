import Link from "next/link";

export function HomePeopleSection() {
  return (
    <section className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:gap-12 lg:gap-16">
          <div className="min-w-0 flex-1 md:basis-[58%]">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              People
            </h2>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
              Operators and investors, one bench
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">
              Our group blends deployment experience with company-building judgment—so
              diligence stays grounded and portfolio support stays practical when
              companies hit inflection points.
            </p>
            <Link
              href="/people"
              className="mt-8 inline-flex rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
            >
              Meet the team
            </Link>
          </div>

          <figure className="md:flex-1 md:min-w-0">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-none border border-neutral-300/80 bg-gradient-to-br from-neutral-200 to-neutral-300">
              <span
                className="absolute inset-0 flex items-center justify-center px-4 text-center text-xs font-medium text-neutral-500"
                aria-hidden
              >
                Placeholder — team photo
              </span>
            </div>
            <figcaption className="sr-only">Placeholder for a team photograph.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
