import { useMemo } from "react";
import Seo from "./components/Seo";
import NotFoundPage from "./pages/NotFoundPage";
import { getRoute } from "./routes";
import { normalizePath } from "./seo/meta";

type AppProps = {
  path?: string;
};

function browserPath() {
  if (typeof window === "undefined") return "/";
  return window.location.pathname;
}

export default function App({ path }: AppProps) {
  const currentPath = useMemo(() => normalizePath(path ?? browserPath()), [path]);
  const route = getRoute(currentPath);

  if (!route) {
    return (
      <>
        <Seo
          title="Page introuvable — FootLumen"
          description="La page demandée n’existe pas. Retournez vers l’accueil FootLumen, la méthodologie ou les offres."
          path="/404"
          noindex
        />
        <NotFoundPage />
      </>
    );
  }

  return (
    <>
      <Seo {...route.seo} />
      {route.element}
    </>
  );
}
