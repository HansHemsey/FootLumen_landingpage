export const SITE_URL = "https://footlumen.com";
export const DEFAULT_OG_IMAGE = "/og-image.png";

export type JsonLdObject = Record<string, unknown>;

export type SeoMetadata = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  jsonLd?: JsonLdObject[];
};

export function normalizePath(path: string) {
  if (!path || path === "/") return "/";
  const clean = path.split("#")[0].split("?")[0];
  return clean.length > 1 && clean.endsWith("/") ? clean.slice(0, -1) : clean;
}

export function absoluteUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function canonicalUrl(path: string) {
  return absoluteUrl(normalizePath(path));
}

export function imageUrl(path = DEFAULT_OG_IMAGE) {
  return absoluteUrl(path);
}
