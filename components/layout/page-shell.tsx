import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import {
  SITE_HEADER_TOP_OFFSET_CLASS,
  SiteHeader,
} from "@/components/layout/site-header";

type PageShellProps = {
  children: ReactNode;
};

export function PageShell({ children }: PageShellProps) {
  return (
    <div className={`flex min-h-screen flex-col ${SITE_HEADER_TOP_OFFSET_CLASS}`}>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
