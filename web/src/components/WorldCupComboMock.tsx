import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import ConfidenceMeter from "./ConfidenceMeter";

const legs = ["Groupe A : match filtré", "Groupe D : watchlist", "Phase finale : prudence"];

export default function WorldCupComboMock() {
  return (
    <motion.div
      className="rounded-lg border border-white/10 bg-white/[0.07] p-4"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
    >
      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-cyan-300 p-2 text-slate-950">
          <Trophy className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <p className="text-sm font-black text-white">Combo CDM 2026 fictif</p>
          <p className="text-xs font-bold text-slate-400">Sélection illustrative, aucune donnée réelle.</p>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {legs.map((leg, index) => (
          <div key={leg} className="flex items-center justify-between rounded-lg bg-white/[0.08] px-3 py-2 text-sm font-bold text-slate-200">
            <span>{leg}</span>
            <span className="text-cyan-200">0{index + 1}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-lg bg-white p-3">
        <ConfidenceMeter value={61} label="Cohérence" tone="green" />
      </div>
    </motion.div>
  );
}
