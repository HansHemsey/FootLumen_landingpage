import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { proofItems } from "../config/content";

export default function PositioningProof() {
  return (
    <SectionShell
      id="positionnement"
      eyebrow="Positionnement"
      title="Des probabilités, une méthode, et une sélection stricte."
      description="Soccer Pronos ne vend pas une certitude. La landing présente un cadre d’analyse transparent, orienté Discord, avec une logique d’abstention quand le signal n’est pas assez solide."
      tone="white"
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {proofItems.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.05} className="subtle-card h-full rounded-lg p-5">
            <item.icon className="h-7 w-7 text-signal-blue" aria-hidden="true" />
            <h3 className="mt-5 text-lg font-black text-slate-950">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
