import { Check, Minus } from "lucide-react";
import { planRows } from "../config/content";

function Value({ enabled }: { enabled: boolean }) {
  return enabled ? (
    <Check className="mx-auto h-5 w-5 text-pitch-700" aria-label="Inclus" />
  ) : (
    <Minus className="mx-auto h-5 w-5 text-slate-300" aria-label="Non inclus" />
  );
}

export default function PlanComparison() {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white/[0.82] shadow-lift">
      <div className="grid grid-cols-[1.45fr_0.8fr_0.9fr_0.9fr] gap-0 border-b border-slate-200 bg-slate-950 px-4 py-4 text-xs font-black uppercase text-white sm:text-sm">
        <span>Comparatif</span>
        <span className="text-center">Gratuit</span>
        <span className="text-center">Compétition</span>
        <span className="text-center">All Access</span>
      </div>
      {planRows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[1.45fr_0.8fr_0.9fr_0.9fr] items-center border-b border-slate-100 px-4 py-4 text-sm last:border-b-0"
        >
          <span className="font-bold text-slate-700">{row.label}</span>
          <Value enabled={row.free} />
          <Value enabled={row.competition} />
          <Value enabled={row.allAccess} />
        </div>
      ))}
    </div>
  );
}
