import type { Metadata } from "next";
import { businessPillars } from "@/data/pillars";
import { StagePreviewShell } from "@/components/layout/StagePreviewShell";

const pillar = businessPillars.find((p) => p.id === "strategy")!;

export const metadata: Metadata = {
  title: "Strategy Division",
  description: pillar.overview,
};

export default function StrategyPage() {
  return (
    <StagePreviewShell
      eyebrow="Strategy & intelligence"
      title={pillar.headline}
      description={pillar.overview}
      accentColor={pillar.accentHex}
      badgeLabel="Connected to EQ14 Corporate Canvas"
      primaryHref="/corporate-canvas"
      primaryLabel="Explore EQ14 Corporate Canvas"
      highlights={pillar.categories.map((c) => ({
        title: `${c.code}. ${c.title}`,
        items: c.items,
      }))}
    />
  );
}
