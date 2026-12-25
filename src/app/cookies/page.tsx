import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import { CookiePreferenceControl } from "@/components/layout/CookiePreferenceControl";
import {
  buildBreadcrumbSchema,
  buildDynamicPageMetadata,
  buildDynamicPageSchemaGraph,
  DEFAULT_OG_IMAGE,
  serializeJsonLd,
} from "@/lib/seo";

export const revalidate = 60;

const PAGE_DESCRIPTION =
  "How EQ14 uses browser storage, session identifiers, and diagnostic telemetry across www.equation14.com.";

export function generateMetadata(): Promise<Metadata> {
  return buildDynamicPageMetadata({
    title: "Cookie & Tracking Notice",
    description: PAGE_DESCRIPTION,
    path: "/cookies/",
    image: DEFAULT_OG_IMAGE,
  });
}

export default async function CookiesPage() {
  const cookiesSchemaGraph = await buildDynamicPageSchemaGraph({
    path: "/cookies/",
    name: "Cookie & Tracking Notice",
    description: PAGE_DESCRIPTION,
    hasBreadcrumb: true,
    extraNodes: [
      buildBreadcrumbSchema("/cookies/", [
        { name: "Home", path: "/" },
        { name: "Cookie & Tracking Notice", path: "/cookies/" },
      ]),
    ],
  });

  return (
    <section className="mx-auto max-w-3xl px-4 pt-28 pb-20 sm:px-6 sm:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(cookiesSchemaGraph),
        }}
      />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        <p className="text-xs font-medium text-slate-500">
          Last Updated: December 15, 2026
        </p>
        <h1 className="mt-1.5 font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Cookie &amp; Tracking Notice
        </h1>

        <hr className="my-6 border-slate-200" />

        <div className="space-y-6 text-sm leading-7 text-slate-700 sm:text-[15px]">
          <div>
            <h2 className="mb-2 font-[family-name:var(--font-sora)] text-base font-semibold text-slate-900 sm:text-lg">
              Browser Storage &amp; Session Continuity
            </h2>
            <p>
              To ensure consistent technical performance, session continuity, and accurate
              diagnostic reporting across{" "}
              <a
                href={siteConfig.url}
                className="font-medium text-slate-900 underline underline-offset-2 hover:text-slate-600"
              >
                {siteConfig.url}
              </a>
              , our platform utilizes browser storage mechanisms, local session identifiers, and
              automated telemetry scripts (collectively referred to as &ldquo;Tracking
              Technologies&rdquo;). These lightweight data elements are transmitted between our web
              servers and your viewing device to maintain interface preferences, authenticate active
              sessions, and evaluate overall infrastructure responsiveness during standard browsing
              activity.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-[family-name:var(--font-sora)] text-base font-semibold text-slate-900 sm:text-lg">
              Diagnostic Telemetry &amp; User Controls
            </h2>
            <p>
              In addition to essential functional storage required for basic page rendering, our
              platform deploys internal analytical scripts that monitor real-time session activity,
              including entry and exit pathways, page-level dwell times, device capabilities, and
              network origin data. While users retain the discretion to restrict or clear local
              browser cookies through their respective browser configuration settings, disabling
              essential session identifiers may impair certain interactive functionalities or alter
              the standard behavior of the website. Continued navigation of this platform constitutes
              acknowledgment of these automated diagnostic and session-monitoring mechanisms.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6">
          <CookiePreferenceControl />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs">
          <Link
            href="/privacy"
            className="font-medium text-slate-700 underline underline-offset-2 hover:text-slate-900"
          >
            Read Privacy Policy
          </Link>
          <Link
            href="/"
            className="rounded-lg bg-[#101B33] px-4 py-2 font-medium text-white transition-colors hover:bg-[#1B2C52]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
