import Link from "next/link";

const IR_EMAIL = "info@chettyholdings.com";
const LINKEDIN_URL = "https://www.linkedin.com/feed/foryou/";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link
            href="/privacy"
            className="text-neutral-700 hover:text-neutral-900"
          >
            Privacy
          </Link>
          <Link
            href="/disclosures"
            className="text-neutral-700 hover:text-neutral-900"
          >
            Disclosures
          </Link>
          <a
            href={`mailto:${IR_EMAIL}`}
            className="text-neutral-700 hover:text-neutral-900"
          >
            Email us
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noreferrer"
            className="text-neutral-700 hover:text-neutral-900"
          >
            LinkedIn
          </a>
        </div>
        <p className="mt-6 text-sm text-neutral-700">Toronto, Canada</p>
        <p className="mt-4 text-xs text-neutral-700">
          © {new Date().getFullYear()} Chetty Holdings
        </p>
      </div>
    </footer>
  );
}
