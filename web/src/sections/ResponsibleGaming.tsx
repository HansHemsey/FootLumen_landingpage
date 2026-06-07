import { HeartHandshake, ShieldCheck } from "lucide-react";
import ButtonLink from "../components/ButtonLink";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { site } from "../config/site";

export default function ResponsibleGaming() {
  const section = site.sections.responsible;

  return (
    <SectionShell
      id="responsable"
      eyebrow={section.eyebrow}
      title={section.title}
      description={section.description}
      tone="soft"
    >
      <Reveal className="mx-auto max-w-5xl rounded-lg border border-slate-200 bg-white/[0.82] p-6 shadow-lift">
        <div className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-emerald-100 text-pitch-700">
              <HeartHandshake className="h-8 w-8" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-black uppercase text-signal-blue">{site.legal.minimumAge} uniquement</p>
              <h3 className="text-2xl font-black text-slate-950">Gardez le contrôle.</h3>
            </div>
          </div>
          <div>
            <p className="text-base leading-8 text-slate-600">{section.text}</p>
            <ButtonLink href="/jeu-responsable" variant="secondary" icon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />} className="mt-5">
              {section.cta}
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
