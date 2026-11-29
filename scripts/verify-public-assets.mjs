import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const ROOT = process.cwd();
const args = new Set(process.argv.slice(2));
const publicOnly = args.has("--public-only");

const PROHIBITED_SUBSTRINGS = [
  "assets/aistudio",
  "caratlane",
  "aistudio",
  ".env",
];
const PROHIBITED_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp"]);

function walk(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, results);
    } else {
      results.push(fullPath);
    }
  }
  return results;
}

const dirsToInspect = publicOnly
  ? [path.join(ROOT, "public")]
  : [path.join(ROOT, "public"), path.join(ROOT, "build", "client")];

const violations = [];

for (const baseDir of dirsToInspect) {
  for (const filePath of walk(baseDir)) {
    const rel = path.relative(ROOT, filePath).replace(/\\/g, "/");
    const lower = rel.toLowerCase();

    for (const token of PROHIBITED_SUBSTRINGS) {
      if (lower.includes(token)) {
        violations.push(`Prohibited path match (${token}): ${rel}`);
      }
    }

    const ext = path.extname(lower);
    if (PROHIBITED_EXTENSIONS.has(ext) && lower.startsWith("public/")) {
      violations.push(
        `Unexpected raster image in public/ (verify non-proprietary before allowing): ${rel}`
      );
    }
  }
}

if (violations.length > 0) {
  globalThis.console.error("CaratCraft public asset safeguard FAILED:");
  for (const v of violations) {
    globalThis.console.error(`  - ${v}`);
  }
  process.exit(1);
}

const scope = publicOnly ? "public/" : "public/ and build/client/";
globalThis.console.log(
  `CaratCraft public asset safeguard PASSED (${scope}: 0 prohibited files found).`
);
