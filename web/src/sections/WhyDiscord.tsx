import { Bell, LockKeyhole, MessageCircle } from "lucide-react";
import DiscordChannelPreview from "../components/DiscordChannelPreview";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { discordHighlights } from "../config/content";
import { site } from "../config/site";

export default function WhyDiscord() {
  const section = site.sections.discord;

  return (
    <SectionShell
      id="discord"
      eyebrow={section.eyebrow}
      title={section.title}
      description={section.description}
      tone="soft"
    >
      <div className="grid gap-6 lg:grid-cols-[0.82fr_1.18fr]">
        <Reveal className="data-panel rounded-lg p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-950 text-cyan-200">
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-6 text-2xl font-black text-slate-950">{section.leadTitle}</h3>
          <p className="mt-4 text-base leading-8 text-slate-600">{section.leadText}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-cyan-100 bg-white p-4">
              <Bell className="h-5 w-5 text-signal-blue" aria-hidden="true" />
              <p className="mt-3 text-sm font-black text-slate-950">Gratuit</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Annonces, échanges et informations générales.</p>
            </div>
            <div className="rounded-lg border border-emerald-100 bg-white p-4">
              <LockKeyhole className="h-5 w-5 text-pitch-700" aria-hidden="true" />
              <p className="mt-3 text-sm font-black text-slate-950">Premium</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Analyses et contenus avancés selon l’offre choisie.</p>
            </div>
          </div>
          <img
            src="/brand/discord-banner-branded.svg"
            alt="Bannière Discord FootLumen"
            className="mt-6 aspect-video w-full rounded-lg border border-slate-200 object-cover"
            loading="lazy"
            decoding="async"
          />
        </Reveal>

        <div className="grid gap-4">
          <Reveal>
            <DiscordChannelPreview />
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {discordHighlights.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.08} className="data-panel rounded-lg p-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-signal-blue">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-950">{item.label}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
