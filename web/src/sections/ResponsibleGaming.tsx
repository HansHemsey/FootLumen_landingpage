import { HeartHandshake, ShieldCheck } from "lucide-react";
import ButtonLink from "../components/ButtonLink";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";

export default function ResponsibleGaming() {
  return (
    <SectionShell
      id="responsable"
      eyebrow="Jeu responsable"
      title="La prudence fait partie du produit."
      description="Soccer Pronos s’adresse uniquement aux personnes majeures et rappelle que toute analyse reste incertaine."
      tone="soft"
    >
      <Reveal className="mx-auto max-w-5xl rounded-lg border border-slate-200 bg-white/82 p-6 shadow-lift">
        <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-emerald-100 text-pitch-700">
              <HeartHandshake className="h-8 w-8" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-black uppercase text-signal-blue">+18 uniquement</p>
              <h3 className="text-2xl font-black text-slate-950">Gardez le contrôle.</h3>
            </div>
          </div>
          <div>
            <p className="text-base leading-8 text-slate-600">
              Les analyses ne remplacent pas votre jugement. Ne misez jamais plus que ce que vous pouvez vous permettre de perdre.
              En cas de doute ou de perte de contrôle, faites une pause et rapprochez-vous d’un organisme d’aide adapté à votre pays.
            </p>
            <ButtonLink href="/jeu-responsable" variant="secondary" icon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />} className="mt-5">
              Lire la page dédiée
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
