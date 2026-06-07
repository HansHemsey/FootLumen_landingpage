import { ArrowLeft } from "lucide-react";

export default function BackToHomeLink() {
  return (
    <a
      href="/"
      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white/80 px-4 py-2 text-sm font-extrabold text-slate-700 shadow-lift transition hover:-translate-y-0.5 hover:border-cyan-200 hover:text-slate-950"
      aria-label="Retourner à la page d’accueil"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Retour à l’accueil
    </a>
  );
}
