/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_STRIPE_ALL_ACCESS_URL?: string;
  readonly VITE_DISCORD_INVITE_URL?: string;
  readonly VITE_STRIPE_WORLD_CUP_2026_URL?: string;
  readonly VITE_STRIPE_LIGUE_1_URL?: string;
  readonly VITE_STRIPE_PREMIER_LEAGUE_URL?: string;
  readonly VITE_STRIPE_LIGA_URL?: string;
  readonly VITE_STRIPE_BUNDESLIGA_URL?: string;
  readonly VITE_STRIPE_SERIE_A_URL?: string;
  readonly VITE_BETA_FORM_ENDPOINT?: string;
  readonly VITE_CONTACT_FORM_ENDPOINT?: string;
  readonly VITE_ANALYTICS_ENABLED?: string;
  readonly VITE_PLAUSIBLE_DOMAIN?: string;
}
