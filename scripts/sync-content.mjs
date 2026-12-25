import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const PRODUCTION_API_ORIGIN = "https://eq14-backend.onrender.com";

function resolveApiOrigin() {
  const explicit = (process.env.NEXT_PUBLIC_PUBLIC_API_URL || "").trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const webhook = (process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL || "").trim();
  if (webhook) {
    try {
      return new URL(webhook).origin;
    } catch {
      // Fall through to the production default.
    }
  }

  // Deployed builds must pick up content published from the admin even when
  // the env var is missing. Local builds keep the checked-in overrides.
  if (process.env.VERCEL === "1" || process.env.NETLIFY === "true") {
    return PRODUCTION_API_ORIGIN;
  }
  return "";
}

async function fetchWithRetry(url, attempts = 3) {
  let lastError;
  for (let i = 0; i < attempts; i += 1) {
    try {
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(20000),
      });
      if (res.ok || i === attempts - 1) return res;
      lastError = new Error(`HTTP ${res.status}`);
    } catch (err) {
      lastError = err;
    }
    await new Promise((resolve) => setTimeout(resolve, 2500));
  }
  throw lastError;
}

async function main() {
  const origin = resolveApiOrigin();
  if (!origin) {
    console.log("[sync-content] No NEXT_PUBLIC_PUBLIC_API_URL configured; using checked-in site overrides.");
    return;
  }

  try {
    const res = await fetchWithRetry(`${origin}/api/public/content`);
    if (!res.ok) {
      console.log(`[sync-content] Backend returned HTTP ${res.status}; using checked-in site overrides.`);
      return;
    }
    const payload = await res.json();
    const config = payload?.siteBuilder;
    if (!config || typeof config !== "object" || Array.isArray(config)) {
      console.log("[sync-content] No site builder config published yet; using checked-in site overrides.");
      return;
    }

    const publicConfig = Object.fromEntries(
      Object.entries(config).filter(
        ([key]) => key !== "rebuildWebhookUrl" && !key.startsWith("_")
      )
    );
    if (Object.keys(publicConfig).length === 0) {
      console.log("[sync-content] Empty site builder config; keeping checked-in site overrides.");
      return;
    }

    const target = path.join(process.cwd(), "src", "data", "site-builder-overrides.json");
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, `${JSON.stringify(publicConfig, null, 2)}\n`, "utf8");
    console.log(`[sync-content] Synced ${Object.keys(publicConfig).length} site sections from ${origin}.`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.log(`[sync-content] Backend offline (${msg}); building with checked-in site overrides.`);
  }
}

await main();
