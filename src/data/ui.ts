import { withSiteOverrides } from "@/lib/siteBuilderMerge";

const BASE_ui = {
  navbar: {
    homeAriaLabel: "EQ14 Home",
    contactLabel: "Contact",
    contactCta: "Contact EQ14",
    openMenuLabel: "Open menu",
    closeMenuLabel: "Close menu",
  },
  whatsapp: {
    prefillMessage: "Hello EQ14 team, I would like to connect regarding your programs.",
    ariaLabel: "Chat with EQ14 on WhatsApp",
    srLabel: "Chat with EQ14 on WhatsApp",
  },
  privacyBanner: {
    ariaLabel: "Privacy Policy and Cookie Notice",
    messageBeforePrivacy:
      "We use essential session storage and internal diagnostic technologies to ensure optimal platform performance, maintain system security, and evaluate aggregate browsing metrics. By continuing to browse this website, you acknowledge our ",
    privacyLinkLabel: "Privacy Policy",
    middleText: " and ",
    cookieLinkLabel: "Cookie & Tracking Notice",
    messageAfterCookie: ".",
    acceptLabel: "Accept",
  },
  divisionsStrip: {
    eyebrow: "Human-First Development",
    heading: "Our services vertical",
    description:
      "Two specialized offerings under one parent standard—people capability and strategic business design.",
    training: {
      badge: "Division 01 · People",
      imageAlt: "Corporate leadership workshop",
      title: "Corporate Training",
      description:
        "Human-centric workforce learning, leadership cohorts, communication mastery, and AI skills.",
      cta: "Explore Training",
    },
    canvas: {
      badge: "Division 02 · Events",
      imageAlt: "Contemporary corporate summit and executive retreat pavilion at dusk",
      title: "Corporate Canvas",
      description:
        "Corporate conferences, leadership & destination retreats, brand experiences, and structured event planning.",
      cta: "Explore Canvas",
    },
  },
  finalCta: {
    eyebrow: "From ideas to impact",
    heading: "Let's create what's next",
    description:
      "Whether you are building workforce capability, aligning corporate strategy, assessing AI readiness, or launching an execution roadmap, EQ14 is structured to partner with your organization.",
    cards: [
      {
        label: "Share your Training requirements",
        description: "Share your requirements",
        detail: "Tell us about your team, goals, and timeline.",
        href: "/contact?intent=industry",
      },
      {
        label: "Apply as Resource Person",
        description: "Join our expert network",
        detail: "Bring your domain expertise to EQ14 engagements.",
        href: "/contact?intent=resource",
      },
    ],
  },
  contactPage: {
    breadcrumbLabel: "Contact",
    eyebrow: "Inquiries & Partnerships",
    heading: "Start a conversation with EQ14",
    intro:
      "Reach out to tailor a workforce cohort through EQ14 Corporate Training, facilitate a strategic framework with EQ14 Corporate Canvas, or explore advisory and events.",
  },
};

export const uiContent = withSiteOverrides("ui", BASE_ui);
export type UiContent = typeof BASE_ui;
