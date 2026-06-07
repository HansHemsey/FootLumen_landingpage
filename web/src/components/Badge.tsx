import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  tone?: "blue" | "green" | "cyan" | "violet" | "slate";
  className?: string;
};

const tones = {
  blue: "border-blue-100 bg-blue-50 text-blue-700",
  green: "border-emerald-100 bg-emerald-50 text-emerald-700",
  cyan: "border-cyan-100 bg-cyan-50 text-cyan-700",
  violet: "border-violet-100 bg-violet-50 text-violet-700",
  slate: "border-slate-200 bg-white/80 text-slate-700"
};

export default function Badge({ children, tone = "slate", className = "" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-lg border px-3 py-1 text-xs font-black uppercase ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
