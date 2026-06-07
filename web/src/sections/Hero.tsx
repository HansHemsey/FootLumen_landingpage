import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, MessageCircle, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import AnimatedNumber from "../components/AnimatedNumber";
import ButtonLink from "../components/ButtonLink";
import ConfidenceMeter from "../components/ConfidenceMeter";
import DataPulse from "../components/DataPulse";
import MatchSignalCard from "../components/MatchSignalCard";
import OddsMovementMock from "../components/OddsMovementMock";
import Reveal from "../components/Reveal";
import { heroStats } from "../config/content";
import { linkOrFallback, links } from "../config/links";
import { site } from "../config/site";

function DynamicWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return undefined;
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, 1900);

    return () => window.clearInterval(interval);
  }, [reducedMotion, words.length]);

  return (
    <span className="relative inline-flex min-w-[9.5rem] items-center overflow-hidden rounded-lg border border-cyan-100 bg-white/[0.82] px-3 py-1 text-signal-blue shadow-lift">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={reducedMotion ? false : { y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reducedMotion ? undefined : { y: -18, opacity: 0 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function HeroVisual() {
  const reducedMotion = useReducedMotion();
  const probabilities = [
    { label: "1", value: 46, color: "bg-signal-blue" },
    { label: "X", value: 27, color: "bg-signal-cyan" },
    { label: "2", value: 27, color: "bg-pitch-500" }
  ];

  return (
    <motion.div
      className="glass-panel noise-layer relative min-h-[560px] overflow-hidden rounded-lg p-4 sm:p-6"
      initial={{ opacity: 0, x: 34 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <DataPulse />
      <div className="pitch-lines absolute inset-5 rounded-lg border border-emerald-200 bg-emerald-50/40" />

      <motion.div
        className="absolute left-5 top-6 w-[min(22rem,calc(100%-2.5rem))] sm:left-8 sm:top-8"
        animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <MatchSignalCard />
      </motion.div>

      <motion.div
        className="absolute right-5 top-[18.5rem] w-[min(17rem,calc(100%-2.5rem))] sm:right-8 sm:top-20"
        animate={reducedMotion ? undefined : { y: [0, 10, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="rounded-lg border border-slate-200 bg-white/[0.92] p-4 shadow-lift">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-black uppercase text-slate-500">Probabilités</span>
            <span className="rounded-lg bg-emerald-100 px-2 py-1 text-xs font-black text-emerald-700">mock</span>
          </div>
          <div className="space-y-3">
            {probabilities.map((item) => (
              <div key={item.label}>
                <div className="mb-1 flex justify-between text-xs font-bold text-slate-600">
                  <span>{item.label}</span>
                  <span>{item.value} %</span>
                </div>
                <div className="h-2 overflow-hidden rounded-lg bg-slate-100">
                  <motion.div
                    className={`h-full ${item.color}`}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.1 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-6 left-5 right-5 grid gap-4 sm:bottom-8 sm:left-8 sm:right-8 sm:grid-cols-[0.82fr_1fr]"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.7 }}
      >
        <OddsMovementMock />
        <div className="rounded-lg border border-cyan-100 bg-white/[0.92] p-5 shadow-lift">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-black uppercase text-signal-violet">Décision éditoriale</p>
              <p className="mt-1 text-xl font-black text-slate-950 sm:text-2xl">No Bet si les signaux divergent</p>
            </div>
            <div className="rounded-lg bg-slate-950 px-4 py-3 text-sm font-black text-white">Fictif</div>
          </div>
          <div className="mt-4">
            <ConfidenceMeter value={72} label="Confiance" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const discordHref = linkOrFallback(links.discordInvite, "#discord");
  const hero = site.hero;

  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.96fr_1.04fr] lg:px-8">
        <Reveal className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-cyan-100 bg-white/[0.74] px-3 py-2 text-sm font-extrabold text-slate-700 shadow-lift">
            <ShieldCheck className="h-4 w-4 text-pitch-700" aria-hidden="true" />
            {hero.badge}
          </div>

          <h1 className="text-balance text-4xl font-black leading-[1.04] text-slate-950 sm:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
          <div className="mt-5 flex flex-wrap items-center gap-3 text-lg font-black text-slate-700">
            <span>Focus</span>
            <DynamicWord words={hero.dynamicWords} />
          </div>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-600">{hero.subtitle}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={discordHref} variant="primary" icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />} aria-label={hero.primaryCta}>
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href="#pricing" variant="secondary" aria-label={hero.secondaryCta}>
              {hero.secondaryCta}
            </ButtonLink>
          </div>

          <p className="mt-5 max-w-2xl rounded-lg border border-cyan-100 bg-white/70 p-4 text-sm font-bold leading-6 text-slate-600 shadow-lift">
            {hero.note}
          </p>

          <div className="mt-9 grid max-w-2xl gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-white bg-white/[0.66] p-4 shadow-lift">
                <p className="text-3xl font-black text-slate-950">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm font-bold text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <HeroVisual />
      </div>

      <a href="#probleme" className="mx-auto mt-10 hidden w-fit items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-slate-950 lg:flex">
        Explorer la méthode
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
