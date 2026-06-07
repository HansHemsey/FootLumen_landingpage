import { forwardRef, type ReactNode } from "react";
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
  soft: "bg-white/[0.42]",
  white: "bg-white/64"
};

const SectionShell = forwardRef<HTMLElement, SectionShellProps>(function SectionShell(
  { id, eyebrow, title, description, children, tone = "default" },
  ref
) {
  return (
    <section ref={ref} id={id} className={`relative overflow-hidden border-t border-slate-200/70 py-16 sm:py-20 lg:py-24 ${toneClass[tone]}`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 grid gap-5 sm:mb-14 lg:grid-cols-[0.78fr_1.22fr] lg:items-end">
          {eyebrow ? (
            <p className="match-chip w-fit uppercase text-signal-blue">
              <span className="h-2 w-2 rounded-full bg-signal-cyan" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : null}
          <div>
            <h2 className="text-balance text-3xl font-black leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            {description ? <p className="mt-5 max-w-3xl text-pretty text-base leading-8 text-slate-600 sm:text-lg">{description}</p> : null}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
});

export default SectionShell;
