const SESSION_KEY = "eq14_visitor_sid_v1";
const CONSENT_KEY = "eq14_privacy_consent_v1";
const CONSENT_EVENT = "eq14:privacy-consent";

export type PrivacyChoice = "unset" | "accepted" | "essential";

const PRODUCTION_API_ORIGIN = "https://eq14-backend.onrender.com";

export function resolvePublicApiOrigin(): string | null {
  const explicit = process.env.NEXT_PUBLIC_PUBLIC_API_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const webhook = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL?.trim();
  if (webhook) {
    try {
      return new URL(webhook).origin;
    } catch {
      // Fall through to production default
    }
  }

  if (
    typeof window !== "undefined" &&
    window.location.hostname !== "localhost" &&
    window.location.hostname !== "127.0.0.1"
  ) {
    return PRODUCTION_API_ORIGIN;
  }

  return null;
}

export function getOrCreateVisitorSessionId(): string {
  if (typeof window === "undefined") return "";
  try {
    const existing = window.localStorage.getItem(SESSION_KEY);
    if (existing && existing.trim().length >= 6) return existing.trim();
    const generated = `sid-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    window.localStorage.setItem(SESSION_KEY, generated);
    return generated;
  } catch {
    return `sid-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

export function getPrivacyChoice(): PrivacyChoice {
  if (typeof window === "undefined") return "unset";
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (raw === "accepted" || raw === "essential") return raw;
  } catch {
    // Ignore storage read failures
  }
  return "unset";
}

export function setPrivacyChoice(choice: Exclude<PrivacyChoice, "unset">): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // Ignore storage write failures
  }
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function subscribePrivacyChoice(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => onStoreChange();
  window.addEventListener(CONSENT_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CONSENT_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}
