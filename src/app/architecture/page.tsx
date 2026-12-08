import type { Metadata } from "next";
import { ProgramsDeliveryHub } from "@/components/sections/ProgramsDeliveryHub";

export const metadata: Metadata = {
  title: "Programs & Architecture",
  description:
    "Explore EQ14's brand architecture, flagship training programs, methodology, Idea-to-Execute pipeline, and industry solutions.",
};

export default function ArchitecturePage() {
  return <ProgramsDeliveryHub />;
}
