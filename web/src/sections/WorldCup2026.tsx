import { motion } from "framer-motion";
import { CheckCircle2, Trophy } from "lucide-react";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import WorldCupComboMock from "../components/WorldCupComboMock";
import { worldCupBullets, worldCupMoments } from "../config/content";
import { site } from "../config/site";

export default function WorldCup2026() {
  const section = site.sections.worldCup;

  return (
    <SectionShell
      id="cdm-2026"
      eyebrow={section.eyebrow}
      title={section.title}
      description={section.description}
      tone="white"
    >
      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <Reveal className="data-panel rounded-lg p-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-slate-950 text-cyan-200 shadow-glow">
            <Trophy className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="mt-6 text-2xl font-black text-slate-950">{section.cardTitle}</h3>
          <p className="mt-4 text-base leading-8 text-slate-600">{section.cardText}</p>
          <ul className="mt-5 grid gap-3 text-sm font-bold text-slate-700">
            {worldCupBullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 rounded-lg border border-slate-200 bg-white/[0.74] p-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-pitch-700" aria-hidden="true" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="dark-data-panel rounded-lg p-6 text-white">
          <div className="mb-5 grid gap-3 sm:grid-cols-3">
            {["Groupes", "Knockout", "Finale"].map((stage) => (
              <div key={stage} className="rounded-lg border border-white/10 bg-white/[0.08] p-3">
                <p className="text-xs font-black uppercase text-cyan-200">{stage}</p>
                <p className="mt-1 text-sm font-bold text-slate-300">lecture contexte</p>
              </div>
            ))}
          </div>
          <WorldCupComboMock />
          <div className="mt-6 space-y-5">
            {worldCupMoments.map((moment, index) => (
              <div key={moment} className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-black">
                  {index + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-center justify-between gap-4 text-sm font-bold text-slate-200">
                    <span>{moment}</span>
                    <span>{44 + index * 7} % lecture</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-lg bg-white/10">
                    <motion.div
                      className="h-full rounded-lg bg-gradient-to-r from-cyan-300 via-blue-400 to-emerald-300"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${44 + index * 7}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: index * 0.08 }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </SectionShell>
  );
}
