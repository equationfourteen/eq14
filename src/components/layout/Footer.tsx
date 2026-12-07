import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { footerColumns } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { EQ14Logo } from "./EQ14Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101B33] text-[#F4F6F9]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <EQ14Logo variant="light" showTagline />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#B4C0D3]">
              {siteConfig.brandStatement}
            </p>
            <p className="mt-6 text-xs font-medium text-[#B99A62]">
              From ideas to impact
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            {footerColumns.map((col) => (
              <div key={col.title}>
                <h3 className="font-[family-name:var(--font-manrope)] text-xs font-semibold text-[#7F8FA8]">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="group inline-flex items-center gap-1.5 text-sm text-[#B4C0D3] transition-colors duration-150 hover:text-[#F4F6F9]"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          strokeWidth={1.5}
                          className="h-3.5 w-3.5 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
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
