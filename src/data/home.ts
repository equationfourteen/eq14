export const heroContent = {
  eyebrow: "CORPORATE GROWTH & INNOVATION",
  headlineLines: [
    "Developing People.",
    "Enabling Growth.",
  ],
  supportingCopy:
    "With a vision to serve organisation across india and globally, we deliver comprehensive corporate training, skill devlopment and professional development  solutions.",
  primaryCta: {
    label: "Explore Corporate Training",
    href: "/corporate-training",
  },
  secondaryCta: {
    label: "Explore Corporate Canvas",
    href: "/corporate-canvas",
  },
};

export const brandIntroContent = {
  eyebrow: "OUR POSITIONING",
  headline: "More Than Learning. More Than Consulting.",
  lead: "Organizations rarely struggle from a lack of ambition—they struggle when capability, strategy, innovation, and execution operate in silos.",
  paragraphs: [
    "EQ14 unifies corporate learning, strategic advisory, practical innovation, and disciplined execution inside one coherent business ecosystem.",
    "Instead of isolated workshops or static slide decks, we connect workforce readiness directly with strategic canvases, emerging technology adoption, and measurable operational follow-through.",
  ],
  highlights: [
    { label: "People Capability", detail: "Academy, leadership, culture & sales" },
    { label: "Strategic Clarity", detail: "9 Corporate Canvases, advisory & BI" },
    { label: "Applied Innovation", detail: "FutureLab, AI readiness & ThinkTank" },
    { label: "Execution Rigor", detail: "Idea-to-Execute & transformation" },
  ],
};

export const differentiatorsContent = {
  eyebrow: "WHY EQ14",
  headline: "What Makes EQ14 Different",
  subtitle:
    "Built as an integrated corporate transformation ecosystem rather than a single-service vendor.",
  items: [
    {
      index: "01",
      title: "Integrated Business Ecosystem",
      description:
        "People, Strategy, Innovation, and Execution operate as one connected system so capability building reinforces strategic priorities.",
      accent: "#4169A8",
    },
    {
      index: "02",
      title: "Learning Connected with Execution",
      description:
        "Corporate training and leadership programs are engineered to translate directly into workplace behaviors, SOPs, and delivery milestones.",
      accent: "#C28A43",
    },
    {
      index: "03",
      title: "Structured Strategic Frameworks",
      description:
        "Our Corporate Canvas architecture gives teams shared visual language across business models, AI adoption, product strategy, and execution.",
      accent: "#168A91",
    },
    {
      index: "04",
      title: "People-Centric Transformation",
      description:
        "Technology and process changes endure only when leadership, culture, and cross-departmental alignment evolve alongside them.",
      accent: "#4169A8",
    },
    {
      index: "05",
      title: "Practical Business Innovation",
      description:
        "Through FutureLab, AI use-case discovery, and design challenges, innovation stays anchored in commercial feasibility rather than hype.",
      accent: "#8061B2",
    },
    {
      index: "06",
      title: "Measurable Performance Orientation",
      description:
        "Every engagement emphasizes clear objectives, KPI visibility, milestone governance, and verifiable operational outcomes.",
      accent: "#168A91",
    },
  ],
};

export interface ApproachStage {
  step: string;
  title: string;
  summary: string;
  focus: string;
  accent: string;
}

export const approachStages: ApproachStage[] = [
  {
    step: "01",
    title: "Discover",
    summary:
      "Examine organizational realities, workforce capabilities, market pressures, and untapped growth opportunities.",
    focus: "Diagnostic Listening & Context Mapping",
    accent: "#4169A8",
  },
  {
    step: "02",
    title: "Analyze",
    summary:
      "Assess process bottlenecks, skill gaps, competitor positioning, and operational or AI readiness baselines.",
    focus: "Evidence & Capability Assessment",
    accent: "#168A91",
  },
  {
    step: "03",
    title: "Strategize",
    summary:
      "Align leadership around clear priorities using Corporate Canvases, KPI structures, and feasibility logic.",
    focus: "Strategic Architecture & Alignment",
    accent: "#168A91",
  },
  {
    step: "04",
    title: "Design",
    summary:
      "Architect tailored training curricula, project blueprints, prototypes, and transformation workflows.",
    focus: "Program & Solution Blueprinting",
    accent: "#8061B2",
  },
  {
    step: "05",
    title: "Execute",
    summary:
      "Deliver workshops, leadership interventions, events, and cross-functional implementation roadmaps with discipline.",
    focus: "Guided Implementation & Delivery",
    accent: "#C28A43",
  },
  {
    step: "06",
    title: "Optimize",
    summary:
      "Track milestones, review performance dashboards, and refine systems for sustained organizational momentum.",
    focus: "Measurement & Continuous Evolution",
    accent: "#B99A62",
  },
];

export interface IndustrySolution {
  id: string;
  sector: string;
  audiences: string;
  challenge: string;
  eq14Response: string;
  recommendedPillars: string[];
}

export const industrySolutions: IndustrySolution[] = [
  {
    id: "enterprise",
    sector: "Corporate Organizations & Leadership",
    audiences: "CEOs, Business Owners, Department Heads & Managers",
    challenge:
      "Scaling organizations often experience misalignment between executive vision, middle-management execution, and cross-team accountability.",
    eq14Response:
      "Combine EQ14 360° organizational assessment, Corporate Canvas alignment, KPI dashboards, and EQ14 Rise leadership cohorts.",
    recommendedPillars: ["Strategy", "People", "Execution"],
  },
  {
    id: "hr-talent",
    sector: "HR & Workforce Development",
    audiences: "HR Professionals, HR Leaders & Trainers",
    challenge:
      "Traditional training rarely connects soft-skill and technical learning to measurable departmental performance and retention.",
    eq14Response:
      "Deploy EQ14 Academy pathways, People & Culture behavioral alignment, and EQ14 Business Simulations tied to business outcomes.",
    recommendedPillars: ["People", "Strategy"],
  },
  {
    id: "industrial",
    sector: "Manufacturing & Industrial Enterprises",
    audiences: "Manufacturing Leaders, Operations & Plant Managers",
    challenge:
      "Operational complexity demands disciplined SOPs, supervisor leadership, commercial B2B rigor, and practical digital modernization.",
    eq14Response:
      "Unite Organizational Development (SOPs & process improvement), Sales Excellence, and phased AI/automation readiness.",
    recommendedPillars: ["Strategy", "Execution", "People"],
  },
  {
    id: "tech-startups",
    sector: "Technology, Startups & Entrepreneurs",
    audiences: "Startup Founders, Entrepreneurs & Innovation Companies",
    challenge:
      "Turning ambitious product or AI concepts into validated business models, resilient teams, and repeatable execution.",
    eq14Response:
      "Apply EQ14 Launchpad, Startup & AI Transformation Canvases, Idea-to-Execute prototyping, and Innovation Challenges.",
    recommendedPillars: ["Innovation", "Execution", "Strategy"],
  },
  {
    id: "education",
    sector: "Educational Institutions & Emerging Talent",
    audiences: "Educational Institutions, Students & Young Professionals",
    challenge:
      "Bridging academic foundations with real-world industry readiness, critical thinking, presentation skills, and entrepreneurial capability.",
    eq14Response:
      "Deliver EQ14 SkillX, industry-readiness academies, business simulations, and innovation hackathons.",
    recommendedPillars: ["People", "Innovation"],
  },
];

export interface InsightPreview {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readingTime: string;
  statusLabel: string;
  accent: string;
}

export const featuredInsights: InsightPreview[] = [
  {
    slug: "connecting-learning-to-execution",
    category: "Corporate Strategy & L&D",
    title: "Why Corporate Learning Fails Without Execution Architecture",
    excerpt:
      "Examining how aligning training cohorts directly with departmental SOPs, KPIs, and leadership reinforcement converts workshops into lasting capability.",
    readingTime: "Editorial Framework",
    statusLabel: "EQ14 Perspective",
    accent: "#4169A8",
  },
  {
    slug: "corporate-canvas-system",
    category: "Business Strategy",
    title: "The Nine-Canvas Architecture for Modern Strategic Alignment",
    excerpt:
      "From Business Model and Value Proposition to AI Transformation and Project Execution—how modular canvases create shared clarity across teams.",
    readingTime: "Framework Brief",
    statusLabel: "Methodology Note",
    accent: "#168A91",
  },
  {
    slug: "pragmatic-ai-readiness",
    category: "AI & Digital Transformation",
    title: "From AI Hype to Pragmatic Use-Case Discovery in Enterprises",
    excerpt:
      "A structured approach to assessing organizational AI readiness, prioritizing operational workflows, and preparing teams for responsible adoption.",
    readingTime: "FutureLab Brief",
    statusLabel: "Research Focus",
    accent: "#8061B2",
  },
];
