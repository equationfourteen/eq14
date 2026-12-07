import React from "react";
import { HeroSection } from "@/components/hero/HeroSection";
import { DualDivisionHubSection } from "@/components/visualizations/DualDivisionHubSection";
import { BrandIntroSection } from "@/components/sections/BrandIntroSection";
import { ApproachTimelineSection } from "@/components/sections/ApproachTimelineSection";
import { IndustrySolutionsSection } from "@/components/sections/IndustrySolutionsSection";
import { FeaturedProgramsSection } from "@/components/sections/FeaturedProgramsSection";
import { FeaturedInsightsSection } from "@/components/sections/FeaturedInsightsSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DualDivisionHubSection />
      <BrandIntroSection />
      <ApproachTimelineSection />
      <IndustrySolutionsSection />
      <FeaturedProgramsSection />
      <FeaturedInsightsSection />
      <FinalCTASection />
    </>
  );
}
