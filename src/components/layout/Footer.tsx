"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { footerColumns } from "@/data/navigation";
import { siteConfig } from "@/data/siteConfig";
import { EQ14Logo } from "./EQ14Logo";
import { usePublicContent } from "../providers/PublicContentProvider";
import { SectionBackdrop } from "../sections/SectionBackdrop";

export function Footer() {
  const {
    siteContent: { contact },
  } = usePublicContent();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#101B33] text-[#F4F6F9]">
      <SectionBackdrop theme="footer" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <EQ14Logo variant="light" />
            <ul className="mt-5 space-y-2 text-xs text-[#B4C0D3] sm:mt-6 sm:space-y-2.5 sm:text-sm">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group inline-flex items-center gap-2 transition-colors duration-150 hover:text-[#FFCA20]"
                >
                  <Mail strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0 text-[#7F8FA8] group-hover:text-[#FFCA20]" />
                  <span>{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="group inline-flex items-center gap-2 transition-colors duration-150 hover:text-[#FFCA20]"
                >
                  <Phone strokeWidth={1.5} className="h-3.5 w-3.5 shrink-0 text-[#7F8FA8] group-hover:text-[#FFCA20]" />
                  <span>{contact.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin strokeWidth={1.5} className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7F8FA8]" />
                <span>{contact.address}</span>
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
            {footerColumns.map((col, idx) => (
              <div
                key={col.title || `col-${idx}`}
                className={idx === 1 && footerColumns.length === 2 ? "sm:col-start-3" : undefined}
              >
                {col.title ? (
                  <h3 className="font-[family-name:var(--font-manrope)] text-[11px] font-semibold text-[#7F8FA8] sm:text-xs">
                    {col.title}
                  </h3>
                ) : null}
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
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy"
              className="transition-colors duration-150 hover:text-[#FFCA20]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/cookies"
              className="transition-colors duration-150 hover:text-[#FFCA20]"
            >
              Cookie &amp; Tracking Notice
            </Link>
            <span>Empower. Evolve. Execute.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
