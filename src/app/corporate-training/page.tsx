import type { Metadata } from "next";
import { TrainingExperience } from "@/components/training/TrainingExperience";

export const metadata: Metadata = {
  title: "EQ14 Corporate Training",
  description:
    "Develop People. Build Potential. Drive Performance. Transform workplace capabilities through EQ14 corporate training and leadership programs.",
};

export default function CorporateTrainingPage() {
  return <TrainingExperience />;
}
