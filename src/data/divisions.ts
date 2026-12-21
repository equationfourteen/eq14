import { withSiteOverrides } from "@/lib/siteBuilderMerge";

export interface TrainingCategory {
  id: string;
  index: string;
  title: string;
  focus: string;
  audience: string;
  outcomes: string[];
}

export interface TrainingProgram {
  slug: string;
  name: string;
  category: string;
  status: "proposed" | "planned";
  durationFormat: string;
  summary: string;
  targetAudience: string;
  objectives: string[];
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
  divisionNumber: "01",
  tagline: "Developing People Strengthening Performance",
  shortDescriptor: "People · Skills · Leadership · Performance",
  route: "/corporate-training",
  palette: {
    primary: "#244F91",
    secondary: "#367DEB",
    accentOrange: "#F29A38",
    accentLavender: "#8C78C9",
    background: "#F7F8FC",
    text: "#202A39",
  },
  hero: {
    headlineLines: [
      "Develop People",
      "Build Potential",
      "Drive Performance",
    ],
    supportingCopy:
      "Transform workplace capabilities through professional corporate training, leadership development and future-ready learning experiences.",
    primaryCta: { label: "Explore Training Programs", href: "#training-catalogue" },
    secondaryCta: { label: "Request Corporate Training", href: "/contact?division=training" },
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
  signaturePrograms: [
    {
      slug: "eq14-rise",
      name: "EQ14 Rise",
      category: "Leadership",
      status: "proposed",
      durationFormat: "Multi-week cohort",
      summary:
        "A structured leadership acceleration journey equipping emerging and mid-tier managers for higher-stakes decision-making and team alignment.",
      targetAudience: "Managers, team leads, and high-potential successors",
      objectives: [
        "Transition from individual contributor habits to team leadership",
        "Practice structured decision-making under competing operational priorities",
        "Connect people leadership directly to business KPIs",
      ],
      outcomes: ["Individual Leadership Action Plan", "Applied Workplace Capstone"],
    },
    {
      slug: "eq14-skillx",
      name: "EQ14 SkillX",
      category: "Core Skills",
      status: "proposed",
      durationFormat: "Modular sprint labs",
      summary:
        "Practice-first capability labs focused on executive communication, presentation clarity, critical thinking, and applied problem solving.",
      targetAudience: "Early-career professionals, corporate teams, and campus cohorts",
      objectives: [
        "Sharpen structured presentation and stakeholder communication",
        "Build analytical framing for everyday workplace problems",
      ],
      outcomes: ["Competency Baseline", "Live Presentation Critique & Playbook"],
    },
    {
      slug: "eq14-futureready",
      name: "EQ14 FutureReady",
      category: "AI & Digital",
      status: "proposed",
      durationFormat: "Executive & team workshops",
      summary:
        "Workforce technology readiness empowering non-technical and technical teams to work effectively alongside modern AI and digital tools.",
      targetAudience: "Corporate departments, HR leaders, and operations teams",
      objectives: [
        "Build practical AI awareness grounded in real daily workflows",
        "Identify safe, high-leverage productivity improvements across roles",
      ],
      outcomes: ["Role-Based Digital Playbook", "Departmental Readiness Snapshot"],
    },
    {
      slug: "eq14-masterclass",
      name: "EQ14 Masterclass",
      category: "Executive",
      status: "proposed",
      durationFormat: "Focused practitioner sessions",
      summary:
        "High-density expert-led sessions addressing commercial negotiation, B2B sales leadership, change management, and organizational behavior.",
      targetAudience: "Business owners, department heads, and senior specialists",
      objectives: [
        "Deliver actionable frameworks in focused executive time blocks",
        "Translate domain expertise into immediate team practices",
      ],
      outcomes: ["Practitioner Toolkit", "Guided Implementation Checklist"],
    },
    {
      slug: "eq14-leadership-academy",
      name: "EQ14 Leadership Academy",
      category: "Leadership",
      status: "planned",
      durationFormat: "Structured enterprise track",
      summary:
        "An end-to-end corporate academy curriculum aligning multi-tier management pipelines with organizational culture and strategic execution.",
      targetAudience: "Enterprise HR & L&D leadership cohorts",
      objectives: [
        "Establish a shared leadership language across management layers",
        "Reinforce organizational culture during periods of growth or transition",
      ],
      outcomes: ["Enterprise Leadership Curriculum", "Cohort Progress Architecture"],
    },
    {
      slug: "eq14-team-excellence",
      name: "EQ14 Team Excellence",
      category: "Team & Culture",
      status: "proposed",
      durationFormat: "Interactive team intensives",
      summary:
        "Experiential workshops designed to strengthen cross-functional trust, collaboration rhythms, accountability, and shared execution.",
      targetAudience: "Cross-functional project teams & business units",
      objectives: [
        "Resolve friction in cross-departmental handoffs",
        "Align team norms around measurable delivery commitments",
      ],
      outcomes: ["Team Collaboration Charter", "90-Day Rhythm Commitments"],
    },
  ] as TrainingProgram[],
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

export interface CanvasFramework {
  id: string;
  code: string;
  name: string;
  category: "Foundation" | "Growth & Market" | "Organization & AI" | "Execution";
  purpose: string;
  description: string;
  keyComponents: string[];
  businessApplication: string;
  deliverables: string[];
}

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
  divisionNumber: "02",
  tagline: "Conceptualising Experiences Creating Connections Delivering Impact",
  shortDescriptor: "Conferences · Retreats · Brand Experiences · Strategy Canvases",
  route: "/corporate-canvas",
  palette: {
    primary: "#087F82",
    secondary: "#12A88A",
    accentMint: "#A7E4D1",
    dark: "#142D3D",
    background: "#F5F8F6",
    gold: "#C5A66A",
  },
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
  canvases: [
    {
      id: "business-model",
      code: "01",
      name: "Business Model Canvas",
      category: "Foundation",
      purpose: "Map how an enterprise creates, delivers, and captures sustainable economic value.",
      description:
        "A visual nine-block operating blueprint aligning customer segments, value propositions, channels, revenue logic, and cost structures.",
      keyComponents: [
        "Customer Segments",
        "Value Propositions",
        "Channels",
        "Customer Relationships",
        "Revenue Streams",
        "Key Resources",
        "Key Activities",
        "Key Partners",
        "Cost Structure",
      ],
      businessApplication: "Annual strategic alignment, business unit redesign, and expansion planning.",
      deliverables: ["Validated 9-Block Architecture", "Unit Economics Assumptions", "Priority Action Matrix"],
    },
    {
      id: "value-proposition",
      code: "02",
      name: "Value Proposition Canvas",
      category: "Foundation",
      purpose: "Verify sharp product-market fit between customer pains and solution design.",
      description:
        "Aligns real customer jobs, pains, and desired gains directly against product features, pain relievers, and gain creators.",
      keyComponents: [
        "Customer Jobs",
        "Customer Pains",
        "Customer Gains",
        "Products & Services",
        "Pain Relievers",
        "Gain Creators",
      ],
      businessApplication: "New offering launches, B2B repositioning, and commercial messaging clarity.",
      deliverables: ["Buyer Pain-Gain Profile", "Differentiated Value Statement", "Fit Validation Notes"],
    },
    {
      id: "startup",
      code: "03",
      name: "Startup Canvas",
      category: "Foundation",
      purpose: "De-risk early-stage ventures from problem hypothesis to repeatable traction.",
      description:
        "Structures founder assumptions across problem severity, early adopters, unfair advantage, solution scope, and key validation metrics.",
      keyComponents: [
        "Problem Statement",
        "Early Adopters",
        "Unique Value",
        "Solution MVP",
        "Distribution Channels",
        "Key Metrics",
        "Revenue Model",
        "Burn & Milestones",
      ],
      businessApplication: "Founder incubation, corporate spinouts, and seed-stage readiness.",
      deliverables: ["Lean Hypothesis Map", "MVP Scope Definition", "90-Day Validation Plan"],
    },
    {
      id: "innovation",
      code: "04",
      name: "Innovation Canvas",
      category: "Growth & Market",
      purpose: "Move emerging concepts from creative ideation to commercially viable pilots.",
      description:
        "Balances desirability, technical feasibility, and commercial viability before committing full R&D or capital budgets.",
      keyComponents: [
        "Opportunity Trigger",
        "Novelty & Edge",
        "User Desirability",
        "Technical Feasibility",
        "Commercial Viability",
        "Pilot Experiment",
      ],
      businessApplication: "Corporate innovation sprints, R&D prioritization, and hackathon follow-through.",
      deliverables: ["Innovation Feasibility Scorecard", "Pilot Experiment Charter", "Risk Mitigation Plan"],
    },
    {
      id: "product-strategy",
      code: "05",
      name: "Product Strategy Canvas",
      category: "Growth & Market",
      purpose: "Connect long-term product vision with prioritized roadmap milestones.",
      description:
        "Clarifies target personas, differentiation moats, release sequencing, and measurable adoption indicators.",
      keyComponents: [
        "Product Vision",
        "Target Personas",
        "Core Differentiators",
        "Capability Pillars",
        "Release Roadmap",
        "Adoption KPIs",
      ],
      businessApplication: "Product portfolio planning, SaaS/platform roadmapping, and feature rationalization.",
      deliverables: ["Product Strategy Blueprint", "Phased Release Priorities", "Success Metric Tree"],
    },
    {
      id: "marketing",
      code: "06",
      name: "Marketing Canvas",
      category: "Growth & Market",
      purpose: "Align brand positioning, audience channels, and demand-generation execution.",
      description:
        "Translates strategic positioning into coherent messaging pillars, funnel stages, content engines, and conversion accountability.",
      keyComponents: [
        "Audience Segments",
        "Brand Positioning",
        "Messaging Pillars",
        "Acquisition Channels",
        "Conversion Funnel",
        "Attribution Metrics",
      ],
      businessApplication: "Go-to-market launches, B2B brand refreshes, and campaign governance.",
      deliverables: ["GTM Channel Matrix", "Messaging Architecture", "Campaign Measurement Plan"],
    },
    {
      id: "customer-experience",
      code: "07",
      name: "Customer Experience Canvas",
      category: "Growth & Market",
      purpose: "Eliminate friction across every touchpoint from discovery to retention.",
      description:
        "Maps customer expectations, emotional friction points, service handoffs, and recovery standards across the lifecycle.",
      keyComponents: [
        "Awareness & Onboarding",
        "Core Usage Moments",
        "Support & Service",
        "Friction Hotspots",
        "Service Standards",
        "Loyalty Drivers",
      ],
      businessApplication: "B2B client retention, service redesign, and customer success standardization.",
      deliverables: ["Lifecycle Friction Map", "Touchpoint Upgrade Plan", "Service SLA Checklist"],
    },
    {
      id: "leadership",
      code: "08",
      name: "Leadership Canvas",
      category: "Organization & AI",
      purpose: "Clarify executive alignment, decision rights, and leadership accountability.",
      description:
        "Helps leadership teams articulate strategic non-negotiables, cultural behaviors, delegation boundaries, and cadence.",
      keyComponents: [
        "Strategic North Star",
        "Decision Rights",
        "Cultural Commitments",
        "Stakeholder Alignment",
        "Leadership Cadence",
        "Succession Priorities",
      ],
      businessApplication: "Executive offsites, leadership transitions, and departmental alignment.",
      deliverables: ["Leadership Alignment Charter", "Governance Cadence", "Accountability Matrix"],
    },
    {
      id: "employee-development",
      code: "09",
      name: "Employee Development Canvas",
      category: "Organization & AI",
      purpose: "Connect workforce skill growth directly to organizational strategy.",
      description:
        "Maps critical future roles, competency gaps, learning interventions, mentoring structures, and progression milestones.",
      keyComponents: [
        "Future Role Needs",
        "Skill Gap Baseline",
        "Learning Pathways",
        "Coaching & Mentorship",
        "Stretch Assignments",
        "Growth Indicators",
      ],
      businessApplication: "HR capability architecture, succession planning, and L&D budgeting.",
      deliverables: ["Role Capability Map", "Learning Intervention Plan", "Progression Framework"],
    },
    {
      id: "ai-transformation",
      code: "10",
      name: "AI Transformation Canvas",
      category: "Organization & AI",
      purpose: "Prioritize practical, responsible AI use cases anchored in business ROI.",
      description:
        "Evaluates high-friction workflows, data readiness, human-in-the-loop governance, tooling choices, and workforce training.",
      keyComponents: [
        "Workflow Bottlenecks",
        "AI Use-Case Candidates",
        "Data & Privacy Readiness",
        "Human Governance",
        "Pilot Architecture",
        "Adoption & Upskilling",
      ],
      businessApplication: "Enterprise AI readiness audits, automation roadmaps, and pilot governance.",
      deliverables: ["Prioritized AI Use-Case Matrix", "Readiness & Risk Checklist", "Pilot Rollout Plan"],
    },
    {
      id: "project-execution",
      code: "11",
      name: "Project Execution Canvas",
      category: "Execution",
      purpose: "Convert strategic initiatives into accountable milestones and delivery governance.",
      description:
        "Defines scope boundaries, cross-functional owners, dependency paths, risk buffers, and measurable completion gates.",
      keyComponents: [
        "Objective & Scope",
        "Milestone Gates",
        "Cross-Team Owners",
        "Resource Allocation",
        "Dependency Risks",
        "Outcome Tracking",
      ],
      businessApplication: "Transformation PMO launches, strategic projects, and operational rollouts.",
      deliverables: ["Execution Roadmap", "RACI Ownership Grid", "Milestone Tracking Cadence"],
    },
    {
      id: "event-planning",
      code: "12",
      name: "Event Planning Canvas",
      category: "Execution",
      purpose: "Architect high-impact corporate summits, hackathons, and executive forums.",
      description:
        "Aligns event purpose, audience curation, experiential programming, partner logistics, and post-event pipeline conversion.",
      keyComponents: [
        "Strategic Purpose",
        "Audience Curation",
        "Program & Speakers",
        "Experience & Flow",
        "Partner Operations",
        "Post-Event Follow-Through",
      ],
      businessApplication: "Leadership summits, innovation challenges, corporate workshops, and expos.",
      deliverables: ["Event Experience Blueprint", "Run-of-Show Structure", "Post-Event Impact Plan"],
    },
  ] as CanvasFramework[],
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
  offerings: [
    "Business model development",
    "Business idea validation",
    "Business strategy workshops",
    "Innovation challenges",
    "Startup development workshops",
    "Corporate problem-solving programs",
    "Business execution planning",
  ],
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
  heading: "Developing Capabilities Elevating Performance",
  visionStatement:
    "With a vision to serve organisations across India and international markets, we provide comprehensive corporate training, skill development, capacity-building and professional development solutions.",
  deliveryAndTna:
    "We specialise in designing, developing and delivering customised learning experiences through classroom, on-site, virtual, online and blended formats. Through Training Needs Analysis (TNA), we identify skill gaps, assess competency requirements and create targeted development interventions aligned with organisational goals.",
  deliveryModes: ["Classroom", "On-Site", "Virtual", "Online", "Blended"],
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
  learningFormats: {
    title: "Our Learning Formats",
    description:
      "From workshops, seminars, boot camps and certification courses to structured learning programmes and customised development interventions, we serve corporates, MSMEs, government bodies, PSUs, institutions, professionals and individuals across India and international markets.",
    formats: [
      "Workshops",
      "Seminars",
      "Boot Camps",
      "Certification Courses",
      "Structured Learning Programmes",
      "Customised Development Interventions",
    ],
    audiences: [
      "Corporates",
      "MSMEs",
      "Government Bodies",
      "PSUs",
      "Institutions",
      "Professionals & Individuals",
    ],
  },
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
  endToEnd: {
    heading: "End-to-End Event Management",
    tagline: "From Concept to Completion Every Detail Matters",
    description:
      "We manage the complete event lifecycle, bringing together all essential elements under one coordinated approach:",
    items: [
      "Event Conceptualisation & Creative Planning",
      "Destination & Venue Selection",
      "Event Design, Production & Branding",
      "Travel, Logistics & Hospitality Management",
      "Accommodation & Guest Management",
      "Speaker, Expert & Facilitator Coordination",
      "Technical & Audio-Visual Management",
      "On-Ground Event Execution",
      "Event Coordination & Post-Event Closure",
    ],
  },
  approach: {
    heading: "Our Approach",
    paragraphs: [
      "Every event begins with a purpose. We take the time to understand the objective, audience and desired outcomes before translating the idea into a thoughtfully planned experience.",
      "Whether it is an intimate leadership interaction, a strategic planning retreat, a destination getaway, a large-scale corporate convention, an employee engagement initiative or a high-impact product launch, we bring the right people, ideas and execution together.",
    ],
    closingHeadline: "Every Event Has a Purpose Every Experience Has an Impact",
    closingSubline:
      "We bring ideas to life and create experiences worth remembering.",
  },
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
