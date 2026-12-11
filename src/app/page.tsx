import React from "react";
import { HeroSection } from "@/components/hero/HeroSection";
import { DivisionsStripSection } from "@/components/sections/DivisionsStripSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <DivisionsStripSection />
      <FinalCTASection />
    </>
  );
}
