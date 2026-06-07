import type { ElementType } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import ButtonLink from "./ButtonLink";

type PricingCardProps = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  cta: string;
  href: string;
  variant: "free" | "standard" | "featured";
  icon: ElementType;
  badge?: string;
  onAction?: () => void;
};

const styles = {
  free: "data-panel",
  standard: "data-panel",
  featured: "dark-data-panel text-white"
};

export default function PricingCard({
  name,
  price,
  cadence,
  description,
  features,
  cta,
  href,
  variant,
  icon: Icon,
  badge,
  onAction
}: PricingCardProps) {
  const featured = variant === "featured";
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className={`signal-line relative flex h-full flex-col overflow-hidden rounded-lg p-6 transition-colors ${styles[variant]}`}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      {featured ? <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-300 via-blue-400 to-emerald-300" /> : null}
      <div className="flex items-center justify-between gap-4">
        <div className={`rounded-lg p-3 ${featured ? "bg-white/[0.12] text-cyan-100" : "bg-slate-950 text-cyan-200"}`}>
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        {badge ? (
          <span className={`rounded-lg px-3 py-1 text-xs font-black uppercase ${featured ? "bg-cyan-300 text-slate-950" : "bg-emerald-100 text-emerald-800"}`}>
            {badge}
          </span>
        ) : null}
      </div>

      <h3 className={`mt-6 text-2xl font-black ${featured ? "text-white" : "text-slate-950"}`}>{name}</h3>
      <p className={`mt-3 min-h-16 text-sm leading-6 ${featured ? "text-slate-300" : "text-slate-600"}`}>{description}</p>

      <div className={`mt-6 rounded-lg p-4 ${featured ? "border border-white/10 bg-white/[0.08]" : "border border-slate-200 bg-white/70"}`}>
        <p className={`text-xs font-black uppercase ${featured ? "text-cyan-200" : "text-signal-blue"}`}>Pass d’accès</p>
        <div className="mt-2 flex items-end gap-2">
        <span className={`text-4xl font-black ${featured ? "text-white" : "text-slate-950"}`}>{price}</span>
        <span className={`pb-1 text-sm font-bold ${featured ? "text-slate-300" : "text-slate-500"}`}>{cadence}</span>
        </div>
      </div>

      <ul className="mt-6 flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className={`flex gap-3 text-sm ${featured ? "text-slate-200" : "text-slate-700"}`}>
            <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? "text-cyan-200" : "text-pitch-700"}`} aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {onAction ? (
        <button
          type="button"
          className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-lift transition duration-200 hover:-translate-y-0.5 hover:border-signal-cyan hover:bg-white"
          onClick={() => {
            onAction();
          }}
          aria-label={cta}
        >
          {cta}
        </button>
      ) : (
        <ButtonLink
          href={href}
          variant={featured ? "dark" : "secondary"}
          className="mt-7 w-full"
          aria-label={cta}
          trackingEvent={variant === "free" ? "click_discord" : variant === "featured" ? "click_stripe_all_access" : undefined}
        >
          {cta}
        </ButtonLink>
      )}
    </motion.article>
  );
}
