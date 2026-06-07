import { Bell, LockKeyhole, MessageCircle } from "lucide-react";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { discordHighlights } from "../config/content";

export default function WhyDiscord() {
  return (
    <SectionShell
      id="discord"
      eyebrow="Pourquoi Discord"
      title="Les analyses vivent là où la communauté échange déjà."
      description="Discord sert de point central : annonces, discussions football, publications staff et accès premium selon l’abonnement actif."
      tone="soft"
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="glass-panel rounded-lg p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-600 text-white">
            <MessageCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-6 text-2xl font-black text-slate-950">Un Discord gratuit, mais limité.</h3>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Le serveur gratuit permet de rejoindre la communauté, suivre les annonces, comprendre le projet et échanger autour du football.
            Les analyses, prédictions, combinés et contenus avancés sont réservés aux abonnés.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <Bell className="h-5 w-5 text-signal-blue" aria-hidden="true" />
              <p className="mt-3 text-sm font-black text-slate-950">Gratuit</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Annonces, échanges et informations générales.</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-4">
              <LockKeyhole className="h-5 w-5 text-pitch-700" aria-hidden="true" />
              <p className="mt-3 text-sm font-black text-slate-950">Premium</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">Analyses et contenus avancés selon l’offre choisie.</p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4">
          {discordHighlights.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.08} className="subtle-card rounded-lg p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-signal-blue">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-950">{item.label}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
