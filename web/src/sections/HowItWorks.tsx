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
      <div className="relative mx-auto max-w-5xl">
        <div className="absolute left-6 top-0 hidden h-full w-px bg-slate-200 md:block" />
        <motion.div
          className="absolute left-6 top-0 hidden w-px origin-top bg-gradient-to-b from-signal-blue via-signal-cyan to-pitch-500 md:block"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reducedMotion ? 0 : 1.1, ease: "easeOut" }}
          style={{ height: "100%" }}
        />
        <div className="grid gap-5">
          {methodSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.07} className="relative md:pl-16">
              <motion.div
                className="subtle-card rounded-lg p-5 md:p-6"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              >
                <div className="absolute left-[1.12rem] top-7 hidden h-4 w-4 rounded-full border-4 border-white bg-signal-cyan shadow-[0_0_0_4px_rgba(6,182,212,0.16)] md:block" />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-white shadow-glow">
                    <step.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-black uppercase text-signal-blue">Étape {index + 1}</p>
                    <h3 className="mt-1 text-xl font-black text-slate-950">{step.title}</h3>
                    <p className="mt-2 text-base leading-7 text-slate-600">{step.text}</p>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
