import { motion, useReducedMotion } from "framer-motion";
import { Activity, BadgeCheck, ShieldAlert } from "lucide-react";
import ConfidenceMeter from "./ConfidenceMeter";

export default function MatchSignalCard() {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      className="relative overflow-hidden rounded-lg border border-blue-100 bg-white/[0.92] p-5 shadow-lift"
      animate={reducedMotion ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-cyan-100/70" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase text-signal-blue">Interface fictive</p>
          <h3 className="mt-1 text-lg font-black text-slate-950">Atlético Nord vs Riviera FC</h3>
          <p className="mt-1 text-sm font-bold text-slate-500">Over/Under 2.5</p>
        </div>
        <div className="rounded-lg bg-slate-950 p-2 text-white">
          <Activity className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>
      <div className="relative mt-5">
        <ConfidenceMeter value={72} label="Signal" />
      </div>
      <div className="relative mt-5 grid gap-2 text-sm">
        <div className="flex items-center gap-2 rounded-lg bg-blue-50 p-3 font-bold text-slate-700">
          <BadgeCheck className="h-4 w-4 text-signal-blue" aria-hidden="true" />
          Watchlist premium
        </div>
        <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 font-bold text-slate-700">
          <ShieldAlert className="h-4 w-4 text-pitch-700" aria-hidden="true" />
          No Bet si les signaux divergent
        </div>
      </div>
    </motion.article>
  );
}
