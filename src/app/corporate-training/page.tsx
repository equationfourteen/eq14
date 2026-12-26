import type { Metadata } from "next";
import { TrainingExperience } from "@/components/training/TrainingExperience";
import { FaqSection } from "@/components/sections/FaqSection";
import {
  corporateTrainingData,
  corporateTrainingExtendedData,
} from "@/data/divisions";
import {
  buildBreadcrumbSchema,
  buildDynamicPageMetadata,
  buildDynamicPageSchemaGraph,
  buildItemListSchema,
  buildServiceSchema,
  fetchLiveFaqCollection,
  serializeJsonLd,
  TRAINING_OG_IMAGE,
} from "@/lib/seo";

export const revalidate = 60;

const PAGE_DESCRIPTION =
  "Develop People. Build Potential. Drive Performance. Transform workplace capabilities through EQ14 Corporate Training—16 specialized programs, CXO ETHOS and Workforce Development tracks, and our 5-stage engagement methodology.";

const DEFAULT_TRAINING_KEYWORDS = [
  "EQ14 Corporate Training",
  "Corporate Leadership Development",
  "CXO ETHOS",
  "Corporate & Workforce Development",
  "AI and Digital Skills Training",
];

export function generateMetadata(): Promise<Metadata> {
  return buildDynamicPageMetadata({
    title: "EQ14 Corporate Training",
    description: PAGE_DESCRIPTION,
    path: "/corporate-training/",
    image: TRAINING_OG_IMAGE,
    keywords: DEFAULT_TRAINING_KEYWORDS,
  });
}

export default async function CorporateTrainingPage() {
  const [trainingSchemaGraph, initialTrainingFaqs] = await Promise.all([
    buildDynamicPageSchemaGraph({
      path: "/corporate-training/",
      name: "EQ14 Corporate Training",
      description: PAGE_DESCRIPTION,
      hasBreadcrumb: true,
      keywords: DEFAULT_TRAINING_KEYWORDS,
      extraNodes: [
        buildBreadcrumbSchema("/corporate-training/", [
          { name: "Home", path: "/" },
          { name: "Corporate Training", path: "/corporate-training/" },
        ]),
        buildServiceSchema({
          path: "/corporate-training/",
          idFragment: "service",
          name: corporateTrainingData.divisionName,
          serviceType: "Corporate Training and Leadership Development",
          description: PAGE_DESCRIPTION,
        }),
        buildItemListSchema(
          "/corporate-training/",
          "training-domains",
          "EQ14 Corporate Training Capability Directory",
          corporateTrainingData.categories.map((cat) => ({
            name: cat.title,
            description: cat.focus,
          }))
        ),
        buildItemListSchema(
          "/corporate-training/",
          "practice-tracks",
          "EQ14 Corporate Training Practice Tracks",
          corporateTrainingExtendedData.tracks.map((track) => ({
            name: track.title,
            description: `${track.subtitle}: ${track.description}`,
          }))
        ),
        buildItemListSchema(
          "/corporate-training/",
          "delivery-methodology",
          "EQ14 Engagement Methodology",
          corporateTrainingData.methodology.map((stage) => ({
            name: `${stage.step}. ${stage.title}`,
            description: stage.summary,
          }))
        ),
      ],
    }),
    fetchLiveFaqCollection("training"),
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(trainingSchemaGraph),
        }}
      />
      <TrainingExperience />
      <FaqSection page="training" initialCollection={initialTrainingFaqs} />
    </>
  );
}
