import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { features } from "../config/content";
import { site } from "../config/site";

export default function Features() {
  const section = site.sections.features;

  return (
    <SectionShell
      id="features"
      eyebrow={section.eyebrow}
      title={section.title}
      description={section.description}
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <Reveal
            key={feature.title}
            delay={index * 0.04}
            className={`group h-full ${index === 0 || index === 1 ? "lg:col-span-2" : ""}`}
          >
            <article className="data-panel signal-line h-full rounded-lg p-5 transition hover:border-cyan-200">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-950 text-cyan-200 transition group-hover:bg-signal-blue group-hover:text-white">
                  <feature.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-black uppercase text-slate-500">
                  module {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-xl font-black text-slate-950">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{feature.text}</p>
              <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-gradient-to-r from-signal-blue to-pitch-500" style={{ width: `${55 + (index % 4) * 9}%` }} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
