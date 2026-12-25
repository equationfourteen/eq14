import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";
import {
  buildBreadcrumbSchema,
  buildDynamicPageMetadata,
  buildDynamicPageSchemaGraph,
  DEFAULT_OG_IMAGE,
  serializeJsonLd,
} from "@/lib/seo";

export const revalidate = 60;

const PAGE_DESCRIPTION =
  "EQ14 Privacy Policy governing operational logs, inquiry records, database security, and Digital Personal Data Protection (DPDP) Act compliance.";

export function generateMetadata(): Promise<Metadata> {
  return buildDynamicPageMetadata({
    title: "Privacy Policy",
    description: PAGE_DESCRIPTION,
    path: "/privacy/",
    image: DEFAULT_OG_IMAGE,
  });
}

export default async function PrivacyPolicyPage() {
  const privacySchemaGraph = await buildDynamicPageSchemaGraph({
    path: "/privacy/",
    name: "Privacy Policy",
    description: PAGE_DESCRIPTION,
    hasBreadcrumb: true,
    extraNodes: [
      buildBreadcrumbSchema("/privacy/", [
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy/" },
      ]),
    ],
  });

  return (
    <section className="mx-auto max-w-3xl px-4 pt-28 pb-20 sm:px-6 sm:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(privacySchemaGraph),
        }}
      />
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        <p className="text-xs font-medium text-slate-500">
          Effective Date: December 15, 2026
        </p>
        <h1 className="mt-1.5 font-[family-name:var(--font-sora)] text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
          Privacy Policy
        </h1>

        <hr className="my-6 border-slate-200" />

        <div className="space-y-6 text-sm leading-7 text-slate-700 sm:text-[15px]">
          <div>
            <h2 className="mb-2 font-[family-name:var(--font-sora)] text-base font-semibold text-slate-900 sm:text-lg">
              Scope &amp; Commitment
            </h2>
            <p>
              Welcome to <strong className="font-semibold text-slate-900">{siteConfig.name}</strong>{" "}
              (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;). We are committed to
              maintaining the confidentiality, integrity, and security of all digital interactions
              conducted through our platform, located at{" "}
              <a
                href={siteConfig.url}
                className="font-medium text-slate-900 underline underline-offset-2 hover:text-slate-600"
              >
                {siteConfig.url}
              </a>
              . This Privacy Policy governs the manner in which information is processed, retained,
              and administered across our web properties, mobile interfaces, and associated digital
              services. By accessing or continuing to navigate our platform, you acknowledge that you
              have read, understood, and agreed to the operational terms and administrative practices
              outlined within this document.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-[family-name:var(--font-sora)] text-base font-semibold text-slate-900 sm:text-lg">
              Information &amp; Operational Telemetry
            </h2>
            <p>
              In the ordinary course of providing seamless web accessibility, optimizing user
              interface responsiveness, and maintaining system architecture, certain technical
              parameters and interaction metrics are automatically generated and recorded by our
              servers. These standard operational logs may encompass network routing identifiers,
              Internet Protocol (IP) addresses, browser configurations, operating system
              specifications, referring uniform resource locators (URLs), session timestamps, page
              navigation sequences, and aggregate engagement durations. Furthermore, where users
              voluntarily engage with interactive modules—such as account authentication portals,
              inquiry submissions, or electronic correspondence—any personally identifiable
              information provided therein is systematically cataloged alongside existing session
              telemetry to facilitate service delivery, administrative diagnostics, and security
              auditing.
            </p>
          </div>

          <div>
            <h2 className="mb-2 font-[family-name:var(--font-sora)] text-base font-semibold text-slate-900 sm:text-lg">
              Storage, DPDP Compliance &amp; User Rights
            </h2>
            <p>
              All collected telemetry and user-submitted records are stored within access-controlled
              database environments and are utilized strictly for internal performance evaluation,
              traffic diagnostics, fraud prevention, and compliance with applicable statutory
              obligations, including the Digital Personal Data Protection (DPDP) Act. We do not
              engage in the unauthorized commercial monetization of individual user logs; however,
              aggregated analytical datasets may be processed through automated internal monitoring
              systems to evaluate platform stability and user engagement patterns. Users seeking
              clarification regarding data retention schedules or wishing to exercise applicable
              statutory rights concerning their recorded information may submit a formal written
              request to our administrative compliance desk at{" "}
              <a
                href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                className="font-medium text-slate-900 underline underline-offset-2 hover:text-slate-600"
              >
                {siteConfig.contact.emailPlaceholder}
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs">
          <Link
            href="/cookies"
            className="font-medium text-slate-700 underline underline-offset-2 hover:text-slate-900"
          >
            Read Cookie &amp; Tracking Notice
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
