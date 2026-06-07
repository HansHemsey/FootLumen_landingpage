import { ShieldCheck } from "lucide-react";

export default function ResponsibleNotice() {
  return (
    <aside className="rounded-lg border border-amber-200 bg-amber-50/90 p-5 text-sm font-bold leading-6 text-amber-950">
      <div className="flex items-start gap-3">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
        <p>
          Les analyses ne remplacent pas votre jugement. Ne misez jamais plus que ce que vous pouvez vous permettre de perdre.
          Service réservé aux personnes majeures.
        </p>
      </div>
    </aside>
  );
}
