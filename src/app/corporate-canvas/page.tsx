import type { Metadata } from "next";
import { CanvasExperience } from "@/components/canvas/CanvasExperience";

export const metadata: Metadata = {
  title: "EQ14 Corporate Canvas",
  description:
    "Conceptualising Experiences. Creating Connections. Delivering Impact. Corporate conferences, leadership retreats, destination experiences, brand showcases, and strategic event planning.",
};

export default function CorporateCanvasPage() {
  return <CanvasExperience />;
}
