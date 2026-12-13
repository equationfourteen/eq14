const BRAND_STATEMENT_PARAGRAPHS = [
  "Leading providers of practical leadership and management training.",
];

export const siteConfig = {
  name: "EQ14",
  legalName: "EQ14",
  primaryTagline: "EMPOWER. EVOLVE. EXECUTE.",
  secondaryTagline: "FROM IDEAS TO IMPACT.",
  descriptor: "Corporate Growth | Learning | Innovation | Execution",
  brandStatement: BRAND_STATEMENT_PARAGRAPHS.join(" "),
  brandStatementParagraphs: BRAND_STATEMENT_PARAGRAPHS,
  url: "https://equation14.com",
  contact: {
    emailPlaceholder: "connect@equation14.com",
    phonePlaceholder: "+91 89598 17421",
    locationPlaceholder: "EQ 14, Scheme No. 140, Indore",
    inquiryCategories: [
      "Corporate Training",
      "Business Consulting",
      "Corporate Canvas",
      "Events and Partnerships",
      "Innovation Programs",
      "AI and Digital Transformation",
      "General Inquiry",
    ] as const,
  },
  placeholders: {
    leadershipNote:
      "Leadership profiles, trainer network credentials, and verified client outcomes will be published as they are confirmed.",
    statsPolicy:
      "EQ14 presents architectural capabilities and program frameworks without fabricated metrics or unverified claims.",
  },
};
