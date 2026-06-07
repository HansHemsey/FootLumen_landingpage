import { motion } from "framer-motion";
import { ChevronDown, MessageCircle, ShieldCheck } from "lucide-react";
import AnimatedNumber from "../components/AnimatedNumber";
import ButtonLink from "../components/ButtonLink";
import Reveal from "../components/Reveal";
import { heroStats } from "../config/content";
import { linkOrFallback, links } from "../config/links";

function HeroVisual() {
  const probabilities = [
    { label: "1", value: 46, color: "bg-signal-blue" },
    { label: "X", value: 27, color: "bg-signal-cyan" },
    { label: "2", value: 27, color: "bg-pitch-500" }
  ];

  return (
    <motion.div
      className="glass-panel noise-layer relative min-h-[470px] overflow-hidden rounded-lg p-5 sm:p-6"
      initial={{ opacity: 0, x: 34 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="pitch-lines absolute inset-5 rounded-lg border border-emerald-200 bg-emerald-50/50" />
      <motion.div
        className="absolute left-8 top-9 rounded-lg border border-blue-100 bg-white/88 p-4 shadow-lift"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <p className="text-xs font-black uppercase text-signal-blue">Match fictif</p>
        <p className="mt-1 text-lg font-black text-slate-950">Lyon vs Marseille</p>
        <p className="text-sm font-bold text-slate-500">Over/Under 2.5</p>
      </motion.div>

      <motion.div
        className="absolute right-8 top-24 w-56 rounded-lg border border-slate-200 bg-white/90 p-4 shadow-lift"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-black uppercase text-slate-500">Probabilités</span>
          <span className="rounded-lg bg-emerald-100 px-2 py-1 text-xs font-black text-emerald-700">Live model</span>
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
                  animate={{ width: `${item.value}%` }}
                  transition={{ duration: 1.2, delay: 0.2 }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-8 left-8 right-8 rounded-lg border border-cyan-100 bg-white/92 p-5 shadow-lift"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.7 }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase text-signal-violet">Décision éditoriale</p>
            <p className="mt-1 text-2xl font-black text-slate-950">No Bet si les signaux divergent</p>
          </div>
          <div className="rounded-lg bg-slate-950 px-4 py-3 text-sm font-black text-white">Confiance 72 %</div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const discordHref = linkOrFallback(links.discordInvite, "#discord");

  return (
    <section className="relative overflow-hidden pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.96fr_1.04fr] lg:px-8">
        <Reveal className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-lg border border-cyan-100 bg-white/74 px-3 py-2 text-sm font-extrabold text-slate-700 shadow-lift">
            <ShieldCheck className="h-4 w-4 text-pitch-700" aria-hidden="true" />
            Analyse prudente, Discord premium, communauté ouverte
          </div>

          <h1 className="text-balance text-4xl font-black leading-[1.04] text-slate-950 sm:text-6xl lg:text-7xl">
            Analyse football probabiliste, publiée sur Discord.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-600">
            Soccer Pronos transforme les données, les signaux de forme et le contexte des matchs en analyses claires :
            prédictions 1X2, Over/Under 2.5, combinés CDM 2026 et No Bet quand les signaux ne suffisent pas.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={discordHref} variant="primary" icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}>
              Rejoindre le Discord gratuit
            </ButtonLink>
            <ButtonLink href="#pricing" variant="secondary">
              Voir les abonnements
            </ButtonLink>
          </div>

          <div className="mt-9 grid max-w-2xl gap-3 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-white bg-white/66 p-4 shadow-lift">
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

      <a href="#positionnement" className="mx-auto mt-10 hidden w-fit items-center gap-2 text-sm font-bold text-slate-500 transition hover:text-slate-950 lg:flex">
        Explorer la méthode
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
