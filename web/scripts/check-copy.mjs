import { execSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const blockedPatterns = [
  /pari\s+s[uû]r/i,
  /gain\s+garanti/i,
  /(^|[^a-zà-ÿ])garanti(s)?([^a-zà-ÿ]|$)/i,
  /(^|[^a-zà-ÿ])sûr(e|s|es)?([^a-zà-ÿ]|$)/i,
  /(^|[^a-zà-ÿ])certain(e|s|es)?([^a-zà-ÿ]|$)/i,
  /free money/i,
  /argent facile/i,
  /rentabilité garantie/i,
  /ticket\s+s[uû]r/i,
  /vip betting/i,
  /bookmaker killer/i,
  /casino/i,
  /jackpot/i,
  /m[eé]thode infaillible/i,
  /gagnez à coup sûr/i,
  /promesses? de résultat/i
];

function walk(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    const stat = statSync(path);

    if (stat.isDirectory()) {
      if (["node_modules", "dist"].includes(entry)) return [];
      return walk(path);
    }

    return path;
  });
}

const repoRoot = join(root, "..");
const docsRoot = join(repoRoot, "docs");
const files = [...walk(root), ...(existsSync(docsRoot) ? walk(docsRoot) : [])].filter((path) => /\.(tsx?|jsx?|html|css|md|json|svg|env)$/.test(path));
let candidates = files;

try {
  const output = execSync("git ls-files -co --exclude-standard web", {
    cwd: repoRoot,
    encoding: "utf8"
  });
  const gitFiles = new Set(
    output
      .split("\n")
      .filter(Boolean)
      .map((path) => join(root, path.replace(/^web\//, "")))
  );
  candidates = files.filter((path) => gitFiles.has(path) || path.startsWith(docsRoot));
} catch {
  candidates = files.filter((path) => existsSync(path));
}

const failures = [];

for (const file of candidates) {
  if (file.endsWith("scripts/check-copy.mjs")) continue;
  const content = readFileSync(file, "utf8").toLowerCase();
  for (const pattern of blockedPatterns) {
    if (pattern.test(content)) {
      failures.push(file);
      break;
    }
  }
}

if (failures.length > 0) {
  console.error("Copy compliance check failed:");
  for (const file of failures) {
    console.error(`- ${file.replace(root, "")}`);
  }
  process.exit(1);
}

console.log("Copy compliance check passed.");
