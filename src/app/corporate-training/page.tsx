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
  buildItemListSchema,
  buildServiceSchema,
  buildWebPageSchema,
  serializeJsonLd,
  TRAINING_OG_IMAGE,
} from "@/lib/seo";

const PAGE_DESCRIPTION =
  "Develop People. Build Potential. Drive Performance. Transform workplace capabilities through EQ14 Corporate Training—16 specialized programs, CXO ETHOS and Workforce Development tracks, and our 5-stage engagement methodology.";

export function generateMetadata(): Promise<Metadata> {
  return buildDynamicPageMetadata({
    title: "EQ14 Corporate Training",
    description: PAGE_DESCRIPTION,
    path: "/corporate-training/",
    image: TRAINING_OG_IMAGE,
    keywords: [
      "EQ14 Corporate Training",
      "Corporate Leadership Development",
      "CXO ETHOS",
      "Corporate & Workforce Development",
      "AI and Digital Skills Training",
    ],
  });
}

const trainingSchemaGraph = {
  "@context": "https://schema.org",
  "@graph": [
    buildWebPageSchema({
      path: "/corporate-training/",
      name: "EQ14 Corporate Training",
      description: PAGE_DESCRIPTION,
      hasBreadcrumb: true,
    }),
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
};

export default function CorporateTrainingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(trainingSchemaGraph),
        }}
      />
      <TrainingExperience />
      <FaqSection page="training" />
    </>
  );
}
