import type { Metadata } from "next";

import { PageShell } from "@/components/layout/page-shell";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Chetty Holdings handles personal information on this website.",
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-36 md:pb-20 md:pt-44">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">
          Privacy
        </h1>
        <p className="mt-3 text-sm text-neutral-600">
          Last updated: May 10, 2026
        </p>
        <div className="mt-8 max-w-none space-y-10 text-sm leading-relaxed text-neutral-700">
          <section className="space-y-4">
            <p>
              This notice describes how{" "}
              <strong className="font-medium text-neutral-900">
                Chetty Holdings
              </strong>{" "}
              (“we,” “us,” or “our”) handles information when you use this
              website. We are a holding company; operating businesses in our
              portfolio may maintain their own websites and privacy notices. If
              you interact with a portfolio company directly, its policies
              apply to that relationship.
            </p>
            <p>
              This page is general information. You should have qualified
              counsel review any final policy before publication if you require
              jurisdiction-specific compliance text.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Information we collect
            </h2>
            <p>Depending on how you use the site, we may process:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong className="font-medium text-neutral-900">
                  Contact and inquiry details
                </strong>{" "}
                you submit through forms or email (for example, name, email
                address, organization, and the content of your message).
              </li>
              <li>
                <strong className="font-medium text-neutral-900">
                  Technical and usage data
                </strong>{" "}
                such as IP address, device or browser type, general location
                derived from IP, pages viewed, and timestamps—typically collected
                automatically to operate and secure the site.
              </li>
              <li>
                <strong className="font-medium text-neutral-900">
                  Communications metadata
                </strong>{" "}
                necessary to respond to you and maintain ordinary business
                records.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              How we use information
            </h2>
            <p>We use personal information to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Operate, maintain, and improve this website;</li>
              <li>
                Respond to introductions, inquiries, and other requests you send
                us;
              </li>
              <li>
                Understand aggregated usage trends (not to identify individuals
                except where needed for security or legal purposes);
              </li>
              <li>
                Protect the security and integrity of our systems and users;
                and
              </li>
              <li>
                Comply with law, enforce our terms, and defend legal claims.
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Sharing and affiliates
            </h2>
            <p>
              As a holding company, we may share information with subsidiaries
              and affiliated entities where that supports coordination,
              reporting, or servicing your request. We may also share information
              with service providers that host the site, deliver email,
              analytics, or security functions—under contractual obligations to
              use data only as instructed. We may disclose information when
              required by law or to protect rights, safety, and property.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Cookies and similar technologies
            </h2>
            <p>
              We may use cookies, local storage, or similar technologies for
              essential site operation, preferences, audience measurement, or
              marketing—according to choices presented in any cookie banner or
              browser settings you control. You can restrict cookies through your
              browser; some features may not work without them.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Retention
            </h2>
            <p>
              We keep personal information only as long as needed for the
              purposes above, including legal, accounting, or dispute
              requirements. Retention periods vary by data type and obligation.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Security
            </h2>
            <p>
              We use reasonable administrative, technical, and organizational
              measures designed to protect personal information. No method of
              transmission or storage is completely secure.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              International transfers
            </h2>
            <p>
              If you access the site from outside the country where we operate
              servers or personnel, your information may be processed in other
              jurisdictions with different data-protection laws. Where required,
              we use appropriate safeguards for cross-border transfers.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Your choices and rights
            </h2>
            <p>
              Depending on where you live, you may have rights to access, correct,
              delete, or restrict processing of your personal information, or to
              object to certain processing or direct marketing. To exercise
              rights, contact us using the details below. You may also lodge a
              complaint with a supervisory authority where applicable law allows.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Children
            </h2>
            <p>
              This site is not directed at children under 13 (or the age required
              by local law). We do not knowingly collect personal information
              from children.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Changes
            </h2>
            <p>
              We may update this notice from time to time. The “Last updated”
              date at the top will change when we do; continued use of the site
              after changes constitutes acceptance of the revised notice where
              permitted by law.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-lg font-semibold tracking-tight text-neutral-900">
              Contact
            </h2>
            <p>
              Questions about this privacy notice or requests regarding personal
              information:{" "}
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
