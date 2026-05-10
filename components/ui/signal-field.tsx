"use client";

import { useEffect, useRef } from "react";

export type SignalFieldNode = {
  label: string;
  /** Fraction of smaller canvas dimension (0–0.5). */
  orbitR: number;
  /** Radians per frame at ~60fps. */
  speed: number;
  angle: number;
  size: number;
};

/** Holdings-focused orbital nodes (SignalField-style). */
export const HOLDINGS_SIGNAL_NODES: SignalFieldNode[] = [
  { label: "Private Equity", orbitR: 0.3, speed: 0.00026, angle: 0.3, size: 5 },
  { label: "Real Estate", orbitR: 0.38, speed: -0.0002, angle: 2.1, size: 4 },
  { label: "Venture Capital", orbitR: 0.24, speed: 0.00033, angle: 1.0, size: 3.5 },
  { label: "Sports Media", orbitR: 0.44, speed: 0.00017, angle: 4.2, size: 4 },
  { label: "Growth Equity", orbitR: 0.32, speed: -0.00028, angle: 3.6, size: 4.5 },
  { label: "Strategic Ops", orbitR: 0.2, speed: -0.00039, angle: 5.0, size: 3 },
  { label: "Consumer Brands", orbitR: 0.4, speed: -0.00014, angle: 1.7, size: 3.5 },
  { label: "Biotech Holdings", orbitR: 0.28, speed: 0.00036, angle: 2.8, size: 3.5 },
  { label: "AI Investments", orbitR: 0.35, speed: -0.00024, angle: 3.85, size: 5 },
];

type SignalFieldProps = {
  nodes?: SignalFieldNode[];
  /** Radians per millisecond for sweep arm. ~0.00105 ≈ 6s per revolution. */
  sweepSpeed?: number;
  pulseInterval?: number;
  /** Cyan — rings, crosshairs, sweep, pulses, hub, activated nodes. */
  baseColor?: string;
  /** Idle node dots, rings, and labels. */
  idleNodeColor?: string;
  bgColor?: string;
  /** If set, image drawn centered inside the hub core (e.g. `/logos/mark.png`). */
  centerLogoSrc?: string;
};

/** Scales `orbitR` to pixel radius; lower = nodes closer to hub (rings still to ~0.48×minDim). */
const NODE_ORBIT_RADIUS_FACTOR = 0.72;

/** Hub core radius (filled disk + logo). */
const HUB_CORE_RADIUS = 26;
/** Inner decorative ring — offset from core. */
const HUB_RING_INNER = HUB_CORE_RADIUS + 8;
const HUB_RING_OUTER = 62;
/** Logo fits inside core with this inset (fraction of core radius). */
const HUB_LOGO_INSET = 0.42;

/** Per-frame decay of sweep highlight when the beam has passed (0–1). */
const ACTIVATION_DECAY = 0.0011;
/** Ease toward full activation while the sweep is over the node (0–1 per frame). */
const ACTIVATION_APPROACH = 0.28;

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace("#", "");
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

function mixHexColors(
  hexA: string,
  aAlpha: number,
  hexB: string,
  bAlpha: number,
  t: number,
): string {
  const u = Math.max(0, Math.min(1, t));
  const A = hexToRgb(hexA);
  const B = hexToRgb(hexB);
  const r = Math.round(A.r + (B.r - A.r) * u);
  const g = Math.round(A.g + (B.g - A.g) * u);
  const b = Math.round(A.b + (B.b - A.b) * u);
  const alpha = aAlpha + (bAlpha - aAlpha) * u;
  return `rgba(${r},${g},${b},${alpha})`;
}

function hexToRgba(hex: string, alpha = 1): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

export function SignalField({
  nodes = HOLDINGS_SIGNAL_NODES,
  sweepSpeed = 0.00105,
  pulseInterval = 3200,
  baseColor = "#00B7D9",
  idleNodeColor = "#000000",
  bgColor = "transparent",
  centerLogoSrc,
}: SignalFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const maybeCtx = el.getContext("2d");
    if (!maybeCtx) return;
    const drawing: CanvasRenderingContext2D = maybeCtx;

    let animId = 0;
    let W = 0;
    let H = 0;
    let cx = 0;
    let cy = 0;
    let dpr = 1;
    const pulses: { r: number; maxR: number; speed: number }[] = [];
    let liveNodes: {
      label: string;
      orbitR: number;
      speed: number;
      angle: number;
      size: number;
      orbitPx: number;
      x: number;
      y: number;
      activateProgress: number;
    }[] = [];
    let lastPulse = 0;
    let hubLogo: HTMLImageElement | null = null;

    if (centerLogoSrc) {
      const img = new Image();
      img.src = centerLogoSrc;
      hubLogo = img;
    }

    function buildNodes() {
      const minDim = Math.min(W, H);
      liveNodes = nodes.map((cfg) => ({
        ...cfg,
        orbitPx: cfg.orbitR * minDim * NODE_ORBIT_RADIUS_FACTOR,
        x: 0,
        y: 0,
        activateProgress: 0,
      }));
    }

    function resize() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const parent = canvas.parentElement;
      if (!parent) return;
      dpr = window.devicePixelRatio || 1;
      const rect = parent.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      drawing.setTransform(1, 0, 0, 1, 0, 0);
      drawing.scale(dpr, dpr);
      cx = W * 0.5;
      cy = H * 0.5;
      buildNodes();
    }

    function spawnPulse() {
      pulses.push({
        r: 0,
        maxR: Math.min(W, H) * 0.48,
        speed: 0.8,
      });
    }

    function tickPulses() {
      for (let i = pulses.length - 1; i >= 0; i--) {
        const p = pulses[i];
        p.r += p.speed;
        if (p.r >= p.maxR) pulses.splice(i, 1);
      }
    }

    function drawRings() {
      const minDim = Math.min(W, H);
      const count = 6;
      for (let i = 1; i <= count; i++) {
        const r = (i / count) * minDim * 0.48;
        const alpha = 0.035 + (i === 1 ? 0.025 : 0);
        drawing.beginPath();
        drawing.arc(cx, cy, r, 0, Math.PI * 2);
        drawing.strokeStyle = hexToRgba(baseColor, alpha);
        drawing.lineWidth = 0.5;
        drawing.stroke();
      }
    }

    function drawCrosshairs() {
      const len = Math.min(W, H) * 0.48;
      drawing.save();
      drawing.lineWidth = 0.5;

      drawing.strokeStyle = hexToRgba(baseColor, 0.06);
      drawing.setLineDash([4, 8]);
      drawing.beginPath();
      drawing.moveTo(cx - len, cy);
      drawing.lineTo(cx + len, cy);
      drawing.stroke();
      drawing.beginPath();
      drawing.moveTo(cx, cy - len);
      drawing.lineTo(cx, cy + len);
      drawing.stroke();

      drawing.strokeStyle = hexToRgba(baseColor, 0.03);
      drawing.setLineDash([2, 12]);
      const d = len * 0.707;
      drawing.beginPath();
      drawing.moveTo(cx - d, cy - d);
      drawing.lineTo(cx + d, cy + d);
      drawing.stroke();
      drawing.beginPath();
      drawing.moveTo(cx + d, cy - d);
      drawing.lineTo(cx - d, cy + d);
      drawing.stroke();

      drawing.setLineDash([]);
      drawing.restore();
    }

    function drawSweep(now: number) {
      const sweepAngle = (now * sweepSpeed) % (Math.PI * 2);
      const sweepR = Math.min(W, H) * 0.48;
      const wedge = Math.PI * 0.18;

      drawing.save();
      drawing.translate(cx, cy);

      drawing.beginPath();
      drawing.moveTo(0, 0);
      drawing.arc(0, 0, sweepR, sweepAngle - wedge, sweepAngle);
      drawing.closePath();
      const grad = drawing.createRadialGradient(0, 0, 0, 0, 0, sweepR);
      grad.addColorStop(0, hexToRgba(baseColor, 0));
      grad.addColorStop(0.4, hexToRgba(baseColor, 0));
      grad.addColorStop(1, hexToRgba(baseColor, 0.07));
      drawing.fillStyle = grad;
      drawing.fill();

      drawing.beginPath();
      drawing.moveTo(0, 0);
      drawing.lineTo(Math.cos(sweepAngle) * sweepR, Math.sin(sweepAngle) * sweepR);
      drawing.strokeStyle = hexToRgba(baseColor, 0.35);
      drawing.lineWidth = 2;
      drawing.stroke();

      drawing.restore();
      return sweepAngle;
    }

    function drawPulseRings() {
      pulses.forEach((p) => {
        const alpha = 0.35 * (1 - p.r / p.maxR);
        drawing.beginPath();
        drawing.arc(cx, cy, p.r, 0, Math.PI * 2);
        drawing.strokeStyle = hexToRgba(baseColor, alpha);
        drawing.lineWidth = 2.25;
        drawing.stroke();
      });
    }

    function drawCenter() {
      drawing.beginPath();
      drawing.arc(cx, cy, HUB_CORE_RADIUS, 0, Math.PI * 2);
      drawing.fillStyle = baseColor;
      drawing.fill();

      if (
        hubLogo &&
        hubLogo.complete &&
        hubLogo.naturalWidth > 0
      ) {
        const inset = HUB_CORE_RADIUS * HUB_LOGO_INSET;
        const maxW = (HUB_CORE_RADIUS - inset) * 2;
        const maxH = (HUB_CORE_RADIUS - inset) * 2;
        const iw = hubLogo.naturalWidth;
        const ih = hubLogo.naturalHeight;
        const scale = Math.min(maxW / iw, maxH / ih);
        const dw = iw * scale;
        const dh = ih * scale;
        drawing.drawImage(hubLogo, cx - dw / 2, cy - dh / 2, dw, dh);
      }

      for (const [r, a, lw] of [
        [HUB_RING_INNER, 0.25, 2],
        [HUB_RING_OUTER, 0.08, 1],
      ] as const) {
        drawing.beginPath();
        drawing.arc(cx, cy, r, 0, Math.PI * 2);
        drawing.strokeStyle = hexToRgba(baseColor, a);
        drawing.lineWidth = lw;
        drawing.stroke();
      }
    }

    function updateAndDrawNodes(sweepAngle: number) {
      liveNodes.forEach((node) => {
        node.angle += node.speed * 16;
        node.x = cx + Math.cos(node.angle) * node.orbitPx;
        node.y = cy + Math.sin(node.angle) * node.orbitPx;

        const nAngle = ((node.angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const sAngle = (((sweepAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2));
        let angleDiff = Math.abs(nAngle - sAngle);
        if (angleDiff > Math.PI) angleDiff = Math.PI * 2 - angleDiff;

        const inBeam = angleDiff < 0.15;
        if (inBeam) {
          node.activateProgress += (1 - node.activateProgress) * ACTIVATION_APPROACH;
        } else {
          node.activateProgress = Math.max(0, node.activateProgress - ACTIVATION_DECAY);
        }
        node.activateProgress = Math.max(0, Math.min(1, node.activateProgress));
        const glow = node.activateProgress;
        const t = glow;

        const innerR = node.size;
        const outerR = node.size + 3;
        /** Ease expand/contract so fill meets outline smoothly at t≈1 and eases when shrinking. */
        const expand = t * t * (3 - 2 * t);
        const fillRadius = innerR + (outerR - innerR) * expand;

        drawing.setLineDash([3, 6]);
        drawing.beginPath();
        drawing.moveTo(cx, cy);
        drawing.lineTo(node.x, node.y);
        drawing.strokeStyle = hexToRgba(baseColor, 0.06 + t * 0.12);
        drawing.lineWidth = 0.4;
        drawing.stroke();
        drawing.setLineDash([]);

        if (t > 0.001) {
          drawing.beginPath();
          drawing.arc(node.x, node.y, outerR + 5 + t * 6, 0, Math.PI * 2);
          drawing.fillStyle = hexToRgba(baseColor, t * 0.12);
          drawing.fill();
        }

        drawing.beginPath();
        drawing.arc(node.x, node.y, fillRadius, 0, Math.PI * 2);
        drawing.fillStyle = mixHexColors(
          idleNodeColor,
          0.88,
          baseColor,
          0.55 + 0.45 * Math.min(1, t * 1.15),
          t,
        );
        drawing.fill();

        drawing.beginPath();
        drawing.arc(node.x, node.y, outerR, 0, Math.PI * 2);
        drawing.strokeStyle = mixHexColors(
          idleNodeColor,
          0.22,
          baseColor,
          0.35 * Math.min(1, t * 1.2),
          t,
        );
        drawing.lineWidth = 0.5;
        drawing.stroke();

        drawing.font = "300 10px var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif";
        /** Always place copy to the left of the node: anchor = right edge of text. */
        drawing.textAlign = "right";
        drawing.fillStyle = mixHexColors(idleNodeColor, 0.62, baseColor, 0.98, t);
        const lx = node.x - outerR - 9;
        drawing.fillText(node.label.toUpperCase(), lx, node.y + 3.5);
      });
    }

    function frame(now: number) {
      drawing.clearRect(0, 0, W, H);

      if (bgColor !== "transparent") {
        drawing.fillStyle = bgColor;
        drawing.fillRect(0, 0, W, H);
      }

      if (now - lastPulse > pulseInterval) {
        spawnPulse();
        lastPulse = now;
      }

      tickPulses();
      drawRings();
      drawCrosshairs();
      const sweepAngle = drawSweep(now);
      drawPulseRings();
      updateAndDrawNodes(sweepAngle);
      drawCenter();

      animId = requestAnimationFrame(frame);
    }

    const parent = el.parentElement;
    const ro = parent ? new ResizeObserver(resize) : null;
    if (parent && ro) ro.observe(parent);
    resize();
    spawnPulse();
    animId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animId);
      ro?.disconnect();
    };
  }, [nodes, sweepSpeed, pulseInterval, baseColor, idleNodeColor, bgColor, centerLogoSrc]);

  return (
    <canvas
      ref={canvasRef}
      className="block h-full w-full"
      style={{ width: "100%", height: "100%" }}
      aria-hidden
    />
  );
}
