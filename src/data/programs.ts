import { PillarId } from "./pillars";

export interface ProgramItem {
  slug: string;
  name: string;
  tagline: string;
  pillar: PillarId;
  status: "proposed" | "planned";
  overview: string;
  targetAudience: string[];
  objectives: string[];
  activities: string[];
  methodology: string;
  deliverables: string[];
  featured?: boolean;
}

export const signaturePrograms: ProgramItem[] = [
  {
    slug: "eq14-360",
    name: "EQ14 360°",
    tagline: "Organizational assessment and development",
    pillar: "strategy",
    status: "proposed",
    featured: true,
    overview:
      "A comprehensive diagnostic and capability-alignment initiative designed to evaluate people readiness, operational workflows, and strategic execution gaps across an organization.",
    targetAudience: ["CEOs and business owners", "HR leaders", "Department heads"],
    objectives: [
      "Establish an objective baseline of organizational health and capability",
      "Identify departmental friction and strategic alignment priorities",
      "Translate diagnostic findings into a sequenced transformation roadmap",
    ],
    activities: [
      "Operational assessment interviews",
      "Capability and KPI mapping",
      "Executive alignment briefing",
    ],
    methodology: "Diagnostic audit followed by Corporate Canvas alignment and phased execution planning.",
    deliverables: [
      "Organizational Readiness Report",
      "Departmental Alignment Matrix",
      "Prioritized Transformation Roadmap",
    ],
  },
  {
    slug: "eq14-rise",
    name: "EQ14 Rise",
    tagline: "Leadership development program",
    pillar: "people",
    status: "proposed",
    featured: true,
    overview:
      "A structured leadership trajectory for emerging managers and senior decision-makers focused on strategic judgment, team alignment, and executive communication.",
    targetAudience: ["Department heads and managers", "High-potential leads", "HR leaders"],
    objectives: [
      "Strengthen executive decision-making under uncertainty",
      "Build cross-functional team leadership capability",
      "Connect leadership habits directly to operational KPIs",
    ],
    activities: [
      "Interactive leadership workshops",
      "Decision-making case simulations",
      "Peer coaching cohorts",
    ],
    methodology: "Experiential cohort learning reinforced by workplace application projects.",
    deliverables: [
      "Individual Leadership Canvas",
      "Team Alignment Action Plan",
      "Completion Evaluation Summary",
    ],
  },
  {
    slug: "eq14-futureready",
    name: "EQ14 FutureReady",
    tagline: "Workforce and technology readiness",
    pillar: "innovation",
    status: "proposed",
    featured: true,
    overview:
      "A practical readiness program equipping teams and managers to navigate AI adoption, digital workflows, and evolving workplace expectations responsibly.",
    targetAudience: ["Corporate organizations", "Technology companies", "Young professionals"],
    objectives: [
      "Demystify AI and emerging digital tools for non-technical and technical teams",
      "Identify high-value workflow automation opportunities",
      "Build confident digital fluency across departments",
    ],
    activities: [
      "AI awareness briefings",
      "Use-case discovery labs",
      "Digital skill sprints",
    ],
    methodology: "AI Transformation Canvas mapping paired with hands-on role-specific labs.",
    deliverables: [
      "Departmental AI Readiness Snapshot",
      "Prioritized Use-Case Shortlist",
      "Digital Adoption Playbook",
    ],
  },
  {
    slug: "eq14-thinktank",
    name: "EQ14 ThinkTank",
    tagline: "Business knowledge and expert discussions",
    pillar: "innovation",
    status: "proposed",
    featured: true,
    overview:
      "Curated executive roundtables, industry dialogues, and structured research briefings exploring strategy, organizational transformation, and the future of work.",
    targetAudience: ["CEOs and business owners", "Business consultants", "Industry leaders"],
    objectives: [
      "Foster cross-industry dialogue on emerging business challenges",
      "Distill practical research insights for executive decision-makers",
      "Connect practitioners across consulting, technology, and industry",
    ],
    activities: [
      "Executive roundtables",
      "Panel dialogues",
      "Research brief publications",
    ],
    methodology: "Moderated thematic inquiry resulting in distilled executive takeaways.",
    deliverables: [
      "Roundtable Synthesis Brief",
      "Sector Trend Perspectives",
      "Actionable Discussion Frameworks",
    ],
  },
  {
    slug: "eq14-launchpad",
    name: "EQ14 Launchpad",
    tagline: "Startup development and idea validation",
    pillar: "execution",
    status: "proposed",
    featured: true,
    overview:
      "A disciplined venture-building experience guiding founders and corporate intrapreneurs from raw concept through problem validation, business modeling, and prototype execution.",
    targetAudience: ["Entrepreneurs and startup founders", "Corporate venture teams", "Students"],
    objectives: [
      "Validate real market problems before heavy capital commitment",
      "Structure viable business models and go-to-market plans",
      "Accelerate transition from concept to testable prototype",
    ],
    activities: [
      "Problem validation sprints",
      "Startup & Value Proposition Canvas sessions",
      "Prototype design & pitch reviews",
    ],
    methodology: "EQ14 Idea-to-Execute six-stage venture pipeline.",
    deliverables: [
      "Validated Startup Canvas",
      "Prototype Specification",
      "Go-To-Market Execution Plan",
    ],
  },
  {
    slug: "eq14-skillx",
    name: "EQ14 SkillX",
    tagline: "Professional skill development",
    pillar: "people",
    status: "proposed",
    overview:
      "Focused capability sprints targeting communication, critical thinking, presentation mastery, and collaborative problem solving for modern professionals.",
    targetAudience: ["Young professionals", "Corporate teams", "Educational institutions"],
    objectives: [
      "Close practical workplace communication and analytical gaps",
      "Elevate structured problem-solving confidence",
      "Prepare early-career talent for corporate expectations",
    ],
    activities: [
      "Skill labs and live critiques",
      "Presentation clinics",
      "Applied team exercises",
    ],
    methodology: "Practice-first micro-labs with structured facilitator feedback.",
    deliverables: [
      "Core Competency Assessment",
      "Practical Skill Toolkit",
      "Applied Capstone Presentation",
    ],
  },
  {
    slug: "eq14-innovation-challenge",
    name: "EQ14 Innovation Challenge",
    tagline: "Business problem-solving competitions",
    pillar: "innovation",
    status: "planned",
    overview:
      "Structured corporate and inter-institutional challenges mobilizing cross-disciplinary teams to solve real operational, sustainability, or market problems.",
    targetAudience: ["Corporate organizations", "Educational institutions", "Entrepreneurs"],
    objectives: [
      "Surface fresh solutions to defined business bottlenecks",
      "Cultivate collaborative problem-solving across silos",
      "Identify standout concepts for execution incubation",
    ],
    activities: [
      "Challenge problem framing",
      "Mentored ideation & hackathon sprints",
      "Executive jury evaluations",
    ],
    methodology: "Design-thinking sprint format culminating in structured feasibility pitches.",
    deliverables: [
      "Evaluated Solution Concepts",
      "Innovation Canvas Submissions",
      "Shortlisted Pilot Candidates",
    ],
  },
  {
    slug: "eq14-business-simulation",
    name: "EQ14 Business Simulation",
    tagline: "Practical management and decision-making simulations",
    pillar: "execution",
    status: "proposed",
    featured: true,
    overview:
      "Scenario-based management simulations placing leaders and teams inside realistic market, financial, and operational trade-offs without real-world downside risk.",
    targetAudience: ["Department heads and managers", "Corporate cohorts", "Business students"],
    objectives: [
      "Sharpen cross-functional trade-off analysis under time pressure",
      "Demonstrate how departmental decisions impact company-wide KPIs",
      "Strengthen collaborative crisis and growth response",
    ],
    activities: [
      "Multi-round scenario rounds",
      "Resource allocation exercises",
      "Facilitated debrief and KPI review",
    ],
    methodology: "Experiential simulation cycles followed by strategic debriefing.",
    deliverables: [
      "Simulation Performance Debrief",
      "Decision-Making Pattern Insights",
      "Team Collaboration Takeaways",
    ],
  },
  {
    slug: "eq14-impact",
    name: "EQ14 Impact",
    tagline: "Organizational and social impact initiatives",
    pillar: "people",
    status: "planned",
    overview:
      "Purpose-driven capability and community readiness initiatives aligning corporate talent development with measurable organizational and societal value.",
    targetAudience: ["Corporate CSR & HR leaders", "Educational institutions", "Young professionals"],
    objectives: [
      "Extend structured professional readiness to emerging communities",
      "Connect corporate mentorship with institutional skill needs",
      "Build sustainable, measurable capability ecosystems",
    ],
    activities: [
      "Community readiness workshops",
      "Mentorship bridges",
      "Impact evaluation frameworks",
    ],
    methodology: "Collaborative institutional partnerships structured around clear outcome tracking.",
    deliverables: [
      "Initiative Blueprint",
      "Participant Readiness Summary",
      "Impact Measurement Framework",
    ],
  },
  {
    slug: "eq14-masterclass",
    name: "EQ14 Masterclass",
    tagline: "Expert-led learning experiences",
    pillar: "strategy",
    status: "proposed",
    overview:
      "Focused executive sessions led by domain practitioners diving deep into corporate strategy, AI adoption, B2B sales systems, and organizational transformation.",
    targetAudience: ["CEOs and business owners", "Managers", "Consultants and trainers"],
    objectives: [
      "Deliver concentrated strategic insight in high-signal formats",
      "Equip leaders with immediately usable mental models and canvases",
      "Facilitate peer exchange among senior practitioners",
    ],
    activities: [
      "Deep-dive practitioner keynotes",
      "Guided canvas application",
      "Executive Q&A",
    ],
    methodology: "High-density practitioner briefing paired with structured framework application.",
    deliverables: [
      "Executive Framework Guide",
      "Applied Session Canvas",
      "Follow-Up Resource Brief",
    ],
  },
];
