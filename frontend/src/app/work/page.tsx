import type { Metadata } from "next";
import { StagePreviewShell } from "@/components/layout/StagePreviewShell";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "EQ14 case study documentation framework for verified client transformations and deliverables.",
};

export default function WorkPage() {
  return (
    <StagePreviewShell
      eyebrow="Work & case studies"
      title="Verified engagement architecture"
      description="EQ14 documents client work strictly around verified operational baselines, clear strategic deliverables, and measurable outcomes."
      accentColor="#168A91"
      badgeLabel="Case Portfolio"
      primaryHref="/contact"
      primaryLabel="Discuss an engagement"
      note="Integrity Standard: Only verified, completed client engagements and confirmed outcomes are published in this portfolio—never fabricated case studies or unverified metrics."
      highlights={[
        {
          title: "1. Diagnostic & Framing",
          items: [
            "Industry & organizational context",
            "Business challenge definition",
            "Target objective alignment",
            "Strategic framework selection",
          ],
        },
        {
          title: "2. Delivery & Verification",
          items: [
            "Implementation sequence",
            "Delivered toolkits & SOPs",
            "Verified outcome metrics",
            "Sustained optimization cadence",
          ],
        },
      ]}
    />
  );
}
