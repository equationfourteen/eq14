import type { Metadata } from "next";
import { ProgramsDeliveryHub } from "@/components/sections/ProgramsDeliveryHub";

export const metadata: Metadata = {
  title: "Programs & Delivery Pipelines",
  description:
    "Explore EQ14 flagship training programs, 5-stage training methodology, custom scope builder, Idea-to-Execute pipeline, and Corporate Canvas offerings.",
};

export default function ProgramsPage() {
  return <ProgramsDeliveryHub />;
}
