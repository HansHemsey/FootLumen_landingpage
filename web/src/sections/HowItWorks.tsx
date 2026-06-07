import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { methodSteps } from "../config/content";

export default function HowItWorks() {
  return (
    <SectionShell
      id="methode"
      eyebrow="Comment ça marche"
      title="Une chaîne simple : analyser, pondérer, publier ou s’abstenir."
      description="La valeur du produit tient autant dans les analyses publiées que dans les situations écartées."
    >
      <div className="relative mx-auto max-w-5xl">
        <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-signal-blue via-signal-cyan to-pitch-500 md:block" />
        <div className="grid gap-5">
          {methodSteps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.07} className="relative md:pl-16">
              <div className="subtle-card rounded-lg p-5 md:p-6">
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
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
