import MatchAnalysisCard from "../components/MatchAnalysisCard";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { analysisExamples } from "../config/content";

export default function AnalysisExamples() {
  return (
    <SectionShell
      id="examples"
      eyebrow="Exemples fictifs"
      title="Des cartes d’analyse lisibles avant de rejoindre Discord."
      description="Ces exemples montrent le format éditorial attendu. Ils ne décrivent pas des matchs réels à jouer."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {analysisExamples.map((example, index) => (
          <Reveal key={example.match} delay={index * 0.08}>
            <MatchAnalysisCard {...example} />
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
