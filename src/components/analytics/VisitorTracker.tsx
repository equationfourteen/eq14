"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  getOrCreateVisitorSessionId,
  getPrivacyChoice,
  resolvePublicApiOrigin,
  subscribePrivacyChoice,
} from "@/lib/visitorSession";

function postTrackingPayload(endpoint: string, payload: Record<string, unknown>, preferBeacon = false) {
  const serialized = JSON.stringify(payload);
  if (preferBeacon && typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    try {
      const blob = new Blob([serialized], { type: "application/json" });
      if (navigator.sendBeacon(endpoint, blob)) return;
    } catch {
      // Fallback to keepalive fetch below
    }
  }

  fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: serialized,
    keepalive: true,
  }).catch(() => {
    // Ignore silent background telemetry errors
  });
}

export function VisitorTracker() {
  const pathname = usePathname() || "/";
  const consentChoice = useSyncExternalStore(
    subscribePrivacyChoice,
    getPrivacyChoice,
    () => "unset"
  );
  const initialReferrerRef = useRef<string>("");

  useEffect(() => {
    if (consentChoice === "essential") return;

    const origin = resolvePublicApiOrigin();
    if (!origin) return;

    const endpoint = `${origin}/api/public/track`;
    const sessionId = getOrCreateVisitorSessionId();
    if (!sessionId) return;

    if (!initialReferrerRef.current && typeof document !== "undefined") {
      initialReferrerRef.current = document.referrer || "Direct";
    }

    const viewId = `vw-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const pageTitle = typeof document !== "undefined" ? document.title.slice(0, 160) : "";

    let accumulatedMs = 0;
    let activeStartMs: number | null =
      typeof document !== "undefined" && document.visibilityState === "hidden" ? null : Date.now();

    const getTimeSpentSeconds = () => {
      const runningMs = activeStartMs !== null ? Date.now() - activeStartMs : 0;
      return Math.max(0, Math.round((accumulatedMs + runningMs) / 1000));
    };

    const extractAttribution = () => {
      if (typeof window === "undefined") {
        return { utmSource: "", utmMedium: "", utmCampaign: "", utmTerm: "", searchQuery: "" };
      }
      const params = new URLSearchParams(window.location.search);
      let searchQuery = (params.get("q") || params.get("query") || "").trim().slice(0, 240);
      if (!searchQuery && initialReferrerRef.current && initialReferrerRef.current !== "Direct") {
        try {
          const refUrl = new URL(initialReferrerRef.current);
          searchQuery = (refUrl.searchParams.get("q") || refUrl.searchParams.get("p") || refUrl.searchParams.get("query") || "")
            .trim()
            .slice(0, 240);
        } catch {
          // Ignore malformed referrer URL
        }
      }
      return {
        utmSource: (params.get("utm_source") || "").trim().slice(0, 120),
        utmMedium: (params.get("utm_medium") || "").trim().slice(0, 120),
        utmCampaign: (params.get("utm_campaign") || "").trim().slice(0, 160),
        utmTerm: (params.get("utm_term") || "").trim().slice(0, 200),
        searchQuery,
      };
    };

    const attribution = extractAttribution();

    const sendSnapshot = (preferBeacon: boolean) => {
      postTrackingPayload(
        endpoint,
        {
          sessionId,
          viewId,
          pagePath: pathname,
          pageTitle,
          referrer: initialReferrerRef.current || "Direct",
          timeSpentSeconds: getTimeSpentSeconds(),
          consentGiven: consentChoice !== "essential",
          ...attribution,
        },
        preferBeacon
      );
    };

    sendSnapshot(false);

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        if (activeStartMs !== null) {
          accumulatedMs += Date.now() - activeStartMs;
          activeStartMs = null;
        }
        sendSnapshot(true);
      } else if (activeStartMs === null) {
        activeStartMs = Date.now();
      }
    };

    const onPageHide = () => {
      if (activeStartMs !== null) {
        accumulatedMs += Date.now() - activeStartMs;
        activeStartMs = null;
      }
      sendSnapshot(true);
    };

    const heartbeatId = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        sendSnapshot(false);
      }
    }, 30_000);

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", onPageHide);

    return () => {
      window.clearInterval(heartbeatId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", onPageHide);
      sendSnapshot(true);
    };
  }, [pathname, consentChoice]);

  return null;
}
