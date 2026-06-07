import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { solutionItems } from "../config/content";
import { site } from "../config/site";

export default function Solution() {
  const section = site.sections.solution;

  return (
    <SectionShell id="solution" eyebrow={section.eyebrow} title={section.title} description={section.description}>
      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="grid gap-3 md:grid-cols-2">
          {solutionItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05} className={index === solutionItems.length - 1 ? "md:col-span-2" : ""}>
              <article className="data-panel h-full rounded-lg p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-pitch-700 ring-1 ring-emerald-100">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-black uppercase text-signal-blue">Module {String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-lg font-black text-slate-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="dark-data-panel rounded-lg p-6 text-white">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-200">Méthode FootLumen</p>
          <div className="mt-6 grid gap-4">
            {[
              ["Donnée", "contexte et dynamique"],
              ["Modèle", "probabilité et confiance"],
              ["Décision", "publié, watchlist ou No Bet"],
              ["Diffusion", "canaux Discord premium"]
            ].map(([label, value], index) => (
              <div key={label} className="relative rounded-lg border border-white/10 bg-white/[0.08] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-black text-white">{label}</span>
                  <span className="rounded-lg bg-cyan-300 px-2 py-1 text-xs font-black text-slate-950">{index + 1}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300" style={{ width: `${52 + index * 12}%` }} />
                </div>
                <p className="mt-3 text-sm font-bold text-slate-300">{value}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
