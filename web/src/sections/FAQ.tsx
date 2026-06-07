import { HelpCircle } from "lucide-react";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { faqs } from "../config/content";

export default function FAQ() {
  return (
    <SectionShell
      id="faq"
      eyebrow="FAQ"
      title="Les réponses importantes avant de rejoindre."
      description="La landing clarifie ce qui est gratuit, ce qui est premium, et ce que le produit ne prétend pas faire."
    >
      <div className="mx-auto grid max-w-4xl gap-4">
        {faqs.map((faq, index) => (
          <Reveal key={faq.question} delay={index * 0.04}>
            <details className="group rounded-lg border border-slate-200 bg-white/82 p-5 shadow-lift">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-black text-slate-950">
                <span className="flex items-center gap-3">
                  <HelpCircle className="h-5 w-5 shrink-0 text-signal-blue" aria-hidden="true" />
                  {faq.question}
                </span>
                <span className="text-2xl leading-none text-slate-400 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600">{faq.answer}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
