import { MessageCircle } from "lucide-react";
import ButtonLink from "../components/ButtonLink";
import Reveal from "../components/Reveal";
import { linkOrFallback, links } from "../config/links";
import { site } from "../config/site";

export default function FinalCTA() {
  const discordHref = linkOrFallback(links.discordInvite, "#discord");
  const section = site.sections.finalCta;

  return (
    <section className="dark-data-panel relative overflow-hidden py-16 text-white sm:py-20">
      <div className="pitch-map absolute inset-6 opacity-20" />
      <Reveal className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-5 flex items-center justify-center">
          <img src="/brand/symbol-white.svg" alt="" className="h-20 w-20" aria-hidden="true" />
        </div>
        <h2 className="text-balance text-3xl font-black leading-tight sm:text-5xl">
          {section.title}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-8 text-slate-300">{section.description}</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink
            href={discordHref}
            variant="secondary"
            icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
            aria-label={section.primaryCta}
          >
            {section.primaryCta}
          </ButtonLink>
          <ButtonLink href="#pricing" variant="dark">
            {section.secondaryCta}
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
