import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, MessageCircle, RadioTower, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import AnimatedNumber from "../components/AnimatedNumber";
import ButtonLink from "../components/ButtonLink";
import MatchCenterBoard from "../components/MatchCenterBoard";
import Reveal from "../components/Reveal";
import { heroStats } from "../config/content";
import { linkOrFallback, links } from "../config/links";
import { site } from "../config/site";

function DynamicWord({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [mounted, setMounted] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return undefined;
    if (reducedMotion) return undefined;
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, 1900);

    return () => window.clearInterval(interval);
  }, [mounted, reducedMotion, words.length]);

  return (
    <span className="relative inline-flex min-w-[9.5rem] items-center overflow-hidden rounded-lg border border-cyan-200 bg-cyan-50 px-3 py-1 text-signal-blue">
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={!mounted || reducedMotion ? false : { y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={!mounted || reducedMotion ? undefined : { y: -18, opacity: 0 }}
          transition={{ duration: 0.32, ease: "easeOut" }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Hero() {
  const discordHref = linkOrFallback(links.discordInvite, "#discord");
  const hero = site.hero;

  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24">
      <img
        src="/brand/discord-banner-clean.svg"
        alt=""
        className="pointer-events-none absolute right-[-12rem] top-16 hidden h-[34rem] w-[60rem] rounded-lg object-cover opacity-[0.08] lg:block"
        aria-hidden="true"
      />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-9 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <Reveal className="max-w-3xl">
          <img src="/brand/logo-horizontal-tagline.svg" alt="FootLumen - Éclaire le match par la data." className="mb-6 h-auto w-full max-w-[26rem]" />

          <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-cyan-200 bg-white/80 px-3 py-2 text-sm font-extrabold text-slate-700">
            <ShieldCheck className="h-4 w-4 text-pitch-700" aria-hidden="true" />
            {hero.badge}
          </div>

          <h1 className="max-w-4xl text-balance text-4xl font-black leading-[1.02] text-slate-950 sm:text-6xl lg:text-7xl">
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

          <div className="mt-8 grid max-w-2xl gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="data-panel min-w-0 rounded-lg p-4">
                <div className="text-3xl font-black leading-tight text-slate-950 sm:text-4xl">
                  <AnimatedNumber value={stat.value} suffix={stat.suffix === "% transparente" ? "%" : stat.suffix} />
                  {stat.suffix === "% transparente" ? (
                    <span className="mt-1 block break-words text-base leading-tight sm:text-lg">transparente</span>
                  ) : null}
                </div>
                <p className="mt-1 text-sm font-bold text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-2" aria-label="Formats affichés dans le match center">
            {["1X2", "Over/Under 2.5", "Combinés CDM 2026", "No Bet"].map((item) => (
              <span key={item} className="match-chip">
                <RadioTower className="h-3.5 w-3.5 text-signal-cyan" aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </Reveal>

        <MatchCenterBoard />
      </div>

      <a href="#probleme" className="mx-auto mt-10 hidden w-fit items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-slate-950 lg:flex">
        Explorer la méthode
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
