export default function GradientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="stadium-grid absolute inset-0 opacity-70" />
      <div className="absolute left-0 right-0 top-0 h-32 bg-gradient-to-b from-white via-white/70 to-transparent" />
      <div className="absolute left-[-10%] top-20 h-px w-[120%] -rotate-6 bg-gradient-to-r from-transparent via-cyan-300/40 to-transparent" />
      <div className="absolute left-[-10%] top-64 h-px w-[120%] rotate-3 bg-gradient-to-r from-transparent via-emerald-300/36 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-72 bg-gradient-to-t from-white/80 via-white/[0.36] to-transparent" />
    </div>
  );
}
