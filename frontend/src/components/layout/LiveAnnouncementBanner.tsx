"use client";

import React from "react";
import { Info } from "lucide-react";
import { usePublicContent } from "../providers/PublicContentProvider";

export function LiveAnnouncementBanner() {
  const { publicSettings } = usePublicContent();

  if (!publicSettings.maintenanceBanner || !publicSettings.maintenanceMessage.trim()) {
    return null;
  }

  return (
    <div
      role="status"
      className="fixed inset-x-0 top-16 z-40 border-b border-[#FFCA20]/40 bg-[#101B33]/95 px-4 py-2 text-center text-xs font-medium text-[#F4F6F9] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2">
        <Info strokeWidth={1.75} className="h-3.5 w-3.5 shrink-0 text-[#FFCA20]" />
        <span>{publicSettings.maintenanceMessage}</span>
      </div>
    </div>
  );
}
