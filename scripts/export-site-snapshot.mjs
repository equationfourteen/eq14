import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import ts from "typescript";

const root = process.cwd();
const tmpDir = path.join(root, ".tmp-site-snapshot");
const files = [
  "src/data/divisions.ts",
  "src/data/faq.ts",
  "src/data/home.ts",
  "src/data/navigation.ts",
  "src/data/siteConfig.ts",
];

await mkdir(tmpDir, { recursive: true });
const seoOverrides = await readFile(path.join(root, "src/data/seo-overrides.json"), "utf8");
await writeFile(
  path.join(tmpDir, "seo-overrides.mjs"),
  `export default ${seoOverrides.trim()};\n`,
  "utf8"
);

const snapshot = {};
for (const file of files) {
  const source = await readFile(path.join(root, file), "utf8");
  const js = ts
    .transpileModule(source, {
      compilerOptions: {
        module: ts.ModuleKind.ES2022,
        target: ts.ScriptTarget.ES2022,
        esModuleInterop: true,
      },
    })
    .outputText.replace('from "@/data/seo-overrides.json"', 'from "./seo-overrides.mjs"');
  const outFile = path.join(tmpDir, `${path.basename(file, ".ts")}.mjs`);
  await writeFile(outFile, js, "utf8");
  const mod = await import(pathToFileURL(outFile).href);
  for (const [key, value] of Object.entries(mod)) {
    if (key === "default") continue;
    snapshot[key] = value;
  }
}

const target = process.argv[2] || path.join(root, "site-snapshot.json");
await writeFile(target, `${JSON.stringify(snapshot, null, 2)}\n`, "utf8");
console.log(`[export-site-snapshot] Wrote ${Object.keys(snapshot).length} exports to ${target}`);
