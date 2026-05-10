"use client";

import { useEffect, useRef, useState } from "react";

import {
  IconContainer,
  Radar,
  SWEEP_HIT_LEADING_EDGE_LEAD_DEG,
  sweepCssRotateToPlacementBearingDeg,
  sweepRotateDegAt,
} from "@/components/ui/radar-effect";
import {
  HERO_RADAR_PLACEMENTS,
  HERO_RADAR_SILOS,
  heroRadarPlacementEffectiveAngleDeg,
} from "@/components/layout/hero-radar-silos";
import { angularDistanceDeg } from "@/lib/radar-sweep-utils";
import type { EcosystemCategoryId } from "@/lib/taxonomy/ecosystem";

const RADAR_CLUSTER_CLASS =
  "relative scale-[1.12] sm:scale-[1.22] md:scale-[1.32] lg:scale-[1.38] -translate-y-8 translate-x-[250px] sm:-translate-y-10 sm:translate-x-[290px] md:-translate-y-12 md:translate-x-[320px] lg:-translate-y-14 lg:translate-x-[350px]";

/**
 * Aligns with hero copy (`max-w-5xl` + `px-4`): solid from text-left edge, fades east so wash
 * still reaches ~ring 4 (~10rem from pivot) similar to prior centered wash depth.
 */
const HERO_TEXT_ALIGN_LEFT =
  "max(1rem, calc((100vw - min(100vw, 64rem)) / 2 + 1rem))";

const ROW_DELAY_START = 0.15;
/** How close the sweep bearing must be to a silo (degrees) to count as a pass */
const SWEEP_HIT_THRESHOLD_DEG = 7;
/** How long a silo stays highlighted after a pass */
const SWEEP_FLASH_MS = 3800;

const SILO_BY_ID = Object.fromEntries(
  HERO_RADAR_SILOS.map((s) => [s.id, s]),
) as Record<EcosystemCategoryId, (typeof HERO_RADAR_SILOS)[number]>;

function setsEqual(a: Set<string>, b: Set<string>): boolean {
  if (a.size !== b.size) return false;
  for (const x of a) {
    if (!b.has(x)) return false;
  }
  return true;
}

export function HeroRadarBackdrop() {
  const sweepGroupRef = useRef<HTMLDivElement>(null);
  const sweepEpochRef = useRef<number>(0);
  const flashUntilRef = useRef<Record<string, number>>({});
  const litActiveRef = useRef<Set<string>>(new Set());
  const [litKeys, setLitKeys] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    sweepEpochRef.current = performance.now();
    let frame = 0;
    const tick = () => {
      const now = performance.now();
      const sweepDeg = sweepRotateDegAt(now, sweepEpochRef.current);
      const group = sweepGroupRef.current;
      if (group) {
        group.style.transform = `rotate(${sweepDeg}deg)`;
      }
      const bearing = sweepCssRotateToPlacementBearingDeg(
        sweepDeg + SWEEP_HIT_LEADING_EDGE_LEAD_DEG,
      );

      for (const p of HERO_RADAR_PLACEMENTS) {
        const b = bearing + (p.hitBearingAdjustDeg ?? 0);
        const placementBearing = heroRadarPlacementEffectiveAngleDeg(p);
        if (angularDistanceDeg(b, placementBearing) < SWEEP_HIT_THRESHOLD_DEG) {
          flashUntilRef.current[p.key] = now + SWEEP_FLASH_MS;
        }
      }

      const nextLit = new Set<string>();
      for (const p of HERO_RADAR_PLACEMENTS) {
        if ((flashUntilRef.current[p.key] ?? 0) > now) {
          nextLit.add(p.key);
        }
      }

      if (!setsEqual(nextLit, litActiveRef.current)) {
        litActiveRef.current = nextLit;
        setLitKeys(nextLit);
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[var(--background)] via-[var(--background)]/90 via-[40%] to-transparent" />

      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 z-[5] h-[min(92vw,46rem)] max-h-[85vh] w-[min(94vw,56rem)] bg-[linear-gradient(90deg,var(--background)_0%,var(--background)_26%,color-mix(in_srgb,var(--background)_90%,transparent)_38%,color-mix(in_srgb,var(--background)_58%,transparent)_50%,color-mix(in_srgb,var(--background)_20%,transparent)_60%,transparent_72%)]"
        style={{ left: HERO_TEXT_ALIGN_LEFT }}
      />

      {/* Rings + sweep sit under north (z-1) & west (z-5) washes */}
      <div className="absolute inset-0 z-0 flex items-end justify-center pb-3 md:pb-4">
        <div className={RADAR_CLUSTER_CLASS}>
          <div className="relative h-20 w-20 shrink-0">
            <Radar sweepGroupRef={sweepGroupRef} />
          </div>
        </div>
      </div>

      <div className="absolute inset-y-0 left-0 z-[8] w-[min(100%,26rem)] bg-gradient-to-r from-[var(--background)] via-[var(--background)]/72 to-transparent sm:w-[min(100%,30rem)] md:w-[min(100%,36rem)]" />

      {/* Above north (z-1) & west (z-5); below hero copy veil (z-8) */}
      <div className="absolute inset-0 z-[7] flex items-end justify-center pb-3 md:pb-4">
        <div className={RADAR_CLUSTER_CLASS}>
          <div className="relative h-20 w-20 shrink-0">
            {HERO_RADAR_PLACEMENTS.map((placement, i) => {
              const silo = SILO_BY_ID[placement.id];
              const radiusRem = (placement.circleIdx + 1) * 2.5;
              const rad = (placement.angleDeg * Math.PI) / 180;
              const x = radiusRem * Math.cos(rad);
              const y = radiusRem * Math.sin(rad);
              const ox = placement.offsetPx?.x ?? 0;
              const oy = placement.offsetPx?.y ?? 0;
              const translateExtra =
                ox !== 0 || oy !== 0 ? ` translate(${ox}px, ${oy}px)` : "";
              return (
                <div
                  key={placement.key}
                  className="pointer-events-none absolute left-1/2 top-1/2"
                  style={{
                    transform: `translate(-50%, -50%) translate(${x}rem, ${y}rem)${translateExtra}`,
                  }}
                >
                  <IconContainer
                    delay={ROW_DELAY_START + i * 0.08}
                    tone="light"
                    showLabel={false}
                    sweepHighlight={litKeys.has(placement.key)}
                    icon={
                      <silo.Icon
                        className="h-8 w-8 text-neutral-400"
                        aria-hidden
                      />
                    }
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-[2] h-px bg-gradient-to-r from-transparent via-neutral-400 to-transparent" />
    </div>
  );
}
