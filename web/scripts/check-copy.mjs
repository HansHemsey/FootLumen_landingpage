import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname;
const blockedPhrases = [
  "gain garanti",
  "pari sûr",
  "méthode infaillible",
  "free money",
  "rentabilité garantie",
  "gagnez à coup sûr"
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

const files = walk(root).filter((path) => /\.(tsx?|jsx?|html|css|md|json|svg|env)$/.test(path));
const failures = [];

for (const file of files) {
  const content = readFileSync(file, "utf8").toLowerCase();
  for (const phrase of blockedPhrases) {
    if (content.includes(phrase)) {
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
