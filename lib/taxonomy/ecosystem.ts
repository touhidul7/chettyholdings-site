/**
 * Shared taxonomy: ecosystem tiles + /request mandate multi-select (+ Other on form only).
 * @see docs/DECISION-TREES/website-v1-spec.md — Ecosystem & mandate vocabulary
 */

export type EcosystemCategoryId =
  | "consumer-brands"
  | "sports-media-ip"
  | "technology-infrastructure"
  | "manufacturing"
  | "advisory"
  | "real-estate";

/** Short labels for the introduction form (matches spec). “Other” is form-only — not listed here. */
export const MANDATE_FORM_LABELS: Record<EcosystemCategoryId, string> = {
  "consumer-brands": "Consumer brands",
  "sports-media-ip": "Sports / media IP",
  "technology-infrastructure": "Technology infrastructure",
  manufacturing: "Manufacturing",
  advisory: "Advisory",
  "real-estate": "Real estate",
};

/**
 * Five ecosystem tiles (no "Other"). Display titles may be more descriptive than form labels.
 * TODO: align copy with design guidelines and legal review.
 */
export const ECOSYSTEM_TILES: {
  id: EcosystemCategoryId;
  title: string;
  description: string;
}[] = [
  {
    id: "consumer-brands",
    title: "Consumer brands",
    description:
      "CPG and consumer-facing brands with owned product and distribution narratives.",
  },
  {
    id: "sports-media-ip",
    title: "Sports & media IP",
    description:
      "Owned sports and entertainment intellectual property with media and audience leverage.",
  },
  {
    id: "technology-infrastructure",
    title: "Technology infrastructure",
    description:
      "Platforms and systems that support operations, media, and data across the portfolio.",
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description:
      "Vertically integrated production and supply capabilities aligned with brand scale.",
  },
  {
    id: "advisory",
    title: "Advisory & execution",
    description:
      "Internal and external advisory capacity for execution, brand, and scaling support.",
  },
  {
    id: "real-estate",
    title: "Real estate",
    description:
      "Physical footprint and development aligned with operating brands and long-term asset strategy.",
  },
];
