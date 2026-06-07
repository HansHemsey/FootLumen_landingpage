import { motion } from "framer-motion";

type ConfidenceMeterProps = {
  value: number;
  label?: string;
  tone?: "blue" | "green" | "amber";
  variant?: "light" | "dark";
};

const toneClass = {
  blue: "from-signal-blue via-signal-cyan to-pitch-500",
  green: "from-pitch-700 via-pitch-500 to-cyan-300",
  amber: "from-amber-500 via-cyan-400 to-blue-500"
};

export default function ConfidenceMeter({ value, label = "Confiance", tone = "blue", variant = "light" }: ConfidenceMeterProps) {
  const textClass = variant === "dark" ? "text-slate-300" : "text-slate-600";
  const trackClass = variant === "dark" ? "bg-white/10" : "bg-slate-100";

  return (
    <div>
      <div className={`mb-2 flex items-center justify-between text-sm font-bold ${textClass}`}>
        <span>{label}</span>
        <span>{value} %</span>
      </div>
      <div className={`relative h-3 overflow-hidden rounded-lg ${trackClass}`}>
        <motion.div
          className={`h-full rounded-lg bg-gradient-to-r ${toneClass[tone]}`}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.55),transparent)] opacity-60" />
      </div>
    </div>
  );
}
