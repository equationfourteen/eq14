import type { Metadata } from "next";
import { businessPillars } from "@/data/pillars";
import { StagePreviewShell } from "@/components/layout/StagePreviewShell";

const pillar = businessPillars.find((p) => p.id === "execution")!;

export const metadata: Metadata = {
  title: "Execution Division",
  description: pillar.overview,
};

export default function ExecutionPage() {
  return (
    <StagePreviewShell
      eyebrow="Execution & transformation"
      title={pillar.headline}
      description={pillar.overview}
      accentColor={pillar.accentHex}
      badgeLabel="Idea-to-Execute Architecture"
      primaryHref="/corporate-training#idea-to-execute"
      primaryLabel="Explore Idea to Execute"
      highlights={pillar.categories.map((c) => ({
        title: `${c.code}. ${c.title}`,
        items: c.items,
      }))}
    />
  );
}
