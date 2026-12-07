import type { Metadata } from "next";
import { CanvasExperience } from "@/components/canvas/CanvasExperience";

export const metadata: Metadata = {
  title: "EQ14 Corporate Canvas",
  description:
    "Turn Business Ideas Into Executable Strategies. Interactive Corporate Canvas Explorer and EQ14 Idea-to-Execute strategic pipeline.",
};

export default function CorporateCanvasPage() {
  return <CanvasExperience />;
}
