import type { Metadata } from "next";
import { businessPillars } from "@/data/pillars";
import { StagePreviewShell } from "@/components/layout/StagePreviewShell";

const pillar = businessPillars.find((p) => p.id === "innovation")!;

export const metadata: Metadata = {
  title: "Innovation & FutureLab",
  description: pillar.overview,
};

export default function InnovationPage() {
  return (
    <StagePreviewShell
      eyebrow="Innovation & FutureLab"
      title={pillar.headline}
      description={pillar.overview}
      accentColor={pillar.accentHex}
      badgeLabel="FutureLab · AI & ThinkTank"
      primaryHref="/corporate-canvas#canvas-explorer"
      primaryLabel="Open AI Transformation Canvas"
      highlights={pillar.categories.map((c) => ({
        title: `${c.code}. ${c.title}`,
        items: c.items,
      }))}
    />
  );
}
