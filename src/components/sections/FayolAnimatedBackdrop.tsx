"use client";

import React, { useEffect, useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";

interface FayolAnimatedBackdropProps {
  reducedMotion: boolean;
  activeIndex: number;
}

interface FloatingEquation {
  x: number;
  y: number;
  vx: number;
  vy: number;
  label: string;
  phase: number;
  isGold: boolean;
}

interface ChainNode {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  phase: number;
  step: string;
}

const EQUATION_GLYPHS = [
  "EQ = 14",
  "A ⇌ R",
  "∑ P₁..₁₄",
  "U(c) → 1",
  "I ⊂ G",
  "f(People × Structure)",
  "14 Principles",
  "Scalar Chain",
  "Esprit de Corps",
  "Δ Impact",
  "01 → 14",
  "Order · Equity",
];

const roundSvg = (n: number) => Math.round(n * 100) / 100;

const DIAL_ANGLES = Array.from({ length: 14 }, (_, i) => {
  const angleDeg = -90 + (i * 360) / 14;
  const angleRad = (angleDeg * Math.PI) / 180;
  return {
    idx: i,
    step: String(i + 1).padStart(2, "0"),
    x1: roundSvg(Math.cos(angleRad) * 165),
    y1: roundSvg(Math.sin(angleRad) * 165),
    x2: roundSvg(Math.cos(angleRad) * 390),
    y2: roundSvg(Math.sin(angleRad) * 390),
  };
});

/**
 * Tailored animated backdrop combining Equation 14 mathematical glyphs,
 * a 14-node Scalar Chain network, and a 14-sector Henri Fayol orbital wheel
 * synced to the active principle card.
 */
export function FayolAnimatedBackdrop({
  reducedMotion,
  activeIndex,
}: FayolAnimatedBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeIdxRef = useRef(activeIndex);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const auraY = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const wheelY = useTransform(scrollYProgress, [0, 1], [150, -150]);

  useEffect(() => {
    activeIdxRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999, active: false };

    const equations: FloatingEquation[] = [];
    const chainNodes: ChainNode[] = [];

    const buildScene = () => {
      equations.length = 0;
      chainNodes.length = 0;

      // 14 Scalar Chain / Centralization nodes spanning smoothly across the section
      for (let i = 0; i < 14; i += 1) {
        const progress = i / 13;
        const bx = width * (0.06 + progress * 0.88);
        const by =
          height * (0.52 + Math.sin(progress * Math.PI * 2.2) * 0.24 + (i % 2 === 0 ? -0.06 : 0.06));
        chainNodes.push({
          baseX: bx,
          baseY: by,
          x: bx,
          y: by,
          phase: i * 0.55,
          step: String(i + 1).padStart(2, "0"),
        });
      }

      // Floating Equation 14 & Fayol conceptual tokens
      const eqCount = width < 640 ? 7 : EQUATION_GLYPHS.length;
      for (let i = 0; i < eqCount; i += 1) {
        const angle = (i * 2.1) % (Math.PI * 2);
        const speed = 0.14 + (i % 3) * 0.05;
        equations.push({
          x: ((i * 83 + 17) % 100) * 0.01 * width,
          y: ((i * 59 + 11) % 100) * 0.01 * height,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          label: EQUATION_GLYPHS[i % EQUATION_GLYPHS.length],
          phase: i * 0.8,
          isGold: i % 3 === 0,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene();
    };

    resize();

    const drawFrame = (timeMs: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeMs * 0.001;
      const currentActive = activeIdxRef.current;

      // Update 14 Scalar Chain node positions
      for (let i = 0; i < chainNodes.length; i += 1) {
        const node = chainNodes[i];
        if (reducedMotion) {
          node.x = node.baseX;
          node.y = node.baseY;
        } else {
          node.x = node.baseX + Math.cos(t * 0.7 + node.phase) * 14;
          node.y = node.baseY + Math.sin(t * 0.9 + node.phase) * 16;
        }
      }

      // Draw Scalar Chain sequential links (01 -> 02 -> ... -> 14) + Centralization hub links
      const hubX = width * 0.5;
      const hubY = height * 0.52;
      for (let i = 0; i < chainNodes.length; i += 1) {
        const node = chainNodes[i];
        const isCurrent = i === currentActive;

        // Hub spoke (Centralization)
        ctx.strokeStyle = isCurrent
          ? "rgba(255, 202, 32, 0.24)"
          : "rgba(56, 187, 208, 0.08)";
        ctx.lineWidth = isCurrent ? 1.2 : 0.75;
        ctx.beginPath();
        ctx.moveTo(hubX, hubY);
        ctx.lineTo(node.x, node.y);
        ctx.stroke();

        // Sequential Scalar Chain edge
        if (i < chainNodes.length - 1) {
          const next = chainNodes[i + 1];
          const edgeHot = i === currentActive || i + 1 === currentActive;
          ctx.strokeStyle = edgeHot
            ? "rgba(255, 202, 32, 0.42)"
            : "rgba(148, 197, 255, 0.16)";
          ctx.lineWidth = edgeHot ? 1.5 : 1;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(next.x, next.y);
          ctx.stroke();
        }

        // Pointer link illumination
        if (pointer.active && !reducedMotion) {
          const dist = Math.hypot(pointer.x - node.x, pointer.y - node.y);
          if (dist < 185) {
            const alpha = (1 - dist / 185) * 0.42;
            ctx.strokeStyle = `rgba(255, 202, 32, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Draw 14 Scalar Chain numbered nodes
      ctx.font = '600 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < chainNodes.length; i += 1) {
        const node = chainNodes[i];
        const isCurrent = i === currentActive;
        const glowRadius = isCurrent ? 14 : 7;

        ctx.fillStyle = isCurrent
          ? "rgba(255, 202, 32, 0.25)"
          : "rgba(56, 187, 208, 0.12)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isCurrent ? "#FFCA20" : "rgba(180, 198, 224, 0.65)";
        ctx.beginPath();
        ctx.arc(node.x, node.y, isCurrent ? 3.5 : 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isCurrent
          ? "rgba(255, 220, 110, 0.9)"
          : "rgba(148, 163, 184, 0.45)";
        ctx.fillText(node.step, node.x, node.y - 12);
      }

      // Update & draw drifting Equation 14 + Fayol management tokens
      ctx.font = '500 12px ui-monospace, SFMono-Regular, Menlo, monospace';
      for (let i = 0; i < equations.length; i += 1) {
        const eq = equations[i];
        if (!reducedMotion) {
          eq.x += eq.vx;
          eq.y += eq.vy;
          if (eq.x < -60) eq.x = width + 60;
          if (eq.x > width + 60) eq.x = -60;
          if (eq.y < -20) eq.y = height + 20;
          if (eq.y > height + 20) eq.y = -20;
        }
        const breath = reducedMotion ? 1 : 0.75 + 0.25 * Math.sin(t * 1.1 + eq.phase);
        ctx.fillStyle = eq.isGold
          ? `rgba(255, 202, 32, ${(0.22 * breath).toFixed(3)})`
          : `rgba(186, 210, 240, ${(0.18 * breath).toFixed(3)})`;
        ctx.fillText(eq.label, eq.x, eq.y);
      }
    };

    const loop = (timeMs: number) => {
      if (isVisible) drawFrame(timeMs);
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    drawFrame(0);
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    const parent = canvas.parentElement;
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);
    parent?.addEventListener("pointermove", onPointerMove);
    parent?.addEventListener("pointerleave", onPointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      parent?.removeEventListener("pointermove", onPointerMove);
      parent?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reducedMotion]);

  const activeDial = DIAL_ANGLES[activeIndex % 14] ?? DIAL_ANGLES[0];
  const rayX = activeDial.x2;
  const rayY = activeDial.y2;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#060E1F]"
    >
      {/* Subtle drifting royal-blue and canvas-teal aura fields with scroll depth */}
      <m.div
        style={reducedMotion ? undefined : { y: auraY }}
        className="absolute -inset-x-0 -inset-y-28 will-change-transform"
      >
        <div
          className={
            reducedMotion
              ? "absolute -top-28 -left-24 h-[440px] w-[440px] rounded-full opacity-25 blur-3xl"
              : "eq14-aurora-a absolute -top-28 -left-24 h-[440px] w-[440px] rounded-full opacity-30 blur-3xl"
          }
          style={{ background: "radial-gradient(circle, #244F91 0%, transparent 70%)" }}
        />
        <div
          className={
            reducedMotion
              ? "absolute -right-24 bottom-0 h-[460px] w-[460px] rounded-full opacity-25 blur-3xl"
              : "eq14-aurora-b absolute -right-24 bottom-0 h-[460px] w-[460px] rounded-full opacity-30 blur-3xl"
          }
          style={{ background: "radial-gradient(circle, #087F82 0%, transparent 70%)" }}
        />
      </m.div>

      {/* Precision 14-Principle Orbital Wheel synced to active card + scroll parallax */}
      <m.div
        style={reducedMotion ? undefined : { y: wheelY }}
        className="absolute -inset-x-0 -inset-y-40 will-change-transform"
      >
        <svg
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full opacity-70"
        >
        <g transform="translate(500 500)">
          <circle
            r={390}
            fill="none"
            stroke="rgba(56, 187, 208, 0.2)"
            strokeWidth={1.2}
            strokeDasharray="10 12"
            className={reducedMotion ? undefined : "eq14-orbit-cw"}
          />
          <circle
            r={295}
            fill="none"
            stroke="rgba(255, 202, 32, 0.24)"
            strokeWidth={1.3}
            strokeDasharray="28 16"
            className={reducedMotion ? undefined : "eq14-orbit-ccw"}
          />
          <circle
            r={165}
            fill="none"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth={1}
          />

          {/* 14 Principle radial spokes around the Equation 14 wheel */}
          {DIAL_ANGLES.map((spoke) => {
            const active = spoke.idx === activeIndex;
            return (
              <g key={spoke.step}>
                <line
                  x1={spoke.x1}
                  y1={spoke.y1}
                  x2={spoke.x2}
                  y2={spoke.y2}
                  stroke={active ? "rgba(255, 202, 32, 0.65)" : "rgba(148, 163, 184, 0.14)"}
                  strokeWidth={active ? 1.8 : 0.8}
                />
                <circle
                  cx={spoke.x2}
                  cy={spoke.y2}
                  r={active ? 5 : 2.5}
                  fill={active ? "#FFCA20" : "rgba(148, 197, 255, 0.4)"}
                />
              </g>
            );
          })}

          {/* Smooth live indicator ray pointing to the active principle */}
          <line
            x1={0}
            y1={0}
            x2={rayX}
            y2={rayY}
            stroke="rgba(255, 202, 32, 0.35)"
            strokeWidth={2}
            style={{ transition: "all 0.65s cubic-bezier(0.22, 1, 0.36, 1)" }}
          />

          {/* Subtle Equation 14 center emblem */}
          <text
            x={0}
            y={6}
            textAnchor="middle"
            fill="rgba(255, 202, 32, 0.13)"
            fontSize="58"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            letterSpacing="4"
          >
            EQ·14
          </text>
        </g>
      </svg>
      </m.div>

      {/* Scalar Chain + Mathematical Equation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Contrast vignette behind frosted cards */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#060E1F]/65 via-transparent to-[#060E1F]/80" />
    </div>
  );
}
