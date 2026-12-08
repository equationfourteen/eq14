import React from "react";
import { HeroSection } from "@/components/hero/HeroSection";
import { DivisionsStripSection } from "@/components/sections/DivisionsStripSection";
import { BrandIntroSection } from "@/components/sections/BrandIntroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FeaturedProgramsSection } from "@/components/sections/FeaturedProgramsSection";
import { FeaturedInsightsSection } from "@/components/sections/FeaturedInsightsSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DivisionsStripSection />
      <BrandIntroSection />
      <AboutSection />
      <FeaturedProgramsSection />
      <FeaturedInsightsSection />
      <FinalCTASection />
    </>
  );
}
