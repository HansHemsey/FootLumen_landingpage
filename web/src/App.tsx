import { useMemo } from "react";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import LegalNoticePage from "./pages/LegalNoticePage";
import PrivacyPage from "./pages/PrivacyPage";
import ResponsibleGamingPage from "./pages/ResponsibleGamingPage";
import TermsPage from "./pages/TermsPage";

const routes: Record<string, JSX.Element> = {
  "/": <HomePage />,
  "/contact": <ContactPage />,
  "/mentions-legales": <LegalNoticePage />,
  "/confidentialite": <PrivacyPage />,
  "/privacy": <PrivacyPage />,
  "/jeu-responsable": <ResponsibleGamingPage />,
  "/responsible-gambling": <ResponsibleGamingPage />,
  "/conditions-utilisation": <TermsPage />,
  "/conditions": <TermsPage />,
  "/terms": <TermsPage />
};

function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }

  return pathname;
}

export default function App() {
  const path = useMemo(() => normalizePath(window.location.pathname), []);

  return routes[path] ?? <HomePage />;
}
