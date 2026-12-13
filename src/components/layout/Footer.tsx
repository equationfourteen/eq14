import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footerColumns } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { EQ14Logo } from "./EQ14Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101B33] text-[#F4F6F9]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-8 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <EQ14Logo variant="light" showTagline />
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#B4C0D3] sm:mt-5 sm:text-sm">
              {siteConfig.brandStatement}
            </p>
            <p className="mt-4 flex items-center gap-2 text-xs font-medium text-[#FFCA20] sm:mt-6">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-[1px] bg-[#FFCA20]"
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

        {/* EQ14 foot mark — medium yellow accent on every page */}
        <div
          aria-hidden="true"
          className="mt-12 flex items-center justify-center gap-3 sm:mt-14"
        >
          <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#FFCA20]/60 sm:w-14" />
          <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#FFCA20] sm:h-2.5 sm:w-2.5" />
          <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#FFCA20]/60 sm:w-14" />
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#7F8FA8] sm:flex-row sm:items-center">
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
