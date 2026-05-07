import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/config/site";

/** Per spec: /request is omitted from sitemap. */
const PATHS = [
  "/",
  "/platform",
  "/partnership",
  "/ecosystem",
  "/people",
  "/privacy",
  "/disclosures",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl().origin;
  const now = new Date();

  return PATHS.map((path) => ({
    url: path === "/" ? base : `${base}${path}`,
    lastModified: now,
  }));
}
