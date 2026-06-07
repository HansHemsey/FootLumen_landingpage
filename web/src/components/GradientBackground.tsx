export default function GradientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute left-[-8rem] top-[-10rem] h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />
      <div className="absolute right-[-10rem] top-16 h-[28rem] w-[28rem] rounded-full bg-cyan-200/35 blur-3xl" />
      <div className="absolute bottom-[-12rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-blue-200/22 blur-3xl" />
    </div>
  );
}
