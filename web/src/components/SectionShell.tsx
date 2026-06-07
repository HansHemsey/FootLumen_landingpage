import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionShellProps = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: ReactNode;
  tone?: "default" | "soft" | "white";
};

const toneClass = {
  default: "",
  soft: "bg-white/[0.45]",
  white: "bg-white/70"
};

export default function SectionShell({ id, eyebrow, title, description, children, tone = "default" }: SectionShellProps) {
  return (
    <section id={id} className={`relative overflow-hidden py-16 sm:py-20 lg:py-24 ${toneClass[tone]}`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          {eyebrow ? (
            <p className="mb-3 text-sm font-bold uppercase text-signal-blue">{eyebrow}</p>
          ) : null}
          <h2 className="text-balance text-3xl font-black leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {description ? <p className="mt-5 text-pretty text-base leading-8 text-slate-600 sm:text-lg">{description}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
