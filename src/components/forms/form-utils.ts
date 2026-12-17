import { cn } from "@/lib/utils";
import { getOrCreateVisitorSessionId } from "@/lib/visitorSession";

export const formLabelClass =
  "flex items-center gap-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#48566B] sm:text-[11px]";

export const formRequiredMarkClass = "text-[#B08A4F]";

export const formErrorClass =
  "mt-1.5 text-[11px] leading-relaxed text-[#B83A3A] sm:text-xs";

export function fieldClass(hasError: boolean) {
  return cn(
    "mt-2 min-h-[46px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#202A39] shadow-[0_1px_2px_rgba(16,27,51,0.05)] transition-[border-color,box-shadow] duration-150 placeholder:text-[#66748A] hover:border-[#B9C6D8] focus:outline-2 focus:outline-transparent focus:ring-4 sm:min-h-0",
    hasError
      ? "border-[#B83A3A] focus:border-[#B83A3A] focus:ring-[#B83A3A]/15"
      : "border-[#D7DEE8] focus:border-[#FFCA20] focus:ring-[#FFCA20]/25"
  );
}

export function selectFieldClass(hasError: boolean) {
  return cn(fieldClass(hasError), "eq14-field-select cursor-pointer pr-10");
}

export const formCardClass =
  "relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#101B33]/10 bg-white shadow-[0_28px_70px_-38px_rgba(16,27,51,0.45)] sm:rounded-3xl";

export const primaryButtonClass =
  "eq14-btn-hover inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-transparent bg-[#101B33] px-5 text-sm font-semibold text-white transition-colors duration-150 disabled:opacity-50 sm:h-11 sm:w-auto";

export const secondaryButtonClass =
  "eq14-btn-hover inline-flex h-12 w-full items-center justify-center rounded-xl border border-[#101B33]/15 px-4 text-sm font-medium text-[#101B33] transition-colors hover:border-[#FFCA20] hover:bg-[#F4F6F9] sm:h-11 sm:w-auto";

const WEBHOOK_TIMEOUT_MS = 10_000;
let minSubmitIntervalMs = 10_000;
let lastSubmissionAt = 0;

export function setRuntimeSubmitInterval(ms: number) {
  if (Number.isFinite(ms) && ms >= 3000 && ms <= 120_000) {
    minSubmitIntervalMs = ms;
  }
}

function isAllowedEndpoint(rawUrl: string): boolean {
  if (rawUrl.startsWith("/") && !rawUrl.startsWith("//")) return true;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:") return true;
    return (
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    );
  } catch {
    return false;
  }
}

export async function sendInquiry(payload: Record<string, unknown>) {
  const now = Date.now();
  if (now - lastSubmissionAt < minSubmitIntervalMs) {
    throw new Error("Please wait a few seconds before submitting again.");
  }

  const webhookUrl = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    if (!isAllowedEndpoint(webhookUrl)) {
      throw new Error("Inquiry endpoint configuration is invalid.");
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);

    try {
      const sessionId = getOrCreateVisitorSessionId();
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          ...(sessionId ? { sessionId } : {}),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}.`);
      }

      lastSubmissionAt = Date.now();
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        throw new Error("Request timed out. Please try again or email us directly.");
      }
      throw error;
    } finally {
      clearTimeout(timer);
    }
  }

  lastSubmissionAt = Date.now();
  await new Promise((resolve) => setTimeout(resolve, 350));
}

export function buildMailtoBody(entries: Array<[string, string | undefined]>) {
  return entries
    .filter(([, value]) => Boolean(value && value.trim()))
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}
