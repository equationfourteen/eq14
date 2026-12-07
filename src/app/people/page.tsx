import type { Metadata } from "next";
import { businessPillars } from "@/data/pillars";
import { StagePreviewShell } from "@/components/layout/StagePreviewShell";

const pillar = businessPillars.find((p) => p.id === "people")!;

export const metadata: Metadata = {
  title: "People Division",
  description: pillar.overview,
};

export default function PeoplePage() {
  return (
    <StagePreviewShell
      eyebrow="People capability"
      title={pillar.headline}
      description={pillar.overview}
      accentColor={pillar.accentHex}
      badgeLabel="Connected to EQ14 Corporate Training"
      primaryHref="/corporate-training"
      primaryLabel="Explore EQ14 Corporate Training"
      highlights={pillar.categories.map((c) => ({
        title: `${c.code}. ${c.title}`,
        items: c.items,
      }))}
    />
  );
}
