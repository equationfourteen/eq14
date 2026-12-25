"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { useLiveSiteData } from "@/components/providers/PublicContentProvider";
import {
  getPrivacyChoice,
  setPrivacyChoice,
  subscribePrivacyChoice,
} from "@/lib/visitorSession";
import { RichText } from "@/components/ui/RichText";

export function PrivacyNoticeBanner() {
  const { ui: uiContent } = useLiveSiteData();
  const choice = useSyncExternalStore(
    subscribePrivacyChoice,
    getPrivacyChoice,
    () => "accepted"
  );

  if (choice !== "unset") return null;

  return (
    <aside
      role="region"
      aria-label={uiContent.privacyBanner.ariaLabel}
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 text-slate-700 shadow-[0_-8px_30px_rgba(15,23,42,0.08)] backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 pr-20 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-3.5 sm:pr-24">
        <p className="text-xs leading-relaxed text-slate-600">
          <RichText text={uiContent.privacyBanner.messageBeforePrivacy} />
          <Link
            href="/privacy"
            className="font-medium text-slate-900 underline underline-offset-2 hover:text-slate-600"
          >
            <RichText text={uiContent.privacyBanner.privacyLinkLabel} />
          </Link>
          <RichText text={uiContent.privacyBanner.middleText} />
          <Link
            href="/cookies"
            className="font-medium text-slate-900 underline underline-offset-2 hover:text-slate-600"
          >
            <RichText text={uiContent.privacyBanner.cookieLinkLabel} />
          </Link>
          <RichText text={uiContent.privacyBanner.messageAfterCookie} />
        </p>

        <button
          type="button"
          onClick={() => setPrivacyChoice("accepted")}
          className="inline-flex min-h-[44px] w-fit shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#101B33] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1B2C52]"
        >
          <RichText text={uiContent.privacyBanner.acceptLabel} />
        </button>
      </div>
    </aside>
  );
}
