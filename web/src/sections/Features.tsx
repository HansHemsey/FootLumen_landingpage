import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { features } from "../config/content";

export default function Features() {
  return (
    <SectionShell
      id="features"
      eyebrow="Fonctionnalités"
      title="Tout est pensé pour une lecture rapide, prudente et exploitable."
      description="Les formats couvrent les besoins clés d’une communauté football : issues principales, buts, combinés, contexte et abstention."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <Reveal key={feature.title} delay={index * 0.04} className="subtle-card group h-full rounded-lg p-5 transition hover:-translate-y-1 hover:border-cyan-200">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-emerald-50 text-signal-blue transition group-hover:bg-blue-100">
              <feature.icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-5 text-xl font-black text-slate-950">{feature.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{feature.text}</p>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
