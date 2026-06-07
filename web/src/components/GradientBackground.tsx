export default function GradientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute left-[-12rem] top-[-4rem] h-44 w-[42rem] -rotate-12 bg-gradient-to-r from-emerald-200/30 via-cyan-100/24 to-transparent blur-3xl" />
      <div className="absolute right-[-14rem] top-28 h-52 w-[48rem] rotate-12 bg-gradient-to-r from-transparent via-blue-200/28 to-emerald-100/22 blur-3xl" />
      <div className="absolute bottom-[-7rem] left-1/4 h-40 w-[52rem] -rotate-6 bg-gradient-to-r from-cyan-100/20 via-blue-100/22 to-transparent blur-3xl" />
    </div>
  );
}
