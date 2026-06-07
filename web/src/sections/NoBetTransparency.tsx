import { AlertTriangle } from "lucide-react";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { noBetCards } from "../config/content";
import { site } from "../config/site";

export default function NoBetTransparency() {
  const section = site.sections.noBet;

  return (
    <SectionShell
      id="no-bet"
      eyebrow={section.eyebrow}
      title={section.title}
      description={section.description}
      tone="soft"
    >
      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <Reveal className="dark-data-panel rounded-lg p-6 text-white">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-amber-300 text-slate-950">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3 className="mt-5 text-2xl font-black">{section.leadTitle}</h3>
          <p className="mt-4 text-base leading-8 text-slate-300">{section.leadText}</p>
          <div className="mt-6 rounded-lg border border-amber-300/30 bg-amber-300/10 p-4">
            <p className="text-xs font-black uppercase text-amber-200">Decision gate</p>
            <p className="mt-2 text-sm font-bold leading-6 text-slate-200">
              Un match peut être analysé, surveillé, puis écarté si les conditions ne restent pas alignées.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {noBetCards.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08} className="data-panel rounded-lg p-6">
              <item.icon className="h-8 w-8 text-pitch-700" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-black text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
              <div className="mt-5 flex gap-2">
                {["info", "marché", "confiance"].map((label) => (
                  <span key={label} className="match-chip">{label}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
