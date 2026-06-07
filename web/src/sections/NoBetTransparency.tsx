import { AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";

export default function NoBetTransparency() {
  return (
    <SectionShell
      id="no-bet"
      eyebrow="No Bet et transparence"
      title="Ne rien sélectionner peut être la décision la plus cohérente."
      description="Soccer Pronos met en avant les situations où l’incertitude est trop forte, au lieu de forcer une publication."
      tone="soft"
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="rounded-lg border border-amber-200 bg-amber-50 p-6">
          <AlertTriangle className="h-9 w-9 text-amber-700" aria-hidden="true" />
          <h3 className="mt-5 text-2xl font-black text-amber-950">No Bet n’est pas un manque de contenu.</h3>
          <p className="mt-4 text-base leading-8 text-amber-950">
            C’est un signal de prudence. Quand les données, le contexte ou le niveau de confiance ne sont pas alignés, l’analyse peut
            conclure qu’il vaut mieux s’abstenir.
          </p>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { icon: ShieldCheck, title: "Contexte explicite", text: "Les limites du signal sont expliquées dans la publication." },
            { icon: CheckCircle2, title: "Lecture transparente", text: "Le niveau de confiance reste visible et compréhensible." }
          ].map((item, index) => (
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
