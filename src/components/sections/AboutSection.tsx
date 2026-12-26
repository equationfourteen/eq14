"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, m, useMotionTemplate, useMotionValue } from "motion/react";
import {
  ArrowRight,
  Calendar,
  Sparkles,
} from "lucide-react";
import { SectionHeader } from "../ui/SectionHeader";
import { FayolAnimatedBackdrop } from "./FayolAnimatedBackdrop";
import { SectionBackdrop } from "./SectionBackdrop";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { EQ14_EASE, EQ14_VIEWPORT } from "@/lib/animations";
import {
  type PublicDocsCategory,
  type PublicDocsItem,
  resolvePublicMediaUrl,
  useLiveSiteData,
  usePublicContent,
} from "../providers/PublicContentProvider";
import { cn } from "@/lib/utils";
import { RichText } from "@/components/ui/RichText";

type IconProps = { className?: string };

function DivisionOfWorkIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4v5.5c0 1.4-1.1 2.5-2.5 2.5H4" />
      <path d="M12 20v-5.5c0-1.4 1.1-2.5 2.5-2.5H20" />
      <path d="M14.5 12H20" opacity={0} />
      <path d="M4 12h4.2" />
      <path d="M15.8 12H20" />
      <path d="M12 4v4.2" />
      <path d="M12 15.8V20" />
    </svg>
  );
}

function AuthorityScaleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 4v16" />
      <path d="M8 20h8" />
      <path d="M5 7h14" />
      <path d="M5 7l-2.5 6.5h5L5 7Z" />
      <path d="M19 7l-2.5 6.5h5L19 7Z" />
      <path d="M2.5 13.5a2.8 2.8 0 0 0 5 0" />
      <path d="M16.5 13.5a2.8 2.8 0 0 0 5 0" />
    </svg>
  );
}

function DisciplineBookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H12v15.5H5.5A2.5 2.5 0 0 0 3 21V5.5Z" />
      <path d="M21 5.5A2.5 2.5 0 0 0 18.5 3H12v15.5h6.5A2.5 2.5 0 0 1 21 21V5.5Z" />
      <path d="M15 8h3" />
      <path d="M15 11.5h3" />
    </svg>
  );
}

function PosterArrowRightIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m14 7 5 5-5 5" />
    </svg>
  );
}

function SubordinationArrowsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 12h18" />
      <path d="m17 9 4 3-4 3" />
      <path d="M4 6l15 12" />
      <path d="m15 18 4 0 0-4" />
      <path d="M4 18 19 6" />
      <path d="m15 6 4 0 0 4" />
      <path d="m11 4 4 16" />
      <path d="m11 20 4-16" />
    </svg>
  );
}

function RemunerationIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.5v11" />
      <path d="M14.8 9.2c0-1.1-1.2-1.9-2.8-1.9s-2.8.8-2.8 1.9c0 1.2 1.1 1.7 2.8 2.1 1.7.4 2.8.9 2.8 2.2 0 1.2-1.2 2-2.8 2s-2.8-.8-2.8-2" />
    </svg>
  );
}

function CentralizationMeshIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.65} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 18h14" />
      <path d="M8 12h11" />
      <path d="M12 6h7" />
      <path d="M12 6v12" />
      <path d="M19 6v12" />
      <path d="M8 12v6" />
      <path d="M5 18 12 6l7 12" />
      <path d="M8 12l4 6" />
      <circle cx="12" cy="6" r="1.1" fill="currentColor" />
      <circle cx="19" cy="6" r="1.1" fill="currentColor" />
      <circle cx="8" cy="12" r="1.1" fill="currentColor" />
      <circle cx="12" cy="12" r="1.1" fill="currentColor" />
      <circle cx="19" cy="12" r="1.1" fill="currentColor" />
      <circle cx="5" cy="18" r="1.1" fill="currentColor" />
      <circle cx="8" cy="18" r="1.1" fill="currentColor" />
      <circle cx="12" cy="18" r="1.1" fill="currentColor" />
      <circle cx="19" cy="18" r="1.1" fill="currentColor" />
    </svg>
  );
}

function ScalarChainIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M10 13a4 4 0 0 0 5.66.04l2.83-2.83a4 4 0 0 0-5.66-5.66l-1.5 1.5" />
      <path d="M14 11a4 4 0 0 0-5.66-.04l-2.83 2.83a4 4 0 0 0 5.66 5.66l1.5-1.5" />
    </svg>
  );
}

function OrderLinesIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M6 7h12" />
      <path d="M4 12h16" />
      <path d="M6 17h12" />
    </svg>
  );
}

function EquityDeskIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M3 8h18" />
      <path d="M5 8v12" />
      <path d="M19 8v12" />
      <path d="M9.5 8v12" />
      <path d="M14.5 8v12" />
      <path d="M5 13h4.5" />
      <path d="M14.5 13H19" />
      <path d="M9.5 14h5" />
      <path d="M6.5 8V5h5v3" />
    </svg>
  );
}

function StabilityClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 1.5" />
      <path d="M12 4.5v1" />
      <path d="M12 18.5v1" />
      <path d="M4.5 12h1" />
      <path d="M18.5 12h1" />
    </svg>
  );
}

function InitiativeBulbIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.85} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 17.5h6" />
      <path d="M9.5 20h5" />
      <path d="M12 3a6 6 0 0 0-3.8 10.65c.65.54 1.05 1.32 1.13 2.15h5.34c.08-.83.48-1.61 1.13-2.15A6 6 0 0 0 12 3Z" />
      <path d="M12 15.8V11m0 0-2-2m2 2 2-2" />
    </svg>
  );
}

function EspritHandshakeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m11 17 2 2a1.4 1.4 0 0 0 2-2l-1.5-1.5" />
      <path d="m14 14 2 2a1.4 1.4 0 0 0 2-2l-3.5-3.5a2 2 0 0 0-2.8 0l-.7.7a1.5 1.5 0 0 1-2.1 0 1.5 1.5 0 0 1 0-2.1L11.5 6.5a2.5 2.5 0 0 1 3.5 0l3.5 3.5" />
      <path d="M2.5 9.5 6 6l2.5 2.5-3.5 3.5Z" />
      <path d="m21.5 9.5-3.5-3.5-2.5 2.5 3.5 3.5Z" />
      <path d="m5.5 12.5 4.5 4.5a1.4 1.4 0 0 0 2-2" />
      <path d="m8 15 1.5 1.5a1.4 1.4 0 0 0 2-2" />
    </svg>
  );
}

interface FayolPrinciple {
  step: string;
  title: string;
  icon: React.ComponentType<IconProps>;
}

const FAYOL_ICONS: Array<React.ComponentType<IconProps>> = [
  DivisionOfWorkIcon,
  AuthorityScaleIcon,
  DisciplineBookIcon,
  PosterArrowRightIcon,
  PosterArrowRightIcon,
  SubordinationArrowsIcon,
  RemunerationIcon,
  CentralizationMeshIcon,
  ScalarChainIcon,
  OrderLinesIcon,
  EquityDeskIcon,
  StabilityClockIcon,
  InitiativeBulbIcon,
  EspritHandshakeIcon,
];

const DOC_BADGE_TONE: Record<PublicDocsCategory, string> = {
  Article: "border-[#244F91]/25 bg-[#244F91]/8 text-[#244F91]",
  Blog: "border-[#087F82]/25 bg-[#087F82]/8 text-[#087F82]",
  News: "border-[#101B33]/20 bg-[#101B33]/6 text-[#101B33]",
  Achievement: "border-[#FFCA20]/50 bg-[#FFCA20]/18 text-[#735922]",
  Update: "border-emerald-600/25 bg-emerald-600/10 text-emerald-700",
};

function formatTickerDate(raw: string): string {
  if (!raw) return "Recent";
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function extractFirstBodyImage(content: string): string {
  const raw = String(content || "");
  const htmlMatch = /<img\b[^>]*?\bsrc\s*=\s*(['"])([^'"]+)\1/i.exec(raw);
  if (htmlMatch?.[2]) return htmlMatch[2].trim();
  const mdMatch = /!\[[^\]]*\]\(([^)]+)\)/.exec(raw);
  if (mdMatch?.[1]) return mdMatch[1].trim();
  return "";
}

interface UpdateShowcaseSlide {
  key: string;
  doc: PublicDocsItem;
  imageUrl: string;
  isImageOnly: boolean;
  caption: string;
}

function buildUpdateSlides(docs: PublicDocsItem[]): UpdateShowcaseSlide[] {
  const slides: UpdateShowcaseSlide[] = [];
  for (const doc of docs) {
    const galleryCaptionMap = new Map<string, string>();
    const rawUrls: string[] = [];

    if (doc.coverImageUrl?.trim()) {
      rawUrls.push(doc.coverImageUrl.trim());
    }
    if (Array.isArray(doc.galleryImages)) {
      for (const g of doc.galleryImages) {
        if (g?.url?.trim()) {
          const resolved = resolvePublicMediaUrl(g.url.trim());
          if (resolved && g.caption?.trim()) {
            galleryCaptionMap.set(resolved, g.caption.trim());
          }
          rawUrls.push(g.url.trim());
        }
      }
    }
    const bodyImg = extractFirstBodyImage(doc.content);
    if (bodyImg) {
      rawUrls.push(bodyImg);
    }

    const uniqueImages = Array.from(
      new Set(rawUrls.map((u) => resolvePublicMediaUrl(u)).filter(Boolean))
    );
    const hasWrittenText = Boolean(doc.title.trim() || doc.summary.trim());

    if (uniqueImages.length === 0) {
      slides.push({
        key: `${doc.id}-text`,
        doc,
        imageUrl: "",
        isImageOnly: false,
        caption: "",
      });
      continue;
    }

    uniqueImages.forEach((imgUrl, idx) => {
      slides.push({
        key: `${doc.id}-img-${idx}`,
        doc,
        imageUrl: imgUrl,
        isImageOnly: doc.category === "Update" && !hasWrittenText,
        caption: galleryCaptionMap.get(imgUrl) || "",
      });
    });
  }
  return slides;
}

export function AboutSection({ initialDocs }: { initialDocs?: PublicDocsItem[] } = {}) {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const [activePrincipleIdx, setActivePrincipleIdx] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [updatesPaused, setUpdatesPaused] = useState(false);

  const fayolPointerX = useMotionValue(50);
  const fayolPointerY = useMotionValue(50);
  const fayolSpotlightBg = useMotionTemplate`radial-gradient(360px circle at ${fayolPointerX}% ${fayolPointerY}%, rgba(255, 202, 32, 0.11), transparent 65%)`;

  const handleFayolPointerMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    fayolPointerX.set(((event.clientX - rect.left) / rect.width) * 100);
    fayolPointerY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  const {
    siteContent: { about },
    docs: liveDocs,
  } = usePublicContent();
  const docs = useMemo(
    () => (liveDocs.length > 0 ? liveDocs : (initialDocs ?? [])),
    [liveDocs, initialDocs]
  );
  const { ui: uiContent } = useLiveSiteData();

  const fayolPrinciples = useMemo<FayolPrinciple[]>(
    () =>
      uiContent.fayolSection.principles.map((principle, idx) => ({
        step: principle.step,
        title: principle.title,
        icon: FAYOL_ICONS[idx] ?? DivisionOfWorkIcon,
      })),
    [uiContent.fayolSection.principles]
  );

  useEffect(() => {
    if (reducedMotion || hoverPaused || fayolPrinciples.length === 0) return;
    const timer = window.setInterval(() => {
      setActivePrincipleIdx((prev) => (prev + 1) % fayolPrinciples.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [reducedMotion, hoverPaused, fayolPrinciples.length]);

  const updatesEnabled = about.updatesEnabled !== false;
  const updatesHeading = about.updatesHeading?.trim() || uiContent.aboutSection.updatesHeading;
  const categoryFilter = about.updatesCategoryFilter || "All";
  const maxItems = Math.max(1, Math.min(20, Number(about.updatesMaxItems || 10)));
  const speedSeconds = Math.max(6, Math.min(60, Number(about.updatesSpeedSeconds || 22)));

  const feedDocs = useMemo(() => {
    return docs
      .filter((doc) => {
        if (doc.status !== "Published") return false;
        if (doc.showInUpdates === false) return false;
        if (categoryFilter !== "All" && doc.category !== categoryFilter) return false;
        return true;
      })
      .slice(0, maxItems);
  }, [docs, categoryFilter, maxItems]);

  const updateSlides = useMemo(() => buildUpdateSlides(feedDocs), [feedDocs]);
  const slideIntervalMs = Math.max(2400, Math.min(7000, Math.round((speedSeconds / 6) * 1000)));

  useEffect(() => {
    if (reducedMotion || updatesPaused || updateSlides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % updateSlides.length);
    }, slideIntervalMs);
    return () => window.clearInterval(timer);
  }, [reducedMotion, updatesPaused, updateSlides.length, slideIntervalMs]);

  const currentSlideIndex =
    updateSlides.length > 0 ? activeSlideIdx % updateSlides.length : 0;
  const currentSlide = updateSlides.length > 0 ? updateSlides[currentSlideIndex] : null;

  return (
    <section
      id="about"
      className="relative scroll-mt-20 overflow-hidden bg-[#F4F6F9] pt-8 text-[#202A39] sm:pt-10 lg:pt-12"
    >
      <div className="relative overflow-hidden pb-10 sm:pb-12 lg:pb-14">
        <SectionBackdrop theme="about-capabilities" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="relative overflow-hidden rounded-[24px] border border-[#101B33]/10 bg-white/88 p-6 shadow-[0_24px_60px_-38px_rgba(16,27,51,0.2)] backdrop-blur-sm sm:rounded-[34px] sm:p-10 lg:p-12">
            {/* Subtle top architectural accent bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#244F91]/40 via-[#FFCA20]/60 to-[#087F82]/40"
            />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className={updatesEnabled ? "lg:col-span-7" : "lg:col-span-12"}>
                <ParallaxLayer speed={-24}>
                  <SectionHeader
                    eyebrow={about.eyebrow}
                    title={about.title}
                    subtitle={about.statementParagraphs}
                  />
                </ParallaxLayer>
              </div>

              {updatesEnabled && (
                <div className="relative lg:col-span-5">
                  <ParallaxLayer speed={28}>
                    <div className="relative py-2">
                      {/* Angled blueprint backplate for layered physical depth */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-1 -rotate-2 rounded-tl-[26px] rounded-tr-xl rounded-br-[26px] rounded-bl-xl border border-[#244F91]/15 bg-[#EEF3FA]/80"
                      />

                      <div
                        onClick={() =>
                          router.push(
                            currentSlide
                              ? `/docs/${encodeURIComponent(currentSlide.doc.slug || currentSlide.doc.id)}/`
                              : "/docs/"
                          )
                        }
                        onMouseEnter={() => setUpdatesPaused(true)}
                        onMouseLeave={() => setUpdatesPaused(false)}
                        className="group/mac relative cursor-pointer select-none overflow-hidden rounded-tl-[24px] rounded-tr-xl rounded-br-[24px] rounded-bl-xl border border-[#101B33]/14 bg-white shadow-[0_18px_40px_-24px_rgba(16,27,51,0.28)] transition-all duration-300 hover:-translate-y-1 hover:border-[#244F91]/40"
                      >
                        {/* macOS Window Chrome Header */}
                        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-[#101B33]/10 bg-[#F7F9FC] px-4 py-3 sm:px-5">
                          <span aria-hidden="true" className="flex items-center gap-1.5">
                            <i className="h-2.5 w-2.5 rounded-full bg-[#FF5F57] ring-1 ring-black/10" />
                            <i className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E] ring-1 ring-black/10" />
                            <i className="h-2.5 w-2.5 rounded-full bg-[#28C840] ring-1 ring-black/10" />
                          </span>

                          <span className="truncate text-center font-[family-name:var(--font-sora)] text-xs font-semibold text-[#101B33] sm:text-[13px]">
                            <RichText text={updatesHeading} />
                          </span>

                          <span aria-hidden="true" />
                        </div>

                        {/* Dotted Blueprint Canvas Body — Animated One-by-One Visual Showcase */}
                        <div
                          className="relative bg-white"
                          style={{
                            backgroundImage:
                              "radial-gradient(circle at 1px 1px, rgba(36, 79, 145, 0.14) 1px, transparent 1.5px)",
                            backgroundSize: "18px 18px",
                          }}
                        >
                          {!currentSlide ? (
                            <div className="relative flex min-h-[236px] items-center justify-center overflow-hidden sm:min-h-[260px]">
                              <svg
                                aria-hidden="true"
                                viewBox="0 0 240 160"
                                className="h-36 w-52 text-[#244F91]/18 transition-transform duration-500 group-hover/mac:scale-105"
                                fill="none"
                              >
                                <circle cx="120" cy="80" r="64" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
                                <circle cx="120" cy="80" r="42" stroke="currentColor" strokeWidth="1" />
                                <circle cx="120" cy="80" r="18" stroke="#FFCA20" strokeOpacity="0.45" strokeWidth="1.25" />
                                <circle cx="120" cy="80" r="3" fill="#244F91" fillOpacity="0.35" />
                              </svg>
                            </div>
                          ) : (
                            <div className="relative flex min-h-[246px] flex-col justify-between bg-white/90 sm:min-h-[272px]">
                              <AnimatePresence mode="wait">
                                <m.div
                                  key={currentSlide.key}
                                  initial={
                                    reducedMotion
                                      ? false
                                      : { opacity: 0, x: 18, scale: 0.985 }
                                  }
                                  animate={{ opacity: 1, x: 0, scale: 1 }}
                                  exit={
                                    reducedMotion
                                      ? undefined
                                      : { opacity: 0, x: -18, scale: 0.985 }
                                  }
                                  transition={{ duration: 0.38, ease: EQ14_EASE.executive }}
                                  className="flex flex-1 flex-col"
                                >
                                  {currentSlide.imageUrl ? (
                                    currentSlide.isImageOnly ? (
                                      <div className="relative h-[226px] w-full overflow-hidden bg-[#F7F9FC] sm:h-[252px]">
                                        <Image
                                          src={currentSlide.imageUrl}
                                          alt={
                                            currentSlide.caption ||
                                            currentSlide.doc.title ||
                                            "EQ14 Update"
                                          }
                                          fill
                                          unoptimized
                                          className="object-cover transition-transform duration-500 group-hover/mac:scale-[1.03]"
                                        />
                                        {currentSlide.caption && (
                                          <span className="absolute right-3 bottom-2.5 left-3 truncate rounded-lg bg-[#101B33]/80 px-2.5 py-1 text-center text-[11px] font-medium text-white backdrop-blur-xs">
                                            {currentSlide.caption}
                                          </span>
                                        )}
                                      </div>
                                    ) : (
                                      <div className="flex flex-1 flex-col">
                                        <div className="relative h-[152px] w-full overflow-hidden border-b border-[#101B33]/8 bg-[#F4F6F9] sm:h-[172px]">
                                          <Image
                                            src={currentSlide.imageUrl}
                                            alt={currentSlide.doc.title || "EQ14 Update"}
                                            fill
                                            unoptimized
                                            className="object-cover transition-transform duration-500 group-hover/mac:scale-[1.03]"
                                          />
                                          <span
                                            className={cn(
                                              "absolute top-2.5 left-3 inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-md",
                                              (
                                                DOC_BADGE_TONE[currentSlide.doc.category] ??
                                                DOC_BADGE_TONE.Article
                                              ),
                                              "bg-white/92"
                                            )}
                                          >
                                            {currentSlide.doc.category}
                                          </span>
                                        </div>

                                        <div className="px-4 py-3 sm:px-5">
                                          <div className="flex items-center justify-between gap-2 text-[10.5px] text-[#66748A]">
                                            <span className="inline-flex items-center gap-1">
                                              <Calendar className="h-3 w-3" aria-hidden="true" />
                                              <span>
                                                {formatTickerDate(currentSlide.doc.publishedDate)}
                                              </span>
                                            </span>
                                            {currentSlide.doc.featured && (
                                              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#FFCA20]/25 px-1.5 py-0.5 text-[10px] font-semibold text-[#735922]">
                                                <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
                                                <span>Featured</span>
                                              </span>
                                            )}
                                          </div>
                                          <h3 className="mt-1 line-clamp-1 font-[family-name:var(--font-sora)] text-sm font-semibold text-[#101B33] group-hover/mac:text-[#244F91]">
                                            {currentSlide.doc.title.trim() || "EQ14 Highlight"}
                                          </h3>
                                          {(currentSlide.caption || currentSlide.doc.summary.trim()) && (
                                            <p className="mt-0.5 line-clamp-1 text-xs text-[#435066]">
                                              {currentSlide.caption || currentSlide.doc.summary}
                                            </p>
                                          )}
                                        </div>
                                      </div>
                                    )
                                  ) : (
                                    <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-6">
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span
                                          className={cn(
                                            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10.5px] font-semibold",
                                            DOC_BADGE_TONE[currentSlide.doc.category] ??
                                              DOC_BADGE_TONE.Article
                                          )}
                                        >
                                          {currentSlide.doc.category}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-[11px] text-[#66748A]">
                                          <Calendar className="h-3 w-3" aria-hidden="true" />
                                          <span>
                                            {formatTickerDate(currentSlide.doc.publishedDate)}
                                          </span>
                                        </span>
                                      </div>
                                      <h3 className="mt-3 line-clamp-2 font-[family-name:var(--font-sora)] text-base font-semibold leading-snug text-[#101B33] group-hover/mac:text-[#244F91]">
                                        {currentSlide.doc.title}
                                      </h3>
                                      {currentSlide.doc.summary.trim() && (
                                        <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#435066]">
                                          {currentSlide.doc.summary}
                                        </p>
                                      )}
                                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#244F91]">
                                        <span>Read Publication</span>
                                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                      </span>
                                    </div>
                                  )}
                                </m.div>
                              </AnimatePresence>

                              {/* Clean Minimal Slide Dots (no extra links) */}
                              {updateSlides.length > 1 && (
                                <div className="flex items-center justify-center gap-1.5 border-t border-[#101B33]/8 bg-[#F7F9FC]/90 px-4 py-2">
                                  {updateSlides.slice(0, 10).map((s, sIdx) => (
                                    <button
                                      key={s.key}
                                      type="button"
                                      aria-label={`Show update ${sIdx + 1}`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveSlideIdx(sIdx);
                                      }}
                                      className={cn(
                                        "h-1.5 cursor-pointer rounded-full transition-all",
                                        currentSlideIndex === sIdx
                                          ? "w-4 bg-[#244F91]"
                                          : "w-1.5 bg-[#101B33]/20 hover:bg-[#101B33]/40"
                                      )}
                                    />
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </ParallaxLayer>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Henri Fayol's 14 Principles — Sculpted Curved Horizon & 5-4-5 Honeycomb Matrix */}
      <div className="relative flex w-full items-center overflow-hidden rounded-t-[26px] border-t border-[#FFCA20]/25 bg-[#060E1F] py-12 text-white shadow-[0_-18px_48px_-24px_rgba(6,14,31,0.45)] sm:rounded-t-[44px] sm:py-16 lg:min-h-[42.85vw] lg:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-[#FFCA20]/55 to-transparent"
        />
        <FayolAnimatedBackdrop reducedMotion={reducedMotion} activeIndex={activePrincipleIdx} />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8">
          <ParallaxLayer speed={-18}>
            <m.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={EQ14_VIEWPORT}
              transition={{ duration: 0.45, ease: EQ14_EASE.executive }}
              className="mx-auto max-w-2xl text-center"
            >
              <h2 className="font-[family-name:var(--font-sora)] text-2xl font-bold tracking-tight text-white sm:text-4xl">
                <span><RichText text={uiContent.fayolSection.headingPrefix} /></span>{" "}
                <span className="text-[#FFCA20]"><RichText text={uiContent.fayolSection.headingHighlight} /></span>
              </h2>
              <p className="mt-2 text-xs text-slate-300 sm:text-sm">
                <RichText text={uiContent.fayolSection.subheading} />
              </p>
            </m.div>
          </ParallaxLayer>

          <div
            onMouseMove={handleFayolPointerMove}
            onMouseLeave={() => setHoverPaused(false)}
            className="relative mt-8 sm:mt-10"
          >
            {!reducedMotion && (
              <m.div
                aria-hidden="true"
                className="pointer-events-none -inset-4 absolute rounded-[32px] opacity-80"
                style={{ background: fayolSpotlightBg }}
              />
            )}

            <div className="relative grid grid-cols-2 auto-rows-fr gap-2.5 sm:gap-3 lg:grid-cols-10">
              {fayolPrinciples.map((item, idx) => {
                const Icon = item.icon;
                const isHighlighted = !reducedMotion && idx === activePrincipleIdx;
                const rowSpeed = idx < 5 ? 6 : idx < 9 ? 10 : 14;
                return (
                  <ParallaxLayer
                    key={item.step}
                    speed={rowSpeed}
                    stretch
                    className={cn(
                      "lg:col-span-2",
                      idx === 5 && "lg:col-start-2",
                      idx === 9 && "lg:col-start-1"
                    )}
                  >
                    <m.article
                      initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={EQ14_VIEWPORT}
                      transition={{
                        duration: reducedMotion ? 0.01 : 0.42,
                        delay: reducedMotion ? 0 : idx * 0.04,
                        ease: EQ14_EASE.executive,
                      }}
                      onMouseEnter={() => {
                        setHoverPaused(true);
                        setActivePrincipleIdx(idx);
                      }}
                      onFocus={() => {
                        setHoverPaused(true);
                        setActivePrincipleIdx(idx);
                      }}
                      className={cn(
                        "group relative flex h-full flex-col justify-center gap-2.5 overflow-hidden rounded-tl-[20px] rounded-tr-md rounded-br-[20px] rounded-bl-md border px-3.5 py-3 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 sm:px-4 sm:py-3.5",
                        isHighlighted
                          ? "border-[#FFCA20]/90 bg-[#0D1E3C]/88 shadow-[0_0_26px_-6px_rgba(255,202,32,0.45)]"
                          : "border-[#FFCA20]/28 bg-[#0A162B]/68 hover:border-[#FFCA20]/75 hover:bg-[#0B1931]/82"
                      )}
                    >
                      {/* Architectural corner accent */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute top-0 right-0 h-5 w-5 rounded-bl-xl border-b border-l transition-colors duration-300",
                          isHighlighted
                            ? "border-[#FFCA20]/60 bg-[#FFCA20]/15"
                            : "border-white/10 bg-white/[0.03] group-hover:border-[#FFCA20]/45"
                        )}
                      />

                      <div className="relative flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "inline-flex h-8 w-8 items-center justify-center rounded-tl-xl rounded-tr-sm rounded-br-xl rounded-bl-sm border transition-all duration-300",
                            isHighlighted
                              ? "scale-105 border-[#FFCA20]/80 bg-[#FFCA20]/22 text-[#FFCA20]"
                              : "border-[#FFCA20]/35 bg-[#FFCA20]/10 text-[#FFCA20] group-hover:bg-[#FFCA20]/18"
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="rounded-full border border-[#FFCA20]/25 bg-[#FFCA20]/10 px-2 py-0.5 font-[family-name:var(--font-mono)] text-[10.5px] font-semibold text-[#FFCA20]">
                          {item.step}
                        </span>
                      </div>

                      <h3 className="relative font-[family-name:var(--font-sora)] text-xs font-semibold leading-snug text-white sm:text-[12.5px]">
                        <RichText text={item.title} />
                      </h3>
                    </m.article>
                  </ParallaxLayer>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
