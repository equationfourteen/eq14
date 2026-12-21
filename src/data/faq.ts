import seoOverridesJson from "@/data/seo-overrides.json";
import { withSiteOverrides } from "@/lib/siteBuilderMerge";

export type FaqPageKey = "home" | "training" | "canvas";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCollection {
  eyebrow: string;
  heading: string;
  subheading: string;
  path: string;
  items: FaqItem[];
}

const DEFAULT_FAQ_CONTENT: Record<FaqPageKey, FaqCollection> = {
  home: {
    eyebrow: "Frequently asked questions",
    heading: "Clarity on how EQ14 works",
    subheading:
      "Concise answers on EQ14's structure, service divisions, geographic reach, and engagement pathways.",
    path: "/",
    items: [
      {
        question: "What does EQ14 do and what are its two divisions?",
        answer:
          "EQ14 is a corporate learning and development organisation focused on strengthening professional capabilities and organisational performance through two divisions: EQ14 Corporate Training for workforce learning, leadership cohorts, communication, and AI skills; and EQ14 Corporate Canvas for corporate conferences, leadership and destination retreats, brand experiences, and structured business canvases.",
      },
      {
        question: "Where is EQ14 located and which markets does it serve?",
        answer:
          "EQ14 is based at EQ 14, Scheme No. 140, Indore, India, and operates with a mandate to serve organisations across India and international markets. Both Corporate Training engagements and Corporate Canvas conferences, retreats, and experiences are structured for domestic and global delivery.",
      },
      {
        question: "How can organisations or experts connect with EQ14?",
        answer:
          "Organisations can share training or event requirements through the EQ14 contact desk at /contact/, while domain specialists can apply to join the expert network as a Resource Person. Direct inquiries are also handled via connect@equation14.com and +91 89598 17421.",
      },
    ],
  },
  training: {
    eyebrow: "Training questions",
    heading: "Questions about EQ14 Corporate Training",
    subheading:
      "Key details on our sixteen training domains, specialized practice tracks, and five-stage engagement methodology.",
    path: "/corporate-training/",
    items: [
      {
        question: "Which capability domains does EQ14 Corporate Training cover?",
        answer:
          "EQ14 Corporate Training covers sixteen specialized corporate training programs: Artificial Intelligence, Compliance, Content Development, Diversity, Equity and Inclusion, IT and Technical Training, Leadership, Learning Services and Outsourcing, Learning Technologies, Measurement and Analytics, Onboarding, Performance Management, Personalization and Learning Pathways, Professional Development, Sales, Strategy, Alignment and Planning, and Workforce Development.",
      },
      {
        question: "What are the two practice tracks in EQ14 Corporate Training?",
        answer:
          "The division is organized into two specialized practice tracks: CXO ETHOS for executive and C-suite development across nine focus areas including strategic leadership, coaching, governance, and AI transformation; and Corporate & Workforce Development for employee teams across twelve focus areas spanning communication, soft skills, sales, productivity, and digital literacy.",
      },
      {
        question: "How does EQ14 structure Corporate Training delivery from assessment to impact?",
        answer:
          "Corporate Training engagements follow a five-stage engagement methodology—Assess, Design, Deliver, Evaluate, and Improve—moving from stakeholder interviews and skill-gap diagnostics to tailored program blueprinting, facilitated cohorts, workplace application evaluation, and continuous improvement.",
      },
      {
        question: "How can an organisation request a customised training cohort?",
        answer:
          "Organisations can share team objectives, context, and timelines through the Corporate Training inquiry desk (/contact/?division=training) or scope an inquiry directly to CXO ETHOS or Corporate & Workforce Development. EQ14 reviews the requirements and proposes a tailored program design with timeline and pricing.",
      },
    ],
  },
  canvas: {
    eyebrow: "Corporate Canvas questions",
    heading: "Questions about EQ14 Corporate Canvas",
    subheading:
      "How EQ14 plans end-to-end corporate events, destination retreats, strategic canvases, and the Idea to Execute pipeline.",
    path: "/corporate-canvas/",
    items: [
      {
        question: "What types of corporate events does EQ14 Corporate Canvas deliver?",
        answer:
          "EQ14 Corporate Canvas delivers five event and experience verticals across India and international markets: Corporate Conferences & Business Gatherings, Corporate Planning & Leadership Retreats, Destination Retreats & Experiences, Employee Engagement & Team Experiences, and Brand & Business Experiences including product launches and activations.",
      },
      {
        question: "How does the EQ14 Idea to Execute pipeline work?",
        answer:
          "EQ14 Idea to Execute is a five-stage framework moving concepts from Ideate and Design through Validate, Develop, and Execute. Each stage pairs structured activities with canvas tools such as the Innovation Canvas, Business Model Canvas, Customer Experience Canvas, Value Proposition Canvas, AI Transformation Canvas, and Project Execution Canvas.",
      },
      {
        question: "What is included in EQ14's End-to-End Event Management?",
        answer:
          "The nine-phase event lifecycle covers event conceptualisation and creative planning, destination and venue selection, design, production and branding, travel, logistics and hospitality management, accommodation and guest management, speaker and facilitator coordination, technical and audio-visual management, on-ground execution, and post-event closure.",
      },
      {
        question: "What are the twelve frameworks in the Strategic Corporate Canvas Explorer?",
        answer:
          "The explorer organizes twelve structured canvases across four categories: Foundation (Business Model, Value Proposition, Startup), Growth & Market (Innovation, Product Strategy, Marketing, Customer Experience), Organization & AI (Leadership, Employee Development, AI Transformation), and Execution (Project Execution, Event Planning).",
      },
      {
        question: "How can organisations plan a custom event or retreat with EQ14 Corporate Canvas?",
        answer:
          "Organisations can share event objectives, attendee profile, destination preferences, and timelines through the Corporate Canvas inquiry desk (/contact/?division=canvas) to receive a curated experience concept and execution plan.",
      },
    ],
  },
};

const overrideFaqs = (
  seoOverridesJson as { aeo?: { faqs?: Partial<Record<FaqPageKey, FaqCollection>> } }
)?.aeo?.faqs;

const BASE_faqContent: Record<FaqPageKey, FaqCollection> = {
  home: overrideFaqs?.home?.items ? overrideFaqs.home : DEFAULT_FAQ_CONTENT.home,
  training: overrideFaqs?.training?.items ? overrideFaqs.training : DEFAULT_FAQ_CONTENT.training,
  canvas: overrideFaqs?.canvas?.items ? overrideFaqs.canvas : DEFAULT_FAQ_CONTENT.canvas,
};

export const faqContent = withSiteOverrides("faqContent", BASE_faqContent);
