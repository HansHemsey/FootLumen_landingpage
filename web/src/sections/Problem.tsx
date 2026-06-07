import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { problemItems } from "../config/content";
import { site } from "../config/site";

export default function Problem() {
  const section = site.sections.problem;

  return (
    <SectionShell id="probleme" eyebrow={section.eyebrow} title={section.title} description={section.description} tone="white">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {problemItems.map((item, index) => (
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
