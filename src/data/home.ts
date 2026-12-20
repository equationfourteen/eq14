import { withSiteOverrides } from "@/lib/siteBuilderMerge";

const BASE_heroContent = {
  eyebrow: "CORPORATE GROWTH & INNOVATION",
  headlineLines: [
    "Developing People",
    "Enabling Growth",
  ],
  supportingCopy:
    "With a vision to serve organisations across India and globally, we deliver comprehensive corporate training, skill development, and curated corporate event solutions.",
  primaryCta: {
    label: "Explore Corporate Training",
    href: "/corporate-training",
  },
  secondaryCta: {
    label: "Explore Corporate Canvas",
    href: "/corporate-canvas",
  },
};

export const heroContent = withSiteOverrides("heroContent", BASE_heroContent);
