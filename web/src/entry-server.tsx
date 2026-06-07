import { renderToString } from "react-dom/server";
import App from "./App";
import { getPrerenderRoutes } from "./routes";

export function render(path: string) {
  return renderToString(<App path={path} />);
}

export function getStaticRoutes() {
  return getPrerenderRoutes().map((route) => ({
    path: route.path,
    seo: route.seo,
    sitemap: route.sitemap,
    priority: route.priority,
    changefreq: route.changefreq
  }));
}
