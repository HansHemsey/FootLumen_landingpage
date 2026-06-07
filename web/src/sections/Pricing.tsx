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
