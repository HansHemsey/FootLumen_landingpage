const env = import.meta.env;

type EnvUrlKey =
  | "VITE_STRIPE_ALL_ACCESS_URL"
  | "VITE_DISCORD_INVITE_URL"
  | "VITE_STRIPE_WORLD_CUP_2026_URL"
  | "VITE_STRIPE_LIGUE_1_URL"
  | "VITE_STRIPE_PREMIER_LEAGUE_URL"
  | "VITE_STRIPE_LIGA_URL"
  | "VITE_STRIPE_BUNDESLIGA_URL"
  | "VITE_STRIPE_SERIE_A_URL"
  | "VITE_BETA_FORM_ENDPOINT"
  | "VITE_CONTACT_FORM_ENDPOINT";

function getEnvUrl(key: EnvUrlKey) {
  const value = env[key];
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : "";
}

export const links = {
  stripeAllAccess: getEnvUrl("VITE_STRIPE_ALL_ACCESS_URL"),
  discordInvite: getEnvUrl("VITE_DISCORD_INVITE_URL"),
  betaFormEndpoint: getEnvUrl("VITE_BETA_FORM_ENDPOINT"),
  contactFormEndpoint: linkOrFallback(getEnvUrl("VITE_CONTACT_FORM_ENDPOINT"), "https://formspree.io/f/xvznkwjl"),
  competitions: [
    {
      name: "Coupe du Monde 2026",
      shortName: "CDM 2026",
      description: "Suivi spécial du tournoi, groupes, matchs à enjeu et combinés dédiés.",
      url: getEnvUrl("VITE_STRIPE_WORLD_CUP_2026_URL")
    },
    {
      name: "Ligue 1",
      shortName: "Ligue 1",
      description: "Analyses et prédictions premium autour du championnat français.",
      url: getEnvUrl("VITE_STRIPE_LIGUE_1_URL")
    },
    {
      name: "Premier League",
      shortName: "Premier League",
      description: "Suivi premium du championnat anglais et de ses affiches majeures.",
      url: getEnvUrl("VITE_STRIPE_PREMIER_LEAGUE_URL")
    },
    {
      name: "Liga",
      shortName: "Liga",
      description: "Analyses dédiées au championnat espagnol couvert par FootLumen.",
      url: getEnvUrl("VITE_STRIPE_LIGA_URL")
    },
    {
      name: "Bundesliga",
      shortName: "Bundesliga",
      description: "Lecture premium des matchs du championnat allemand couvert.",
      url: getEnvUrl("VITE_STRIPE_BUNDESLIGA_URL")
    },
    {
      name: "Serie A",
      shortName: "Serie A",
      description: "Analyses premium autour du championnat italien couvert.",
      url: getEnvUrl("VITE_STRIPE_SERIE_A_URL")
    }
  ]
};

export function linkOrFallback(value: string, fallback: string) {
  return value.length > 0 ? value : fallback;
}

export function isExternalUrl(value: string) {
  return /^https?:\/\//i.test(value);
}
