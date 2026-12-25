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

  // Deployed builds must pick up SEO settings published from the admin even
  // when the env var is missing. Local builds keep the checked-in files.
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
    console.log("[sync-seo] No NEXT_PUBLIC_PUBLIC_API_URL configured; keeping checked-in SEO/GEO files.");
    return;
  }

  try {
    const res = await fetchWithRetry(`${origin}/api/public/seo-export`);
    if (!res.ok) {
      console.log(`[sync-seo] Backend returned HTTP ${res.status}; keeping checked-in SEO/GEO files.`);
      return;
    }

    const payload = await res.json();
    if (!payload?.ok || !payload?.seoConfig) {
      console.log("[sync-seo] Invalid seo-export payload; keeping checked-in SEO/GEO files.");
      return;
    }

    const rootDir = process.cwd();
    const overridePath = path.join(rootDir, "src", "data", "seo-overrides.json");
    await mkdir(path.dirname(overridePath), { recursive: true });
    await writeFile(overridePath, `${JSON.stringify(payload.seoConfig, null, 2)}\n`, "utf8");

    if (typeof payload.seoConfig.geo?.llmsTxt === "string" && payload.seoConfig.geo.llmsTxt.trim().length > 20) {
      const llmsPath = path.join(rootDir, "public", "llms.txt");
      await writeFile(llmsPath, `${payload.seoConfig.geo.llmsTxt.trimEnd()}\n`, "utf8");
    }

    console.log(`[sync-seo] Synced SEO, AEO, and GEO config from ${origin}.`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.log(`[sync-seo] Backend offline (${msg}); building with existing checked-in SEO/GEO files.`);
  }
}

await main();
