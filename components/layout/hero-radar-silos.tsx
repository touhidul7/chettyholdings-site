import type { IconType } from "react-icons";
import {
  HiBriefcase,
  HiBuildingOffice2,
  HiCpuChip,
  HiCube,
  HiGlobeAlt,
  HiShoppingBag,
} from "react-icons/hi2";
import { MdHub, MdSportsFootball } from "react-icons/md";

import type { EcosystemCategoryId } from "@/lib/taxonomy/ecosystem";
import { ECOSYSTEM_TILES } from "@/lib/taxonomy/ecosystem";

const ICON_BY_ID: Record<EcosystemCategoryId, IconType> = {
  "consumer-brands": HiShoppingBag,
  "consumer-expansion": HiGlobeAlt,
  "sports-media-ip": MdSportsFootball,
  "technology-infrastructure": HiCpuChip,
  manufacturing: HiCube,
  "supply-integration": MdHub,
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
  /** Applied after polar placement; sweep hit tests use bearing to the offset center (16px/rem). */
  offsetPx?: { x?: number; y?: number };
};

/** ~200ms later at 10s/rev — use when flash triggers slightly early vs the beam. */
const HIT_ADJ_DELAY_200MS_DEG = -(360 * 200) / 10_000;
/** ~400ms later — supply-integration needed extra delay after ring-5 pixel offsets vs painted beam. */
const HIT_ADJ_DELAY_300MS_DEG = -(360 * 300) / 10_000;

/** Assumed root px/rem for bearing math (matches typical browser defaults). */
const HERO_RADAR_PX_PER_REM = 16;

/**
 * Bearing (deg) from radar center to the silo’s visual center, including {@link HeroRadarPlacementRow.offsetPx}.
 * Same convention as {@link HeroRadarPlacementRow.angleDeg}: 0° east, 90° south, 180° west.
 */
export function heroRadarPlacementEffectiveAngleDeg(
  p: HeroRadarPlacementRow,
): number {
  const radiusRem = (p.circleIdx + 1) * 2.5;
  const rad = (p.angleDeg * Math.PI) / 180;
  const xPx =
    radiusRem * HERO_RADAR_PX_PER_REM * Math.cos(rad) + (p.offsetPx?.x ?? 0);
  const yPx =
    radiusRem * HERO_RADAR_PX_PER_REM * Math.sin(rad) + (p.offsetPx?.y ?? 0);
  return Math.atan2(yPx, xPx) * (180 / Math.PI);
}

/**
 * Polar placement on the radar (same origin as {@link Radar}).
 * Ring index matches Radar circles: radius to ring line = (circleIdx + 1) × 2.5rem.
 * Angles: 0° = east (right), 90° = south, 180° = west, −90° = north.
 *
 * · West: ring 3 — consumer (+30px down on ring); ring 5 — consumer expansion (+30px north on ring).
 * · North: rings 2 & 4 — wider bearing spread for horizontal stagger (still on rings).
 * · North-west: ring 4 — real estate (up-left).
 * · North-east ring 5 — supply integration (+10px east, +20px south on ring), between technology (−76°) and manufacturing (−30°).
 * · East: manufacturing on ring 3 (+20px south on ring); advisory ring 4.
 */
export const HERO_RADAR_PLACEMENTS: HeroRadarPlacementRow[] = [
  {
    key: "re-nw",
    id: "real-estate",
    circleIdx: 3,
    angleDeg: -135,
    hitBearingAdjustDeg: HIT_ADJ_DELAY_200MS_DEG,
  },
  {
    key: "consumer-w",
    id: "consumer-brands",
    circleIdx: 2,
    angleDeg: 180,
    offsetPx: { y: 30 },
  },
  {
    key: "consumer-w-r5",
    id: "consumer-expansion",
    circleIdx: 4,
    angleDeg: 180,
    hitBearingAdjustDeg: HIT_ADJ_DELAY_200MS_DEG,
    offsetPx: { y: -30 },
  },
  { key: "sports-n", id: "sports-media-ip", circleIdx: 1, angleDeg: -104 },
  {
    key: "tech-n",
    id: "technology-infrastructure",
    circleIdx: 3,
    angleDeg: -76,
    hitBearingAdjustDeg: HIT_ADJ_DELAY_200MS_DEG,
  },
  {
    key: "supply-ne-r5",
    id: "supply-integration",
    circleIdx: 4,
    angleDeg: -53,
    hitBearingAdjustDeg: HIT_ADJ_DELAY_300MS_DEG,
    offsetPx: { x: 20, y: 20 },
  },
  /** Ring 3 (~7.5rem): bearing shifted up-right from former ring-2 east tile for sweep order. */
  {
    key: "mfg-e",
    id: "manufacturing",
    circleIdx: 2,
    angleDeg: -30,
    offsetPx: { y: 20 },
  },
  {
    key: "adv-e",
    id: "advisory",
    circleIdx: 3,
    angleDeg: 12,
    hitBearingAdjustDeg: HIT_ADJ_DELAY_200MS_DEG,
  },
];
