"use client";

import { useLayoutEffect, useRef } from "react";

import { SignalField } from "@/components/ui/signal-field";

const RADAR_CLUSTER_CLASS =
  "relative scale-[1.12] sm:scale-[1.22] md:scale-[1.32] lg:scale-[1.38] -translate-y-8 translate-x-[250px] sm:-translate-y-10 sm:translate-x-[290px] md:-translate-y-12 md:translate-x-[320px] lg:-translate-y-14 lg:translate-x-[350px]";

/**
 * Aligns with hero copy (`max-w-5xl` + `px-4`): solid from text-left edge, fades east so wash
 * still reaches ~ring 4 (~10rem from pivot) similar to prior centered wash depth.
 */
const HERO_TEXT_ALIGN_LEFT =
  "max(1rem, calc((100vw - min(100vw, 64rem)) / 2 + 1rem))";

const GRID_CELL_PX = 40;

const GRID_BG = `
  linear-gradient(to right, rgb(255 255 255 / 0.12) 1px, transparent 1px),
  linear-gradient(to bottom, rgb(255 255 255 / 0.12) 1px, transparent 1px)
`;

/**
 * Phase offset so a grid intersection sits at (cx, cy). Tile corners repeat every `cell` px;
 * intersection positions are (px + cell·k, py + cell·m) with px ∈ [0, cell).
 */
function gridPhaseOffset(coord: number, cell: number): number {
  return ((coord % cell) + cell) % cell;
}

export function HeroRadarBackdrop() {
  const backdropRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const backdrop = backdropRef.current;
    const hub = hubRef.current;
    const grid = gridRef.current;
    if (!backdrop || !hub || !grid) return;

    const syncGridToHub = () => {
      const hubRect = hub.getBoundingClientRect();
      const backRect = backdrop.getBoundingClientRect();
      const cx = hubRect.left - backRect.left + hubRect.width / 2;
      const cy = hubRect.top - backRect.top + hubRect.height / 2;
      const c = GRID_CELL_PX;
      /** Align top-left “corner” of each 40×40 tile so tile corners (line crossings) hit (cx, cy). */
      const ox = gridPhaseOffset(cx, c);
      const oy = gridPhaseOffset(cy, c);
      grid.style.backgroundPosition = `${ox}px ${oy}px`;
    };

    const syncAfterLayout = () => {
      syncGridToHub();
      requestAnimationFrame(() => {
        syncGridToHub();
      });
    };

    syncAfterLayout();
    const ro = new ResizeObserver(syncAfterLayout);
    ro.observe(backdrop);
    ro.observe(hub);
    window.addEventListener("resize", syncAfterLayout);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", syncAfterLayout);
    };
  }, []);

  return (
    <div
      ref={backdropRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        ref={gridRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: GRID_BG,
          backgroundSize: `${GRID_CELL_PX}px ${GRID_CELL_PX}px`,
        }}
      />

      <div className="absolute left-0 right-0 top-0 z-[1] h-1/2 bg-gradient-to-b from-[var(--hero-surface,var(--background))] via-[color-mix(in_srgb,var(--hero-surface,var(--background))_8%,transparent)] via-[64%] to-transparent" />

      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 z-[5] h-[min(92vw,46rem)] max-h-[85vh] w-[min(108vw,66rem)] bg-[linear-gradient(90deg,var(--hero-surface,var(--background))_0%,var(--hero-surface,var(--background))_32%,color-mix(in_srgb,var(--hero-surface,var(--background))_90%,transparent)_44%,color-mix(in_srgb,var(--hero-surface,var(--background))_58%,transparent)_58%,color-mix(in_srgb,var(--hero-surface,var(--background))_20%,transparent)_70%,transparent_84%)]"
        style={{ left: HERO_TEXT_ALIGN_LEFT }}
      />

      <div className="absolute inset-0 z-[3] flex items-end justify-center pb-3 opacity-10 md:pb-4 md:opacity-100">
        <div className={RADAR_CLUSTER_CLASS}>
          <div
            ref={hubRef}
            className="relative h-[min(92vw,46rem)] w-[min(94vw,56rem)] max-h-[85vh] shrink-0"
          >
            <SignalField
              idleNodeColor="#e8e9ea"
              centerLogoSrc="/logos/chetty-holdings-black-short.png"
            />
          </div>
        </div>
      </div>

      <div className="absolute inset-y-0 left-0 z-[8] w-[min(100%,26rem)] bg-gradient-to-r from-[var(--hero-surface,var(--background))] via-[color-mix(in_srgb,var(--hero-surface,var(--background))_72%,transparent)] to-transparent sm:w-[min(100%,30rem)] md:w-[min(100%,36rem)]" />

      <div className="absolute bottom-0 left-0 right-0 z-[2] h-px bg-gradient-to-r from-transparent via-neutral-500 to-transparent" />
    </div>
  );
}
