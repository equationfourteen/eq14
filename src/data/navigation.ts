export interface NavItem {
  label: string;
  href: string;
  accentHex?: string;
  divisionTag?: string;
}

export const primaryNavigation: NavItem[] = [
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
    label: "Programs",
    href: "/programs",
  },
  {
    label: "Events & Experiences",
    href: "/events",
  },
  {
    label: "Insights",
    href: "/insights",
  },
];

export const footerColumns = [
  {
    title: "Independent Divisions",
    links: [
      { label: "EQ14 Corporate Training", href: "/corporate-training" },
      { label: "EQ14 Corporate Canvas", href: "/corporate-canvas" },
      { label: "Idea to Execute", href: "/programs#idea-to-execute" },
      { label: "Training Programs", href: "/programs#training-catalogue" },
    ],
  },
  {
    title: "EQ14 Capabilities",
    links: [
      { label: "Business Consulting", href: "/strategy" },
      { label: "EQ14 FutureLab", href: "/innovation" },
      { label: "People & Culture", href: "/people" },
      { label: "Business Execution", href: "/execution" },
    ],
  },
  {
    title: "Organization",
    links: [
      { label: "Programs & Architecture", href: "/programs" },
      { label: "About EQ14", href: "/#about" },
      { label: "Events & Experiences", href: "/events" },
      { label: "Case Portfolio", href: "/work" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
];
