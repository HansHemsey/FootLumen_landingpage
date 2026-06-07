import { motion, useReducedMotion } from "framer-motion";
import { Activity, Bell, Goal, Hash, RadioTower, ShieldAlert, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import ConfidenceMeter from "./ConfidenceMeter";

const probabilities = [
  { label: "1", value: 46, tone: "bg-signal-blue" },
  { label: "X", value: 27, tone: "bg-signal-cyan" },
  { label: "2", value: 27, tone: "bg-pitch-500" }
];

const liveEvents = [
  { label: "Contexte validé", value: "forme récente", icon: Activity },
  { label: "Marché surveillé", value: "prix stable", icon: TrendingUp },
  { label: "Discord premium", value: "#analyses", icon: Hash },
  { label: "Décision possible", value: "No Bet", icon: ShieldAlert }
];

export default function MatchCenterBoard() {
  const reducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <motion.div
      className="dark-data-panel signal-line relative overflow-hidden rounded-lg p-4 text-white sm:p-5 lg:p-6"
      initial={!mounted || reducedMotion ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.18em] text-cyan-200">Match center fictif</p>
          <h2 className="mt-1 text-xl font-black text-white sm:text-2xl">Atlético Nord vs Riviera FC</h2>
        </div>
        <img src="/brand/symbol-white.svg" alt="" className="hidden h-12 w-12 sm:block" aria-hidden="true" />
        <div className="flex items-center gap-2 rounded-lg bg-emerald-300 px-3 py-2 text-xs font-black uppercase text-slate-950">
          <RadioTower className="h-4 w-4" aria-hidden="true" />
          Live signals
        </div>
      </div>

      <div className="relative z-10 mt-5 grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="pitch-map min-h-[300px] rounded-lg p-4 sm:min-h-[360px]">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-cyan-100/10" />
          {[
            ["left-[18%] top-[26%]", "A1"],
            ["left-[32%] top-[58%]", "M2"],
            ["left-[48%] top-[38%]", "S7"],
            ["right-[28%] top-[24%]", "R9"],
            ["right-[16%] bottom-[24%]", "C3"]
          ].map(([position, label], index) => (
            <motion.div
              key={label}
              className={`absolute ${position} flex h-9 w-9 items-center justify-center rounded-full border border-white bg-slate-950 text-[0.68rem] font-black text-cyan-100 shadow-glow`}
              animate={reducedMotion ? undefined : { scale: [1, 1.08, 1] }}
              transition={{ duration: 3.2, repeat: Infinity, delay: index * 0.22, ease: "easeInOut" }}
            >
              {label}
            </motion.div>
          ))}

          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 360" fill="none" aria-hidden="true">
            <motion.path
              d="M112 102 C184 150 214 224 308 142 C402 60 460 94 510 154"
              stroke="rgba(34,199,232,0.78)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="8 10"
              initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            <motion.path
              d="M196 246 C260 214 322 236 386 188 C436 150 474 196 530 230"
              stroke="rgba(39,199,122,0.74)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.25, delay: 0.18, ease: "easeOut" }}
            />
          </svg>

          <div className="absolute bottom-4 left-4 right-4 rounded-lg border border-white/40 bg-white/[0.86] p-3 text-slate-950 shadow-lift">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-black uppercase text-signal-blue">Décision éditoriale</span>
              <span className="rounded-lg bg-slate-950 px-3 py-1 text-xs font-black text-white">Illustratif</span>
            </div>
            <p className="mt-1 text-sm font-extrabold text-slate-700">No Bet si les signaux divergent ou si la confiance baisse.</p>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-lg border border-white/10 bg-white/[0.08] p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase text-cyan-200">Probabilités 1X2</span>
              <Goal className="h-5 w-5 text-emerald-200" aria-hidden="true" />
            </div>
            <div className="mt-4 space-y-3">
              {probabilities.map((item, index) => (
                <div key={item.label}>
                  <div className="mb-1 flex justify-between text-xs font-bold text-slate-300">
                    <span>Issue {item.label}</span>
                    <span>{item.value} %</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className={`h-full rounded-full ${item.tone}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9, delay: index * 0.08 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.08] p-4">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-black uppercase text-emerald-200">Over/Under 2.5</span>
              <span className="rounded-lg bg-white/10 px-2 py-1 text-xs font-black text-slate-200">watchlist</span>
            </div>
            <ConfidenceMeter value={72} label="Signal statistique" tone="green" variant="dark" />
          </div>

          <div className="live-rail grid gap-3">
            {liveEvents.map((event, index) => (
              <motion.div
                key={event.label}
                className="relative z-10 flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.08] p-3"
                initial={reducedMotion ? false : { opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-300 text-slate-950">
                  <event.icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-black uppercase text-slate-400">{event.label}</p>
                  <p className="truncate text-sm font-extrabold text-white">{event.value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-4 flex flex-wrap gap-2">
        {["1X2", "Over/Under 2.5", "CDM 2026", "Discord premium"].map((item) => (
          <span key={item} className="rounded-lg border border-white/10 bg-white/[0.08] px-3 py-2 text-xs font-black text-slate-200">
            {item}
          </span>
        ))}
        <span className="ml-auto inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-black text-slate-950">
          <Bell className="h-4 w-4" aria-hidden="true" />
          Publication Discord
        </span>
      </div>
    </motion.div>
  );
}
