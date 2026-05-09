import type { IconType } from "react-icons";
import {
  HiBriefcase,
  HiBuildingOffice2,
  HiCpuChip,
  HiCube,
  HiShoppingBag,
} from "react-icons/hi2";
import { MdSportsSoccer } from "react-icons/md";

import type { EcosystemCategoryId } from "@/lib/taxonomy/ecosystem";
import { ECOSYSTEM_TILES } from "@/lib/taxonomy/ecosystem";

const ICON_BY_ID: Record<EcosystemCategoryId, IconType> = {
  "consumer-brands": HiShoppingBag,
  "sports-media-ip": MdSportsSoccer,
  "technology-infrastructure": HiCpuChip,
  manufacturing: HiCube,
  advisory: HiBriefcase,
  "real-estate": HiBuildingOffice2,
};

/** Hero radar ornaments — maps 1:1 to ecosystem taxonomy. */
export const HERO_RADAR_SILOS = ECOSYSTEM_TILES.map((tile) => ({
  id: tile.id,
  title: tile.title,
  Icon: ICON_BY_ID[tile.id],
}));

export type HeroRadarPlacementRow = {
  /** Stable React key */
  key: string;
  id: EcosystemCategoryId;
  circleIdx: number;
  angleDeg: number;
  /**
   * Added to sweep bearing for hit tests only (+ = flash earlier, − = later).
   * Use ~360×(Δms / 10_000) for a 10s rotation period.
   */
  hitBearingAdjustDeg?: number;
};

/** ~200ms later at 10s/rev — use when flash triggers slightly early vs the beam. */
const HIT_ADJ_DELAY_200MS_DEG = -(360 * 200) / 10_000;

/**
 * Polar placement on the radar (same origin as {@link Radar}).
 * Ring index matches Radar circles: radius to ring line = (circleIdx + 1) × 2.5rem.
 * Angles: 0° = east (right), 90° = south, 180° = west, −90° = north.
 *
 * · West: ring 3 — consumer.
 * · North: rings 2 & 4 — wider bearing spread for horizontal stagger (still on rings).
 * · North-west: ring 4 — real estate (up-left).
 * · East: manufacturing on ring 3; advisory ring 4.
 * Ring 6 east is omitted while Technology stays on the northern arc (avoids duplicate tiles).
 */
export const HERO_RADAR_PLACEMENTS: HeroRadarPlacementRow[] = [
  {
    key: "re-nw",
    id: "real-estate",
    circleIdx: 3,
    angleDeg: -135,
    hitBearingAdjustDeg: HIT_ADJ_DELAY_200MS_DEG,
  },
  { key: "consumer-w", id: "consumer-brands", circleIdx: 2, angleDeg: 180 },
  { key: "sports-n", id: "sports-media-ip", circleIdx: 1, angleDeg: -104 },
  {
    key: "tech-n",
    id: "technology-infrastructure",
    circleIdx: 3,
    angleDeg: -76,
    hitBearingAdjustDeg: HIT_ADJ_DELAY_200MS_DEG,
  },
  /** Ring 3 (~7.5rem): bearing shifted up-right from former ring-2 east tile for sweep order. */
  { key: "mfg-e", id: "manufacturing", circleIdx: 2, angleDeg: -30 },
  {
    key: "adv-e",
    id: "advisory",
    circleIdx: 3,
    angleDeg: 12,
    hitBearingAdjustDeg: HIT_ADJ_DELAY_200MS_DEG,
  },
];
