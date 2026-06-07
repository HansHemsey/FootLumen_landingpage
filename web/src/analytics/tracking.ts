export type TrackingEvent =
  | "click_discord"
  | "click_stripe_competition"
  | "click_stripe_all_access"
  | "pricing_view"
  | "faq_open"
  | "scroll_75"
  | "outbound_click"
  | "beta_modal_open"
  | "beta_submit_success";

declare global {
  interface Window {
    plausible?: (eventName: string, options?: { props?: Record<string, string | number | boolean> }) => void;
    __footlumenScroll75Tracked?: boolean;
  }
}

function analyticsEnabled() {
  return import.meta.env.VITE_ANALYTICS_ENABLED === "true" && Boolean(import.meta.env.VITE_PLAUSIBLE_DOMAIN);
}

export function installAnalytics() {
  if (typeof window === "undefined" || typeof document === "undefined" || !analyticsEnabled()) return;

  const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN;

  if (!document.querySelector('script[data-footlumen-analytics="plausible"]')) {
    const script = document.createElement("script");
    script.defer = true;
    script.dataset.domain = domain;
    script.dataset.footlumenAnalytics = "plausible";
    script.src = "https://plausible.io/js/script.js";
    document.head.appendChild(script);
  }

  function onScroll() {
    if (window.__footlumenScroll75Tracked) return;

    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollable <= 0) return;

    const progress = window.scrollY / scrollable;
    if (progress >= 0.75) {
      window.__footlumenScroll75Tracked = true;
      trackEvent("scroll_75");
      window.removeEventListener("scroll", onScroll);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

export function trackEvent(eventName: TrackingEvent, props?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined" || !analyticsEnabled()) return;
  window.plausible?.(eventName, props ? { props } : undefined);
}
