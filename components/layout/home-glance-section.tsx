const metrics = [
  "Investment sectors",
  "Geographic markets",
  "Portfolio companies",
  "Aggregate annual portfolio revenue",
  "Combined leadership experience",
  "Completed acquisitions",
];

export function HomeGlanceSection() {
  return (
    <section
      aria-labelledby="glance-heading"
      className="border-b border-neutral-200 bg-neutral-50"
    >
      <div className="mx-auto max-w-5xl px-4 py-12 md:py-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="glance-heading"
            className="text-xl font-semibold tracking-tight text-neutral-900"
          >
            Chetty Holdings at a Glance
          </h2>
          <p className="text-sm text-neutral-600">
            Figures pending confirmation.
          </p>
        </div>
        <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric}
              className="flex flex-col border-l border-neutral-300 pl-4"
            >
              <dt className="order-2 mt-1 text-sm leading-relaxed text-neutral-700">
                {metric}
              </dt>
              <dd className="order-1 text-2xl font-semibold tracking-tight text-neutral-400">
                <span aria-label="To be confirmed">—</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
