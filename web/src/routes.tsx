import type { ReactElement } from "react";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import LegalNoticePage from "./pages/LegalNoticePage";
import ListingPage from "./pages/ListingPage";
import NotFoundPage from "./pages/NotFoundPage";
import OffersPage from "./pages/OffersPage";
import PrivacyPage from "./pages/PrivacyPage";
import ResponsibleGamingPage from "./pages/ResponsibleGamingPage";
import SeoContentPageView from "./pages/SeoContentPage";
import TermsPage from "./pages/TermsPage";
import ToolPage from "./pages/ToolPage";
import { articles, businessPages, cdmPages, glossaryEntries, type ArticleContent, type SeoContentPage } from "./content/seoContent";
import { site } from "./config/site";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, organizationJsonLd, webPageJsonLd, websiteJsonLd } from "./seo/jsonLd";
import { normalizePath, type SeoMetadata } from "./seo/meta";

export type AppRoute = {
  path: string;
  element: ReactElement;
  seo: SeoMetadata;
  sitemap?: boolean;
  priority?: string;
  changefreq?: string;
};

function breadcrumbs(items: { name: string; path: string }[]) {
  return breadcrumbJsonLd([{ name: "Accueil", path: "/" }, ...items]);
}

function pageSeo(page: SeoContentPage, items: { name: string; path: string }[] = []): SeoMetadata {
  return {
    title: `${page.title} — FootLumen`,
    description: page.description,
    path: page.path,
    jsonLd: [webPageJsonLd(page.path, `${page.title} — FootLumen`, page.description), breadcrumbs(items)]
  };
}

function articleSeo(article: ArticleContent): SeoMetadata {
  return {
    title: `${article.title} — FootLumen`,
    description: article.description,
    path: article.path,
    type: "article",
    jsonLd: [
      articleJsonLd(article.path, article.title, article.description, article.date),
      breadcrumbs([
        { name: "Blog", path: "/blog" },
        { name: article.title, path: article.path }
      ])
    ]
  };
}

const businessRoutes: AppRoute[] = businessPages.map((page) => ({
  path: page.path,
  element: <SeoContentPageView page={page} />,
  seo: pageSeo(page, [{ name: page.title, path: page.path }]),
  priority: page.path === "/coupe-du-monde-2026" ? "0.85" : "0.8"
}));

const glossaryRoutes: AppRoute[] = glossaryEntries.map((entry) => ({
  path: entry.path,
  element: <SeoContentPageView page={entry} />,
  seo: pageSeo(entry, [
    { name: "Glossaire", path: "/glossaire" },
    { name: entry.title, path: entry.path }
  ]),
  priority: "0.65"
}));

const cdmRoutes: AppRoute[] = cdmPages.map((page) => ({
  path: page.path,
  element: <SeoContentPageView page={page} />,
  seo: pageSeo(page, [
    { name: "Coupe du Monde 2026", path: "/coupe-du-monde-2026" },
    { name: page.title, path: page.path }
  ]),
  priority: "0.72"
}));

const articleRoutes: AppRoute[] = articles.map((article) => ({
  path: article.path,
  element: <SeoContentPageView page={article} />,
  seo: articleSeo(article),
  priority: article.category === "CDM 2026" ? "0.7" : "0.62",
  changefreq: "monthly"
}));

export const routes: AppRoute[] = [
  {
    path: "/",
    element: <HomePage />,
    seo: {
      title: site.seo.title,
      description: site.seo.description,
      path: "/",
      jsonLd: [organizationJsonLd(), websiteJsonLd(), webPageJsonLd("/", site.seo.title, site.seo.description), faqJsonLd()]
    },
    priority: "1.0",
    changefreq: "weekly"
  },
  {
    path: "/offres",
    element: <OffersPage />,
    seo: {
      title: "Offres FootLumen — Discord gratuit, Compétition et All Access",
      description: "Comparez le Discord gratuit, l’accès Compétition et All Access pour suivre les analyses football FootLumen sur Discord.",
      path: "/offres",
      jsonLd: [
        webPageJsonLd("/offres", "Offres FootLumen — Discord gratuit, Compétition et All Access", "Comparez le Discord gratuit, l’accès Compétition et All Access pour suivre les analyses football FootLumen sur Discord."),
        breadcrumbs([{ name: "Offres", path: "/offres" }])
      ]
    },
    priority: "0.9"
  },
  ...businessRoutes,
  {
    path: "/glossaire",
    element: (
      <ListingPage
        eyebrow="Glossaire"
        title="Glossaire football data FootLumen"
        description="Comprendre les notions clés de l’analyse football probabiliste : 1X2, Over/Under 2.5, No Bet, cote implicite et expected value."
        items={glossaryEntries}
      />
    ),
    seo: {
      title: "Glossaire FootLumen — Analyse football data",
      description: "Définitions pédagogiques autour de l’analyse football probabiliste : 1X2, Over/Under 2.5, No Bet, cote implicite et expected value.",
      path: "/glossaire",
      jsonLd: [
        webPageJsonLd("/glossaire", "Glossaire FootLumen — Analyse football data", "Définitions pédagogiques autour de l’analyse football probabiliste."),
        breadcrumbs([{ name: "Glossaire", path: "/glossaire" }])
      ]
    },
    priority: "0.78"
  },
  ...glossaryRoutes,
  {
    path: "/blog",
    element: (
      <ListingPage
        eyebrow="Blog"
        title="Articles FootLumen"
        description="Guides et lectures pédagogiques sur l’analyse football data-driven, Discord, No Bet et Coupe du Monde 2026."
        items={articles}
      />
    ),
    seo: {
      title: "Blog FootLumen — Analyse football data et CDM 2026",
      description: "Articles pédagogiques FootLumen sur l’analyse football, No Bet, Discord-first, Over/Under 2.5 et Coupe du Monde 2026.",
      path: "/blog",
      jsonLd: [
        webPageJsonLd("/blog", "Blog FootLumen — Analyse football data et CDM 2026", "Articles pédagogiques FootLumen sur l’analyse football."),
        breadcrumbs([{ name: "Blog", path: "/blog" }])
      ]
    },
    priority: "0.75"
  },
  ...articleRoutes,
  ...cdmRoutes,
  {
    path: "/outils/probabilite-implicite",
    element: <ToolPage type="implicit" />,
    seo: {
      title: "Calculateur de probabilité implicite — FootLumen",
      description: "Convertissez une cote décimale en probabilité implicite avec un outil pédagogique et responsable.",
      path: "/outils/probabilite-implicite",
      jsonLd: [
        webPageJsonLd("/outils/probabilite-implicite", "Calculateur de probabilité implicite — FootLumen", "Convertissez une cote décimale en probabilité implicite."),
        breadcrumbs([
          { name: "Outils", path: "/outils/probabilite-implicite" },
          { name: "Probabilité implicite", path: "/outils/probabilite-implicite" }
        ])
      ]
    },
    priority: "0.7"
  },
  {
    path: "/outils/probabilite-combinee",
    element: <ToolPage type="combined" />,
    seo: {
      title: "Calculateur de probabilité combinée — FootLumen",
      description: "Calculez une probabilité combinée pour comprendre l’effet cumulatif de plusieurs sélections.",
      path: "/outils/probabilite-combinee",
      jsonLd: [
        webPageJsonLd("/outils/probabilite-combinee", "Calculateur de probabilité combinée — FootLumen", "Calculez une probabilité combinée de façon pédagogique."),
        breadcrumbs([
          { name: "Outils", path: "/outils/probabilite-combinee" },
          { name: "Probabilité combinée", path: "/outils/probabilite-combinee" }
        ])
      ]
    },
    priority: "0.7"
  },
  {
    path: "/contact",
    element: <ContactPage />,
    seo: {
      title: "Contacter FootLumen — Formulaire",
      description: "Contactez FootLumen pour une question sur Discord, les abonnements, la bêta ou le projet.",
      path: "/contact",
      jsonLd: [webPageJsonLd("/contact", "Contacter FootLumen — Formulaire", "Contactez FootLumen pour une question sur Discord, les abonnements, la bêta ou le projet.")]
    },
    priority: "0.45"
  },
  {
    path: "/mentions-legales",
    element: <LegalNoticePage />,
    seo: {
      title: "Mentions légales — FootLumen",
      description: "Informations légales du site FootLumen, éditeur, hébergement, propriété intellectuelle et responsabilité éditoriale.",
      path: "/mentions-legales",
      jsonLd: [webPageJsonLd("/mentions-legales", "Mentions légales — FootLumen", "Informations légales du site FootLumen.")]
    },
    priority: "0.35"
  },
  {
    path: "/confidentialite",
    element: <PrivacyPage />,
    seo: {
      title: "Confidentialité — FootLumen",
      description: "Données collectées, formulaires, liens externes Stripe et Discord, cookies et analytics de la landing FootLumen.",
      path: "/confidentialite",
      jsonLd: [webPageJsonLd("/confidentialite", "Confidentialité — FootLumen", "Données collectées, formulaires, liens externes Stripe et Discord.")]
    },
    priority: "0.45"
  },
  {
    path: "/privacy",
    element: <PrivacyPage />,
    seo: {
      title: "Confidentialité — FootLumen",
      description: "Données collectées, formulaires, liens externes Stripe et Discord, cookies et analytics de la landing FootLumen.",
      path: "/confidentialite",
      noindex: true
    },
    sitemap: false
  },
  {
    path: "/jeu-responsable",
    element: <ResponsibleGamingPage />,
    seo: {
      title: "Jeu responsable — FootLumen",
      description: "FootLumen publie des analyses probabilistes à consulter avec recul, modération et responsabilité.",
      path: "/jeu-responsable",
      jsonLd: [webPageJsonLd("/jeu-responsable", "Jeu responsable — FootLumen", "FootLumen publie des analyses probabilistes à consulter avec recul, modération et responsabilité.")]
    },
    priority: "0.55"
  },
  {
    path: "/responsible-gambling",
    element: <ResponsibleGamingPage />,
    seo: {
      title: "Jeu responsable — FootLumen",
      description: "FootLumen publie des analyses probabilistes à consulter avec recul, modération et responsabilité.",
      path: "/jeu-responsable",
      noindex: true
    },
    sitemap: false
  },
  {
    path: "/conditions",
    element: <TermsPage />,
    seo: {
      title: "Conditions d’utilisation — FootLumen",
      description: "Conditions d’utilisation du service FootLumen : analyse football, accès Discord, abonnements Stripe et responsabilité.",
      path: "/conditions",
      jsonLd: [webPageJsonLd("/conditions", "Conditions d’utilisation — FootLumen", "Conditions d’utilisation du service FootLumen.")]
    },
    priority: "0.45"
  },
  {
    path: "/conditions-utilisation",
    element: <TermsPage />,
    seo: {
      title: "Conditions d’utilisation — FootLumen",
      description: "Conditions d’utilisation du service FootLumen : analyse football, accès Discord, abonnements Stripe et responsabilité.",
      path: "/conditions",
      noindex: true
    },
    sitemap: false
  },
  {
    path: "/terms",
    element: <TermsPage />,
    seo: {
      title: "Conditions d’utilisation — FootLumen",
      description: "Conditions d’utilisation du service FootLumen : analyse football, accès Discord, abonnements Stripe et responsabilité.",
      path: "/conditions",
      noindex: true
    },
    sitemap: false
  },
  {
    path: "/404",
    element: <NotFoundPage />,
    seo: {
      title: "Page introuvable — FootLumen",
      description: "La page demandée n’existe pas. Retournez vers l’accueil FootLumen, la méthodologie ou les offres.",
      path: "/404",
      noindex: true
    },
    sitemap: false
  }
];

const routeMap = new Map(routes.map((route) => [normalizePath(route.path), route]));

export function getRoute(path: string) {
  return routeMap.get(normalizePath(path));
}

export function getSitemapRoutes() {
  return routes.filter((route) => route.sitemap !== false && !route.seo.noindex);
}

export function getPrerenderRoutes() {
  return routes;
}
