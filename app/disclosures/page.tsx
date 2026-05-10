import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Disclosures",
  description:
    "Legal and informational disclosures for Chetty Holdings and this website.",
};

export default function DisclosuresPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-36 md:pb-20 md:pt-44">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Disclosures
        </h1>
        <p className="mt-3 text-sm text-neutral-600">
          Last updated: May 10, 2026
        </p>
        <div className="mt-8 max-w-none space-y-10 text-sm leading-relaxed text-neutral-700">
          <section className="space-y-4">
            <p>
              The following disclosures apply to{" "}
              <strong className="font-medium text-neutral-900">
                Chetty Holdings
              </strong>{" "}
              (“Chetty Holdings,” “we,” or “us”) and this website. Chetty
              Holdings is a holding company. References on this site to portfolio
              businesses, brands, or investments are for general informational
              purposes and may describe subsidiaries, affiliates, or other
              interests; legal relationships vary by entity and transaction.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Not an offer or solicitation
            </h2>
            <p>
              Nothing on this website constitutes an offer to sell or a
              solicitation of an offer to buy any security or investment
              product, nor a recommendation to enter into any transaction.
              Offers of securities, if any, are made only through definitive
              documents provided in compliance with applicable law and only to
              investors who meet eligibility requirements. Past performance is
              not indicative of future results.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Not professional advice
            </h2>
            <p>
              Content here is for general information only. It is not investment,
              legal, tax, accounting, or other professional advice. You should
              consult qualified advisers before making decisions based on this
              site.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Forward-looking statements
            </h2>
            <p>
              This site may include plans, expectations, targets, or other
              statements that are not historical facts. Such forward-looking
              statements involve risks and uncertainties; actual results may
              differ materially. We undertake no obligation to update
              forward-looking statements except as required by law.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              No warranty
            </h2>
            <p>
              We strive to keep information accurate and current but do not
              warrant completeness, accuracy, or fitness for a particular
              purpose. The site and its content are provided “as is” and “as
              available,” without warranties of any kind to the fullest extent
              permitted by law.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Limitation of liability
            </h2>
            <p>
              To the fullest extent permitted by applicable law, Chetty Holdings
              and its affiliates, directors, officers, employees, and agents
              shall not be liable for any indirect, incidental, special,
              consequential, or punitive damages, or any loss of profits,
              data, or goodwill, arising from your use of this site or reliance
              on its content.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Third-party sites and portfolio companies
            </h2>
            <p>
              Links to third-party or portfolio-company websites are provided for
              convenience. We do not control those sites and are not responsible
              for their content, privacy practices, or availability. A link does
              not imply endorsement.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Intellectual property
            </h2>
            <p>
              Names, logos, and marks appearing on this site are property of
              their respective owners. Nothing on this site grants a license to
              use intellectual property except as expressly stated or as needed
              for ordinary browsing.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Jurisdiction and governing law
            </h2>
            <p>
              Use of this site may be subject to laws of specific jurisdictions.
              If a dispute arises, venue and governing law will be as determined
              by binding agreements between the parties or as required by
              applicable law. Counsel should confirm entity name, registered
              office, and dispute clauses for your operating footprint.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Contact
            </h2>
            <p>
              For questions about these disclosures:{" "}
              <a
                href="mailto:info@chettygroup.com"
                className="font-medium text-neutral-900 underline decoration-neutral-400 underline-offset-2 hover:decoration-neutral-600"
              >
                info@chettygroup.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
