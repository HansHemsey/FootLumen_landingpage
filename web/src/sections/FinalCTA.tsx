import { MessageCircle, Sparkles } from "lucide-react";
import ButtonLink from "../components/ButtonLink";
import Reveal from "../components/Reveal";
import { linkOrFallback, links } from "../config/links";

export default function FinalCTA() {
  const discordHref = linkOrFallback(links.discordInvite, "#discord");

  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-20">
      <div className="absolute inset-0 opacity-40 pitch-lines" />
      <Reveal className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-lg bg-white/10 text-cyan-100">
          <Sparkles className="h-7 w-7" aria-hidden="true" />
        </div>
        <h2 className="text-balance text-3xl font-black leading-tight sm:text-5xl">
          Rejoignez la communauté ou choisissez l’accès premium adapté à votre usage.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-8 text-slate-300">
          Commencez par le Discord gratuit pour suivre le projet, puis passez sur une offre premium si vous voulez accéder aux analyses publiées.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={discordHref} variant="secondary" icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}>
            Rejoindre le Discord
          </ButtonLink>
          <ButtonLink href="#pricing" variant="dark">
            Voir les offres
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
