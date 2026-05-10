"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

import {
  INTRODUCTION_REQUEST_HREF,
  INTRODUCTION_REQUEST_SECTION_ID,
} from "@/lib/navigation/introduction-request";

type IntroductionRequestLinkProps = Omit<
  ComponentProps<typeof Link>,
  "href"
> & {
  href?: typeof INTRODUCTION_REQUEST_HREF;
};

export function IntroductionRequestLink({
  href = INTRODUCTION_REQUEST_HREF,
  onClick,
  scroll,
  ...props
}: IntroductionRequestLinkProps) {
  const pathname = usePathname();

  return (
    <Link
      {...props}
      href={href}
      scroll={pathname === "/" ? false : scroll ?? true}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || pathname !== "/") return;
        e.preventDefault();
        document
          .getElementById(INTRODUCTION_REQUEST_SECTION_ID)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    />
  );
}
