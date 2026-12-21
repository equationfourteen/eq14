import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, FileText, Home, Mail, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested EQ14 page could not be found.",
  robots: {
    index: false,
    follow: true,
  },
};

const RECOVERY_LINKS = [
  {
    label: "EQ14 Home",
    detail: "Overview, mission, and core divisions.",
    href: "/",
    icon: Home,
  },
  {
    label: "Corporate Training",
    detail: "16 training domains, CXO ETHOS, and engagement methodology.",
    href: "/corporate-training",
    icon: Users,
  },
  {
    label: "Corporate Canvas",
    detail: "Events, retreats, Idea to Execute, and strategic canvases.",
    href: "/corporate-canvas",
    icon: Compass,
  },
  {
    label: "Docs",
    detail: "Articles, blogs, company news, and achievements.",
    href: "/docs",
    icon: FileText,
  },
  {
    label: "Contact EQ14",
    detail: "Share training, event, or resource person inquiries.",
    href: "/contact",
    icon: Mail,
  },
];

export default function NotFoundPage() {
  return (
    <section className="relative overflow-hidden bg-[#F4F6F9] pt-28 pb-20 text-[#202A39] sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <div className="rounded-2xl border border-[#101B33]/10 bg-white p-6 shadow-xs sm:p-10">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#243B60] uppercase">
            <span aria-hidden="true" className="eq14-accent-mark" />
            <span>Error 404</span>
          </p>
          <h1 className="eq14-section-title mt-2 text-[#101B33]">
            Page not found
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#435066] sm:text-base">
            The page you requested may have moved or does not exist at this address. Continue exploring EQ14 using one of the active sections below.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {RECOVERY_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between gap-4 rounded-xl border border-[#101B33]/10 bg-[#F4F6F9]/70 p-4 transition-colors hover:border-[#243B60]/35 hover:bg-white"
                >
                  <span className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#101B33] text-[#FFCA20]">
                      <Icon strokeWidth={1.5} className="h-4 w-4" />
                    </span>
                    <span>
                      <span className="block font-[family-name:var(--font-sora)] text-sm font-medium text-[#101B33]">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#435066]">
                        {item.detail}
                      </span>
                    </span>
                  </span>
                  <ArrowRight
                    strokeWidth={1.5}
                    className="h-4 w-4 shrink-0 text-[#435066] transition-transform group-hover:translate-x-0.5 group-hover:text-[#101B33]"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
