import brief from "@/lib/content/website.json";

export function HomePartnershipSection() {
  const structures = [
    {
      title: "Holding Company Investments",
      description:
        "Participation across a diversified portfolio of businesses.",
    },
    {
      title: "Direct Investments",
      description: "Investment in selected operating companies.",
    },
    {
      title: "Co-Investments",
      description:
        "Participation alongside Chetty Holdings in specific acquisitions.",
    },
    {
      title: "Strategic Joint Ventures",
      description:
        "Partnerships combining capital, expertise and operating capabilities.",
    },
    {
      title: "Private Credit",
      description: "Select structured financing opportunities.",
    },
  ];

  return (
    <section
      id="capital-partnerships"
      className="scroll-mt-28 border-t border-neutral-200 bg-neutral-50"
    >
      <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
        <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 md:text-3xl">
          Capital Partnerships
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-neutral-700">
          {brief.partnerships}
        </p>
        <h3 className="mt-10 text-lg font-semibold text-neutral-900">
          Flexible Partnership Structures
        </h3>
        <dl className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {structures.map(({ title, description }) => (
            <div key={title} className="border-t border-neutral-300 pt-4">
              <dt className="font-medium text-neutral-900">{title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-neutral-700">
                {description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
