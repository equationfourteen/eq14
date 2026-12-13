import { cn } from "@/lib/utils";

export const formLabelClass = "block text-xs font-medium text-[#101B33]";
export const formErrorClass = "mt-1 text-xs text-[#B83A3A]";

export function fieldClass(hasError: boolean) {
  return cn(
    "mt-1.5 min-h-[44px] w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#202A39] transition-colors placeholder:text-[#7F8FA8] focus:border-[#38BBD0] focus:outline-none sm:min-h-0",
    hasError ? "border-[#B83A3A]" : "border-[#D7DEE8]"
  );
}

export const formCardClass =
  "rounded-2xl border border-[#101B33]/10 bg-white p-6 sm:p-8";

export const primaryButtonClass =
  "eq14-btn-hover inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-transparent bg-[#101B33] hover:border-[#FFCA20] px-5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#243B60] disabled:opacity-50 sm:h-11 sm:w-auto";

export const secondaryButtonClass =
  "eq14-btn-hover inline-flex h-12 items-center justify-center rounded-lg border border-[#101B33]/15 px-4 text-sm font-medium text-[#101B33] hover:border-[#FFCA20] hover:bg-[#F4F6F9] sm:h-10";

export async function sendInquiry(payload: Record<string, unknown>) {
  const webhookUrl = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return;
  }
  await new Promise((resolve) => setTimeout(resolve, 350));
}

export function buildMailtoBody(entries: Array<[string, string | undefined]>) {
  return entries
    .filter(([, value]) => Boolean(value && value.trim()))
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");
}
