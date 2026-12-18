import type { Metadata } from "next";
import { CanvasExperience } from "@/components/canvas/CanvasExperience";
import { FaqSection } from "@/components/sections/FaqSection";
import {
  corporateCanvasData,
  corporateCanvasEventsData,
  corporateTrainingData,
} from "@/data/divisions";
import {
  buildBreadcrumbSchema,
  buildItemListSchema,
  buildPageMetadata,
  buildServiceSchema,
  buildWebPageSchema,
  CANVAS_OG_IMAGE,
  serializeJsonLd,
} from "@/lib/seo";

const PAGE_DESCRIPTION =
  "Conceptualising Experiences. Creating Connections. Delivering Impact. Corporate conferences, leadership and destination retreats, brand experiences, 9-phase event management, and 12 structured business strategy canvases.";

export const metadata: Metadata = buildPageMetadata({
  title: "EQ14 Corporate Canvas",
  description: PAGE_DESCRIPTION,
  path: "/corporate-canvas/",
  image: CANVAS_OG_IMAGE,
  keywords: [
    "EQ14 Corporate Canvas",
    "Corporate Conferences and Summits",
    "Leadership Retreats",
    "Destination Retreats",
    "Business Model Canvas",
    "AI Transformation Canvas",
  ],
});

const canvasSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    buildWebPageSchema({
      path: "/corporate-canvas/",
      name: "EQ14 Corporate Canvas",
      description: PAGE_DESCRIPTION,
      hasBreadcrumb: true,
    }),
    buildBreadcrumbSchema("/corporate-canvas/", [
      { name: "Home", path: "/" },
      { name: "Corporate Canvas", path: "/corporate-canvas/" },
    ]),
    buildServiceSchema({
      path: "/corporate-canvas/",
      idFragment: "service",
      name: corporateCanvasData.divisionName,
      serviceType: "Corporate Events, Leadership Retreats and Business Strategy Canvases",
      description: PAGE_DESCRIPTION,
    }),
    buildItemListSchema(
      "/corporate-canvas/",
      "event-portfolio",
      "EQ14 Corporate Canvas Event & Experience Portfolio",
      corporateCanvasEventsData.portfolio.map((cat) => ({
        name: cat.title,
        description: cat.items.join(", "),
      }))
    ),
    buildItemListSchema(
      "/corporate-canvas/",
      "strategic-canvases",
      "EQ14 Strategic Corporate Canvases",
      corporateCanvasData.canvases.map((canvas) => ({
        name: canvas.name,
        description: canvas.purpose,
      }))
    ),
    buildItemListSchema(
      "/corporate-canvas/",
      "engagement-methodology",
      "EQ14 Engagement Methodology",
      corporateTrainingData.methodology.map((stage) => ({
        name: `${stage.step}. ${stage.title}`,
        description: stage.summary,
      }))
    ),
  ],
};

export default function CorporateCanvasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(canvasSchemaGraph),
        }}
      />
      <CanvasExperience />
      <FaqSection page="canvas" />
    </>
  );
}
