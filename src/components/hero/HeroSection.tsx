"use client";

import React, { useEffect, useRef, useState } from "react";
import { SplitTextReveal } from "../animations/SplitTextReveal";
import { MagneticButton } from "../animations/MagneticButton";
import { ParallaxLayer } from "../animations/ParallaxLayer";
import { TypewriterPhrases } from "./TypewriterPhrases";
import {
  resolvePublicMediaUrl,
  useLiveSiteData,
  usePublicContent,
  useSiteImages,
} from "../providers/PublicContentProvider";
import { SectionBackdrop } from "../sections/SectionBackdrop";
import { primaryImage } from "@/lib/siteBuilderMerge";

export function HeroSection() {
  const siteImages = useSiteImages();
  const heroPosterUrl = resolvePublicMediaUrl(primaryImage(siteImages.heroPoster));
  const heroVideoUrl = resolvePublicMediaUrl(primaryImage(siteImages.heroVideo));
  const {
    siteContent: { hero },
  } = usePublicContent();
  const { heroContent: liveHero } = useLiveSiteData();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (videoRef.current && videoRef.current.readyState >= 2) {
      setVideoReady(true);
    }
  }, []);

  const renderButtons = (mobile: boolean) => (
    <>
      <MagneticButton
        href={liveHero.primaryCta.href || "/corporate-training"}
        variant="dark-cta"
        className={
          mobile
            ? "h-12 w-full justify-between px-5 text-sm"
            : "h-11 w-auto justify-center px-5 text-sm"
        }
      >
        {hero.primaryCtaLabel}
      </MagneticButton>
      <MagneticButton
        href={liveHero.secondaryCta.href || "/corporate-canvas"}
        variant="outline-light"
        className={
          mobile
            ? "h-12 w-full justify-between px-5 text-sm"
            : "h-11 w-auto justify-center px-5 text-sm"
        }
      >
        {hero.secondaryCtaLabel}
      </MagneticButton>
    </>
  );

  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden bg-[#101B33] pt-16 text-[#F4F6F9] md:min-h-dvh">
      {/* Cinematic Video Hero Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        {!videoReady && (
          <div
            aria-hidden="true"
            className="eq14-skeleton-dark absolute inset-0"
          />
        )}
        <ParallaxLayer fill hero speed={120} scaleRange={[1.04, 1.2]}>
          <video
            ref={videoRef}
            onLoadedData={() => setVideoReady(true)}
            className="h-full w-full object-cover object-[72%_25%] opacity-85 sm:object-right sm:opacity-95"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster={heroPosterUrl}
            aria-hidden="true"
            tabIndex={-1}
            suppressHydrationWarning
          >
            <source
              src={heroVideoUrl}
              type={
                /\.webm(?:$|\?)/i.test(heroVideoUrl)
                  ? "video/webm"
                  : /\.(mov|ogv)(?:$|\?)/i.test(heroVideoUrl)
                    ? "video/quicktime"
                    : "video/mp4"
              }
            />
          </video>
        </ParallaxLayer>
        {/* Mobile vertical cinema scrim: even contrast for top tagline, centered headline, and bottom CTAs */}
        <div
          className="absolute inset-0 sm:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,27,51,0.84) 0%, rgba(16,27,51,0.52) 48%, rgba(16,27,51,0.78) 78%, #101B33 95%)",
          }}
        />
        {/* Desktop horizontal + vertical vignette */}
        <div
          className="hidden sm:block sm:absolute sm:inset-0"
          style={{
            background:
              "linear-gradient(90deg, #101B33 0%, rgba(16,27,51,0.92) 34%, rgba(16,27,51,0.72) 55%, rgba(16,27,51,0.16) 80%, rgba(16,27,51,0.35) 100%)",
          }}
        />
        <div
          className="hidden sm:block sm:absolute sm:inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,27,51,0.5) 0%, rgba(16,27,51,0) 20%, rgba(16,27,51,0.35) 78%, #101B33 100%)",
          }}
        />
      </div>

      <SectionBackdrop theme="hero" />

      {/* Main Editorial Content — Mobile: Typewriter under logo, Headline+Copy centered in middle, CTAs at bottom */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 pt-3 pb-7 sm:px-8 sm:pt-5 sm:pb-12">
        <div className="max-w-2xl">
          <TypewriterPhrases className="text-xs font-medium text-[#D0DAE8] sm:text-sm" />
        </div>

        <ParallaxLayer hero speed={-54} className="my-auto max-w-2xl py-4 sm:py-8">
          <SplitTextReveal
            as="h1"
            lines={hero.headlineLines}
            immediate
            delay={0}
            stagger={0.05}
            lineClassName="mt-2.5 first:mt-0 sm:mt-0"
            className="font-[family-name:var(--font-sora)] text-[clamp(2.75rem,12vw,3.5rem)] font-medium leading-[1.05] tracking-[-0.028em] text-[#F4F6F9] sm:text-[clamp(2.5rem,4.4vw,4rem)] sm:leading-[1.08]"
          />

          <p className="eq14-hero-rise mt-5 max-w-xl text-[15px] leading-relaxed text-[#D0DAE8] sm:mt-6 sm:text-lg sm:text-[#B4C0D3]">
            {hero.supportingCopy}
          </p>

          <div className="eq14-hero-rise mt-8 hidden flex-wrap items-center gap-3 sm:flex">
            {renderButtons(false)}
          </div>
        </ParallaxLayer>

        <div className="eq14-hero-rise flex flex-col gap-2.5 sm:hidden">
          {renderButtons(true)}
        </div>
      </div>
    </section>
  );
}
