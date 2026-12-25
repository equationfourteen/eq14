import type { Metadata } from "next";
import Script from "next/script";
import { Sora, Manrope, Inter, Montserrat, Lato } from "next/font/google";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LiveAnnouncementBanner } from "@/components/layout/LiveAnnouncementBanner";
import { PrivacyNoticeBanner } from "@/components/layout/PrivacyNoticeBanner";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { VisitorTracker } from "@/components/analytics/VisitorTracker";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { PublicContentProvider } from "@/components/providers/PublicContentProvider";
import { SiteBuilderPreviewBridge } from "@/components/providers/SiteBuilderPreviewBridge";
import { TextColorApplier } from "@/components/providers/TextColorApplier";
import { LiveContentApplier } from "@/components/providers/LiveContentApplier";
import { SeoRuntimeSync } from "@/components/seo/SeoRuntimeSync";
import { siteConfig } from "@/data/siteConfig";
import {
  buildDynamicRootSchemaGraph,
  DEFAULT_OG_IMAGE,
  serializeJsonLd,
} from "@/lib/seo";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["600", "700", "800"],
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  variable: "--font-lato",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "EQ14 | Empower. Evolve. Execute.",
    template: "%s | EQ14",
  },
  icons: {
    icon: [
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/icon-192.png",
    apple: "/icon-192.png",
  },
  description: siteConfig.brandStatement,
  other: {
    "strix-verification": "strix-verify-ded04691636b3e14b3f338247ef05c28",
  },
  keywords: [
    "Corporate Training Company",
    "Business Consulting Services",
    "Corporate Leadership Development",
    "Business Innovation Programs",
    "Corporate Canvas",
    "AI Transformation Consulting",
    "Organizational Development",
    "EQ14",
  ],
  openGraph: {
    title: "EQ14 | Empower. Evolve. Execute.",
    description: siteConfig.brandStatement,
    type: "website",
    siteName: siteConfig.name,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "EQ14 | Empower. Evolve. Execute.",
    description: siteConfig.brandStatement,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const rootSchemaGraph = await buildDynamicRootSchemaGraph();
  return (
    <html
      lang="en"
      className={`${sora.variable} ${manrope.variable} ${inter.variable} ${montserrat.variable} ${lato.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="flex min-h-full flex-col bg-[#F4F6F9] text-[#202A39]"
        suppressHydrationWarning
      >
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3V20G0TXMF"
          strategy="beforeInteractive"
        />
        <Script id="google-tag-init" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-3V20G0TXMF');`}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-NMQ45S3V"
          strategy="beforeInteractive"
        />
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Static JSON-LD schema with '<' escaped to '\u003c'
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(rootSchemaGraph),
          }}
        />
        <PublicContentProvider>
          <SiteBuilderPreviewBridge />
          <TextColorApplier />
          <LiveContentApplier />
          <SeoRuntimeSync />
          <MotionProvider>
            <Navbar />
            <LiveAnnouncementBanner />
            <main className="flex-1">{children}</main>
            <Footer />
            <VisitorTracker />
            <PrivacyNoticeBanner />
            <WhatsAppFloat />
          </MotionProvider>
        </PublicContentProvider>
      </body>
    </html>
  );
}
