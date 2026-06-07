import PlanComparison from "../components/PlanComparison";
import PricingCard from "../components/PricingCard";
import ResponsibleNotice from "../components/ResponsibleNotice";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { pricingPlans } from "../config/content";
import { linkOrFallback, links } from "../config/links";

function hrefForPlan(variant: "free" | "standard" | "featured") {
  if (variant === "free") return linkOrFallback(links.discordInvite, "#discord");
  if (variant === "standard") return linkOrFallback(links.stripeCompetition, "#pricing");
  return linkOrFallback(links.stripeAllAccess, "#pricing");
}

export default function Pricing() {
  return (
    <SectionShell
      id="pricing"
      eyebrow="Offres et abonnements"
      title="Une communauté gratuite, deux accès premium simples."
      description="Le paiement n’est pas géré par la landing : les boutons redirigent vers les liens configurés."
      tone="white"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {pricingPlans.map((plan, index) => (
          <Reveal key={plan.name} delay={index * 0.07}>
            <PricingCard {...plan} href={hrefForPlan(plan.variant)} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-8">
        <PlanComparison />
      </Reveal>

      <Reveal className="mx-auto mt-8 max-w-3xl">
        <ResponsibleNotice />
      </Reveal>
    </SectionShell>
  );
}
