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

const PRODUCTION_INQUIRY_URL = "https://eq14-backend.onrender.com/api/public/inquiries";
const PENDING_QUEUE_KEY = "eq14_pending_inquiries_v1";
const BACKGROUND_TIMEOUT_MS = 30_000;
const OPTIMISTIC_UI_WAIT_MS = 450;

let minSubmitIntervalMs = 3_000;
let lastSubmissionAt = 0;
let warmupSent = false;
let flushInFlight = false;

export function setRuntimeSubmitInterval(ms: number) {
  if (Number.isFinite(ms) && ms >= 2000 && ms <= 120_000) {
    minSubmitIntervalMs = Math.min(ms, 8_000);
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

export function resolveInquiryEndpoint(): string | null {
  const explicitWebhook = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL?.trim();
  if (explicitWebhook && isAllowedEndpoint(explicitWebhook)) {
    return explicitWebhook;
  }
  const publicOrigin = process.env.NEXT_PUBLIC_PUBLIC_API_URL?.trim().replace(/\/+$/, "");
  if (publicOrigin && isAllowedEndpoint(publicOrigin)) {
    return `${publicOrigin}/api/public/inquiries`;
  }
  if (
    typeof window !== "undefined" &&
    window.location.hostname !== "localhost" &&
    window.location.hostname !== "127.0.0.1"
  ) {
    return PRODUCTION_INQUIRY_URL;
  }
  return null;
}

export function warmUpInquiryBackend() {
  if (warmupSent || typeof window === "undefined") return;
  const endpoint = resolveInquiryEndpoint();
  if (!endpoint) return;
  warmupSent = true;
  try {
    const origin = new URL(endpoint, window.location.origin).origin;
    void fetch(`${origin}/api/ping`, { cache: "no-store" }).catch(() => {});
  } catch {
    // Ignore warmup failure
  }
  void flushPendingInquiries();
}

interface QueuedInquiryItem {
  queueId: string;
  endpoint: string;
  body: Record<string, unknown>;
  createdAt: number;
}

function readQueue(): QueuedInquiryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(PENDING_QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeQueue(items: QueuedInquiryItem[]) {
  if (typeof window === "undefined") return;
  try {
    if (items.length === 0) {
      window.localStorage.removeItem(PENDING_QUEUE_KEY);
    } else {
      window.localStorage.setItem(PENDING_QUEUE_KEY, JSON.stringify(items.slice(-20)));
    }
  } catch {
    // Ignore quota errors
  }
}

function removeFromQueue(queueId: string) {
  const curr = readQueue();
  writeQueue(curr.filter((item) => item.queueId !== queueId));
}

async function deliverPayload(
  endpoint: string,
  body: Record<string, unknown>
): Promise<{ ok: boolean; status: number; error?: string; id?: string }> {
  const retryDelays = [1500, 4000];
  let lastError = "Network error";

  for (let attempt = 0; attempt <= retryDelays.length; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), BACKGROUND_TIMEOUT_MS);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        keepalive: true,
        signal: controller.signal,
      });
      clearTimeout(timer);

      if (response.status >= 400 && response.status < 500 && response.status !== 429) {
        const json = (await response.json().catch(() => null)) as { error?: string } | null;
        return {
          ok: false,
          status: response.status,
          error: json?.error || `Submission rejected (${response.status}).`,
        };
      }

      if (!response.ok) {
        lastError = `Server returned ${response.status}`;
        if (attempt < retryDelays.length) {
          await new Promise((r) => setTimeout(r, retryDelays.at(attempt) ?? 1500));
          continue;
        }
        return { ok: false, status: response.status, error: lastError };
      }

      const json = (await response.json().catch(() => null)) as { id?: string } | null;
      return { ok: true, status: response.status, id: json?.id };
    } catch (error) {
      clearTimeout(timer);
      lastError = error instanceof Error ? error.message : "Network error";
      if (attempt < retryDelays.length) {
        await new Promise((r) => setTimeout(r, retryDelays.at(attempt) ?? 1500));
        continue;
      }
    }
  }
  return { ok: false, status: 0, error: lastError };
}

export async function flushPendingInquiries() {
  if (flushInFlight || typeof window === "undefined") return;
  const items = readQueue();
  if (items.length === 0) return;

  flushInFlight = true;
  try {
    for (const item of items) {
      if (!isAllowedEndpoint(item.endpoint)) {
        removeFromQueue(item.queueId);
        continue;
      }
      const res = await deliverPayload(item.endpoint, item.body);
      if (res.ok || (res.status >= 400 && res.status < 500 && res.status !== 429)) {
        removeFromQueue(item.queueId);
      }
    }
  } finally {
    flushInFlight = false;
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("online", () => {
    void flushPendingInquiries();
  });
}

export async function sendInquiry(
  payload: Record<string, unknown>
): Promise<{ queued: boolean; id?: string }> {
  const now = Date.now();
  if (now - lastSubmissionAt < minSubmitIntervalMs) {
    throw new Error("Already submitted a moment ago. Please wait 3 seconds before sending another.");
  }

  const endpoint = resolveInquiryEndpoint();
  if (!endpoint) {
    lastSubmissionAt = Date.now();
    await new Promise((resolve) => setTimeout(resolve, 200));
    return { queued: true };
  }

  const sessionId = getOrCreateVisitorSessionId();
  const body = {
    ...payload,
    ...(sessionId ? { sessionId } : {}),
  };

  const queueId = `Q-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const existing = readQueue();
  existing.push({ queueId, endpoint, body, createdAt: now });
  writeQueue(existing);
  lastSubmissionAt = now;

  // Dispatch immediately; wait briefly (450ms) so fast 4xx errors still surface
  // synchronously while slow cold-starts immediately hand off to the queue.
  const deliveryPromise = deliverPayload(endpoint, body).then((res) => {
    if (res.ok) {
      removeFromQueue(queueId);
    } else if (res.status >= 400 && res.status < 500 && res.status !== 429) {
      removeFromQueue(queueId);
    }
    return res;
  });

  const outcome = await Promise.race([
    deliveryPromise,
    new Promise<"optimistic-queued">((resolve) =>
      setTimeout(() => resolve("optimistic-queued"), OPTIMISTIC_UI_WAIT_MS)
    ),
  ]);

  if (outcome === "optimistic-queued") {
    return { queued: true };
  }

  if (!outcome.ok && outcome.status >= 400 && outcome.status < 500 && outcome.status !== 429) {
    lastSubmissionAt = 0;
    throw new Error(outcome.error || "Please check your details and try again.");
  }

  return { queued: true, id: outcome.id };
}

export function focusFirstFormError(errors: Record<string, unknown>, extraFallbackMessage?: string): string {
  const keys = Object.keys(errors);
  if (keys.length === 0) return extraFallbackMessage || "";
  const firstKey = keys[0];
  let firstMsg = extraFallbackMessage || "Please check the highlighted required fields above.";
  for (const k of keys) {
    const entry = new Map(Object.entries(errors)).get(k) as { message?: unknown } | undefined;
    if (typeof entry?.message === "string" && entry.message.trim()) {
      firstMsg = entry.message.trim();
      break;
    }
  }

  if (typeof document !== "undefined") {
    const el =
      (document.querySelector(`[name="${CSS.escape(firstKey)}"]`) as HTMLElement | null) ||
      (document.querySelector('[aria-invalid="true"]') as HTMLElement | null);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      try {
        el.focus({ preventScroll: true });
      } catch {
        // Ignore non-focusable element
      }
    }
  }
  return firstMsg;
}

export function buildMailtoBody(entries: Array<[string, string | undefined]>) {
  return entries
    .filter(([, value]) => Boolean(value && value.trim()))
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}
