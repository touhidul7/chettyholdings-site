import Link from "next/link";

const nav = [
  { href: "/platform", label: "Platform" },
  { href: "/partnership", label: "Partnership" },
  { href: "/ecosystem", label: "Ecosystem" },
  { href: "/people", label: "People" },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Chetty Holdings
        </Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-neutral-600 hover:text-neutral-900"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/request"
            className="rounded-md bg-neutral-900 px-3 py-2 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Request an introduction
          </Link>
        </nav>
        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-md border border-neutral-200 px-3 py-2 text-sm">
            Menu
          </summary>
          <div className="absolute right-0 z-10 mt-2 w-56 rounded-md border border-neutral-200 bg-white p-3 shadow-lg">
            <ul className="flex flex-col gap-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded px-2 py-1 text-sm text-neutral-700 hover:bg-neutral-50"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/request"
              className="mt-3 block rounded-md bg-neutral-900 px-3 py-2 text-center text-sm font-medium text-white"
            >
              Request an introduction
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
