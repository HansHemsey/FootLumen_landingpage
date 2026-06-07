import { useState } from "react";
import CompetitionPickerModal from "../components/CompetitionPickerModal";
import PlanComparison from "../components/PlanComparison";
import PricingCard from "../components/PricingCard";
import ResponsibleNotice from "../components/ResponsibleNotice";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { pricingPlans } from "../config/content";
import { linkOrFallback, links } from "../config/links";
import { site } from "../config/site";

function hrefForPlan(variant: "free" | "standard" | "featured") {
  if (variant === "free") return linkOrFallback(links.discordInvite, "#discord");
  if (variant === "standard") return "#pricing";
  return linkOrFallback(links.stripeAllAccess, "#pricing");
}

export default function Pricing() {
  const [competitionPickerOpen, setCompetitionPickerOpen] = useState(false);
  const section = site.sections.pricing;

  return (
    <SectionShell
      id="pricing"
      eyebrow={section.eyebrow}
      title={section.title}
      description={section.description}
      tone="white"
    >
      <Reveal className="mb-6 rounded-lg border border-cyan-100 bg-white/[0.76] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-black text-slate-950">Choix d’accès</p>
          <div className="flex flex-wrap gap-2">
            {["Discord gratuit", "1 compétition", "All Access"].map((item) => (
              <span key={item} className="match-chip">{item}</span>
            ))}
          </div>
        </div>
      </Reveal>

      <div className="grid gap-5 lg:grid-cols-3">
        {pricingPlans.map((plan, index) => (
          <Reveal key={plan.name} delay={index * 0.07}>
            <PricingCard
              {...plan}
              href={hrefForPlan(plan.variant)}
              onAction={plan.variant === "standard" ? () => setCompetitionPickerOpen(true) : undefined}
            />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8">
        <PlanComparison />
      </Reveal>

      <Reveal className="mx-auto mt-8 max-w-3xl">
        <ResponsibleNotice />
      </Reveal>
      <CompetitionPickerModal open={competitionPickerOpen} onClose={() => setCompetitionPickerOpen(false)} />
    </SectionShell>
  );
}
