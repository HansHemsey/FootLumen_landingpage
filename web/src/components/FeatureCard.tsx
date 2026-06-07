import type { ElementType } from "react";
import Reveal from "./Reveal";

type FeatureCardProps = {
  title: string;
  text: string;
  icon: ElementType;
  delay?: number;
};

export default function FeatureCard({ title, text, icon: Icon, delay = 0 }: FeatureCardProps) {
  return (
    <Reveal delay={delay} className="subtle-card group h-full rounded-lg p-5 transition hover:-translate-y-1 hover:border-cyan-200">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-emerald-50 text-signal-blue transition group-hover:bg-blue-100">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-xl font-black text-slate-950">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
    </Reveal>
  );
}
