import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Request an introduction",
  robots: { index: false },
  description:
    "Introduction request — selective GP/LP and strategic partner inquiries.",
};

export default async function LegacyRequestRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ sent?: string }>;
}) {
  const { sent } = await searchParams;
  if (sent === "1") {
    redirect("/?sent=1");
  }
  redirect("/?focus=introduction");
}
