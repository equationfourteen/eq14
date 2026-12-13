const BRAND_STATEMENT_PARAGRAPHS = [
  "We are a corporate learning and development company focused on transforming professional capabilities and strengthening organisational performance.",
  "We work with organisations to bridge skill gaps, develop talent and build effective leadership through customised, industry-driven training solutions. By combining practical learning with evolving business needs, we help create competent workforces and high-performing organisations",
];

export const siteConfig = {
  name: "EQ14",
  legalName: "EQ14",
  primaryTagline: "EMPOWER. EVOLVE. EXECUTE.",
  secondaryTagline: "FROM IDEAS TO IMPACT.",
  descriptor: "Corporate Growth | Learning | Innovation | Execution",
  brandStatement: BRAND_STATEMENT_PARAGRAPHS.join(" "),
  brandStatementParagraphs: BRAND_STATEMENT_PARAGRAPHS,
  url: "https://eq14.com",
  contact: {
    emailPlaceholder: "inquiries@eq14.example",
    phonePlaceholder: "Editable corporate contact number",
    locationPlaceholder: "Corporate headquarters location (Editable)",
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
