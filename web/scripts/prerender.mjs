import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const distDir = resolve("dist");
const serverDir = resolve("dist/server");
const templatePath = resolve("dist/index.html");
const serverEntry = resolve("dist/server/entry-server.js");
const siteUrl = "https://footlumen.com";

const template = readFileSync(templatePath, "utf8");
const { render, getStaticRoutes } = await import(pathToFileURL(serverEntry).href);
const routes = getStaticRoutes();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function canonicalUrl(path) {
  const clean = path === "/" ? "/" : path.replace(/\/$/, "");
  return `${siteUrl}${clean}`;
}

function imageUrl(path = "/og-image.png") {
  return path.startsWith("http") ? path : `${siteUrl}${path}`;
}

function replaceOrInsert(html, regex, replacement) {
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }

  return html.replace("</head>", `    ${replacement}\n  </head>`);
}

function applySeo(html, route) {
  const { seo } = route;
  const canonical = canonicalUrl(seo.path);
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);
  const image = escapeHtml(imageUrl(seo.image));
  const type = seo.type ?? "website";

  let next = html
    .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${description}" />`)
    .replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:type" content="${type}" />`)
    .replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${image}" />`)
    .replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${title}" />`)
    .replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${description}" />`)
    .replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${image}" />`)
    .replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${escapeHtml(canonical)}" />`);

  next = replaceOrInsert(next, /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${escapeHtml(canonical)}" />`);

  if (seo.noindex) {
    next = replaceOrInsert(next, /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, '<meta name="robots" content="noindex, follow" />');
  } else {
    next = next.replace(/\s*<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, "");
  }

  return next;
}

function outputPath(path) {
  if (path === "/") return resolve(distDir, "index.html");
  return resolve(distDir, path.replace(/^\//, ""), "index.html");
}

function writeRoute(route) {
  const appHtml = render(route.path);
  const html = applySeo(template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`), route);
  const file = outputPath(route.path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

function writeSitemap() {
  const seen = new Set();
  const urls = routes
    .filter((route) => route.sitemap !== false && !route.seo.noindex)
    .filter((route) => {
      const canonical = route.seo.path;
      if (seen.has(canonical)) return false;
      seen.add(canonical);
      return true;
    })
    .map((route) => {
      const priority = route.priority ? `\n    <priority>${route.priority}</priority>` : "";
      const changefreq = route.changefreq ? `\n    <changefreq>${route.changefreq}</changefreq>` : "";
      return `  <url>\n    <loc>${canonicalUrl(route.seo.path)}</loc>${changefreq}${priority}\n  </url>`;
    })
    .join("\n");

  writeFileSync(resolve(distDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
}

for (const route of routes) {
  writeRoute(route);
}

writeSitemap();
rmSync(serverDir, { recursive: true, force: true });

console.log(`Prerendered ${routes.length} routes.`);
