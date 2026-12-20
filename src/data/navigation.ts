import { withSiteOverrides } from "@/lib/siteBuilderMerge";

export interface NavItem {
  label: string;
  href: string;
  accentHex?: string;
  divisionTag?: string;
}

const BASE_primaryNavigation: NavItem[] = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Corporate Training",
    href: "/corporate-training",
    accentHex: "#244F91",
    divisionTag: "Division 01",
  },
  {
    label: "Corporate Canvas",
    href: "/corporate-canvas",
    accentHex: "#087F82",
    divisionTag: "Division 02",
  },
  {
    label: "Docs",
    href: "/docs",
  },
];

const BASE_footerColumns = [
  {
    title: "Independent Divisions",
    links: [
      { label: "EQ14 Corporate Training", href: "/corporate-training" },
      { label: "EQ14 Corporate Canvas", href: "/corporate-canvas" },
      { label: "Idea to Execute", href: "/corporate-canvas#idea-to-execute" },
      { label: "Practice Tracks", href: "/corporate-training#practice-tracks" },
    ],
  },
  {
    title: "Organization",
    links: [
      { label: "About EQ14", href: "/#about" },
      { label: "Docs", href: "/docs" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const primaryNavigation = withSiteOverrides("primaryNavigation", BASE_primaryNavigation);
export const footerColumns = withSiteOverrides("footerColumns", BASE_footerColumns);
