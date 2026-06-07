import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { problemItems } from "../config/content";
import { site } from "../config/site";

export default function Problem() {
  const section = site.sections.problem;

  return (
    <SectionShell id="probleme" eyebrow={section.eyebrow} title={section.title} description={section.description} tone="white">
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="dark-data-panel rounded-lg p-6 text-white">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-200">Signal non qualifié</p>
          <h3 className="mt-3 text-2xl font-black">Quand la publication passe avant l’analyse.</h3>
          <div className="mt-6 space-y-3">
            {["Pick isolé", "Contexte absent", "Combiné forcé", "No Bet ignoré"].map((label, index) => (
              <div key={label} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.08] p-3">
                <span className="text-sm font-extrabold text-slate-100">{label}</span>
                <span className="rounded-lg bg-amber-300 px-2 py-1 text-xs font-black text-slate-950">risque {index + 1}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm leading-7 text-slate-300">
            FootLumen part du principe qu’un match peut rester intéressant à suivre sans devenir une sélection publiée.
          </p>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {problemItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05} className="data-panel signal-line rounded-lg p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white">
                  <item.icon className="h-5 w-5 text-cyan-200" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-950">{item.title}</h3>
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
