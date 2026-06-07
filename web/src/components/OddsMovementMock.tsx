import { motion, useReducedMotion } from "framer-motion";

const points = [
  [0, 62],
  [18, 54],
  [36, 58],
  [54, 40],
  [72, 44],
  [90, 28],
  [108, 34]
];

export default function OddsMovementMock() {
  const reducedMotion = useReducedMotion();
  const path = points.map(([x, y], index) => `${index === 0 ? "M" : "L"}${x} ${y}`).join(" ");

  return (
    <div className="rounded-lg border border-slate-200 bg-white/90 p-4 shadow-lift">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs font-black uppercase text-slate-500">Marché</span>
        <span className="rounded-lg bg-cyan-50 px-2 py-1 text-xs font-black text-cyan-700">mock</span>
      </div>
      <svg viewBox="0 0 108 72" className="h-24 w-full overflow-visible" fill="none" preserveAspectRatio="none">
        <path d="M0 18H108M0 42H108M0 66H108" stroke="#E2E8F0" strokeWidth="1" />
        <motion.path
          d={path}
          stroke="url(#oddsGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reducedMotion ? false : { pathLength: 0 }}
          whileInView={reducedMotion ? undefined : { pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.25, ease: "easeOut" }}
        />
        {points.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3" fill="#2563EB" />
        ))}
        <defs>
          <linearGradient id="oddsGradient" x1="0" y1="62" x2="108" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="0.5" stopColor="#06B6D4" />
            <stop offset="1" stopColor="#22C55E" />
          </linearGradient>
        </defs>
      </svg>
      <p className="mt-2 text-xs font-bold leading-5 text-slate-500">Visualisation illustrative d’un mouvement de prix, sans donnée réelle.</p>
    </div>
  );
}
