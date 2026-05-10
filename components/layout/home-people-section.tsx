import Image from "next/image";
import Link from "next/link";

export function HomePeopleSection() {
  return (
    <section className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between md:gap-10 lg:gap-14">
          <div className="min-w-0 md:basis-[30%] md:max-w-[22rem] lg:basis-[28%]">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
              People
            </h2>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
              Operators and investors, one bench
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-neutral-600 md:text-lg">
              Our group blends deployment experience with company-building judgment—so
              diligence stays grounded and portfolio support stays practical.
            </p>
            <Link
              href="/people"
              className="mt-8 inline-flex rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-neutral-800"
            >
              Meet the team
            </Link>
          </div>

          <figure className="flex min-w-0 w-full justify-start md:justify-end md:flex-1 md:basis-[70%] lg:basis-[72%]">
            <div className="relative aspect-[18/9] w-[calc(100%*6/7)] max-w-full overflow-hidden rounded-none border border-neutral-300/80 bg-neutral-200">
              <Image
                src="/home-imgs/people.png"
                alt="Chetty Holdings team"
                fill
                sizes="(max-width: 768px) 85vw, (max-width: 1280px) 56vw, 43rem"
                className="object-cover object-left"
              />
            </div>
            <figcaption className="sr-only">
              Photograph of the Chetty Holdings team.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
