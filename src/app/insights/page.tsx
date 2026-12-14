import type { Metadata } from "next";
import { InsightsHub } from "@/components/sections/InsightsHub";

export const metadata: Metadata = {
  title: "Insights & Research",
  description:
    "EQ14 thought leadership across corporate strategy, leadership capability, AI readiness, and execution.",
};

export default function InsightsPage() {
  return <InsightsHub />;
}
