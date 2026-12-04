"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

import { INTRODUCTION_REQUEST_SECTION_ID } from "@/lib/navigation/introduction-request";

function scrollToIntroductionSection() {
  document.getElementById(INTRODUCTION_REQUEST_SECTION_ID)?.scrollIntoView({
    behavior: "auto",
    block: "start",
  });
}

/**
 * Scrolls to the introduction form when landing on `/` with success (`sent=1`),
 * legacy redirect (`focus=introduction`), or hash `#introduction-request`
 * (including client navigations where the hash may apply after paint).
 */
export function IntroductionScrollEffects() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname !== "/") return;

    const sent = searchParams.get("sent") === "1";
    const focus = searchParams.get("focus") === "introduction";
    const hashMatches =
      typeof window !== "undefined" &&
      ["#introduction-request", `#${INTRODUCTION_REQUEST_SECTION_ID}`].includes(
        window.location.hash,
      );

    if (!sent && !focus && !hashMatches) return;

    requestAnimationFrame(() => {
      scrollToIntroductionSection();
    });
  }, [pathname, searchParams]);

  return null;
}
