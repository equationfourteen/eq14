import siteBuilderOverrides from "@/data/site-builder-overrides.json";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

const overrides = (siteBuilderOverrides ?? {}) as Record<string, JsonValue>;

function mergeValue<T>(base: T, override: JsonValue | undefined): T {
  if (override === undefined || override === null) return base;
  if (Array.isArray(base)) {
    return (Array.isArray(override) ? override : base) as T;
  }
  if (base && typeof base === "object") {
    if (typeof override !== "object" || Array.isArray(override)) return base;
    const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [key, value] of Object.entries(override as Record<string, JsonValue>)) {
      result[key] = mergeValue(result[key] as never, value);
    }
    return result as T;
  }
  return (override as T) ?? base;
}

/** Returns a site data object with admin-published overrides applied. */
export function withSiteOverrides<T>(key: string, base: T): T {
  return mergeValue(base, overrides[key]);
}

/** Image + brand asset slots editable from the admin Site Builder. */
export interface SiteImageSlots {
  logo: string;
  logoSmall: string;
  heroVideo: string;
  heroPoster: string;
  about: string;
  canvasHero: string;
  canvasCard: string;
  canvasRetreat: string;
  trainingWorkshop: string;
  contactTrainingImage: string;
  contactEventImage: string;
  ogDefault: string;
}

const DEFAULT_IMAGES: SiteImageSlots = {
  logo: "/logo.webp",
  logoSmall: "/logo-sm.webp",
  heroVideo: "/hero.mp4",
  heroPoster: "/images/canvas-events-hero.webp",
  about: "/images/value-aim-to-create.jpg",
  canvasHero: "/images/canvas-events-hero.jpg",
  canvasCard: "/images/canvas-events-hero-sm.webp",
  canvasRetreat: "/images/canvas-retreat-spotlight.jpg",
  trainingWorkshop: "/images/training-workshop-sm.webp",
  contactTrainingImage: "/corporate_training.webp",
  contactEventImage: "/plan-event.webp",
  ogDefault: "/eq14-logo.webp",
};

export const siteImages: SiteImageSlots = withSiteOverrides<SiteImageSlots>("images", DEFAULT_IMAGES);

/** Rebuild webhook URL saved by admin (falls back to SEO config at runtime). */
export const siteBuilderRebuildWebhookUrl =
  typeof overrides.rebuildWebhookUrl === "string" ? overrides.rebuildWebhookUrl : "";
