import { motion, useReducedMotion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import SectionShell from "../components/SectionShell";
import Reveal from "../components/Reveal";
import { trackEvent } from "../analytics/tracking";
import { faqs } from "../config/content";
import { site } from "../config/site";

export default function FAQ() {
  const section = site.sections.faq;
  const reducedMotion = useReducedMotion();

  return (
    <SectionShell
      id="faq"
      eyebrow={section.eyebrow}
      title={section.title}
      description={section.description}
    >
      <div className="mx-auto grid max-w-5xl gap-4">
        {faqs.map((faq, index) => (
          <Reveal key={faq.question} delay={index * 0.04}>
            <motion.details
              className="data-panel group rounded-lg p-5"
              whileHover={reducedMotion ? undefined : { x: 3 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onToggle={(event) => {
                if (event.currentTarget.open) {
                  trackEvent("faq_open", { question: faq.question });
                }
              }}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-black text-slate-950">
                <span className="flex items-center gap-3">
                  <HelpCircle className="h-5 w-5 shrink-0 text-signal-blue" aria-hidden="true" />
                  {faq.question}
                </span>
                <span className="text-2xl leading-none text-slate-400 transition group-open:rotate-45">+</span>
              </summary>
              <motion.p
                className="mt-4 text-sm leading-7 text-slate-600"
                initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.2 }}
              >
                {faq.answer}
              </motion.p>
            </motion.details>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
