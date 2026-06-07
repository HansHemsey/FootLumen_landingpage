const env = import.meta.env;

function getEnvUrl(key: "VITE_STRIPE_COMPETITION_URL" | "VITE_STRIPE_ALL_ACCESS_URL" | "VITE_DISCORD_INVITE_URL") {
  const value = env[key];
  return typeof value === "string" && value.trim().length > 0 ? value.trim() : "";
}

export const links = {
  stripeCompetition: getEnvUrl("VITE_STRIPE_COMPETITION_URL"),
  stripeAllAccess: getEnvUrl("VITE_STRIPE_ALL_ACCESS_URL"),
  discordInvite: getEnvUrl("VITE_DISCORD_INVITE_URL")
};

export function linkOrFallback(value: string, fallback: string) {
  return value.length > 0 ? value : fallback;
}

export function isExternalUrl(value: string) {
  return /^https?:\/\//i.test(value);
}
