import type { Metadata } from "next";
import { CanvasExperience } from "@/components/canvas/CanvasExperience";
import { FaqSection } from "@/components/sections/FaqSection";
import {
  corporateCanvasData,
  corporateCanvasEventsData,
} from "@/data/divisions";
import {
  buildBreadcrumbSchema,
  buildDynamicPageMetadata,
  buildDynamicPageSchemaGraph,
  buildItemListSchema,
  buildServiceSchema,
  CANVAS_OG_IMAGE,
  fetchLiveFaqCollection,
  serializeJsonLd,
} from "@/lib/seo";

export const revalidate = 60;

const PAGE_DESCRIPTION =
  "Conceptualising Experiences. Creating Connections. Delivering Impact. Corporate conferences, leadership and destination retreats, brand experiences, and the 5-stage Idea to Execute framework.";

const DEFAULT_CANVAS_KEYWORDS = [
  "EQ14 Corporate Canvas",
  "Corporate Conferences and Summits",
  "Leadership Retreats",
  "Destination Retreats",
  "Business Model Canvas",
  "AI Transformation Canvas",
  "Idea to Execute",
];

export function generateMetadata(): Promise<Metadata> {
  return buildDynamicPageMetadata({
    title: "EQ14 Corporate Canvas",
    description: PAGE_DESCRIPTION,
    path: "/corporate-canvas/",
    image: CANVAS_OG_IMAGE,
    keywords: DEFAULT_CANVAS_KEYWORDS,
  });
}

export default async function CorporateCanvasPage() {
  const [canvasSchemaGraph, initialCanvasFaqs] = await Promise.all([
    buildDynamicPageSchemaGraph({
      path: "/corporate-canvas/",
      name: "EQ14 Corporate Canvas",
      description: PAGE_DESCRIPTION,
      hasBreadcrumb: true,
      keywords: DEFAULT_CANVAS_KEYWORDS,
      extraNodes: [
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
          "idea-to-execute",
          "EQ14 Idea to Execute Pipeline",
          corporateCanvasData.ideaToExecute.stages.map((stage) => ({
            name: `${stage.step}. ${stage.title}`,
            description: stage.summary,
          }))
        ),
      ],
    }),
    fetchLiveFaqCollection("canvas"),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(canvasSchemaGraph),
        }}
      />
      <CanvasExperience />
      <FaqSection page="canvas" initialCollection={initialCanvasFaqs} />
    </>
  );
}
