import MatchAnalysisCard from "../components/MatchAnalysisCard";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { analysisExamples } from "../config/content";
import { site } from "../config/site";

export default function AnalysisExamples() {
  const section = site.sections.examples;

  return (
    <SectionShell
      id="examples"
      eyebrow={section.eyebrow}
      title={section.title}
      description={section.description}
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
