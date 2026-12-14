import type { Metadata } from "next";
import { Sora, Manrope, Inter } from "next/font/google";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { siteConfig } from "@/data/siteConfig";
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

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "EQ14 | Empower. Evolve. Execute.",
    template: "%s | EQ14",
  },
  description: siteConfig.brandStatement,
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
    title: "EQ14 — Corporate Growth & Innovation",
    description: siteConfig.brandStatement,
    type: "website",
    siteName: "EQ14",
    url: siteConfig.url,
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.brandStatement,
  slogan: siteConfig.primaryTagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#F4F6F9] text-[#202A39]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
