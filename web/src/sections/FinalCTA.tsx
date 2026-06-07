import { MessageCircle, Sparkles } from "lucide-react";
import ButtonLink from "../components/ButtonLink";
import Reveal from "../components/Reveal";
import { linkOrFallback, links } from "../config/links";
import { site } from "../config/site";

export default function FinalCTA() {
  const discordHref = linkOrFallback(links.discordInvite, "#discord");
  const section = site.sections.finalCta;

  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20">
      <div className="absolute inset-0 opacity-40 pitch-lines" />
      <Reveal className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-white/10 text-cyan-100">
          <Sparkles className="h-7 w-7" aria-hidden="true" />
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
