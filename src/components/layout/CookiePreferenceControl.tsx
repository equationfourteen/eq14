"use client";

import React, { useSyncExternalStore } from "react";
import {
  getPrivacyChoice,
  setPrivacyChoice,
  subscribePrivacyChoice,
} from "@/lib/visitorSession";

export function CookiePreferenceControl() {
  const choice = useSyncExternalStore(
    subscribePrivacyChoice,
    getPrivacyChoice,
    () => "accepted"
  );

  const isEssentialOnly = choice === "essential";

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-xs text-slate-600">
        <p className="font-semibold text-slate-900">
          Session Preference:{" "}
          <span className="font-medium text-slate-700">
            {choice === "unset"
              ? "Standard (Pending Acknowledgment)"
              : isEssentialOnly
                ? "Essential Storage Only"
                : "Analytics Accepted"}
          </span>
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setPrivacyChoice("accepted")}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-[#101B33] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1B2C52]"
        >
          Accept Analytics
        </button>
        <button
          type="button"
          onClick={() => setPrivacyChoice("essential")}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100"
        >
          Essential Only
        </button>
      </div>
    </div>
  );
}
