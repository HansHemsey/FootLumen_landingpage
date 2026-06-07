import { motion } from "framer-motion";
import { Activity, BadgeCheck, Info, ShieldAlert } from "lucide-react";

type MatchAnalysisCardProps = {
  match: string;
  market: string;
  signal: string;
  confidence: number;
  decision: string;
  tags: string[];
  note: string;
};

export default function MatchAnalysisCard({
  match,
  market,
  signal,
  confidence,
  decision,
  tags,
  note
}: MatchAnalysisCardProps) {
  const tone = confidence >= 70 ? "bg-pitch-500" : confidence >= 62 ? "bg-signal-cyan" : "bg-signal-amber";

  return (
    <motion.article
      className="subtle-card h-full rounded-lg p-5"
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase text-signal-blue">{market}</p>
          <h3 className="mt-2 text-xl font-black text-slate-950">{match}</h3>
        </div>
        <div className="rounded-lg bg-slate-950 p-2 text-white">
          <Activity className="h-5 w-5" aria-hidden="true" />
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <div className="mb-2 flex items-center justify-between text-sm font-bold text-slate-600">
            <span>Confiance</span>
            <span>{confidence} %</span>
          </div>
          <div className="h-3 overflow-hidden rounded-lg bg-slate-100">
            <motion.div
              className={`h-full rounded-lg ${tone}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${confidence}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>

        <div className="grid gap-3 text-sm">
          <div className="flex items-center gap-2 rounded-lg bg-blue-50 p-3 text-slate-700">
            <BadgeCheck className="h-4 w-4 text-signal-blue" aria-hidden="true" />
            <span>
              Signal : <strong className="text-slate-950">{signal}</strong>
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-slate-700">
            <ShieldAlert className="h-4 w-4 text-pitch-700" aria-hidden="true" />
            <span>
              Décision : <strong className="text-slate-950">{decision}</strong>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-600">
            {tag}
          </span>
        ))}
      </div>

      <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-500">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        {note}
      </p>
    </motion.article>
  );
}
