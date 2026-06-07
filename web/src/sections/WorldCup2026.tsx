import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";

const moments = ["Groupes", "Huitièmes", "Quarts", "Demi-finales", "Finale"];

export default function WorldCup2026() {
  return (
    <SectionShell
      id="cdm-2026"
      eyebrow="Coupe du Monde 2026"
      title="Un suivi dédié pour les combinés et analyses du tournoi."
      description="La CDM 2026 demande une lecture spécifique : rotations, formats de compétition, contexte des sélections et signaux parfois instables."
      tone="white"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <Reveal className="glass-panel rounded-lg p-6">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-slate-950 text-white shadow-glow">
            <Trophy className="h-7 w-7" aria-hidden="true" />
          </div>
          <h3 className="mt-6 text-2xl font-black text-slate-950">Même logique : sélection, contexte, probabilité, transparence.</h3>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Les combinés CDM 2026 sont pensés comme des sélections éditoriales prudentes. Les matchs trop ouverts, les contextes flous
            ou les compositions incertaines peuvent être écartés.
          </p>
        </Reveal>

        <Reveal className="rounded-lg border border-slate-200 bg-slate-950 p-6 text-white shadow-glow">
          <div className="space-y-5">
            {moments.map((moment, index) => (
              <div key={moment} className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-black">
                  {index + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-center justify-between gap-4 text-sm font-bold text-slate-200">
                    <span>{moment}</span>
                    <span>{52 + index * 8} % lecture</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-lg bg-white/10">
                    <motion.div
                      className="h-full rounded-lg bg-gradient-to-r from-cyan-300 via-blue-400 to-emerald-300"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${52 + index * 8}%` }}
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
