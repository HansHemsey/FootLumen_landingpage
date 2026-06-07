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
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="rounded-lg border border-amber-200 bg-amber-50 p-6">
          <AlertTriangle className="h-9 w-9 text-amber-700" aria-hidden="true" />
          <h3 className="mt-5 text-2xl font-black text-amber-950">{section.leadTitle}</h3>
          <p className="mt-4 text-base leading-8 text-amber-950">{section.leadText}</p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {noBetCards.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08} className="subtle-card rounded-lg p-6">
              <item.icon className="h-8 w-8 text-pitch-700" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-black text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
