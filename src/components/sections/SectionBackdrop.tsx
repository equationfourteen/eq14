"use client";

import React from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

export type SectionBackdropTheme =
  | "hero"
  | "about-capabilities"
  | "divisions-dual"
  | "faq-home"
  | "faq-training"
  | "faq-canvas"
  | "final-cta"
  | "training-hero"
  | "training-tracks"
  | "training-matrix"
  | "methodology"
  | "canvas-hero"
  | "canvas-events"
  | "idea-to-execute"
  | "catalog"
  | "contact"
  | "footer";

interface SectionBackdropProps {
  theme: SectionBackdropTheme;
  tone?: "training" | "canvas";
  activeIndex?: number;
  accentColor?: string;
  className?: string;
}

const FIVE_STAGE_ANGLES = Array.from({ length: 5 }, (_, i) => {
  const angleDeg = -90 + i * 72;
  const angleRad = (angleDeg * Math.PI) / 180;
  return { idx: i, angleRad };
});

export function SectionBackdrop({
  theme,
  tone = "training",
  activeIndex = 0,
  accentColor,
  className,
}: SectionBackdropProps) {
  const reducedMotion = useReducedMotion();

  const orbA = reducedMotion ? "" : "eq14-aurora-a";
  const orbB = reducedMotion ? "" : "eq14-aurora-b";
  const spinCW = reducedMotion ? undefined : "eq14-orbit-cw";
  const spinCCW = reducedMotion ? undefined : "eq14-orbit-ccw";
  const spinSlow = reducedMotion ? undefined : "eq14-orbit-cw-slow";
  const dashFlow = reducedMotion ? undefined : "eq14-dash-flow";
  const softPulse = reducedMotion ? undefined : "eq14-soft-pulse";

  if (theme === "hero") {
    return (
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute -top-20 left-1/4 h-72 w-72 rounded-full opacity-20 blur-3xl", orbA)}
          style={{ background: "radial-gradient(circle, #38BBD0 0%, transparent 70%)" }}
        />
        <div
          className={cn("absolute right-10 bottom-12 h-80 w-80 rounded-full opacity-15 blur-3xl", orbB)}
          style={{ background: "radial-gradient(circle, #FFCA20 0%, transparent 70%)" }}
        />
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          className="hidden h-full w-full opacity-30 sm:block"
        >
          <circle
            cx="1160"
            cy="380"
            r="280"
            fill="none"
            stroke="rgba(56, 187, 208, 0.22)"
            strokeWidth="1"
            strokeDasharray="8 14"
            className={spinCW}
          />
          <circle
            cx="1160"
            cy="380"
            r="210"
            fill="none"
            stroke="rgba(255, 202, 32, 0.18)"
            strokeWidth="1"
            strokeDasharray="24 18"
            className={spinCCW}
          />
          <line
            x1="0"
            y1="799"
            x2="1440"
            y2="799"
            stroke="url(#heroHorizonGrad)"
            strokeWidth="1.5"
          />
          <defs>
            <linearGradient id="heroHorizonGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,202,32,0)" />
              <stop offset="45%" stopColor="rgba(255,202,32,0.45)" />
              <stop offset="75%" stopColor="rgba(56,187,208,0.4)" />
              <stop offset="100%" stopColor="rgba(56,187,208,0)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (theme === "about-capabilities") {
    return (
      <div
        aria-hidden="true"
        className={cn("texture-home-grid pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute -top-24 -left-16 h-80 w-80 rounded-full opacity-20 blur-3xl", orbA)}
          style={{ background: "radial-gradient(circle, #367DEB 0%, transparent 72%)" }}
        />
        <div
          className={cn("absolute right-8 -bottom-24 h-80 w-80 rounded-full opacity-20 blur-3xl", orbB)}
          style={{ background: "radial-gradient(circle, #087F82 0%, transparent 72%)" }}
        />
        <svg
          viewBox="0 0 1200 520"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          <g transform="translate(940 250)">
            <circle
              r="240"
              fill="none"
              stroke="rgba(36, 79, 145, 0.1)"
              strokeWidth="1.2"
              strokeDasharray="10 14"
              className={spinSlow}
            />
            <circle
              r="175"
              fill="none"
              stroke="rgba(8, 127, 130, 0.12)"
              strokeWidth="1"
              strokeDasharray="22 14"
              className={spinCCW}
            />
            <circle
              r="110"
              fill="none"
              stroke="rgba(255, 202, 32, 0.28)"
              strokeWidth="1.2"
              className={softPulse}
            />
          </g>
          <path
            d="M -60 440 Q 420 260 1260 410"
            fill="none"
            stroke="rgba(36, 79, 145, 0.1)"
            strokeWidth="1.2"
            strokeDasharray="8 10"
            className={dashFlow}
          />
        </svg>
      </div>
    );
  }

  if (theme === "divisions-dual") {
    return (
      <div
        aria-hidden="true"
        className={cn("texture-training-dots pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        {/* Left aura: Division 01 Training Blue */}
        <div
          className={cn("absolute -top-24 -left-12 h-80 w-80 rounded-full opacity-20 blur-3xl", orbA)}
          style={{ background: "radial-gradient(circle, #367DEB 0%, transparent 70%)" }}
        />
        {/* Right aura: Division 02 Canvas Teal */}
        <div
          className={cn("absolute right-4 -bottom-24 h-80 w-80 rounded-full opacity-20 blur-3xl", orbB)}
          style={{ background: "radial-gradient(circle, #12A88A 0%, transparent 70%)" }}
        />
        {/* Center gold convergence highlight */}
        <div
          className={cn("absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-3xl", softPulse)}
          style={{ background: "radial-gradient(circle, #FFCA20 0%, transparent 72%)" }}
        />
        <svg
          viewBox="0 0 1200 440"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          {/* Twin orbital pillars bridging Corporate Training & Corporate Canvas */}
          <circle
            cx="290"
            cy="240"
            r="190"
            fill="none"
            stroke="rgba(54, 125, 235, 0.14)"
            strokeWidth="1.2"
            strokeDasharray="10 12"
            className={spinCW}
          />
          <circle
            cx="910"
            cy="240"
            r="190"
            fill="none"
            stroke="rgba(18, 168, 138, 0.14)"
            strokeWidth="1.2"
            strokeDasharray="10 12"
            className={spinCCW}
          />
          <path
            d="M 290 240 C 480 120, 720 360, 910 240"
            fill="none"
            stroke="url(#divisionsBridgeGrad)"
            strokeWidth="1.4"
            strokeDasharray="8 10"
            className={dashFlow}
          />
          <defs>
            <linearGradient id="divisionsBridgeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(54,125,235,0.35)" />
              <stop offset="50%" stopColor="rgba(255,202,32,0.55)" />
              <stop offset="100%" stopColor="rgba(18,168,138,0.35)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (theme === "faq-home" || theme === "faq-training" || theme === "faq-canvas") {
    const palette =
      theme === "faq-training"
        ? {
            texture: "texture-training-dots",
            c1: "#367DEB",
            c2: "#F29A38",
            ring: "rgba(36, 79, 145, 0.12)",
            ring2: "rgba(242, 154, 56, 0.18)",
          }
        : theme === "faq-canvas"
          ? {
              texture: "texture-canvas-grid",
              c1: "#087F82",
              c2: "#C5A66A",
              ring: "rgba(8, 127, 130, 0.12)",
              ring2: "rgba(197, 166, 106, 0.22)",
            }
          : {
              texture: "texture-home-grid",
              c1: "#244F91",
              c2: "#FFCA20",
              ring: "rgba(16, 27, 51, 0.09)",
              ring2: "rgba(255, 202, 32, 0.22)",
            };

    return (
      <div
        aria-hidden="true"
        className={cn(palette.texture, "pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute -top-20 -right-12 h-72 w-72 rounded-full opacity-18 blur-3xl", orbA)}
          style={{ background: `radial-gradient(circle, ${palette.c1} 0%, transparent 72%)` }}
        />
        <div
          className={cn("absolute -bottom-24 left-8 h-72 w-72 rounded-full opacity-15 blur-3xl", orbB)}
          style={{ background: `radial-gradient(circle, ${palette.c2} 0%, transparent 72%)` }}
        />
        <svg
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-60"
        >
          <g transform="translate(1030 140)">
            <circle
              r="180"
              fill="none"
              stroke={palette.ring}
              strokeWidth="1.2"
              strokeDasharray="12 14"
              className={spinSlow}
            />
            <circle
              r="120"
              fill="none"
              stroke={palette.ring2}
              strokeWidth="1.2"
              strokeDasharray="6 10"
              className={spinCCW}
            />
          </g>
        </svg>
      </div>
    );
  }

  if (theme === "final-cta") {
    return (
      <div
        aria-hidden="true"
        className={cn("texture-dark-dots pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute -top-28 left-1/4 h-80 w-80 rounded-full opacity-30 blur-3xl", orbA)}
          style={{ background: "radial-gradient(circle, #244F91 0%, transparent 70%)" }}
        />
        <div
          className={cn("absolute right-1/4 -bottom-28 h-80 w-80 rounded-full opacity-25 blur-3xl", orbB)}
          style={{ background: "radial-gradient(circle, #087F82 0%, transparent 70%)" }}
        />
        <div
          className={cn("absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-3xl", softPulse)}
          style={{ background: "radial-gradient(circle, #FFCA20 0%, transparent 70%)" }}
        />
        <svg
          viewBox="0 0 1200 460"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          <g transform="translate(600 440)">
            <circle
              r="360"
              fill="none"
              stroke="rgba(56, 187, 208, 0.16)"
              strokeWidth="1.2"
              strokeDasharray="10 14"
              className={spinSlow}
            />
            <circle
              r="260"
              fill="none"
              stroke="rgba(255, 202, 32, 0.2)"
              strokeWidth="1.2"
              strokeDasharray="24 16"
              className={spinCCW}
            />
          </g>
          <path
            d="M 40 340 Q 600 180 1160 340"
            fill="none"
            stroke="rgba(255, 202, 32, 0.22)"
            strokeWidth="1.2"
            strokeDasharray="8 12"
            className={dashFlow}
          />
        </svg>
      </div>
    );
  }

  if (theme === "training-hero") {
    return (
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute -top-24 right-0 hidden h-[440px] w-[440px] rounded-full opacity-22 blur-3xl lg:block", orbA)}
          style={{ background: "radial-gradient(circle, #367DEB 0%, transparent 70%)" }}
        />
        <div
          className={cn("absolute bottom-0 left-1/4 hidden h-[340px] w-[340px] rounded-full opacity-18 blur-3xl lg:block", orbB)}
          style={{ background: "radial-gradient(circle, #F29A38 0%, transparent 70%)" }}
        />
        <div
          className={cn("absolute top-1/3 left-10 hidden h-64 w-64 rounded-full opacity-14 blur-3xl lg:block", softPulse)}
          style={{ background: "radial-gradient(circle, #8C78C9 0%, transparent 70%)" }}
        />
        {/* 3 concentric capability rings echoing Leadership, Communication, and AI & Digital */}
        <svg
          viewBox="0 0 1200 720"
          preserveAspectRatio="xMidYMid slice"
          className="hidden h-full w-full opacity-45 lg:block"
        >
          <g transform="translate(860 360)">
            <circle
              r="300"
              fill="none"
              stroke="rgba(36, 79, 145, 0.14)"
              strokeWidth="1.3"
              strokeDasharray="16 14"
              className={spinCW}
            />
            <circle
              r="240"
              fill="none"
              stroke="rgba(242, 154, 56, 0.18)"
              strokeWidth="1.3"
              strokeDasharray="24 14"
              className={spinCCW}
            />
            <circle
              r="180"
              fill="none"
              stroke="rgba(140, 120, 201, 0.16)"
              strokeWidth="1.2"
              strokeDasharray="10 12"
              className={spinSlow}
            />
          </g>
        </svg>
      </div>
    );
  }

  if (theme === "training-tracks") {
    const trackGlow = accentColor || "#244F91";
    return (
      <div
        aria-hidden="true"
        className={cn("texture-training-dots pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute -top-24 right-8 h-80 w-80 rounded-full opacity-16 blur-3xl transition-colors duration-500", orbA)}
          style={{ background: `radial-gradient(circle, ${trackGlow} 0%, transparent 72%)` }}
        />
        <div
          className={cn("absolute -bottom-24 -left-10 h-72 w-72 rounded-full opacity-14 blur-3xl", orbB)}
          style={{ background: "radial-gradient(circle, #F29A38 0%, transparent 72%)" }}
        />
        <svg
          viewBox="0 0 1200 540"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-45"
        >
          <path
            d="M -40 420 Q 340 310 680 390 T 1260 270"
            fill="none"
            stroke="rgba(36, 79, 145, 0.14)"
            strokeWidth="1.4"
            strokeDasharray="10 12"
            className={dashFlow}
          />
          <path
            d="M -40 460 Q 380 350 740 430 T 1260 320"
            fill="none"
            stroke="rgba(242, 154, 56, 0.16)"
            strokeWidth="1.2"
            strokeDasharray="6 14"
            className={dashFlow}
          />
        </svg>
      </div>
    );
  }

  if (theme === "training-matrix") {
    return (
      <div
        aria-hidden="true"
        className={cn("texture-training-dots pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute top-8 -left-16 h-72 w-72 rounded-full opacity-14 blur-3xl", orbA)}
          style={{ background: "radial-gradient(circle, #367DEB 0%, transparent 72%)" }}
        />
        <div
          className={cn("absolute right-0 bottom-8 h-80 w-80 rounded-full opacity-14 blur-3xl", orbB)}
          style={{ background: "radial-gradient(circle, #8C78C9 0%, transparent 72%)" }}
        />
        <svg
          viewBox="0 0 1200 540"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-45"
        >
          <g transform="translate(1040 120)">
            <circle
              r="170"
              fill="none"
              stroke="rgba(54, 125, 235, 0.14)"
              strokeWidth="1.2"
              strokeDasharray="14 10"
              className={spinCW}
            />
            <circle
              r="115"
              fill="none"
              stroke="rgba(242, 154, 56, 0.18)"
              strokeWidth="1.2"
              strokeDasharray="8 12"
              className={spinCCW}
            />
          </g>
        </svg>
      </div>
    );
  }

  if (theme === "methodology") {
    const isTraining = tone === "training";
    const glow1 = isTraining ? "#367DEB" : "#12A88A";
    const glow2 = isTraining ? "#F29A38" : "#C5A66A";
    const activeNode = FIVE_STAGE_ANGLES[activeIndex % 5] ?? FIVE_STAGE_ANGLES[0];
    const rayX = Math.cos(activeNode.angleRad) * 280;
    const rayY = Math.sin(activeNode.angleRad) * 280;

    return (
      <div
        aria-hidden="true"
        className={cn("texture-dark-dots pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute -top-24 right-12 h-80 w-80 rounded-full opacity-35 blur-3xl", orbA)}
          style={{ background: `radial-gradient(circle, ${glow1} 0%, transparent 70%)` }}
        />
        <div
          className={cn("absolute -bottom-24 left-12 h-80 w-80 rounded-full opacity-25 blur-3xl", orbB)}
          style={{ background: `radial-gradient(circle, ${glow2} 0%, transparent 70%)` }}
        />

        {/* 5-Stage Continuous Learning & Delivery Cycle Wheel */}
        <svg
          viewBox="0 0 1200 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          <g transform="translate(950 280)">
            <circle
              r="280"
              fill="none"
              stroke={isTraining ? "rgba(255,255,255,0.14)" : "rgba(167,228,209,0.16)"}
              strokeWidth="1.2"
              strokeDasharray="12 12"
              className={spinCW}
            />
            <circle
              r="200"
              fill="none"
              stroke={isTraining ? "rgba(242,154,56,0.28)" : "rgba(197,166,106,0.28)"}
              strokeWidth="1.4"
              strokeDasharray="30 16"
              className={spinCCW}
            />
            {FIVE_STAGE_ANGLES.map((pt) => {
              const cx = Math.cos(pt.angleRad) * 280;
              const cy = Math.sin(pt.angleRad) * 280;
              const hot = pt.idx === activeIndex % 5;
              return (
                <circle
                  key={pt.idx}
                  cx={cx}
                  cy={cy}
                  r={hot ? 6 : 3}
                  fill={hot ? "#FFCA20" : "rgba(255,255,255,0.35)"}
                />
              );
            })}
            <line
              x1={0}
              y1={0}
              x2={rayX}
              y2={rayY}
              stroke="rgba(255, 202, 32, 0.35)"
              strokeWidth="1.8"
              style={{ transition: "all 0.55s cubic-bezier(0.22, 1, 0.36, 1)" }}
            />
          </g>
        </svg>
      </div>
    );
  }

  if (theme === "canvas-hero") {
    return (
      <div
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute top-12 left-1/3 h-80 w-80 rounded-full opacity-20 blur-3xl", orbA)}
          style={{ background: "radial-gradient(circle, #12A88A 0%, transparent 72%)" }}
        />
        <div
          className={cn("absolute right-12 bottom-10 h-72 w-72 rounded-full opacity-18 blur-3xl", orbB)}
          style={{ background: "radial-gradient(circle, #C5A66A 0%, transparent 72%)" }}
        />
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          className="hidden h-full w-full opacity-30 sm:block"
        >
          <g transform="translate(1150 420)">
            <circle
              r="260"
              fill="none"
              stroke="rgba(167, 228, 209, 0.25)"
              strokeWidth="1"
              strokeDasharray="10 14"
              className={spinSlow}
            />
            <circle
              r="185"
              fill="none"
              stroke="rgba(197, 166, 106, 0.24)"
              strokeWidth="1"
              strokeDasharray="20 14"
              className={spinCCW}
            />
          </g>
        </svg>
      </div>
    );
  }

  if (theme === "canvas-events") {
    return (
      <div
        aria-hidden="true"
        className={cn("texture-canvas-grid pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute -top-24 left-12 h-80 w-80 rounded-full opacity-18 blur-3xl", orbA)}
          style={{ background: "radial-gradient(circle, #12A88A 0%, transparent 72%)" }}
        />
        <div
          className={cn("absolute right-6 bottom-12 h-80 w-80 rounded-full opacity-16 blur-3xl", orbB)}
          style={{ background: "radial-gradient(circle, #C5A66A 0%, transparent 72%)" }}
        />
        <svg
          viewBox="0 0 1200 720"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          <g transform="translate(1060 560)">
            <circle
              r="230"
              fill="none"
              stroke="rgba(8, 127, 130, 0.14)"
              strokeWidth="1.2"
              strokeDasharray="14 10"
              className={spinCW}
            />
            <circle
              r="160"
              fill="none"
              stroke="rgba(197, 166, 106, 0.22)"
              strokeWidth="1.2"
              strokeDasharray="22 14"
              className={spinCCW}
            />
          </g>
          <path
            d="M -40 520 C 320 460, 740 620, 1240 480"
            fill="none"
            stroke="rgba(8, 127, 130, 0.14)"
            strokeWidth="1.2"
            strokeDasharray="8 12"
            className={dashFlow}
          />
        </svg>
      </div>
    );
  }

  if (theme === "idea-to-execute") {
    const isCanvas = tone === "canvas";
    const c1 = isCanvas ? "#12A88A" : "#367DEB";
    const c2 = isCanvas ? "#C5A66A" : "#F29A38";
    const activeX = 180 + (activeIndex % 5) * 210;

    return (
      <div
        aria-hidden="true"
        className={cn("texture-canvas-dark-grid pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute -top-24 left-10 h-80 w-80 rounded-full opacity-28 blur-3xl", orbA)}
          style={{ background: `radial-gradient(circle, ${c1} 0%, transparent 72%)` }}
        />
        <div
          className={cn("absolute right-8 -bottom-24 h-80 w-80 rounded-full opacity-24 blur-3xl", orbB)}
          style={{ background: `radial-gradient(circle, ${c2} 0%, transparent 72%)` }}
        />
        {/* 5-Stage Ideate -> Execute progression wave synced to active stage */}
        <svg
          viewBox="0 0 1200 520"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          <path
            d="M 60 220 C 280 140, 480 300, 700 200 C 900 110, 1060 220, 1160 160"
            fill="none"
            stroke={isCanvas ? "rgba(167,228,209,0.22)" : "rgba(147,197,253,0.22)"}
            strokeWidth="1.5"
            strokeDasharray="10 10"
            className={dashFlow}
          />
          <circle
            cx={activeX}
            cy={200}
            r={130}
            fill="none"
            stroke={isCanvas ? "rgba(197,166,106,0.24)" : "rgba(242,154,56,0.24)"}
            strokeWidth="1.2"
            strokeDasharray="16 12"
            style={{ transition: "cx 0.55s cubic-bezier(0.22, 1, 0.36, 1)" }}
          />
        </svg>
      </div>
    );
  }

  if (theme === "catalog") {
    const isTraining = tone === "training";
    const glow = isTraining ? "#367DEB" : "#087F82";
    const texture = isTraining ? "texture-training-dots" : "texture-canvas-grid";
    return (
      <div
        aria-hidden="true"
        className={cn(texture, "pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute -top-20 right-16 h-72 w-72 rounded-full opacity-14 blur-3xl", orbA)}
          style={{ background: `radial-gradient(circle, ${glow} 0%, transparent 72%)` }}
        />
        <div
          className={cn("absolute -bottom-24 left-10 h-64 w-64 rounded-full opacity-12 blur-3xl", orbB)}
          style={{ background: "radial-gradient(circle, #FFCA20 0%, transparent 72%)" }}
        />
      </div>
    );
  }

  if (theme === "contact") {
    return (
      <div
        aria-hidden="true"
        className={cn("texture-home-grid pointer-events-none absolute inset-0 overflow-hidden", className)}
      >
        <div
          className={cn("absolute -top-24 right-0 h-80 w-80 rounded-full opacity-16 blur-3xl", orbA)}
          style={{ background: "radial-gradient(circle, #FFCA20 0%, transparent 70%)" }}
        />
        <div
          className={cn("absolute bottom-0 left-1/4 h-80 w-80 rounded-full opacity-14 blur-3xl", orbB)}
          style={{ background: "radial-gradient(circle, #367DEB 0%, transparent 70%)" }}
        />
        <svg
          viewBox="0 0 1200 700"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-45"
        >
          <g transform="translate(1040 160)">
            <circle
              r="200"
              fill="none"
              stroke="rgba(36, 79, 145, 0.1)"
              strokeWidth="1.2"
              strokeDasharray="10 14"
              className={spinSlow}
            />
          </g>
        </svg>
      </div>
    );
  }

  // "footer"
  return (
    <div
      aria-hidden="true"
      className={cn("texture-dark-dots pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div
        className={cn("absolute -top-20 left-12 h-72 w-72 rounded-full opacity-20 blur-3xl", orbA)}
        style={{ background: "radial-gradient(circle, #244F91 0%, transparent 72%)" }}
      />
      <div
        className={cn("absolute right-12 bottom-0 h-64 w-64 rounded-full opacity-18 blur-3xl", orbB)}
        style={{ background: "radial-gradient(circle, #087F82 0%, transparent 72%)" }}
      />
    </div>
  );
}
