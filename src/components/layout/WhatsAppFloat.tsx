"use client";

import React from "react";
import { usePublicContent } from "@/components/providers/PublicContentProvider";
import { siteConfig } from "@/data/siteConfig";
import { uiContent } from "@/data/ui";
import { stripColorTokens } from "@/lib/richText";

function toWhatsAppDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (!digits) return "";
  // Default to India country code if a 10-digit local number is stored without prefix.
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function WhatsAppFloat() {
  const { siteContent } = usePublicContent();
  const rawPhone =
    siteContent.contact.phone?.trim() || siteConfig.contact.phonePlaceholder;
  const digits = toWhatsAppDigits(rawPhone);

  if (!digits) return null;

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(stripColorTokens(uiContent.whatsapp.prefillMessage))}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={stripColorTokens(uiContent.whatsapp.ariaLabel)}
      className="fixed right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.55)] ring-1 ring-white/40 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:scale-105 hover:bg-[#1FB858] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 sm:right-6 sm:bottom-6 sm:h-14 sm:w-14"
    >
      <span className="sr-only">{stripColorTokens(uiContent.whatsapp.srLabel)}</span>
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-7 w-7"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.98.58 3.91 1.69 5.56L2.02 22l4.66-1.74a9.87 9.87 0 0 0 5.36 1.56h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.51 2 12.04 2Zm5.76 14.07c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.83-4.2-4.98-4.4-.14-.2-1.19-1.58-1.19-3.01s.75-2.14 1.02-2.43c.27-.29.59-.37.78-.37h.56c.18 0 .42-.07.66.5.24.59.82 2.02.9 2.17.07.15.12.32.02.52-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.29.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.29.39-.24.66-.15.27.1 1.72.81 2.02.96.29.15.49.22.56.34.07.13.07.72-.17 1.4Z" />
      </svg>
    </a>
  );
}
