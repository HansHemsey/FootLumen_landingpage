import { motion, useReducedMotion } from "framer-motion";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { methodSteps } from "../config/content";
import { site } from "../config/site";

export default function HowItWorks() {
  const section = site.sections.method;
  const reducedMotion = useReducedMotion();

  return (
    <SectionShell
      id="methode"
      eyebrow={section.eyebrow}
      title={section.title}
      description={section.description}
    >
      <div className="relative">
        <div className="pitch-map absolute inset-x-0 top-10 hidden h-36 rounded-lg opacity-55 lg:block" aria-hidden="true" />
        <motion.div
          className="absolute left-[8%] right-[8%] top-28 hidden h-1 origin-left rounded-full bg-gradient-to-r from-signal-blue via-signal-cyan to-pitch-500 lg:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reducedMotion ? 0 : 1.1, ease: "easeOut" }}
        />
        <div className="relative grid gap-4 lg:grid-cols-4">
          {methodSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.07} className="relative">
              <motion.div
                className="data-panel signal-line h-full rounded-lg p-5 md:p-6"
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white shadow-glow">
                    <step.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="rounded-lg bg-cyan-50 px-3 py-2 text-xs font-black uppercase text-signal-blue">
                    Étape {index + 1}
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-black text-slate-950">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.text}</p>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${45 + index * 14}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: reducedMotion ? 0 : 0.8, delay: index * 0.08 }}
                  />
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
