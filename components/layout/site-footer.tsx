import Link from "next/link";

const IR_EMAIL = "info@chettygroup.com";

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <Link href="/privacy" className="text-neutral-600 hover:text-neutral-900">
            Privacy
          </Link>
          <Link
            href="/disclosures"
            className="text-neutral-600 hover:text-neutral-900"
          >
            Disclosures
          </Link>
          <a
            href={`mailto:${IR_EMAIL}`}
            className="text-neutral-600 hover:text-neutral-900"
          >
            Email us
          </a>
        </div>
        <p className="mt-6 text-sm text-neutral-500">We read every inquiry.</p>
        <p className="mt-4 text-xs text-neutral-400">
          © {new Date().getFullYear()} Chetty Holdings — legal entity line TBD (counsel).
        </p>
      </div>
    </footer>
  );
}
