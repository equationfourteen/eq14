import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { footerColumns } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { EQ14Logo } from "./EQ14Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101B33] text-[#F4F6F9]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <EQ14Logo variant="light" showTagline />
            <div className="mt-4 max-w-sm space-y-2 text-xs leading-relaxed text-[#B4C0D3] sm:mt-5 sm:space-y-2.5 sm:text-sm">
              {siteConfig.brandStatementParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-5 space-y-2 text-xs text-[#B4C0D3] sm:mt-6 sm:space-y-2.5 sm:text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.emailPlaceholder}`}
                  className="group inline-flex items-center gap-2 transition-colors duration-150 hover:text-[#FFCA20]"
                >
                  <Mail strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0 text-[#7F8FA8] group-hover:text-[#FFCA20]" />
                  <span>{siteConfig.contact.emailPlaceholder}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phonePlaceholder.replace(/\s+/g, "")}`}
                  className="group inline-flex items-center gap-2 transition-colors duration-150 hover:text-[#FFCA20]"
                >
                  <Phone strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0 text-[#7F8FA8] group-hover:text-[#FFCA20]" />
                  <span>{siteConfig.contact.phonePlaceholder}</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin strokeWidth={1.5} className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7F8FA8]" />
                <span>{siteConfig.contact.locationPlaceholder}</span>
              </li>
            </ul>

            <p className="mt-4 flex items-center gap-2 text-xs font-medium text-[#FFCA20] sm:mt-6">
              <span
                aria-hidden="true"
                className="eq14-accent-mark"
              />
              <span>From ideas to impact</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 sm:gap-8 lg:col-span-8">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="font-[family-name:var(--font-manrope)] text-[11px] font-semibold text-[#7F8FA8] sm:text-xs">
                  {col.title}
                </h3>
                <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 text-xs text-[#B4C0D3] transition-colors duration-150 hover:text-[#F4F6F9] sm:text-sm"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          strokeWidth={1.5}
                          className="h-3.5 w-3.5 opacity-0 transition-all duration-150 group-hover:text-[#FFCA20] group-hover:opacity-100"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#7F8FA8] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}.{" "}
            {siteConfig.descriptor}.
          </p>
          <p>Empower. Evolve. Execute.</p>
        </div>
      </div>
    </footer>
  );
}
