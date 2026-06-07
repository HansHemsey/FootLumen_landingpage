import type { ElementType } from "react";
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
};

const styles = {
  free: "border-slate-200 bg-white/78",
  standard: "border-cyan-200 bg-white/86",
  featured: "border-blue-300 bg-slate-950 text-white shadow-glow"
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
  icon: Icon
}: PricingCardProps) {
  const featured = variant === "featured";

  return (
    <article className={`flex h-full flex-col rounded-lg border p-6 shadow-lift ${styles[variant]}`}>
      <div className="flex items-center justify-between gap-4">
        <div className={`rounded-lg p-3 ${featured ? "bg-white/12 text-cyan-100" : "bg-blue-50 text-signal-blue"}`}>
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        {featured ? (
          <span className="rounded-lg bg-cyan-300 px-3 py-1 text-xs font-black uppercase text-slate-950">Populaire</span>
        ) : null}
      </div>

      <h3 className={`mt-6 text-2xl font-black ${featured ? "text-white" : "text-slate-950"}`}>{name}</h3>
      <p className={`mt-3 min-h-16 text-sm leading-6 ${featured ? "text-slate-300" : "text-slate-600"}`}>{description}</p>

      <div className="mt-6 flex items-end gap-2">
        <span className={`text-4xl font-black ${featured ? "text-white" : "text-slate-950"}`}>{price}</span>
        <span className={`pb-1 text-sm font-bold ${featured ? "text-slate-300" : "text-slate-500"}`}>{cadence}</span>
      </div>

      <ul className="mt-6 flex-1 space-y-3">
        {features.map((feature) => (
          <li key={feature} className={`flex gap-3 text-sm ${featured ? "text-slate-200" : "text-slate-700"}`}>
            <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? "text-cyan-200" : "text-pitch-700"}`} aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <ButtonLink href={href} variant={featured ? "dark" : "secondary"} className="mt-7 w-full">
        {cta}
      </ButtonLink>
    </article>
  );
}
