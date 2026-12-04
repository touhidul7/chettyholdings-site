import brief from "@/lib/content/website.json";

export function InvestmentApproachSection() {
  return (
    <section
      id="investment-approach"
      className="scroll-mt-28 border-b border-neutral-200 bg-white"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
          Investment Approach
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-neutral-700">
          {brief.approach}
        </p>
      </div>
    </section>
  );
}

export function SectorGrid() {
  return (
    <section
      id="sectors"
      className="scroll-mt-28 border-b border-neutral-200 bg-white"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
          Investment sectors
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {brief.sectors.map(({ title, copy }) => (
            <article key={title} className="border-t border-neutral-200 pt-6">
              <h3 className="text-lg font-semibold text-neutral-900">
                {title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-neutral-700">
                {copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
