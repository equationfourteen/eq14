import type { Metadata } from "next";
import { EventsHub } from "@/components/sections/EventsHub";

export const metadata: Metadata = {
  title: "Events & Experiences",
  description:
    "Explore EQ14 corporate conferences, leadership summits, innovation hackathons, and executive workshops.",
};

export default function EventsPage() {
  return <EventsHub />;
}
