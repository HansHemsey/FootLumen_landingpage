import { motion, useReducedMotion } from "framer-motion";

type DataPulseProps = {
  className?: string;
};

export default function DataPulse({ className = "" }: DataPulseProps) {
  const reducedMotion = useReducedMotion();
  const points = [
    { left: "9%", top: "18%", delay: 0 },
    { left: "24%", top: "62%", delay: 0.4 },
    { left: "46%", top: "32%", delay: 0.8 },
    { left: "68%", top: "70%", delay: 1.2 },
    { left: "84%", top: "22%", delay: 1.6 }
  ];

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 620 420" fill="none" preserveAspectRatio="none">
        <path d="M14 318C92 246 146 292 224 214C312 126 370 166 452 90C498 48 548 42 606 66" stroke="url(#signalLine)" strokeWidth="2" strokeDasharray="7 12" />
        <path d="M18 116C88 168 158 112 232 160C326 220 390 204 456 256C510 298 552 298 602 262" stroke="url(#pitchLine)" strokeWidth="1.5" strokeDasharray="5 14" />
        <defs>
          <linearGradient id="signalLine" x1="14" y1="318" x2="606" y2="66" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2563EB" />
            <stop offset="0.5" stopColor="#06B6D4" />
            <stop offset="1" stopColor="#22C55E" />
          </linearGradient>
          <linearGradient id="pitchLine" x1="18" y1="116" x2="602" y2="262" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22C55E" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
      </svg>
      {points.map((point) => (
        <motion.span
          key={`${point.left}-${point.top}`}
          className="absolute h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_18px_rgba(34,199,232,0.75)]"
          style={{ left: point.left, top: point.top }}
          animate={reducedMotion ? undefined : { scale: [1, 1.7, 1], opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 2.8, delay: point.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}
