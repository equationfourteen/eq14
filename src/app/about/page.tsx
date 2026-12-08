import type { Metadata } from "next";
import { siteConfig } from "@/data/siteConfig";
import { AboutSection } from "@/components/sections/AboutSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";

export const metadata: Metadata = {
  title: "About EQ14",
  description: siteConfig.brandStatement,
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutSection />
      <FinalCTASection />
    </div>
  );
}
