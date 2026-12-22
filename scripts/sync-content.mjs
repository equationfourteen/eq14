import { mkdir, writeFile } from "node:fs/promises";
import { readFileSync } from "node:fs";
import path from "node:path";

function loadLocalEnvFallback() {
  try {
    const raw = readFileSync(path.join(process.cwd(), ".env.local"), "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const match = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i.exec(line);
      if (match && process.env[match[1]] === undefined) {
        process.env[match[1]] = match[2].replace(/^["']|["']$/g, "").trim();
      }
    }
  } catch {
    // No local env file; rely on the build environment.
  }
}

function resolveApiOrigin() {
  loadLocalEnvFallback();
  const explicit = (process.env.NEXT_PUBLIC_PUBLIC_API_URL || "").trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const webhook = (process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL || "").trim();
  if (!webhook) return "";
  try {
    return new URL(webhook).origin;
  } catch {
    return "";
  }
}

async function main() {
  const origin = resolveApiOrigin();
  if (!origin) {
    console.log("[sync-content] No NEXT_PUBLIC_PUBLIC_API_URL configured; using checked-in site overrides.");
    return;
  }

  try {
    const res = await fetch(`${origin}/api/public/content`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(6000),
    });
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
