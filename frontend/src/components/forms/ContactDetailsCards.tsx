"use client";

import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { usePublicContent } from "../providers/PublicContentProvider";

export function ContactDetailsCards({ className }: { className?: string }) {
  const {
    siteContent: { contact },
  } = usePublicContent();

  return (
    <div className={className ?? "mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1"}>
      <a
        href={`tel:${contact.phone.replace(/\s+/g, "")}`}
        className="flex items-center gap-3 rounded-xl border border-[#101B33]/10 bg-white px-4 py-3 transition-colors hover:border-[#FFCA20]"
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFCA20]/18 text-[#8A6D2F]">
          <Phone strokeWidth={1.5} className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-[10.5px] font-semibold tracking-[0.14em] text-[#5B6A80] uppercase">
            Number
          </span>
          <span className="block truncate text-[13px] font-medium text-[#101B33]">
            {contact.phone}
          </span>
        </span>
      </a>

      <a
        href={`mailto:${contact.email}`}
        className="flex items-center gap-3 rounded-xl border border-[#101B33]/10 bg-white px-4 py-3 transition-colors hover:border-[#FFCA20]"
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFCA20]/18 text-[#8A6D2F]">
          <Mail strokeWidth={1.5} className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-[10.5px] font-semibold tracking-[0.14em] text-[#5B6A80] uppercase">
            Email
          </span>
          <span className="block truncate text-[13px] font-medium text-[#101B33]">
            {contact.email}
          </span>
        </span>
      </a>

      <a
        href={`https://maps.google.com/?q=${encodeURIComponent(contact.address)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 rounded-xl border border-[#101B33]/10 bg-white px-4 py-3 transition-colors hover:border-[#FFCA20] sm:col-span-2 lg:col-span-1"
      >
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FFCA20]/18 text-[#8A6D2F]">
          <MapPin strokeWidth={1.5} className="h-4 w-4" />
        </span>
        <span className="min-w-0">
          <span className="block text-[10.5px] font-semibold tracking-[0.14em] text-[#5B6A80] uppercase">
            Address
          </span>
          <span className="block text-[13px] font-medium text-[#101B33]">
            {contact.address}
          </span>
        </span>
      </a>
    </div>
  );
}
