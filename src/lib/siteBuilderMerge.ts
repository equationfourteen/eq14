import siteBuilderOverrides from "@/data/site-builder-overrides.json";

type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

const overrides = (siteBuilderOverrides ?? {}) as Record<string, JsonValue>;

export function mergeSiteOverride<T>(base: T, override: JsonValue | undefined): T {
  if (override === undefined || override === null) return base;
  if (Array.isArray(base)) {
    return (Array.isArray(override) ? override : base) as T;
  }
  if (base && typeof base === "object") {
    if (typeof override !== "object" || Array.isArray(override)) return base;
    const result: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [key, value] of Object.entries(override as Record<string, JsonValue>)) {
      result[key] = mergeSiteOverride(result[key] as never, value);
    }
    return result as T;
  }
  return (override as T) ?? base;
}

/** Returns a site data object with admin-published overrides applied. */
export function withSiteOverrides<T>(key: string, base: T): T {
  return mergeSiteOverride(base, overrides[key]);
}

export interface SiteImageSlide {
  url: string;
  title?: string;
  tag?: string;
}

export type SiteImageEntry = string | SiteImageSlide;
export type SiteImageValue = SiteImageEntry | SiteImageEntry[];

/** Normalizes any single/multi image slot into clean slide objects with non-empty URLs. */
export function normalizeImageSlides(value: SiteImageValue | undefined | null): SiteImageSlide[] {
  const toSlide = (entry: unknown): SiteImageSlide | null => {
    if (typeof entry === "string") {
      const url = entry.trim();
      return url ? { url } : null;
    }
    if (entry && typeof entry === "object" && !Array.isArray(entry)) {
      const obj = entry as Record<string, unknown>;
      const url = typeof obj.url === "string" ? obj.url.trim() : "";
      if (!url) return null;
      const title = typeof obj.title === "string" ? obj.title.trim() : "";
      const tag = typeof obj.tag === "string" ? obj.tag.trim() : "";
      return {
        url,
        ...(title ? { title } : {}),
        ...(tag ? { tag } : {}),
      };
    }
    return null;
  };

  if (Array.isArray(value)) {
    return value.map(toSlide).filter((item): item is SiteImageSlide => item !== null);
  }
  const single = toSlide(value);
  return single ? [single] : [];
}

/** Normalizes a single URL or array of slides into a clean non-empty URL list. */
export function normalizeImageList(value: SiteImageValue | undefined | null): string[] {
  return normalizeImageSlides(value).map((slide) => slide.url);
}

/** Returns the primary (first) asset URL from a single-or-multi image slot. */
export function primaryImage(value: SiteImageValue | undefined | null, fallback = ""): string {
  return normalizeImageList(value)[0] ?? fallback;
}

/** Image + brand asset slots editable from the admin Site Builder. */
export interface SiteImageSlots {
  logo: SiteImageValue;
  logoSmall: SiteImageValue;
  heroVideo: SiteImageValue;
  heroPoster: SiteImageValue;
  about: SiteImageValue;
  canvasHero: SiteImageValue;
  canvasCard: SiteImageValue;
  canvasRetreat: SiteImageValue;
  trainingWorkshop: SiteImageValue;
  contactTrainingImage: SiteImageValue;
  contactEventImage: SiteImageValue;
  ogDefault: SiteImageValue;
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
