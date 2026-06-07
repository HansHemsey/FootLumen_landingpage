import { useEffect } from "react";
import { canonicalUrl, imageUrl, type JsonLdObject } from "../seo/meta";

type SeoProps = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: "website" | "article";
  noindex?: boolean;
  jsonLd?: JsonLdObject[];
};

function upsertMeta(selector: string, create: () => HTMLMetaElement | HTMLLinkElement, attribute: "content" | "href", value: string) {
  const element = document.head.querySelector(selector) ?? create();
  if (!element.parentElement) {
    document.head.appendChild(element);
  }

  element.setAttribute(attribute, value);
}

function createMeta(attributes: Record<string, string>) {
  const element = document.createElement("meta");
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
  return element;
}

function createCanonical() {
  const element = document.createElement("link");
  element.setAttribute("rel", "canonical");
  return element;
}

export default function Seo({
  title,
  description,
  path = typeof window !== "undefined" ? window.location.pathname : "/",
  image,
  type = "website",
  noindex = false,
  jsonLd = []
}: SeoProps) {
  const canonical = canonicalUrl(path);
  const socialImage = imageUrl(image);

  useEffect(() => {
    document.title = title;
    upsertMeta('meta[name="description"]', () => createMeta({ name: "description" }), "content", description);
    upsertMeta('meta[property="og:title"]', () => createMeta({ property: "og:title" }), "content", title);
    upsertMeta('meta[property="og:description"]', () => createMeta({ property: "og:description" }), "content", description);
    upsertMeta('meta[property="og:type"]', () => createMeta({ property: "og:type" }), "content", type);
    upsertMeta('meta[property="og:url"]', () => createMeta({ property: "og:url" }), "content", canonical);
    upsertMeta('meta[property="og:image"]', () => createMeta({ property: "og:image" }), "content", socialImage);
    upsertMeta('meta[name="twitter:title"]', () => createMeta({ name: "twitter:title" }), "content", title);
    upsertMeta('meta[name="twitter:description"]', () => createMeta({ name: "twitter:description" }), "content", description);
    upsertMeta('meta[name="twitter:image"]', () => createMeta({ name: "twitter:image" }), "content", socialImage);
    upsertMeta('link[rel="canonical"]', createCanonical, "href", canonical);

    const robots = document.head.querySelector('meta[name="robots"]');
    if (noindex) {
      upsertMeta('meta[name="robots"]', () => createMeta({ name: "robots" }), "content", "noindex, follow");
    } else if (robots) {
      robots.remove();
    }
  }, [canonical, description, noindex, socialImage, title, type]);

  return (
    <>
      {jsonLd.map((item, index) => (
        <script
          // eslint-disable-next-line react/no-array-index-key
          key={`${title}-jsonld-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
    </>
  );
}
