import { withSiteOverrides } from "@/lib/siteBuilderMerge";

export interface TrainingCategory {
  id: string;
  index: string;
  title: string;
  focus: string;
  audience: string;
  outcomes: string[];
}

export interface TrainingMethodStep {
  step: string;
  title: string;
  summary: string;
  activities: string[];
  deliverable: string;
}

const BASE_corporateTrainingData = {
  divisionName: "EQ14 Corporate Training",
  hero: {
    headlineLines: [
      "Develop People",
      "Build Potential",
      "Drive Performance",
    ],
    supportingCopy:
      "Transform workplace capabilities through professional corporate training, leadership development and future-ready learning experiences.",
  },
  categories: [
    {
      id: "artificial-intelligence",
      index: "01",
      title: "Artificial Intelligence",
      focus: "Practical AI literacy, prompt workflows, governance, and workplace automation.",
      audience: "Corporate, product & innovation teams",
      outcomes: ["Responsible enterprise AI adoption", "Practical workflow acceleration"],
    },
    {
      id: "compliance",
      index: "02",
      title: "Compliance",
      focus: "Regulatory standards, workplace ethics, POSH, data privacy, and audit readiness.",
      audience: "All employees & governance teams",
      outcomes: ["Consistent policy adherence", "Lower organizational compliance risk"],
    },
    {
      id: "content-development",
      index: "03",
      title: "Content Development",
      focus: "Custom instructional design, curriculum architecture, and learning material creation.",
      audience: "L&D & subject-matter teams",
      outcomes: ["Role-relevant learning modules", "Structured facilitator & learner kits"],
    },
    {
      id: "dei",
      index: "04",
      title: "Diversity, Equity and Inclusion",
      focus: "Inclusive leadership behaviors, psychological safety, and bias-aware collaboration.",
      audience: "People managers & enterprise teams",
      outcomes: ["Equitable team culture", "Stronger cross-background collaboration"],
    },
    {
      id: "it-technical",
      index: "05",
      title: "IT and Technical Training",
      focus: "Role-specific software tooling, cloud/digital systems, and technical mastery.",
      audience: "Engineering, IT & operations teams",
      outcomes: ["Reduced operational rework", "Faster modern tool adoption"],
    },
    {
      id: "leadership",
      index: "06",
      title: "Leadership",
      focus: "Executive judgment, strategic vision, and leading cross-functional transformation.",
      audience: "Senior leaders & department heads",
      outcomes: ["Clearer strategic decision-making", "Stronger executive alignment"],
    },
    {
      id: "learning-outsourcing",
      index: "07",
      title: "Learning Services and Outsourcing",
      focus: "End-to-end training delivery operations, facilitation staffing, and cohort management.",
      audience: "HR & enterprise L&D departments",
      outcomes: ["Scalable training execution", "Lower internal administrative overhead"],
    },
    {
      id: "learning-technologies",
      index: "08",
      title: "Learning Technologies",
      focus: "LMS enablement, digital learning ecosystems, and blended virtual delivery tools.",
      audience: "L&D administrators & trainers",
      outcomes: ["Streamlined digital cohort delivery", "Unified learner engagement tracking"],
    },
    {
      id: "measurement-analytics",
      index: "09",
      title: "Measurement and Analytics",
      focus: "Training ROI evaluation, skill-gap diagnostics, and workplace impact metrics.",
      audience: "L&D leads & business stakeholders",
      outcomes: ["Evidence-backed learning ROI", "Data-guided capability planning"],
    },
    {
      id: "onboarding",
      index: "10",
      title: "Onboarding",
      focus: "Structured new-hire immersion, cultural alignment, and role ramp-up programs.",
      audience: "New hires & people operations teams",
      outcomes: ["Faster time-to-productivity", "Stronger early talent retention"],
    },
    {
      id: "performance-management",
      index: "11",
      title: "Performance Management",
      focus: "Goal alignment, coaching conversations, appraisal discipline, and accountability.",
      audience: "First-time & mid-level managers",
      outcomes: ["Clear expectation setting", "Consistent constructive feedback loops"],
    },
    {
      id: "personalization-pathways",
      index: "12",
      title: "Personalization and Learning Pathways",
      focus: "Role-tailored competency maps and adaptive progression tracks by career stage.",
      audience: "High-potential & functional talent",
      outcomes: ["Targeted individual skill closure", "Higher learner completion rates"],
    },
    {
      id: "professional-development",
      index: "13",
      title: "Professional Development",
      focus: "Communication clarity, executive presence, time mastery, and soft skills.",
      audience: "Managers & emerging professionals",
      outcomes: ["Confident stakeholder communication", "Sharper personal effectiveness"],
    },
    {
      id: "sales",
      index: "14",
      title: "Sales",
      focus: "Consultative B2B selling, value negotiation, and account management discipline.",
      audience: "Sales teams & business developers",
      outcomes: ["Disciplined pipeline discovery", "Stronger commercial negotiation"],
    },
    {
      id: "strategy-alignment",
      index: "15",
      title: "Strategy, Alignment and Planning",
      focus: "Translating business goals into aligned capability plans and execution roadmaps.",
      audience: "Leadership & planning committees",
      outcomes: ["Unified departmental priorities", "Actionable quarterly roadmaps"],
    },
    {
      id: "workforce-development",
      index: "16",
      title: "Workforce Development",
      focus: "Broad-based upskilling, behavioral standards, collaboration, and industry readiness.",
      audience: "Enterprise & operational workforces",
      outcomes: ["Future-ready team capabilities", "Consistent workplace performance"],
    },
  ] as TrainingCategory[],
  methodology: [
    {
      step: "01",
      title: "Assess",
      summary:
        "Map current workforce competencies, role expectations, and operational gaps before designing a single slide.",
      activities: ["Stakeholder interviews", "Skill-gap diagnostic", "Role context review"],
      deliverable: "Capability Needs Brief",
    },
    {
      step: "02",
      title: "Design",
      summary:
        "Structure custom curricula, real-world workplace scenarios, and interactive exercises calibrated to participant seniority.",
      activities: ["Curriculum blueprinting", "Case scenario tailoring", "Pre-work design"],
      deliverable: "Custom Program Syllabus",
    },
    {
      step: "03",
      title: "Deliver",
      summary:
        "Facilitate engaging, high-participation workshops combining practical frameworks, simulations, and peer dialogue.",
      activities: ["Facilitated labs", "Live role-play & feedback", "Action planning"],
      deliverable: "Participant Field Toolkit",
    },
    {
      step: "04",
      title: "Evaluate",
      summary:
        "Review comprehension, behavioral application commitments, and manager observations post-session.",
      activities: ["Application check-ins", "Cohort feedback synthesis", "Manager review"],
      deliverable: "Cohort Learning Summary",
    },
    {
      step: "05",
      title: "Improve",
      summary:
        "Refine follow-on modules and workplace reinforcement loops so learning translates into sustained performance.",
      activities: ["Refresher sprints", "Curriculum iteration", "Next-tier pathway mapping"],
      deliverable: "Continuous Capability Roadmap",
    },
  ] as TrainingMethodStep[],
};

export interface IdeaToExecuteStage {
  step: string;
  title: string;
  summary: string;
  activities: string[];
  tools: string[];
  deliverables: string[];
}

const BASE_corporateCanvasData = {
  divisionName: "EQ14 Corporate Canvas",
  hero: {
    headlineLines: [
      "Corporate Events,",
      "Leadership Retreats",
      "& Experiences",
    ],
    supportingCopy:
      "Curated corporate conferences, executive retreats, destination gatherings, and brand experiences delivered across India and international markets.",
    primaryCta: { label: "Explore Event Portfolio", href: "#events-portfolio" },
    secondaryCta: { label: "Plan Your Event", href: "/contact?intent=event&division=events" },
  },
  ideaToExecute: {
    programName: "EQ14 Idea to Execute",
    headline: "From Concept to Completion",
    status: "proposed" as const,
    stages: [
      {
        step: "01",
        title: "Ideate",
        summary: "Surface high-potential opportunities grounded in market shifts and internal bottlenecks.",
        activities: ["Opportunity framing sprints", "Divergent concept generation", "Initial thesis clustering"],
        tools: ["Innovation Canvas", "Opportunity Briefs"],
        deliverables: ["Shortlisted Concept Theses"],
      },
      {
        step: "02",
        title: "Design",
        summary: "Architect the business model, customer journey, and technical/operational blueprint.",
        activities: ["Operating model design", "Unit economics modeling", "UX & service blueprinting"],
        tools: ["Business Model Canvas", "Customer Experience Canvas"],
        deliverables: ["Complete Strategic & Experience Blueprint"],
      },
      {
        step: "03",
        title: "Validate",
        summary: "Test problem urgency, buyer willingness, and operational feasibility before heavy build.",
        activities: ["Customer discovery interviews", "Market & competitor sizing", "Assumption stress-testing"],
        tools: ["Value Proposition Canvas", "Feasibility Matrix"],
        deliverables: ["Evidence-Backed Validation Brief"],
      },
      {
        step: "04",
        title: "Develop",
        summary: "Build testable prototypes, SOPs, and pilot-ready operational workflows.",
        activities: ["Rapid prototype assembly", "SOP & team alignment", "Pilot readiness checks"],
        tools: ["Product Strategy Canvas", "AI Transformation Canvas"],
        deliverables: ["Pilot-Ready Prototype & Operating Kit"],
      },
      {
        step: "05",
        title: "Execute",
        summary: "Launch into live environments with structured milestones and cross-team coordination.",
        activities: ["Phased market/internal rollout", "Team coordination cadences", "Bottleneck resolution"],
        tools: ["Project Execution Canvas", "Milestone Trackers"],
        deliverables: ["Live Deployment & Delivery Governance"],
      },
    ] as IdeaToExecuteStage[],
  },
};

export interface TrainingPracticeTrack {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  pillarsLabel: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  accent: string;
}

const BASE_corporateTrainingExtendedData = {
  tracks: [
    {
      id: "cxos-ethos",
      number: "01",
      title: "CXO ETHOS",
      subtitle: "Executive & C-Suite Development",
      pillarsLabel: "Leadership · Strategy · Organisational Growth",
      tagline: "Empowering Leaders Shaping Business Futures",
      description:
        "We curate specialised learning and development interventions for CXOs, business leaders, senior management and executives, equipping them to navigate business complexities, lead transformation and drive organisational growth.",
      accent: "#244F91",
      focusAreas: [
        "Strategic Leadership & Business Acumen",
        "Executive Coaching & Mentoring",
        "Leadership & Management Development",
        "Strategic Thinking & Decision-Making",
        "Change Management & Business Transformation",
        "Corporate Governance & Workplace Ethics",
        "Emotional Intelligence & Executive Effectiveness",
        "Innovation, AI & Digital Transformation",
        "Business Strategy & Future Readiness",
      ],
    },
    {
      id: "workforce-development",
      number: "02",
      title: "Corporate & Workforce Development",
      subtitle: "Transforming Teams Through Continuous Learning",
      pillarsLabel: "Transforming Teams Through Continuous Learning",
      tagline: "Building Skills Strengthening Teams Enhancing Performance",
      description:
        "We deliver practical, customised training programmes designed to enhance employee capabilities, strengthen team effectiveness and create a more productive, skilled and efficient workforce.",
      accent: "#F29A38",
      focusAreas: [
        "Communication & Interpersonal Skills",
        "Soft Skills & Behavioural Development",
        "Team Building & Collaboration",
        "Customer Service & Service Excellence",
        "Sales, Negotiation & Business Development",
        "Time Management & Personal Effectiveness",
        "Workplace Behaviour & Professional Etiquette",
        "Productivity & Operational Efficiency",
        "Problem-Solving & Decision-Making",
        "AI, Technology & Digital Skills",
        "Digital Literacy & Technology Adoption",
        "Workplace Ethics & Professional Conduct",
      ],
    },
  ] as TrainingPracticeTrack[],
};

export interface CanvasEventPortfolioCategory {
  id: string;
  number: string;
  title: string;
  items: string[];
  note?: string;
}

const BASE_corporateCanvasEventsData = {
  heading: "Conceptualising Experiences Creating Connections Delivering Impact",
  intro:
    "We specialise in conceptualising, planning, organising, managing and executing corporate events, business gatherings and destination experiences across India and international markets.",
  subIntro:
    "From the first creative concept to post-event closure, we align strategy, venue curation, production, hospitality, and on-ground direction so every gathering meets clear business goals.",
  portfolio: [
    {
      id: "conferences",
      number: "01",
      title: "Corporate Conferences & Business Gatherings",
      items: [
        "Corporate Conferences, Conventions & Summits",
        "Seminars & Business Forums",
        "Leadership & CXO Meets",
        "Annual Business Meets",
        "Dealer & Channel Partner Meets",
        "Business Networking Events",
      ],
    },
    {
      id: "retreats-planning",
      number: "02",
      title: "Corporate Planning & Leadership Retreats",
      items: [
        "Strategic Planning Retreats",
        "Leadership & Executive Retreats",
        "Annual Business Planning Meets",
        "Visioning & Goal-Setting Workshops",
        "Team Alignment & Strategy Offsites",
        "Management Retreats",
      ],
    },
    {
      id: "destination-retreats",
      number: "03",
      title: "Destination Retreats & Experiences",
      items: [
        "Corporate Destination Retreats",
        "Leadership & Executive Getaways",
        "Team-Building Retreats",
        "Incentive & Recognition Retreats",
        "Curated Offsite Experiences",
        "Business & Leisure Retreats",
      ],
      note: "We curate and manage destination-based corporate retreats that bring teams and leadership together beyond the conventional workplace. From destination selection and travel coordination to programme planning, accommodation, hospitality and on-ground execution, we create thoughtfully designed experiences that encourage strategic thinking, collaboration, team bonding and rejuvenation.",
    },
    {
      id: "employee-engagement",
      number: "04",
      title: "Employee Engagement & Team Experiences",
      items: [
        "Employee Engagement Programmes",
        "Team Building Activities",
        "Outbound Learning Experiences",
        "Employee Celebrations & Award Functions",
        "Recognition & Reward Programmes",
        "Corporate Celebrations & Special Events",
      ],
    },
    {
      id: "brand-experiences",
      number: "05",
      title: "Brand & Business Experiences",
      items: [
        "Product Launches",
        "Brand Activations & Corporate Showcases",
        "Partner & Stakeholder Engagements",
        "Business Networking Experiences",
        "Industry & Corporate Events",
      ],
    },
  ] as CanvasEventPortfolioCategory[],
};

export const corporateTrainingData = withSiteOverrides(
  "corporateTrainingData",
  BASE_corporateTrainingData
);
export const corporateCanvasData = withSiteOverrides("corporateCanvasData", BASE_corporateCanvasData);
export const corporateTrainingExtendedData = withSiteOverrides(
  "corporateTrainingExtendedData",
  BASE_corporateTrainingExtendedData
);
export const corporateCanvasEventsData = withSiteOverrides(
  "corporateCanvasEventsData",
  BASE_corporateCanvasEventsData
);
