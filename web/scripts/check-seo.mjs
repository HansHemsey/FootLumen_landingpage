import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const distDir = resolve("dist");
const requiredFiles = [
  "index.html",
  "offres/index.html",
  "discord/index.html",
  "methodologie/index.html",
  "coupe-du-monde-2026/index.html",
  "glossaire/index.html",
  "blog/index.html",
  "404/index.html",
  "sitemap.xml",
  "robots.txt"
];

const failures = [];

for (const file of requiredFiles) {
  const path = resolve(distDir, file);
  if (!existsSync(path)) {
    failures.push(`Missing ${file}`);
  }
}

const home = readFileSync(resolve(distDir, "index.html"), "utf8");
if (home.includes('<div id="root"></div>')) failures.push("Home root is empty");
if (!home.includes("<h1")) failures.push("Home does not contain an H1 in prerendered HTML");
if (!home.includes('rel="canonical" href="https://footlumen.com/')) failures.push("Home canonical is not absolute");
if (!home.includes('type="application/ld+json"')) failures.push("Home does not include JSON-LD");
if (home.includes("footlumen.example")) failures.push("Home still contains footlumen.example");

const sitemap = readFileSync(resolve(distDir, "sitemap.xml"), "utf8");
if (sitemap.includes("footlumen.example")) failures.push("Sitemap still contains footlumen.example");
if (!sitemap.includes("https://footlumen.com/offres")) failures.push("Sitemap does not include /offres");
if (!sitemap.includes("https://footlumen.com/glossaire/no-bet")) failures.push("Sitemap does not include glossary pages");

if (failures.length > 0) {
  console.error("SEO check failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("SEO check passed.");
