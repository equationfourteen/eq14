export type PillarId = "people" | "strategy" | "innovation" | "execution";

export interface ServiceCategory {
  code: string;
  title: string;
  items: string[];
  summary: string;
}

export interface PillarDefinition {
  id: PillarId;
  name: string;
  route: string;
  accentHex: string;
  accentSoft: string;
  headline: string;
  shortDescription: string;
  overview: string;
  categories: ServiceCategory[];
  orbitAngleDeg: number;
}

export const businessPillars: PillarDefinition[] = [
  {
    id: "people",
    name: "PEOPLE",
    route: "/people",
    accentHex: "#4169A8",
    accentSoft: "rgba(65, 105, 168, 0.14)",
    headline: "Developing People. Building Stronger Organizations.",
    shortDescription:
      "Workforce capability building, leadership development, organizational culture, and commercial sales readiness.",
    overview:
      "The People division focuses on professional development, corporate training, and workforce capabilities—equipping teams, managers, and executives to perform in evolving business environments.",
    orbitAngleDeg: -135,
    categories: [
      {
        code: "A",
        title: "EQ14 Academy",
        summary: "Structured corporate, technical, and industry-ready learning curricula.",
        items: [
          "Corporate training",
          "Technical training",
          "Soft skills",
          "Professional development",
          "Industry readiness",
        ],
      },
      {
        code: "B",
        title: "Leadership Development",
        summary: "Executive capability, strategic decision-making, and management pipelines.",
        items: [
          "Leadership programs",
          "Management development",
          "Decision-making",
          "Team leadership",
          "Executive development",
        ],
      },
      {
        code: "C",
        title: "People & Culture",
        summary: "Healthy organizational behavior, engagement, and guided change adoption.",
        items: [
          "Employee engagement",
          "Workplace culture",
          "Organizational behavior",
          "Employee development",
          "Change management",
        ],
      },
      {
        code: "D",
        title: "Skill Development",
        summary: "Essential communication, analytical, and digital workplace fluency.",
        items: [
          "Communication",
          "Presentation skills",
          "Problem solving",
          "Critical thinking",
          "Digital skills",
        ],
      },
      {
        code: "E",
        title: "Sales Excellence",
        summary: "Commercial capability from B2B consultative selling to negotiation.",
        items: [
          "Sales training",
          "Negotiation",
          "Customer relationship management",
          "B2B selling",
          "Sales performance",
        ],
      },
    ],
  },
  {
    id: "strategy",
    name: "STRATEGY",
    route: "/strategy",
    accentHex: "#168A91",
    accentSoft: "rgba(22, 138, 145, 0.14)",
    headline: "Think Clearly. Plan Strategically. Grow Confidently.",
    shortDescription:
      "Structured Corporate Canvases, business advisory, business intelligence dashboards, and operational alignment.",
    overview:
      "The Strategy division transforms ambiguity into structured clarity through proprietary canvas frameworks, market advisory, KPI architectures, and organizational alignment.",
    orbitAngleDeg: -45,
    categories: [
      {
        code: "A",
        title: "Corporate Canvas",
        summary: "Nine modular strategic canvases for business, AI, product, and execution design.",
        items: [
          "Business Model Canvas",
          "Value Proposition Canvas",
          "Startup Canvas",
          "Innovation Canvas",
          "Product Strategy Canvas",
          "Customer Experience Canvas",
          "Leadership Canvas",
          "AI Transformation Canvas",
          "Project Execution Canvas",
        ],
      },
      {
        code: "B",
        title: "Business Consulting",
        summary: "Rigorous market, competitive, and growth planning advisory.",
        items: [
          "Business planning",
          "Market research",
          "Competitor analysis",
          "Business development",
          "Growth strategy",
          "Feasibility studies",
        ],
      },
      {
        code: "C",
        title: "Business Intelligence",
        summary: "Decision-ready KPI systems, reporting cadences, and commercial analytics.",
        items: [
          "KPI development",
          "Business dashboards",
          "Performance analysis",
          "Management reporting",
          "Sales analytics",
        ],
      },
      {
        code: "D",
        title: "Organizational Development",
        summary: "Cross-departmental alignment, SOP governance, and performance systems.",
        items: [
          "Process improvement",
          "Departmental alignment",
          "SOP development",
          "Performance management",
          "Operational assessment",
        ],
      },
    ],
  },
  {
    id: "innovation",
    name: "INNOVATION",
    route: "/innovation",
    accentHex: "#8061B2",
    accentSoft: "rgba(128, 97, 178, 0.14)",
    headline: "Think Beyond Today. Build Tomorrow.",
    shortDescription:
      "FutureLab research, innovation challenges, practical AI transformation, and executive ThinkTank dialogues.",
    overview:
      "The Innovation division prepares organizations for emerging technological shifts through applied research, design-thinking sprints, AI readiness, and cross-industry roundtables.",
    orbitAngleDeg: 135,
    categories: [
      {
        code: "A",
        title: "EQ14 FutureLab",
        summary: "Continuous intelligence on emerging technologies and the future of work.",
        items: [
          "Emerging technologies",
          "Future of work",
          "AI awareness",
          "Innovation research",
          "Industry trends",
        ],
      },
      {
        code: "B",
        title: "Innovation Programs",
        summary: "Structured challenges and workshops that surface viable product ideas.",
        items: [
          "Corporate innovation challenges",
          "Idea competitions",
          "Hackathons",
          "Design thinking workshops",
          "Product innovation",
        ],
      },
      {
        code: "C",
        title: "AI & Digital Transformation",
        summary: "Pragmatic AI readiness, use-case discovery, and workflow automation.",
        items: [
          "AI readiness assessment",
          "Business automation",
          "Digital adoption strategy",
          "AI use-case discovery",
          "Technology awareness programs",
        ],
      },
      {
        code: "D",
        title: "EQ14 ThinkTank",
        summary: "Executive roundtables, research briefs, and shared industry perspectives.",
        items: [
          "Expert discussions",
          "Research publications",
          "Industry insights",
          "Business roundtables",
          "Knowledge-sharing sessions",
        ],
      },
    ],
  },
  {
    id: "execution",
    name: "EXECUTION",
    route: "/execution",
    accentHex: "#C28A43",
    accentSoft: "rgba(194, 138, 67, 0.14)",
    headline: "From Ideas to Action. From Action to Impact.",
    shortDescription:
      "Idea-to-Execute venture pipelines, flagship corporate events, project delivery, and business transformation.",
    overview:
      "The Execution division bridges strategy and real-world delivery—moving validated ideas through prototyping, project roadmaps, corporate events, and operational transformation.",
    orbitAngleDeg: 45,
    categories: [
      {
        code: "A",
        title: "Idea to Execute",
        summary: "End-to-end venture and initiative progression from discovery to tracking.",
        items: [
          "Idea discovery",
          "Problem validation",
          "Business planning",
          "Project design",
          "Prototype development",
          "Implementation planning",
          "Performance tracking",
        ],
      },
      {
        code: "B",
        title: "Corporate Events",
        summary: "High-impact conferences, leadership summits, hackathons, and expos.",
        items: [
          "Conferences",
          "Workshops",
          "Leadership summits",
          "Business expos",
          "Innovation hackathons",
          "Networking programs",
        ],
      },
      {
        code: "C",
        title: "Project Development",
        summary: "Disciplined execution roadmaps, coordination, and outcome evaluation.",
        items: [
          "Project planning",
          "Execution roadmaps",
          "Team coordination",
          "Milestone tracking",
          "Outcome evaluation",
        ],
      },
      {
        code: "D",
        title: "Business Transformation",
        summary: "Operational and digital transformation embedded into daily workflows.",
        items: [
          "Operational transformation",
          "Process improvement",
          "Digital transformation implementation",
          "Performance optimization",
        ],
      },
    ],
  },
];
