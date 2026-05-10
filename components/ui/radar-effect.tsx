"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import React from "react";
import { twMerge } from "tailwind-merge";

type CircleProps = Omit<HTMLMotionProps<"div">, "children"> & {
  idx: number;
};

export const Circle = ({ className, idx, ...rest }: CircleProps) => {
  return (
    <motion.div
      {...rest}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: idx * 0.1, duration: 0.2 }}
      className={twMerge(
        "absolute inset-0 left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 transform rounded-full border border-neutral-200",
        className,
      )}
    />
  );
};

/**
 * Maps the sweep arm’s CSS `rotate(deg)` to the same bearing convention as hero silo placements.
 * Arm at 0° points west (180°); positive CSS rotation is clockwise, so bearing = 180° + θ
 * (east = 0°, 90° = south, north = −90°).
 */
export function sweepCssRotateToPlacementBearingDeg(cssRotateDeg: number): number {
  let a = 180 + cssRotateDeg;
  a %= 360;
  if (a > 180) a -= 360;
  if (a <= -180) a += 360;
  return a;
}

/** Sweep arm rotation (deg) at time `nowMs`, same clock as hit tests and the painted beam. */
export function sweepRotateDegAt(nowMs: number, epochMs: number): number {
  const t = ((nowMs - epochMs) % RADAR_SWEEP_PERIOD_MS + RADAR_SWEEP_PERIOD_MS) % RADAR_SWEEP_PERIOD_MS;
  return RADAR_SWEEP_START_DEG + (t / RADAR_SWEEP_PERIOD_MS) * 360;
}

export const RADAR_SWEEP_PERIOD_MS = 10_000;
export const RADAR_SWEEP_START_DEG = 20;

/**
 * Bearing advance for hit tests so they line up with the visible leading edge (~300–400ms at 10s/turn).
 */
export const SWEEP_HIT_LEADING_EDGE_LEAD_DEG = (360 * 350) / RADAR_SWEEP_PERIOD_MS;

/**
 * Conic tail (CSS: 0° up, 270° west): angular cone from fully transparent trailing edge
 * to bright leading edge, then fully transparent — no residual glow past the beam tip.
 */
const RADAR_SWEEP_TRAIL_WEDGE_DEG = 44;

function radarSweepTrailConicGradient(): string {
  const tip = 270;
  const tail0 = tip - RADAR_SWEEP_TRAIL_WEDGE_DEG;
  return [
    "conic-gradient(from 0deg at 50% 50%,",
    "transparent 0deg,",
    `transparent ${tail0}deg,`,
    `rgba(56, 189, 248, 0.06) ${tail0 + 5}deg,`,
    `rgba(56, 189, 248, 0.18) ${tail0 + 16}deg,`,
    `rgba(125, 211, 252, 0.42) ${tail0 + 28}deg,`,
    `rgba(186, 230, 253, 0.72) ${tip - 1.1}deg,`,
    `rgba(224, 242, 254, 0.92) ${tip - 0.35}deg,`,
    `rgba(56, 189, 248, 0.98) ${tip - 0.06}deg,`,
    `transparent ${tip + 0.12}deg,`,
    "transparent 360deg)",
  ].join(" ");
}

export const Radar = ({
  className,
  sweepGroupRef,
}: {
  className?: string;
  /** Centered group (trail + line); transform driven each frame by the hero backdrop. */
  sweepGroupRef?: React.Ref<HTMLDivElement>;
}) => {
  const circles = new Array(8).fill(1);
  const trailBg = radarSweepTrailConicGradient();
  return (
    <div
      className={twMerge(
        "relative flex h-20 w-20 items-center justify-center rounded-full",
        className,
      )}
    >
      <div
        ref={sweepGroupRef}
        className="pointer-events-none absolute left-1/2 top-1/2 z-40 h-0 w-0 will-change-transform"
        style={{
          transformOrigin: "center center",
          transform: `rotate(${RADAR_SWEEP_START_DEG}deg)`,
        }}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: "min(160vw, 52rem)",
            height: "min(160vw, 52rem)",
            background: trailBg,
          }}
          aria-hidden
        />
        <div className="absolute right-0 top-1/2 z-[1] flex h-[4px] w-[400px] -translate-y-1/2 items-center overflow-visible">
          <div
            className="h-[2.5px] w-full shrink-0 rounded-full bg-sky-500"
            aria-hidden
          />
        </div>
      </div>
      {circles.map((_, idx) => (
        <Circle
          style={{
            height: `${(idx + 1) * 5}rem`,
            width: `${(idx + 1) * 5}rem`,
            border: `1px solid rgba(71, 85, 105, ${1 - (idx + 1) * 0.1})`,
          }}
          key={`circle-${idx}`}
          idx={idx}
        />
      ))}
    </div>
  );
};

const HIGHLIGHT_IN = { duration: 0.42, ease: [0.16, 1, 0.3, 1] as const };
const HIGHLIGHT_OUT = { duration: 2.35, ease: [0.22, 1, 0.36, 1] as const };

const lightCardVariants = {
  idle: {
    borderWidth: 2,
    /** Tailwind neutral-200 — matches radar ring strokes */
    borderColor: "rgb(229, 231, 235)",
    backgroundColor: "rgba(250, 250, 250, 0.94)",
    boxShadow:
      "0 1px 2px 0 rgb(0 0 0 / 0.04), 0 0 16px 6px color-mix(in srgb, var(--background, #fafafa) 50%, transparent)",
    transition: HIGHLIGHT_OUT,
  },
  highlight: {
    borderWidth: 2,
    borderColor: "rgb(2, 132, 199)",
    backgroundColor: "rgba(224, 242, 254, 0.95)",
    boxShadow:
      "0 2px 6px 0 rgb(0 0 0 / 0.07), 0 0 24px 10px color-mix(in srgb, var(--background, #fafafa) 65%, transparent)",
    transition: HIGHLIGHT_IN,
  },
};

const darkCardVariants = {
  idle: {
    borderWidth: 1,
    borderColor: "rgb(51, 65, 85)",
    backgroundColor: "rgb(30, 41, 59)",
    boxShadow: "inset 0 2px 4px 0 rgb(0 0 0 / 0.06)",
    transition: HIGHLIGHT_OUT,
  },
  /** Dark tone ignores sweep highlight (registry layout); keep states identical. */
  highlight: {
    borderWidth: 1,
    borderColor: "rgb(51, 65, 85)",
    backgroundColor: "rgb(30, 41, 59)",
    boxShadow: "inset 0 2px 4px 0 rgb(0 0 0 / 0.06)",
    transition: HIGHLIGHT_OUT,
  },
};

export const IconContainer = ({
  icon,
  text,
  delay,
  tone = "dark",
  sweepHighlight = false,
  showLabel = true,
}: {
  icon?: React.ReactNode;
  text?: string;
  delay?: number;
  /** Light matches hero marketing backgrounds; dark matches the registry demo on charcoal */
  tone?: "dark" | "light";
  /** Brief pulse when the radar sweep passes this item */
  sweepHighlight?: boolean;
  /** When false, only the icon card is shown (e.g. hero radar silos). */
  showLabel?: boolean;
}) => {
  const cardVariants = tone === "light" ? lightCardVariants : darkCardVariants;
  const cardState =
    tone === "light" ? (sweepHighlight ? "highlight" : "idle") : "idle";
  /** Idle: neutral-400 — light gray in family with neutral-200 borders */
  const iconColorLight = sweepHighlight ? "#0284c7" : "#a3a3a3";
  const iconColorDark = "#475569";
  const labelColorLight = sweepHighlight ? "#0369a1" : "#a3a3a3";

  const chromaTransition =
    tone === "light" && sweepHighlight ? HIGHLIGHT_IN : HIGHLIGHT_OUT;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, delay: delay ?? 0 }}
      className="relative z-50 flex flex-col items-center justify-center gap-1"
    >
      <motion.div
        className="box-border flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-solid border-transparent backdrop-blur-sm"
        initial={false}
        animate={cardState}
        variants={cardVariants}
      >
        <motion.span
          className="flex items-center justify-center text-current"
          animate={{
            color: tone === "light" ? iconColorLight : iconColorDark,
          }}
          transition={chromaTransition}
        >
          {icon ? (
            React.isValidElement(icon) ? (
              React.cloneElement(
                icon as React.ReactElement<{ className?: string }>,
                {
                  className: twMerge(
                    "h-8 w-8",
                    (icon as React.ReactElement<{ className?: string }>).props
                      .className,
                    "text-current",
                  ),
                },
              )
            ) : (
              icon
            )
          ) : (
            <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </motion.span>
      </motion.div>
      {showLabel ? (
        <div className="hidden max-w-[11rem] px-1 md:block">
          {tone === "light" ? (
            <motion.div
              className="truncate text-center text-xs font-semibold leading-none [text-shadow:0_0_10px_var(--background),0_0_20px_var(--background),0_0_32px_color-mix(in_srgb,var(--background)_85%,transparent)]"
              animate={{ color: labelColorLight }}
              transition={chromaTransition}
              title={text}
            >
              {text || "Web Development"}
            </motion.div>
          ) : (
            <div
              className="truncate text-center text-xs font-semibold leading-none text-slate-400"
              title={text}
            >
              {text || "Web Development"}
            </div>
          )}
        </div>
      ) : null}
    </motion.div>
  );
};
