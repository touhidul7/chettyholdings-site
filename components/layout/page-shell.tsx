import type { ReactNode } from "react";

import { BottomCta } from "@/components/layout/bottom-cta";
import { SiteFooter } from "@/components/layout/site-footer";
import {
  SITE_HEADER_TOP_OFFSET_CLASS,
  SiteHeader,
} from "@/components/layout/site-header";

type PageShellProps = {
  children: ReactNode;
  /** Per spec: omit on /request, /privacy, /disclosures, errors */
  showBottomCta?: boolean;
};

export function PageShell({ children, showBottomCta = true }: PageShellProps) {
  return (
    <div className={`flex min-h-screen flex-col ${SITE_HEADER_TOP_OFFSET_CLASS}`}>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      {showBottomCta ? <BottomCta /> : null}
      <SiteFooter />
    </div>
  );
}
